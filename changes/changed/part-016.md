# Changed — Bundle Modifications Report (Part 016 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `16 / 145` (**368** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2820 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 945. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8174` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7968) · [Before (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8174)

```diff
-           for (const ee of YP.p) se[Ne][ee] && Me.updatePlayerCosmetic(Pe, ze, ee, se[Ne][ee])
+           for (const kk of TR.u) yk[jk][kk] && rk.updatePlayerCosmetic(Rk, ak, kk, yk[jk][kk])
```

#### 946. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8176-L8177` → after: `L7970-L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7970-L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7970-L7971) · [Before (L8176-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8176-L8177)

```diff
-         Ne === Pe.Ip || null !== (ne = (0, Le.d)().client) && void 0 !== ne && ne.isReplayMode() || (Ze.J3(Ne, "proximityHide"), Je.l.Dx(`otherPlayerTeleported|${Ne}`, {
-           pos: Pe.pW.oV(Ne)
+         jk === Rk.yN || null !== (xk = (0, Ek.c)().client) && void 0 !== xk && xk.isReplayMode() || (qk.w6(jk, "proximityHide"), Hk.l.EA(`otherPlayerTeleported|${jk}`, {
+           pos: Rk.jH.kS(jk)
```

#### 947. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8180-L8181` → after: `L7974-L7975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7974-L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7974-L7975) · [Before (L8180-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8180-L8181)

```diff
-       Ze.getState(Ne, Ze.names.sR).size = QP, Ze.J3(Ne, "proximityFade", {
-         serverOpacity: null !== (Re = null === (me = Pe.jR[Pe.Ip][Ne]) || void 0 === me ? void 0 : me.opacity) && void 0 !== Re ? Re : 1
+       qk.getState(jk, qk.names.VA).size = AR, qk.w6(jk, "proximityFade", {
+         serverOpacity: null !== (Ck = null === (Gk = Rk.LC[Rk.yN][jk]) || void 0 === Gk ? void 0 : Gk.opacity) && void 0 !== Ck ? Ck : 1
```

#### 948. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8184-L8185` → after: `L7978-L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7978-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7978-L7979) · [Before (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8184-L8185)

```diff
-       Ne === Pe.Ip && (Ue = Pe.Cp, Je.l.subscribe("initInfoReceived", (() => {
-         Ue = Pe.Cp
+       jk === Rk.yN && (Jk = Rk.kN, Hk.l.subscribe("initInfoReceived", (() => {
+         Jk = Rk.kN
```

#### 949. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8187-L8188` → after: `L7981-L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7981-L7982) · [Before (L8187-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8187-L8188)

```diff
-       const we = (0, Le.d)().Jw(Ne);
-       HN[(0, Ye.d)(Ne)] = we, Ce(Pe, Ne, ee, we);
+       const Nk = (0, Ek.c)().jV(jk);
+       Bj[(0, wk.e)(jk)] = Nk, mk(Rk, jk, kk, Nk);
```

#### 950. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8195` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7989) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8195)

```diff
-           const ye = Pe.pW.Ute(Ne);
+           const Qk = Rk.jH.vTk(jk);
```

#### 951. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8198` → after: `L7992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7992) · [Before (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8198)

```diff
-         Te = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|_invincible`, (ee => {
+         fk = Hk.l.subscribe(`otherEntitySettingsClientifiedEId|${jk}|_invincible`, (kk => {
```

#### 952. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8203` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7997) · [Before (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8203)

```diff
-         !ee && Ze.pqe(Ne, "flashingMeshOverlay") && Ze.kqe(Ne, "flashingMeshOverlay"), ee && !Ze.pqe(Ne, "flashingMeshOverlay") && Ze.J3(Ne, "flashingMeshOverlay")
+         !kk && qk.mYk(jk, "flashingMeshOverlay") && qk.sYk(jk, "flashingMeshOverlay"), kk && !qk.mYk(jk, "flashingMeshOverlay") && qk.w6(jk, "flashingMeshOverlay")
```

#### 953. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8205-L8206` → after: `L7999-L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7999-L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L7999-L8000) · [Before (L8205-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8205-L8206)

```diff
-       oe(null === (he = Pe.jR[Pe.Ip][Ne]) || void 0 === he ? void 0 : he._invincible);
-       const ge = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|zIndex`, (ee => {
+       ik(null === (Lk = Rk.LC[Rk.yN][jk]) || void 0 === Lk ? void 0 : Lk._invincible);
+       const Vk = Hk.l.subscribe(`otherEntitySettingsClientifiedEId|${jk}|zIndex`, (kk => {
```

#### 954. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8209-L8210` → after: `L8003-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8003-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8003-L8004) · [Before (L8209-L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8209-L8210)

```diff
-       Ke.setRenderingGroupId(ze, null !== (ue = null === (Xe = Pe.jR[Pe.Ip][Ne]) || void 0 === Xe ? void 0 : Xe.zIndex) && void 0 !== ue ? ue : 0);
-       const Ge = Je.l.subscribe(`otherEntitySettingsClientifiedEId|${Ne}|overlayColour`, (ee => {
+       Kk.setRenderingGroupId(ak, null !== (Dk = null === (Bk = Rk.LC[Rk.yN][jk]) || void 0 === Bk ? void 0 : Bk.zIndex) && void 0 !== Dk ? Dk : 0);
+       const sk = Hk.l.subscribe(`otherEntitySettingsClientifiedEId|${jk}|overlayColour`, (kk => {
```

#### 955. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8217-L8218` → after: `L8011-L8012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8011-L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8011-L8012) · [Before (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8217-L8218)

```diff
-           const Pe = (0, uP.O)(ee);
-           qe = new Me.g(Pe[0] / 255, Pe[1] / 255, Pe[2] / 255, .5)
+           const Rk = (0, bR.M)(kk);
+           Yk = new rk.h(Rk[0] / 255, Rk[1] / 255, Rk[2] / 255, .5)
```

#### 956. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8220` → after: `L8014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8014) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8220)

```diff
-         Pe.pW.vte(Ne).overlayColourOverride = qe
+         Rk.jH.XTk(jk).overlayColourOverride = Yk
```

#### 957. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8222-L8224` → after: `L8016-L8018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8016-L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8016-L8018) · [Before (L8222-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8222-L8224)

```diff
-       re(null !== (Ve = null === (Se = Pe.jR[Pe.Ip][Ne]) || void 0 === Se ? void 0 : Se.overlayColour) && void 0 !== Ve ? Ve : null);
-       const Be = Je.l.subscribe(`entityScale|${Ne}`, (Me => {
-         HN[(0, Ye.d)(Ne)] = Me, Ce(Pe, Ne, ee, Me)
+       uk(null !== (dk = null === (Sk = Rk.LC[Rk.yN][jk]) || void 0 === Sk ? void 0 : Sk.overlayColour) && void 0 !== dk ? dk : null);
+       const Pk = Hk.l.subscribe(`entityScale|${jk}`, (rk => {
+         Bj[(0, wk.e)(jk)] = rk, mk(Rk, jk, kk, rk)
```

#### 958. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8229-L8230` → after: `L8023-L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8023-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8023-L8024) · [Before (L8229-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8229-L8230)

```diff
-         const ye = (0, qN.c)(Ne),
-           te = ee.pW.getState((0, Ye.d)(Pe), ye.meshMetadata.type);
+         const Qk = (0, Qj.e)(jk),
+           Tk = kk.jH.getState((0, wk.e)(Rk), Qk.meshMetadata.type);
```

#### 959. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8233` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8027) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8233)

```diff
-           eC: le
+           Q_: ck
```

#### 960. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8238` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8032) · [Before (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8238)

```diff
-         } = hP(Me, Ne), Qe = ee.yR.YC, xe = (0, Ye.d)(Pe);
+         } = DR(rk, jk), Uk = kk.JA.T_, Ak = (0, wk.e)(Rk);
```

#### 961. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8241` → after: `L8035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8035) · [Before (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8241)

```diff
-           const ee = Qe.WU(le, 0).scale;
+           const kk = Uk.JN(ck, 0).scale;
```

#### 962. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8244-L8246` → after: `L8038-L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8038-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8038-L8040) · [Before (L8244-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8244-L8246)

```diff
-         const Le = Me * (null !== (qe = ye.modelScale) && void 0 !== qe ? qe : 1);
-         ee.pW.getState(xe, "animator").setNodeOwnScale(0, Re[0] * Le, Re[1] * Le, Re[2] * Le);
-         const me = ee.pW.getState(xe, ee.pW.names.sR);
+         const Ek = rk * (null !== (Yk = Qk.modelScale) && void 0 !== Yk ? Yk : 1);
+         kk.jH.getState(Ak, "animator").setNodeOwnScale(0, Ck[0] * Ek, Ck[1] * Ek, Ck[2] * Ek);
+         const Gk = kk.jH.getState(Ak, kk.jH.names.VA);
```

#### 963. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8249-L8250` → after: `L8043-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8043-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8043-L8044) · [Before (L8249-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8249-L8250)

```diff
-       const fe = Je.l.subscribe(`lifeformDisposed|${Ne}`, (() => {
-         Je.l.unsubscribe(Ee), Je.l.unsubscribe(Te), Je.l.unsubscribe(ge), Je.l.unsubscribe(Ge), Je.l.unsubscribe(Be), Je.l.unsubscribe(fe), Ne !== Pe.Ip && delete uN[Ne]
+       const hk = Hk.l.subscribe(`lifeformDisposed|${jk}`, (() => {
+         Hk.l.unsubscribe(vk), Hk.l.unsubscribe(fk), Hk.l.unsubscribe(Vk), Hk.l.unsubscribe(sk), Hk.l.unsubscribe(Pk), Hk.l.unsubscribe(hk), jk !== Rk.yN && delete bj[jk]
```

#### 964. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8252` → after: `L8046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8046) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8252)

```diff
-       Je.l.Dx(`lifeformSetupFinished|${Ne}`)
+       Hk.l.EA(`lifeformSetupFinished|${jk}`)
```

#### 965. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8261` → after: `L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8055) · [Before (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8261)

```diff
-       return null !== (Pe = null === (Ne = uN[(0, Ye.d)(ee)]) || void 0 === Ne || null === (Me = Ne.Helmet) || void 0 === Me ? void 0 : Me.itemName) && void 0 !== Pe ? Pe : null
+       return null !== (Rk = null === (jk = bj[(0, wk.e)(kk)]) || void 0 === jk || null === (rk = jk.Helmet) || void 0 === rk ? void 0 : rk.itemName) && void 0 !== Rk ? Rk : null
```

#### 966. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8268` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8062) · [Before (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8268)

```diff
-         te = (0, Ye.d)(ee);
+         Tk = (0, wk.e)(kk);
```

#### 967. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8276-L8278` → after: `L8070-L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8070-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8070-L8072) · [Before (L8276-L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8276-L8278)

```diff
-       const le = ye.pW.fte(te);
-       if (null === (null !== (qe = null === le || void 0 === le ? void 0 : le.eC) && void 0 !== qe ? qe : null) || !QN) return;
-       const se = (0, Le.d)().getLifeformType(te),
+       const ck = Qk.jH.gTk(Tk);
+       if (null === (null !== (Yk = null === ck || void 0 === ck ? void 0 : ck.Q_) && void 0 !== Yk ? Yk : null) || !Aj) return;
+       const yk = (0, Ek.c)().getLifeformType(Tk),
```

#### 968. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8280-L8282` → after: `L8074-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8074-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8074-L8076) · [Before (L8280-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8280-L8282)

```diff
-       if (!(Qe instanceof AP.e)) return;
-       const xe = Ne ? HP.j[Ne] : void 0;
-       if (xe) Qe.updatePlayerArmour(te, Pe, null, null, null), (0, me.g)(te, Pe, xe) && (0, he.d)(ye, te);
+       if (!(Uk instanceof XR.d)) return;
+       const Ak = jk ? BR.p[jk] : void 0;
+       if (Ak) Uk.updatePlayerArmour(Tk, Rk, null, null, null), (0, Gk.d)(Tk, Rk, Ak) && (0, Lk.f)(Qk, Tk);
```

#### 969. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8284-L8286` → after: `L8078-L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8078-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8078-L8080) · [Before (L8284-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8284-L8286)

```diff
-         (0, me.g)(te, Pe, null);
-         const ee = Ne ? (0, HP.h)(Ne) : null,
-           qe = Ne ? (0, XP.g)(Ne) : null;
+         (0, Gk.d)(Tk, Rk, null);
+         const kk = jk ? (0, BR.l)(jk) : null,
+           Yk = jk ? (0, IR.f)(jk) : null;
```

#### 970. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8288` → after: `L8082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8082) · [Before (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8288)

```diff
-       }(0, me.j)(te)
+       }(0, Gk.e)(Tk)
```

#### 971. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8292` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8086) · [Before (L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8292)

```diff
-       return "Player" === ee || "Player" === (0, qN.c)(ee).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === kk || "Player" === (0, Qj.e)(kk).meshMetadata.lifeformTypeForModelOverride
```

#### 972. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8295` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8089) · [Before (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8295)

```diff
-         Ip: ee
+         yN: kk
```

#### 973. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8301` → after: `L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8095) · [Before (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8301)

```diff
-   45047: (ee, Pe, Ne) => {
+   45222: (kk, Rk, jk) => {
```

#### 974. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8303` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8097) · [Before (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8303)

```diff
-       c: () => se
+       d: () => yk
```

#### 975. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8305-L8309` → after: `L8099-L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8099-L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8099-L8103) · [Before (L8305-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8305-L8309)

```diff
-     var Me = Ne(43520),
-       qe = Ne(3377),
-       ye = Ne(44895),
-       Ye = Ne(43529),
-       te = Ne(45049);
+     var rk = jk(43684),
+       Yk = jk(3354),
+       Qk = jk(45054),
+       wk = jk(43688),
+       Tk = jk(45224);
```

#### 976. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8323` → after: `L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8117) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8323)

```diff
-           if (void 0 !== Ne[le.name]) le.uqe("aAtlasIdx1", 1), le.uqe("aArmourTint", 4), le.uqe("aEnchantmentColour", 3), le.uqe("aEnchantmentSpeed", 1), le.Rqe.aAtlasIdx1 = 0, le.Rqe.aArmourTint = new Me.g(1, 1, 1, 0), le.Rqe.aEnchantmentColour = new Me.d(0, 0, 0), le.Rqe.aEncha … [truncated]
+           if (void 0 !== jk[ck.name]) ck.ZYk("aAtlasIdx1", 1), ck.ZYk("aArmourTint", 4), ck.ZYk("aEnchantmentColour", 3), ck.ZYk("aEnchantmentSpeed", 1), ck.pYk.aAtlasIdx1 = 0, ck.pYk.aArmourTint = new rk.h(1, 1, 1, 0), ck.pYk.aEnchantmentColour = new rk.d(0, 0, 0), ck.pYk.aEncha … [truncated]
```

#### 977. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8325-L8327` → after: `L8119-L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8119-L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8119-L8121) · [Before (L8325-L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8325-L8327)

```diff
-             const ee = (0, te.h)(qe.length);
-             for (let Pe = 1; Pe <= ee; Pe++) le.uqe((0, te.e)(Pe), 4);
-             for (let Pe = 1; Pe <= ee; Pe++) le.Rqe[(0, te.e)(Pe)] = Ye.l.FromArray(qe, 4 * (Pe - 1))
+             const kk = (0, Tk.j)(Yk.length);
+             for (let Rk = 1; Rk <= kk; Rk++) ck.ZYk((0, Tk.f)(Rk), 4);
+             for (let Rk = 1; Rk <= kk; Rk++) ck.pYk[(0, Tk.f)(Rk)] = wk.l.FromArray(Yk, 4 * (Rk - 1))
```

#### 978. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8329` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8123) · [Before (L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8329)

```diff
-           le.uqe("aOpacity", 1), le.Rqe.aOpacity = 1, le.uqe("aLightLevels", 4), le.Rqe.aLightLevels = (0, ye.r)()
+           ck.ZYk("aOpacity", 1), ck.pYk.aOpacity = 1, ck.ZYk("aLightLevels", 4), ck.pYk.aLightLevels = (0, Qk.j)()
```

#### 979. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8333` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8127) · [Before (L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8333)

```diff
-         const Ne = (0, qe.g)().yR.YC;
+         const jk = (0, Yk.g)().JA.T_;
```

#### 980. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8338` → after: `L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8132) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8338)

```diff
-         (0, qe.g)().yR.YC.setGroupEnabled(ee, Pe, Ne)
+         (0, Yk.g)().JA.T_.setGroupEnabled(kk, Rk, jk)
```

#### 981. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8341-L8342` → after: `L8135-L8136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8135-L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8135-L8136) · [Before (L8341-L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8341-L8342)

```diff
-         const Ne = (0, qe.g)().yR.YC;
-         Ne.set(ee, "aOpacity", Pe), Ne.Y5(ee, "aOpacity", Pe)
+         const jk = (0, Yk.g)().JA.T_;
+         jk.set(kk, "aOpacity", Rk), jk.K8(kk, "aOpacity", Rk)
```

#### 982. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8345-L8346` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8139-L8140) · [Before (L8345-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8345-L8346)

```diff
-         const Ne = (0, qe.g)().yR.YC;
-         Ne.set(ee, "aLightLevels", Pe), Ne.Y5(ee, "aLightLevels", Pe)
+         const jk = (0, Yk.g)().JA.T_;
+         jk.set(kk, "aLightLevels", Rk), jk.K8(kk, "aLightLevels", Rk)
```

#### 983. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8349` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8143) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8349)

```diff
-         const Ne = (0, qe.g)().yR.YC;
+         const jk = (0, Yk.g)().JA.T_;
```

#### 984. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8356` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8150) · [Before (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8356)

```diff
-           this.playerAtlasVec4s[ee][qe - 1][ye] = Pe[Me], Ne.setGroup(ee, "notArmour", `aAtlasIdx${qe}`, this.playerAtlasVec4s[ee][qe - 1])
+           this.playerAtlasVec4s[kk][Yk - 1][Qk] = Rk[rk], jk.setGroup(kk, "notArmour", `aAtlasIdx${Yk}`, this.playerAtlasVec4s[kk][Yk - 1])
```

#### 985. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8361` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8155) · [Before (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8361)

```diff
-   45036: (ee, Pe, Ne) => {
+   45211: (kk, Rk, jk) => {
```

#### 986. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8363` → after: `L8157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8157) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8363)

```diff
-       e: () => Xe
+       d: () => Bk
```

#### 987. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8365` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8159) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8365)

```diff
-     var Me = Ne(468),
+     var rk = jk(484),
```

#### 988. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8367-L8378` → after: `L8161-L8172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8161-L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8161-L8172) · [Before (L8367-L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8367-L8378)

```diff
-       ye = Ne(6232),
-       Ye = Ne(45045),
-       te = Ne(3302),
-       le = Ne(45047),
-       se = Ne(3377),
-       Qe = Ne(459),
-       xe = Ne(45060),
-       Re = Ne(4578),
-       Le = Ne(44657),
-       me = Ne(45004),
-       he = Ne(45053),
-       ue = Ne(45056);
+       Qk = jk(6207),
+       wk = jk(45214),
+       Tk = jk(3284),
+       ck = jk(45222),
+       yk = jk(3354),
+       Uk = jk(472),
+       Ak = jk(45238),
+       Ck = jk(4602),
+       Ek = jk(44816),
+       Gk = jk(45182),
+       Lk = jk(45231),
+       Dk = jk(45235);
```

#### 989. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8380` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8174) · [Before (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8380)

```diff
-     class Xe extends le.c {
+     class Bk extends ck.d {
```

#### 990. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8388` → after: `L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8182) · [Before (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8388)

```diff
-           const Pe = null === ee || qe ? null : (0, se.g)().pW.fte(ee);
+           const Rk = null === kk || Yk ? null : (0, yk.g)().jH.gTk(kk);
```

#### 991. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8390` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8184) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8390)

```diff
-           if (Pe) Pe.walk = (0, ue.e)(null !== (ye = Me) && void 0 !== ye ? ye : (0, Re.b)("walk"));
+           if (Rk) Rk.walk = (0, Dk.b)(null !== (Qk = rk) && void 0 !== Qk ? Qk : (0, Ck.c)("walk"));
```

#### 992. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8393-L8395` → after: `L8187-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8187-L8189) · [Before (L8393-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8393-L8395)

```diff
-         Me ??= (0, Re.b)(Ne);
-         const Ye = (0, te.j)(Ne, Me);
-         if (!Ye) return void console.error(`Error: ${Me} not a valid cosmetic of type ${Ne}`);
+         rk ??= (0, Ck.c)(jk);
+         const wk = (0, Tk.l)(jk, rk);
+         if (!wk) return void console.error(`Error: ${rk} not a valid cosmetic of type ${jk}`);
```

#### 993. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8398` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8192) · [Before (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8398)

```diff
-         const he = xe.c.indexOf(Ne);
+         const Lk = Ak.e.indexOf(jk);
```

#### 994. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8401` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8195) · [Before (L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8401)

```diff
-           const ee = null !== (He = Ye.atlasIdx) && void 0 !== He ? He : (0, te.j)(Ne, `${Ne}_none`).atlasIdx;
+           const kk = null !== (bk = wk.atlasIdx) && void 0 !== bk ? bk : (0, Tk.l)(jk, `${jk}_none`).atlasIdx;
```

#### 995. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8408` → after: `L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8202) · [Before (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8408)

```diff
-             pW: Pe
+             jH: Rk
```

#### 996. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8413` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8207) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8413)

```diff
-           const Pe = (0, Le.l)(ee, Ne, Ye);
+           const Rk = (0, Ek.f)(kk, jk, wk);
```

#### 997. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8416` → after: `L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8210) · [Before (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8416)

```diff
-         Qe && !qe && (0, me.d)(le, ee)
+         Uk && !Yk && (0, Gk.f)(ck, kk)
```

#### 998. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8422-L8423` → after: `L8216-L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8216-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8216-L8217) · [Before (L8422-L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8422-L8423)

```diff
-           xe = le.pW.fte(ee);
-         if (!xe) return void console.error(`Error: ${ee} not ready for updatePlayerArmour, ${xe}`);
+           Ak = ck.jH.gTk(kk);
+         if (!Ak) return void console.error(`Error: ${kk} not ready for updatePlayerArmour, ${Ak}`);
```

#### 999. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8425` → after: `L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8219) · [Before (L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8425)

```diff
-           Le = le.yR.YC,
+           Ek = ck.JA.T_,
```

#### 1000. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8427` → after: `L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8221) · [Before (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8427)

```diff
-             eC: me
+             Q_: Gk
```

#### 1001. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8433-L8434` → after: `L8227-L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8227-L8228) · [Before (L8433-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8433-L8434)

```diff
-             Le.setNode(me, ee, "aAtlasIdx1", ye.d[Ne]);
-             const Pe = (0, he.c)(qe);
+             Ek.setNode(Gk, kk, "aAtlasIdx1", Qk.f[jk]);
+             const Rk = (0, Lk.e)(Yk);
```

#### 1002. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8436` → after: `L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8230) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8436)

```diff
-             const te = null !== (ue = Ye.m[qe]) && void 0 !== ue ? ue : Ye.m.None;
+             const Tk = null !== (Dk = wk.o[Yk]) && void 0 !== Dk ? Dk : wk.o.None;
```

#### 1003. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8438` → after: `L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8232) · [Before (L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8438)

```diff
-             const le = null !== (He = Qe.kb[qe]) && void 0 !== He ? He : Qe.kb.None;
+             const ck = null !== (bk = Uk.nb[Yk]) && void 0 !== bk ? bk : Uk.nb.None;
```

#### 1004. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8447` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8241) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8447)

```diff
-             pW: Me
+             jH: rk
```

#### 1005. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8449-L8451` → after: `L8243-L8245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8243-L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8243-L8245) · [Before (L8449-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8449-L8451)

```diff
-           ye = ee === Ne.Ip ? Me.yI(ee).mI : Me.oV(ee),
-           Ye = ee === Ne.Ip ? qe().ZERO : Ne.Gm,
-           te = Ne.yR.YC;
+           Qk = kk === jk.yN ? rk.o_(kk).N_ : rk.kS(kk),
+           wk = kk === jk.yN ? Yk().ZERO : jk.oG,
+           Tk = jk.JA.T_;
```

#### 1006. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8456` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8250) · [Before (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8456)

```diff
-           ye = ee.WU(Pe, 0);
+           Qk = kk.JN(Rk, 0);
```

#### 1007. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8484` → after: `L8278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8278) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8484)

```diff
-   45084: (ee, Pe, Ne) => {
+   45252: (kk, Rk, jk) => {
```

#### 1008. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8486` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8280) · [Before (L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8486)

```diff
-       c: () => hY
+       e: () => Ew
```

#### 1009. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8488-L8492` → after: `L8282-L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8282-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8282-L8286) · [Before (L8488-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8488-L8492)

```diff
-     var Me = Ne(45419),
-       qe = Ne(45424),
-       ye = Ne(38488),
-       Ye = Ne(44652),
-       te = Ne(468),
+     var rk = jk(45574),
+       Yk = jk(45576),
+       Qk = jk(38696),
+       wk = jk(44814),
+       Tk = jk(484),
```

#### 1010. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8494-L8500` → after: `L8288-L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8288-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8288-L8294) · [Before (L8494-L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8494-L8500)

```diff
-       se = Ne(45087),
-       Qe = Ne(44637),
-       xe = Ne(3362);
-     var Re = Ne(3377),
-       Le = (Ne(45010), Ne(3472)),
-       me = Ne(43520),
-       he = Ne(43529);
+       yk = jk(45258),
+       Uk = jk(44798),
+       Ak = jk(3334);
+     var Ck = jk(3354),
+       Ek = (jk(45191), jk(3454)),
+       Gk = jk(43684),
+       Lk = jk(43688);
```

#### 1011. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8503-L8518` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8297) · [Before (L8503-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8503-L8518)

```diff
-     const Xe = [60, 0, 1, 64, 59, "a", 9, 244, "e", "f", 161, 8, 255, "length", 2, "d", 4, "undefined", void 0, 120, 3, 209, 63, 6, "fromCodePoint", 7, 12, "push", 54, "b", 240, 238, 91, 5, 8191, 88, 13, 14, 109, "c", 135, 93, 127, 128, !0, !1, "g", 221, 185, 105, 169, 229, 46, 2 … [truncated]
- 
-     function de(...ee) {
-       return ee[Xe[13]] = Xe[2], typeof ue[ee[Xe[1]]] === Xe[17] ? ue[ee[Xe[1]]] = function(...ee) {
-         for (Se(ee[Xe[13]] = Xe[2], ee[Xe[5]] = '^=>&@5)?A"1|b:MquWl;,4B*/g!mvR]<`{r8kQa9w6CHp.(h%djJ$VDe32OEYxUyN[zIPTso_XF+tfic7S#LZGK0~}n', ee[Xe[0]] = "" + (ee[Xe[1]] || ""), ee[-Xe[4]] = ee[Xe[0]].length, ee[Xe[10]] = [], ee[Xe[8]] = Xe[1], ee[Xe[9]] = Xe[1], ee[-Xe[7]] = -X … [truncated]
-           if (ee[Xe[6]] = ee[Xe[5]].indexOf(ee[Xe[0]][ee[-Xe[3]]]), ee[Xe[6]] !== -Xe[2])
-             if (ee[-Xe[7]] < Xe[1]) ee[-Xe[7]] = ee[Xe[6]];
-             else {
-               Se(ee[-Xe[7]] += ee[Xe[6]] * Xe[32], ee[Xe[8]] |= ee[-Xe[7]] << ee[Xe[9]], ee[Xe[9]] += (ee[-Xe[7]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
-               do {
-                 Se(ee[Xe[10]].push(ee[Xe[8]] & Xe[12]), ee[Xe[8]] >>= Xe[11], ee[Xe[9]] -= Xe[11])
-               } while (ee[Xe[9]] > Xe[25]);
-               ee[-Xe[7]] = -Xe[2]
-             } return ee[-Xe[7]] > -Xe[2] && ee[Xe[10]].push((ee[Xe[8]] | ee[-Xe[7]] << ee[Xe[9]]) & Xe[12]), Ve(ee[Xe[10]])
-       }(He[ee[Xe[1]]]) : ue[ee[Xe[1]]]
-     }
+     const Bk = [1, 2, 0, 8, "c", 9, "g", 212, 47, 138, 255, "length", 3, 24, "e", "undefined", void 0, 241, 224, 4, 63, 6, "fromCodePoint", 7, 12, "push", 222, 81, "a", 246, !1, 5, 71, 213, !0, 142, 91, 248, 8191, 88, 13, 14, "d", 120, 39, "f", 235, 161, 244, "k", 10, 239, "b", 2 … [truncated]
```

#### 1012. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8521` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8300) · [Before (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8521)

```diff
-       return ee[Xe[13]] = Xe[2], typeof Iy !== Xe[17] && Iy ? (new Iy).decode(new iy(ee[Xe[1]])) : typeof Oy !== Xe[17] && Oy ? Oy.from(ee[Xe[1]]).toString("utf-8") : by(ee[Xe[1]])
+       return kk[Bk[11]] = Bk[0], typeof PQ !== Bk[15] && PQ ? (new PQ).decode(new mQ(kk[Bk[2]])) : typeof hQ !== Bk[15] && hQ ? hQ.from(kk[Bk[2]]).toString("utf-8") : WQ(kk[Bk[2]])
```

#### 1013. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8529-L8559` → after: `L8308-L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8308-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8308-L8338) · [Before (L8529-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8529-L8559)

```diff
-     Se(ue = {}, He = ["D&,f.f^", "Tv;Rj#MADNq&8>", '3"NXoeibZ;|]_E)a/[}J:', "*!Jfqt_lcV{", "&2<d7kqTO,UgCQW,_%>_AYqS0:qP2udmIJ<vtF+:z;$<_oURlRTFJ+^", ')`J`rx0RKO;c5x&l=Dx1adL?lb|%osdm>8u{PFbAE,>QS/"aAlgJmL{yQ:', 'pQ`dXY}6k25"_&`CHF=maxh2[yF=zgp!DM$1RE"=', "6*:e~hp/dY^{hs&Q>qjAH+a … [truncated]
-       Se(ee[Xe[13]] = Xe[1], ee[Xe[5]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], ee[Xe[2]] = Xe[18], ee[Xe[14]] = []);
-       try {
-         Se(ee[Xe[2]] = Object, ee[Xe[14]][Xe[27]]("".__proto__.constructor.name))
-       } catch (He) {}
-       ee: for (ee[Xe[15]] = Xe[1]; ee[Xe[15]] < ee[Xe[5]][Xe[13]]; ee[Xe[15]]++) try {
-         for (ee[Xe[2]] = ee[Xe[5]][ee[Xe[15]]](), ee[Xe[16]] = Xe[1]; ee[Xe[16]] < ee[Xe[14]][Xe[13]]; ee[Xe[16]]++)
-           if (typeof ee[Xe[2]][ee[Xe[14]][ee[Xe[16]]]] === Xe[17]) continue ee;
- ... (15 more removed lines; see GitHub link above)
+     lk(Dk = {}, bk = ["fL+Sl=Csequm#RMJ^(=?a2<1ZbBBAHCXV$", ">L2u>xLq[BV.zC7XY?dI6VCSSdbc?lzk]z$e,~~vc~B%:sC", "4]a*$R{v|WDd:*#RP((?8{717Lhnt=5D*Gxm;~jN_BR+P1X7", '.G}2[22v|,M4yKyXy"R.Au%kwO+.Q', "_`<.M`W2qbFxm/8G5eLk@rHq7`EM1=b", 'R"+DV@jQ', 'M&|I|"+7yjHcoW0vT`WGnY=bGnz|:cBqW(13 … [truncated]
+         lk(kk[Bk[11]] = Bk[2], kk[Bk[13]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], kk[Bk[0]] = Bk[16], kk[Bk[4]] = []);
+         try {
+           lk(kk[Bk[0]] = Object, kk[Bk[4]][Bk[25]]("".__proto__.constructor.name))
+         } catch (bk) {}
+         kk: for (kk[Bk[12]] = Bk[2]; kk[Bk[12]] < kk[Bk[13]][Bk[11]]; kk[Bk[12]]++) try {
+           for (kk[Bk[0]] = kk[Bk[13]][kk[Bk[12]]](), kk[Bk[14]] = Bk[2]; kk[Bk[14]] < kk[Bk[4]][Bk[11]]; kk[Bk[14]]++)
+             if (typeof kk[Bk[0]][kk[Bk[4]][kk[Bk[14]]]] === Bk[15]) continue kk;
+ ... (15 more added lines; see GitHub link above)
```

#### 1014. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8561` → after: `L8340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8340) · [Before (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8561)

```diff
-                 Se(ee[Xe[25]] += ee[Xe[6]] * Xe[32], ee[Xe[33]] |= ee[Xe[25]] << ee[Xe[23]], ee[Xe[23]] += (ee[Xe[25]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
+                 lk(kk[Bk[6]] += kk[Bk[5]] * Bk[36], kk[-Bk[7]] |= kk[Bk[6]] << kk[Bk[8]], kk[Bk[8]] += (kk[Bk[6]] & Bk[38]) > Bk[39] ? Bk[40] : Bk[41]);
```

#### 1015. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8563-L8567` → after: `L8342-L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8342-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8342-L8366) · [Before (L8563-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8563-L8567)

```diff
-                   Se(ee[Xe[16]].push(ee[Xe[33]] & Xe[12]), ee[Xe[33]] >>= Xe[11], ee[Xe[23]] -= Xe[11])
-                 } while (ee[Xe[23]] > Xe[25]);
-                 ee[Xe[25]] = -Xe[2]
-               } return ee[Xe[25]] > -Xe[2] && ee[Xe[16]].push((ee[Xe[33]] | ee[Xe[25]] << ee[Xe[23]]) & Xe[12]), Ve(ee[Xe[16]])
-         }
+                   lk(kk[-Bk[9]].push(kk[-Bk[7]] & Bk[10]), kk[-Bk[7]] >>= Bk[3], kk[Bk[8]] -= Bk[3])
+                 } while (kk[Bk[8]] > Bk[23]);
+                 kk[Bk[6]] = -Bk[0]
+               } return kk[Bk[6]] > -Bk[0] && kk[-Bk[9]].push((kk[-Bk[7]] | kk[Bk[6]] << kk[Bk[8]]) & Bk[10]), Ik(kk[-Bk[9]])
+         }(bk[kk[Bk[2]]]) : Dk[kk[Bk[2]]]
+       }(Bk[43]) in dk && function(...kk) {
+         lk(kk[Bk[11]] = Bk[2], kk[Bk[33]] = function(...Rk) {
+           return lk(Rk[Bk[11]] = Bk[12], Rk[Bk[28]] = {}), Rk[Bk[1]].length !== Rk[Bk[2]].length + Rk[Bk[0]].length ? Bk[30] : kk[Bk[29]](Rk[Bk[2]], Rk[Bk[0]], Rk[Bk[1]], Bk[2], Bk[2], Bk[2], Rk[Bk[28]])
+         }, kk[Bk[29]] = function(...Rk) {
+           return lk(Rk[Bk[11]] = Bk[23], Rk[-Bk[32]] = Bk[30]), Rk[Bk[31]] >= Rk[Bk[1]].length ? Bk[34] : Rk[Bk[21]]["" + Rk[Bk[12]] + Rk[Bk[19]] + Rk[Bk[31]]] !== Bk[16] ? Rk[Bk[21]]["" + Rk[Bk[12]] + Rk[Bk[19]] + Rk[Bk[31]]] : (Rk[Bk[1]][Rk[Bk[31]]] === Rk[Bk[2]][Rk[Bk[12]]] && … [truncated]
+         }, console.log(kk[Bk[33]]))
+       }(), (() => {
+         if (Bk[34]) {
+           function kk(...kk) {
+             for (lk(kk[Bk[11]] = Bk[0], kk[Bk[28]] = '`7,)#=]5!38kDP92u<*f|^{MsglmvAbhK"O$;&dnea@WBw:_U1EjVRY}/TN0y~zLFHtx6(pioXc%C.>SGJ?4+IQr[Zq', kk[-Bk[35]] = "" + (kk[Bk[2]] || ""), kk[Bk[4]] = kk[-Bk[35]].length, kk[Bk[42]] = [], kk[Bk[14]] = Bk[2], kk[Bk[37]] = Bk[2], kk[Bk … [truncated]
+               if (kk[Bk[5]] = kk[Bk[28]].indexOf(kk[-Bk[35]][kk[Bk[19]]]), kk[Bk[5]] !== -Bk[0])
+ ... (9 more added lines; see GitHub link above)
```

#### 1016. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8569-L8571` → after: `L8368-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8368-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8368-L8370) · [Before (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8569-L8571)

```diff
-         function Pe(...Pe) {
-           return Pe[Xe[13]] = Xe[2], typeof ue[Pe[Xe[1]]] === Xe[17] ? ue[Pe[Xe[1]]] = ee(He[Pe[Xe[1]]]) : ue[Pe[Xe[1]]]
-         }
+           function Rk(...Rk) {
+             return Rk[Bk[11]] = Bk[0], typeof Dk[Rk[Bk[2]]] === Bk[15] ? Dk[Rk[Bk[2]]] = kk(bk[Rk[Bk[2]]]) : Dk[Rk[Bk[2]]]
+           }
```

#### 1017. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8575-L8587` → after: `L8373-L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8373-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8373-L8383) · [Before (L8575-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8575-L8587)

```diff
-             return ee[Xe[13]] = Xe[2], typeof ue[ee[Xe[1]]] === Xe[17] ? ue[ee[Xe[1]]] = function(ee) {
-               var Pe, Ne, Me, qe, ye, Ye, te;
-               for (Se(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Xe[1], ye = Xe[1], Ye = -Xe[2]), te = Xe[1]; te < Ne; te++) {
-                 var le = 'y#;qjfLS5VtHozYXDegZW"mcJO@nP:K7xF.?~N{h,2&k4w1[<slvA3!9_M(TaR0=$}dr>p*QB%6+)8uE/]`^UCGI|bi'.indexOf(Pe[te]);
-                 if (le !== -Xe[2])
-                   if (Ye < Xe[1]) Ye = le;
-                   else {
-                     Se(Ye += le * Xe[32], qe |= Ye << ye, ye += (Ye & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
-                     do {
-                       Se(Me.push(qe & Xe[12]), qe >>= Xe[11], ye -= Xe[11])
-                     } while (ye > Xe[25]);
-                     Ye = -Xe[2]
-                   }
+             kk[Bk[11]] = Bk[2];
+             const Rk = require("big-integer");
+             lk(kk[-Bk[43]] = class {
+               static randomPrime(...kk) {
+                 kk[Bk[11]] = Bk[0];
+                 const jk = Rk.one.shiftLeft(kk[Bk[2]] - Bk[0]),
+                   rk = Rk.one.shiftLeft(kk[Bk[2]]).prev();
+                 for (; Bk[34];) {
+                   let kk = Rk.randBetween(jk, rk);
+                   if (kk.isProbablePrime(256)) return kk
+                 }
```

#### 1018. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8589-L8590` → after: `L8385-L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8385-L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8385-L8420) · [Before (L8589-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8589-L8590)

```diff
-               return Ye > -Xe[2] && Me.push((qe | Ye << ye) & Xe[12]), Ve(Me)
-             }(He[ee[Xe[1]]]) : ue[ee[Xe[1]]]
+               static generate(...kk) {
+                 kk[Bk[11]] = Bk[0];
+                 const jk = Rk(65537);
+                 let rk, Yk;
+                 kk[Bk[0]] = Bk[16];
+                 do {
+                   lk(rk = this.randomPrime(kk[Bk[2]] / Bk[1]), Yk = this.randomPrime(kk[Bk[2]] / Bk[1]), kk[Bk[0]] = Rk.lcm(rk.prev(), Yk.prev()))
+                 } while (Rk.gcd(jk, kk[Bk[0]]).notEquals(Bk[0]) || rk.minus(Yk).abs().shiftRight(kk[Bk[2]] / Bk[1] - 100).isZero());
+                 return {
+                   e: jk,
+                   n: rk.multiply(Yk),
+                   d: jk.modInv(kk[Bk[0]])
+                 }
+               }
+               static encrypt(...kk) {
+                 return kk[Bk[11]] = Bk[12], Rk(kk[Bk[2]]).modPow(kk[Bk[1]], kk[Bk[0]])
+ ... (20 more added lines; see GitHub link above)
```

#### 1019. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8592-L8609` → after: `L8422-L8458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8422-L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8422-L8458) · [Before (L8592-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8592-L8609)

```diff
-           ee[Xe[13]] = Xe[1], Se(ee[Xe[38]] = Pe(100) + Pe(101) + Pe(102) + Pe(103), ee[Xe[2]] = Pe(104) + Pe(Xe[49]) + Pe(106) + Pe(107) + Pe(108) + Pe(Xe[38]) + "?", ee[Xe[39]] = Pe(110) + Pe(111) + Pe(112) + Pe(113) + Pe(114), ee[Xe[38]].match(ee[Xe[2]] + ee[Xe[39]]))
-         }
-         de(99) + "3" in Fe && Ne();
-         let Me = Xe[45];
-         Se(setInterval((() => {
-           if (!Me && (0, Re[Xe[46]])()) {
-             function ee(...ee) {
-               for (Se(ee[Xe[13]] = Xe[2], ee[Xe[5]] = 'xBShXbsNOclfDPKw$H4yvU2@|o/]rARt6*W!Jup~>?MTnIL%0;C`}jZq[#(G)7_da="gE<.z,5:Ym318+kVi&Q^9{eF', ee[Xe[29]] = "" + (ee[Xe[1]] || ""), ee[-Xe[40]] = ee[Xe[29]].length, ee[Xe[15]] = [], ee[Xe[33]] = Xe[1], ee[Xe[41]] = Xe[1], ee[X … [truncated]
-                 if (ee[Xe[6]] = ee[Xe[5]].indexOf(ee[Xe[29]][ee[-Xe[32]]]), ee[Xe[6]] !== -Xe[2])
-                   if (ee[Xe[25]] < Xe[1]) ee[Xe[25]] = ee[Xe[6]];
-                   else {
-                     Se(ee[Xe[25]] += ee[Xe[6]] * Xe[32], ee[Xe[33]] |= ee[Xe[25]] << ee[Xe[41]], ee[Xe[41]] += (ee[Xe[25]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
-                     do {
-                       Se(ee[Xe[15]].push(ee[Xe[33]] & Xe[12]), ee[Xe[33]] >>= Xe[11], ee[Xe[41]] -= Xe[11])
-                     } while (ee[Xe[41]] > Xe[25]);
-                     ee[Xe[25]] = -Xe[2]
- ... (2 more removed lines; see GitHub link above)
+           Rk(121) in dk && jk();
+           let rk = Bk[30];
+           lk(setInterval(((...kk) => {
+             if (kk[Bk[11]] = Bk[2], function(...kk) {
+                 return kk[Bk[11]] = Bk[0], typeof Dk[kk[Bk[2]]] === Bk[15] ? Dk[kk[Bk[2]]] = function(...kk) {
+                   for (lk(kk[Bk[11]] = Bk[0], kk[Bk[28]] = '9BAXoetqiFCu>@Nr_7*GTKHf$Ws`/1?0k#D"VgJ}yRO^lYd+3;m{%U52!&[~Ib<P)4Ez|(:pj]S6.n=hLaQwvxcZ8M,', kk[Bk[44]] = "" + (kk[Bk[2]] || ""), kk[-Bk[36]] = kk[Bk[44]].length, kk[Bk[19]] = [], kk[Bk[35]] = Bk[2], kk[Bk[45]] = Bk[2], … [truncated]
+                     if (kk[Bk[5]] = kk[Bk[28]].indexOf(kk[Bk[44]][kk[Bk[3]]]), kk[Bk[5]] !== -Bk[0])
+                       if (kk[Bk[23]] < Bk[2]) kk[Bk[23]] = kk[Bk[5]];
+                       else {
+                         lk(kk[Bk[23]] += kk[Bk[5]] * Bk[36], kk[Bk[35]] |= kk[Bk[23]] << kk[Bk[45]], kk[Bk[45]] += (kk[Bk[23]] & Bk[38]) > Bk[39] ? Bk[40] : Bk[41]);
+                         do {
+                           lk(kk[Bk[19]].push(kk[Bk[35]] & Bk[10]), kk[Bk[35]] >>= Bk[3], kk[Bk[45]] -= Bk[3])
+                         } while (kk[Bk[45]] > Bk[23]);
+                         kk[Bk[23]] = -Bk[0]
+                       } return kk[Bk[23]] > -Bk[0] && kk[Bk[19]].push((kk[Bk[35]] | kk[Bk[23]] << kk[Bk[45]]) & Bk[10]), Ik(kk[Bk[19]])
+                 }(bk[kk[Bk[2]]]) : Dk[kk[Bk[2]]]
+ ... (21 more added lines; see GitHub link above)
```

#### 1020. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8611-L8645` → after: `L8460-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8460-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8460-L8462) · [Before (L8611-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8611-L8645)

```diff
-             function Pe(...Pe) {
-               return Pe[Xe[13]] = Xe[2], typeof ue[Pe[Xe[1]]] === Xe[17] ? ue[Pe[Xe[1]]] = ee(He[Pe[Xe[1]]]) : ue[Pe[Xe[1]]]
-             }
-             let Ne = {
-               [Pe(115) + "kq"]: Pe(116) + Pe(117),
-               [Pe(118) + Pe(119) + "jc"]: Pe(Xe[19]) + "sr",
-               [Pe(121)]: Pe(122) + Pe(123),
-               [Pe(124)]: Pe(125),
-               [Pe(126)]: Pe(Xe[42]),
-               [Pe(Xe[43]) + Pe(129) + "7m"]: "cm",
-               [Pe(130) + Pe(131)]: Pe(132),
-               [Pe(133) + Pe(134)]: Pe(Xe[40]) + "th",
-               [Pe(136)]: Pe(137),
-               [Pe(138) + Pe(139)]: Pe(140) + Pe(141)
-             };
-             Se(Me = Xe[44], (0, xe[Pe(142)])(Le.dc, Ne))
- ... (19 more removed lines; see GitHub link above)
+               function jk(...kk) {
+                 return kk[Bk[11]] = Bk[0], typeof Dk[kk[Bk[2]]] === Bk[15] ? Dk[kk[Bk[2]]] = Rk(bk[kk[Bk[2]]]) : Dk[kk[Bk[2]]]
+               }
```

#### 1021. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8647-L8648` → after: `L8464-L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8464-L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8464-L8484) · [Before (L8647-L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8647-L8648)

```diff
-         function Pe(...Pe) {
-           return Pe[Xe[13]] = Xe[2], typeof ue[Pe[Xe[1]]] === Xe[17] ? ue[Pe[Xe[1]]] = ee(He[Pe[Xe[1]]]) : ue[Pe[Xe[1]]]
+               function Yk(...kk) {
+                 kk[Bk[11]] = Bk[2]
+               }
+               jk(123) + "q" in dk && Yk();
+               let Qk = {
+                 [jk(Bk[83]) + "kq"]: jk(134) + jk(135),
+                 [jk(Bk[68]) + jk(Bk[84]) + "jc"]: jk(Bk[9]) + "sr",
+                 [jk(139)]: jk(140) + jk(Bk[58]),
+                 [jk(Bk[35])]: jk(143),
+                 [jk(Bk[63])]: jk(145),
+                 [jk(146) + jk(147) + "7m"]: "cm",
+                 [jk(148) + jk(149)]: jk(150),
+                 [jk(151) + jk(152)]: jk(153) + "th",
+                 [jk(154)]: jk(155),
+                 [jk(156) + jk(157)]: jk(158) + jk(159)
+               };
+ ... (5 more added lines; see GitHub link above)
```

#### 1022. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8650-L8656` → after: `L8486-L8491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8486-L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8486-L8491) · [Before (L8650-L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8650-L8656)

```diff
-         let Ne = Xe[45];
-         Se(setInterval((() => {
-           if (!Ne && (0, Re[Xe[46]])()) {
-             function ee(...ee) {
-               for (Se(ee[Xe[13]] = Xe[2], ee[-Xe[49]] = ',EeMXiAKctPgqNhfWmJ.YlyFno8TZR(a#4)b}5]Vj<zO|sI+9?u1kH`_BQ$@US*%D>3/26:x~wL;C[rp!{0v^=G"d&7', ee[Xe[14]] = "" + (ee[Xe[1]] || ""), ee[Xe[20]] = ee[Xe[14]].length, ee[-Xe[53]] = [], ee[-Xe[51]] = Xe[1], ee[Xe[52]] = Xe[1], e … [truncated]
-                 if (ee[Xe[6]] = ee[-Xe[49]].indexOf(ee[Xe[14]][ee[Xe[11]]]), ee[Xe[6]] !== -Xe[2])
-                   if (ee[Xe[50]] < Xe[1]) ee[Xe[50]] = ee[Xe[6]];
+       })(), (() => {
+         if ([][Bk[11]] = Bk[2], function(...kk) {
+             return kk[Bk[11]] = Bk[0], typeof Dk[kk[Bk[2]]] === Bk[15] ? Dk[kk[Bk[2]]] = function(...kk) {
+               for (lk(kk[Bk[11]] = Bk[0], kk[-Bk[74]] = '%CgVjnaoGrdKfplQUvW8Z5OB<04L"#sh?1|YXJN=Tw]ty9F!q@P$H(m`3+}67E[*/.x^A:MIu2ciD~S_)z;R>b&,ke{', kk[Bk[1]] = "" + (kk[Bk[2]] || ""), kk[-Bk[73]] = kk[Bk[1]].length, kk[Bk[76]] = [], kk[-Bk[75]] = Bk[2], kk[Bk[72]] = Bk[2], kk[ … [truncated]
+                 if (kk[Bk[54]] = kk[-Bk[74]].indexOf(kk[Bk[1]][kk[Bk[57]]]), kk[Bk[54]] !== -Bk[0])
+                   if (kk[Bk[6]] < Bk[2]) kk[Bk[6]] = kk[Bk[54]];
```

#### 1023. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8658` → after: `L8493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8493) · [Before (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8658)

```diff
-                     Se(ee[Xe[50]] += ee[Xe[6]] * Xe[32], ee[-Xe[51]] |= ee[Xe[50]] << ee[Xe[52]], ee[Xe[52]] += (ee[Xe[50]] & Xe[34]) > Xe[35] ? Xe[36] : Xe[37]);
+                     lk(kk[Bk[6]] += kk[Bk[54]] * Bk[36], kk[-Bk[75]] |= kk[Bk[6]] << kk[Bk[72]], kk[Bk[72]] += (kk[Bk[6]] & Bk[38]) > Bk[39] ? Bk[40] : Bk[41]);
```

#### 1024. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8660-L8664` → after: `L8495-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8495-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8495-L8520) · [Before (L8660-L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8660-L8664)

```diff
-                       Se(ee[-Xe[53]].push(ee[-Xe[51]] & Xe[12]), ee[-Xe[51]] >>= Xe[11], ee[Xe[52]] -= Xe[11])
-                     } while (ee[Xe[52]] > Xe[25]);
-                     ee[Xe[50]] = -Xe[2]
-                   } return ee[Xe[50]] > -Xe[2] && ee[-Xe[53]].push((ee[-Xe[51]] | ee[Xe[50]] << ee[Xe[52]]) & Xe[12]), Ve(ee[-Xe[53]])
-             }
+                       lk(kk[Bk[76]].push(kk[-Bk[75]] & Bk[10]), kk[-Bk[75]] >>= Bk[3], kk[Bk[72]] -= Bk[3])
+                     } while (kk[Bk[72]] > Bk[23]);
+                     kk[Bk[6]] = -Bk[0]
+                   } return kk[Bk[6]] > -Bk[0] && kk[Bk[76]].push((kk[-Bk[75]] | kk[Bk[6]] << kk[Bk[72]]) & Bk[10]), Ik(kk[Bk[76]])
+             }(bk[kk[Bk[2]]]) : Dk[kk[Bk[2]]]
+           }(Bk[60]) in dk && function(...kk) {
+             lk(kk[Bk[11]] = Bk[2], kk[Bk[4]] = function(...kk) {
+               for (lk(kk[Bk[11]] = Bk[0], kk[Bk[79]] = Bk[2], kk[Bk[78]] = {}, kk[Bk[4]] = Bk[2], kk[Bk[19]] = Bk[2], kk[Bk[14]] = Bk[2], kk[Bk[45]] = kk[Bk[2]].length), kk[Bk[77]] = Bk[2]; kk[Bk[77]] < kk[Bk[45]]; kk[Bk[77]]++) {
+                 for (lk(kk[Bk[78]] = {}, kk[Bk[4]] = Bk[2], kk[Bk[19]] = Bk[0]), kk[Bk[57]] = kk[Bk[77]] + Bk[0]; kk[Bk[57]] < kk[Bk[45]]; kk[Bk[57]]++) kk[Bk[2]][kk[Bk[77]]].x !== kk[Bk[2]][kk[Bk[57]]].x || kk[Bk[2]][kk[Bk[77]]].y !== kk[Bk[2]][kk[Bk[57]]].y ? (kk[Bk[2]][kk[Bk[7 … [truncated]
+                 lk(kk[Bk[4]] += kk[Bk[19]], kk[Bk[79]] = Math.max(kk[Bk[79]], kk[Bk[4]]))
+               }
+               return kk[Bk[79]]
+             }, console.log(kk[Bk[4]]))
+           }(), Bk[34]) {
+           function kk(...kk) {
+             for (lk(kk[Bk[11]] = Bk[0], kk[Bk[28]] = '#ZFOheu^s%vB~j.nw6{_p$&o[bWcQCxKg|A:yLdM9JU?Gzik;EfTDlRPV`2Y30!*8"=/4,1rISqXHm<5N7a(]}@t)+>', kk[Bk[52]] = "" + (kk[Bk[2]] || ""), kk[-Bk[80]] = kk[Bk[52]].length, kk[Bk[42]] = [], kk[Bk[31]] = Bk[2], kk[-Bk[64]] = Bk[2], kk[B … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 1025. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8666-L8680` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8522-L8523) · [Before (L8666-L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8666-L8680)

```diff
-             function Pe(Pe) {
-               return typeof ue[Pe] === Xe[17] ? ue[Pe] = ee(He[Pe]) : ue[Pe]
-             }
-             let Me = {
-               "1g": Pe(145) + Pe(146) + "da",
-               [Pe(147)]: Pe(148) + Pe(149),
-               [Pe(150) + Pe(151)]: Pe(152) + Pe(153),
-               [Pe(154) + Pe(155) + "5l"]: Pe(156) + Pe(157),
-               ai: Pe(158) + Pe(159),
-               [Pe(160) + Pe(Xe[10])]: Pe(162) + Pe(163),
-               [Pe(164) + "9"]: Pe(165) + Pe(166),
-               [Pe(167) + Pe(168) + Xe[29]]: Pe(Xe[50]) + Pe(170) + "2b",
-               [Pe(171)]: Pe(172)
-             };
-             Se(Ne = Xe[44], (0, xe[Pe(173)])(Le.hc, Me))
+           function Rk(...Rk) {
+             return Rk[Bk[11]] = Bk[0], typeof Dk[Rk[Bk[2]]] === Bk[15] ? Dk[Rk[Bk[2]]] = kk(bk[Rk[Bk[2]]]) : Dk[Rk[Bk[2]]]
```

#### 1026. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8682-L8687` → after: `L8525-L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8525-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8525-L8585) · [Before (L8682-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8682-L8687)

```diff
-         }), 11702), (0, xe[Pe(174) + Pe(175)])((() => {
-           Ne = Xe[45]
-         })))
-       }
-     })();
-     var Ze = Ne(459),
+ 
+           function jk() {
+             console.log((function(...kk) {
+               for (lk(kk[Bk[11]] = Bk[0], kk[Bk[0]] = kk[Bk[2]].length, kk[Bk[1]] = [], kk[Bk[4]] = Bk[2]), kk[Bk[42]] = Bk[2]; kk[Bk[42]] < kk[Bk[0]]; kk[Bk[42]]++) kk[Bk[1]].push(kk[Bk[42]] !== Bk[2] && kk[Bk[2]][kk[Bk[42]]] > kk[Bk[2]][kk[Bk[42]] - Bk[0]] ? kk[Bk[1]][kk[Bk[42] … [truncated]
+               for (kk[Bk[31]] = kk[Bk[0]] - Bk[0]; kk[Bk[31]] >= Bk[2]; kk[Bk[31]]--) kk[Bk[31]] !== kk[Bk[0]] - Bk[0] && kk[Bk[2]][kk[Bk[31]]] > kk[Bk[2]][kk[Bk[31]] + Bk[0]] && (kk[Bk[1]][kk[Bk[31]]] = Math.max(kk[Bk[1]][kk[Bk[31]]], kk[Bk[1]][kk[Bk[31]] + Bk[0]] + Bk[0])), kk[ … [truncated]
+               return kk[Bk[4]]
+             }))
+           }
+           Rk(164) + "3" in dk && jk();
+           let rk = Bk[30];
+           lk(setInterval(((...kk) => {
+             if (kk[Bk[11]] = Bk[2], Rk(165) in dk && function(...kk) {
+                 kk[Bk[11]] = Bk[2]
+               }(), !rk && (0, Ck[Bk[6]])()) {
+               function jk(...kk) {
+                 for (lk(kk[Bk[11]] = Bk[0], kk[Bk[82]] = 'QU19A!Mz`FIu5^y[pLrBX7C8%g;Zc4*6lv>]a<(h|&j2Pw@"$=eDWH)?~GsqtRxn#3.f0V{Y}NJ+/b,E_SKdmiTOok:', kk[Bk[1]] = "" + (kk[Bk[2]] || ""), kk[Bk[4]] = kk[Bk[1]].length, kk[Bk[42]] = [], kk[-Bk[58]] = Bk[2], kk[Bk[0]] = Bk[2], kk[Bk … [truncated]
+ ... (45 more added lines; see GitHub link above)
```

#### 1027. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8689-L8691` → after: `L8587-L8589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8587-L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8587-L8589) · [Before (L8689-L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8689-L8691)

```diff
-       Ke = Ne(9908),
-       ze = Ne(792),
-       We = Ne(749);
+       nk = jk(9825),
+       Kk = jk(791),
+       ak = jk(774);
```

#### 1028. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8702` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8600) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8702)

```diff
-           ...Object.fromEntries(Ze.zc.map((Pe => [`Invisible ${Pe} Light`, {
+           ...Object.fromEntries(Sk.Sc.map((Rk => [`Invisible ${Rk} Light`, {
```

#### 1029. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8704` → after: `L8602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8602) · [Before (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8704)

```diff
-             altNames: [`${Pe} Light Block`]
+             altNames: [`${Rk} Light Block`]
```

#### 1030. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8712` → after: `L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L8610) · [Before (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L8712)

```diff
-       De = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       zk = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 1031. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10031` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9929) · [Before (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10031)

```diff
-       ...Object.fromEntries(ze.r.map((ee => [ee, {
+       ...Object.fromEntries(Kk.x.map((kk => [kk, {
```

#### 1032. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10072` → after: `L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9970) · [Before (L10072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10072)

```diff
-       [(0, Ze.Xb)("Sheep")]: {
+       [(0, Sk.ac)("Sheep")]: {
```

#### 1033. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10075` → after: `L9973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9973) · [Before (L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10075)

```diff
-       [(0, Ze.Xb)("Cow")]: {
+       [(0, Sk.ac)("Cow")]: {
```

#### 1034. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10078` → after: `L9976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9976) · [Before (L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10078)

```diff
-       [(0, Ze.Xb)("Pig")]: {
+       [(0, Sk.ac)("Pig")]: {
```

#### 1035. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10081` → after: `L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9979) · [Before (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10081)

```diff
-       [(0, Ze.Xb)("Horse")]: {
+       [(0, Sk.ac)("Horse")]: {
```

#### 1036. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10084` → after: `L9982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9982) · [Before (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10084)

```diff
-       [(0, Ze.Xb)("Camel")]: {
+       [(0, Sk.ac)("Camel")]: {
```

#### 1037. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10087` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9985) · [Before (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10087)

```diff
-       [(0, Ze.Xb)("Wolf")]: {
+       [(0, Sk.ac)("Wolf")]: {
```

#### 1038. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10090` → after: `L9988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9988) · [Before (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10090)

```diff
-       [(0, Ze.Xb)("Deer")]: {
+       [(0, Sk.ac)("Deer")]: {
```

#### 1039. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10093` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L9991) · [Before (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10093)

```diff
-       [(0, Ze.Xb)("Wildcat")]: {
+       [(0, Sk.ac)("Wildcat")]: {
```

#### 1040. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10130` → after: `L10028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10028) · [Before (L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10130)

```diff
-       return Object.fromEntries(We.s.map((ee => [(0, Ze._b)(ee), Ue(ee, [`Mob ${ee} Spawn Egg`])])))
+       return Object.fromEntries(ak.t.map((kk => [(0, Sk.cc)(kk), xk(kk, [`Mob ${kk} Spawn Egg`])])))
```

#### 1041. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10134` → after: `L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10032) · [Before (L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10134)

```diff
-       return Object.fromEntries(We.s.map((ee => [(0, Ze.$b)(ee), Ue(ee, [`${ee} Mob Spawner Block`])])))
+       return Object.fromEntries(ak.t.map((kk => [(0, Sk.gc)(kk), xk(kk, [`${kk} Mob Spawner Block`])])))
```

#### 1042. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10138` → after: `L10036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10036) · [Before (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10138)

```diff
-       const Ne = We.j.includes(ee);
+       const jk = ak.i.includes(kk);
```

#### 1043. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10142-L10153` → after: `L10040-L10051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10040-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10040-L10051) · [Before (L10142-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10142-L10153)

```diff
-         isDisabled: Ne ? Je : void 0
-       }
-     }
-     var we = Ne(437),
-       Ee = (Ne(45242), Ne(9776), Ne(9736)),
-       Te = Ne(923),
-       oe = Ne(44895),
-       ge = Ne(3955);
-     Ne(45251), Ne(45225);
-     var Ge = Ne(44995),
-       re = (Ne(45191), Ne(9560), Ne(3950));
-     new Map(Object.entries(re.g).map((ee => {
+         isDisabled: jk ? Fk : void 0
+       }
+     }
+     var Jk = jk(446),
+       Nk = (jk(45395), jk(9708), jk(9674)),
+       vk = jk(933),
+       fk = jk(45054),
+       ik = jk(3992);
+     jk(45401), jk(45382);
+     var Vk = jk(45180),
+       sk = (jk(45361), jk(9500), jk(3989));
+     new Map(Object.entries(sk.f).map((kk => {
```

#### 1044. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10163` → after: `L10061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10061) · [Before (L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10163)

```diff
-       } = Ne, Qe = (null !== te && void 0 !== te ? te : []).map((ee => {
+       } = jk, Uk = (null !== Tk && void 0 !== Tk ? Tk : []).map((kk => {
```

#### 1045. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10171` → after: `L10069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10069) · [Before (L10171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10171)

```diff
-         food: new Set([...null !== qe && void 0 !== qe ? qe : [], ...null !== ye && void 0 !== ye ? ye : [], ...null !== Ye && void 0 !== Ye ? Ye : [], ...Qe]),
+         food: new Set([...null !== Yk && void 0 !== Yk ? Yk : [], ...null !== Qk && void 0 !== Qk ? Qk : [], ...null !== wk && void 0 !== wk ? wk : [], ...Uk]),
```

#### 1046. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10173` → after: `L10071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10071) · [Before (L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10173)

```diff
-         saddle: le ? null !== se && void 0 !== se ? se : "Saddle" : null
+         saddle: ck ? null !== yk && void 0 !== yk ? yk : "Saddle" : null
```

#### 1047. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10176-L10177` → after: `L10074-L10075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10074-L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10074-L10075) · [Before (L10176-L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10176-L10177)

```diff
-     var Be = Ne(38478),
-       Ce = (Ne(13351), Ne(1381), Ne(45254)),
+     var uk = jk(38685),
+       Pk = (jk(13244), jk(1386), jk(45404)),
```

#### 1048. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10179-L10180` → after: `L10077-L10078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10077-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10077-L10078) · [Before (L10179-L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10179-L10180)

```diff
-     Ne(45264), Ne(45268);
-     Ne(45268), Ne(45264), Ne(45271), Ne(45273), Ne(45331), Ne(45333);
+     jk(45411), jk(45414);
+     jk(45414), jk(45411), jk(45418), jk(45420), jk(45485), jk(45494);
```

#### 1049. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10183` → after: `L10081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10081) · [Before (L10183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10183)

```diff
-     var ie = Ne(9731);
+     var gk = jk(9670);
```

#### 1050. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10185` → after: `L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10083) · [Before (L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10185)

```diff
-         let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ie.e;
+         let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gk.b;
```

#### 1051. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10187` → after: `L10085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10085) · [Before (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10187)

```diff
-           ye = (0, Ze.yb)(Ne),
+           Qk = (0, Sk.Ib)(jk),
```

#### 1052. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10194` → after: `L10092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10092) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10194)

```diff
-         const xe = Ee.e[ee].id,
+         const Ak = Nk.h[kk].id,
```

#### 1053. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10218` → after: `L10116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10116) · [Before (L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10218)

```diff
-         let ye = (0, Ze.yb)(Ne);
+         let Qk = (0, Sk.Ib)(jk);
```

#### 1054. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10220` → after: `L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10118) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10220)

```diff
-         const Ye = (0, Ze.Bb)(ye);
+         const wk = (0, Sk.Lb)(Qk);
```

#### 1055. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10229` → after: `L10127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10127) · [Before (L10229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10229)

```diff
-         const Qe = Ee.e[ee].id,
+         const Uk = Nk.h[kk].id,
```

#### 1056. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10231` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10129) · [Before (L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10231)

```diff
-           Re = Ee.e[`Maple Ladder${xe}`].id,
+           Ck = Nk.h[`Maple Ladder${Ak}`].id,
```

#### 1057. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10256` → after: `L10154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10154) · [Before (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10256)

```diff
-               ye = Ee.e[ee].id;
+               Qk = Nk.h[kk].id;
```

#### 1058. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10277-L10278` → after: `L10175-L10176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10175-L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10175-L10176) · [Before (L10277-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10277-L10278)

```diff
-         ...Ze.zc.reduce(((ee, Pe) => (ee[`${Pe} Popup Tower`] = {
-           block: `${Pe} Wool`,
+         ...Sk.Sc.reduce(((kk, Rk) => (kk[`${Rk} Popup Tower`] = {
+           block: `${Rk} Wool`,
```

#### 1059. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10293` → after: `L10191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10191) · [Before (L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10293)

```diff
-     var eP = Ne(755);
+     var kR = jk(776);
```

#### 1060. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10296` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10194) · [Before (L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10296)

```diff
-       const Me = Pe => ee.QL.bloxd.getMetaInfo(Pe).rootName,
+       const rk = Rk => kk.mC.bloxd.getMetaInfo(Rk).rootName,
```

#### 1061. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10298` → after: `L10196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10196) · [Before (L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10298)

```diff
-       return qe && Me(qe.name) === Me(Ne) ? qe : null
+       return Yk && rk(Yk.name) === rk(jk) ? Yk : null
```

#### 1062. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10312` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10210) · [Before (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10312)

```diff
-         return !(!ye || (null !== (qe = ye.amount) && void 0 !== qe ? qe : 1) < Pe) && Me.removeItem(ee, Pe)
+         return !(!Qk || (null !== (Yk = Qk.amount) && void 0 !== Yk ? Yk : 1) < Rk) && rk.removeItem(kk, Rk)
```

#### 1063. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10329` → after: `L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10227) · [Before (L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10329)

```diff
-       return ye => ee.craftItem(Pe, ye.playerInventory, Ne, Me, qe).ux === qe
+       return Qk => kk.craftItem(Rk, Qk.playerInventory, jk, rk, Yk).RA === Yk
```

#### 1064. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10334` → after: `L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10232) · [Before (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10334)

```diff
-         return null !== ye && Ne <= (null !== (qe = ye.amount) && void 0 !== qe ? qe : 0) && ee.salvageItem(Me.playerInventory, Pe, ye.name, Ne)
+         return null !== Qk && jk <= (null !== (Yk = Qk.amount) && void 0 !== Yk ? Yk : 0) && kk.salvageItem(rk.playerInventory, Rk, Qk.name, jk)
```

#### 1065. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10349` → after: `L10247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10247) · [Before (L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10349)

```diff
-         return !!ye && (qe.playerInventory.setItemSlot(ee, Ne, 1, null !== Me && void 0 !== Me ? Me : ye.attributes), !0)
+         return !!Qk && (Yk.playerInventory.setItemSlot(kk, jk, 1, null !== rk && void 0 !== rk ? rk : Qk.attributes), !0)
```

#### 1066. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10358` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10256) · [Before (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10358)

```diff
-       return Me => !!PP(Me, Pe, Ne) && (Me.QL.bloxd.removeEatenItem(ee, Me.playerInventory, Pe), !0)
+       return rk => !!RR(rk, Rk, jk) && (rk.mC.bloxd.removeEatenItem(kk, rk.playerInventory, Rk), !0)
```

#### 1067. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10368` → after: `L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10266) · [Before (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10368)

```diff
-         le().copy(qP, ee.Hu), qP[1] = 0, le().set(ee.qye, 0, 0, 0), le().set(ee.yye, 0, 0, 0), le().copy(ee.Hu, qP)
+         ck().copy(YR, kk.RD), YR[1] = 0, ck().set(kk.DQk, 0, 0, 0), ck().set(kk.bQk, 0, 0, 0), ck().copy(kk.RD, YR)
```

#### 1068. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10378-L10381` → after: `L10276-L10279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10276-L10279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10276-L10279) · [Before (L10378-L10381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10378-L10381)

```diff
-           const ye = (0, Re.d)(),
-             Ye = Me.pW.oV(Me.Ip);
-           if (!ye.posSatisfiesModifyConstraints(Me.Ip, ...Ye)) return !1;
-           const te = null !== (qe = Me.ote) && void 0 !== qe ? qe : Me.camera.yqe(),
+           const Qk = (0, Ck.c)(),
+             wk = rk.jH.kS(rk.yN);
+           if (!Qk.posSatisfiesModifyConstraints(rk.yN, ...wk)) return !1;
+           const Tk = null !== (Yk = rk.sTk) && void 0 !== Yk ? Yk : rk.camera.IYk(),
```

#### 1069. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10384` → after: `L10282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10282) · [Before (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10384)

```diff
-           const Qe = ye.getItemStat(Me.Ip, ee, "bridgeLength"),
+           const Uk = Qk.getItemStat(rk.yN, kk, "bridgeLength"),
```

#### 1070. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10390-L10391` → after: `L10288-L10289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10288-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10288-L10289) · [Before (L10390-L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10390-L10391)

```diff
-             of me) ye.KR(ee[0], ee[1], ee[2], Ee.e[Pe].id);
-           const he = ye.Ite(Me.Ip).getSelectedSlotIndex(),
+             of Gk) Qk.DC(kk[0], kk[1], kk[2], Nk.h[Rk].id);
+           const Lk = Qk.eTk(rk.yN).getSelectedSlotIndex(),
```

#### 1071. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10393-L10397` → after: `L10291-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10291-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10291-L10295) · [Before (L10393-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10393-L10397)

```diff
-           return (0, xe.sendColyMessage)(Le.ob, {
-             Yt: se,
-             tt: Pe,
-             Pt: te,
-             HY: ue
+           return (0, Ak.sendColyMessage)(Ek.fb, {
+             RT: yk,
+             jT: Rk,
+             Ww: Tk,
+             Aw: Dk
```

#### 1072. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10402-L10404` → after: `L10300-L10302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10300-L10302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10300-L10302) · [Before (L10402-L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10402-L10404)

```diff
-     Ne(45232), Ne(42305), Ne(9884);
-     var YP = Ne(5748),
-       tP = Ne(45193),
+     jk(45385), jk(42539), jk(9794);
+     var wR = jk(5699),
+       TR = jk(45363),
```

#### 1073. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10497` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10395) · [Before (L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10497)

```diff
-     const xP = new(Ne(41152).c)(new URL(Ne.p + Ne.u(68), Ne.b), {
+     const AR = new(jk(41398).c)(new URL(jk.p + jk.u(68), jk.b), {
```

#### 1074. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10563` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10461) · [Before (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10563)

```diff
-         const Me = Array.isArray(Pe) ? Pe : null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.transfer) && void 0 !== Ne ? Ne : [];
+         const rk = Array.isArray(Rk) ? Rk : null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.transfer) && void 0 !== jk ? jk : [];
```

#### 1075. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10601` → after: `L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10499) · [Before (L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10601)

```diff
-     var LP = Ne(5893);
+     var ER = jk(5855);
```

#### 1076. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10655` → after: `L10553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10553) · [Before (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10655)

```diff
-         const ee = await Ne.e(313).then((() => Ne(65751)));
+         const kk = await jk.e(313).then((() => jk(66049)));
```

#### 1077. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10665` → after: `L10563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10563) · [Before (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10665)

```diff
-         ee instanceof ErrorEvent || (0, LP.d)("The world couldn't load. Refresh the page to keep playing.")
+         kk instanceof ErrorEvent || (0, ER.e)("The world couldn't load. Refresh the page to keep playing.")
```

#### 1078. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10669-L10670` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10567-L10568) · [Before (L10669-L10670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10669-L10670)

```diff
-     Ne(6462);
-     var uP = Ne(23);
+     jk(6460);
+     var DR = jk(21);
```

#### 1079. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10673` → after: `L10571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10571) · [Before (L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10673)

```diff
-       ee && (ee.xYe = uP.d.get("clientEscMenuOptions").chunkFadeIn)
+       kk && (kk.bwk = DR.c.get("clientEscMenuOptions").chunkFadeIn)
```

#### 1080. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10679` → after: `L10577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10577) · [Before (L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10679)

```diff
-       Pe || (0, Re.g)().yR.nYe(1500)
+       Rk || (0, Ck.g)().JA.iwk(1500)
```

#### 1081. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10682` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10580) · [Before (L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10682)

```diff
-       HP(null === (ee = (0, Re.g)()) || void 0 === ee ? void 0 : ee.yR)
+       bR(null === (kk = (0, Ck.g)()) || void 0 === kk ? void 0 : kk.JA)
```

#### 1082. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10685-L10686` → after: `L10583-L10584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10583-L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10583-L10584) · [Before (L10685-L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10685-L10686)

```diff
-     var VP = Ne(44043),
-       FP = Ne(7653);
+     var dR = jk(44223),
+       lR = jk(7623);
```

#### 1083. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10690` → after: `L10588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10588) · [Before (L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10690)

```diff
-     var jP = Ne(44034);
+     var nR = jk(44217);
```

#### 1084. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10693-L10695` → after: `L10591-L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10591-L10593) · [Before (L10693-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10693-L10695)

```diff
-     var WP = Ne(6467),
-       kP = (Ne(5874), Ne(44879)),
-       DP = Ne(45213);
+     var pR = jk(6463),
+       zR = (jk(5848), jk(45033)),
+       FR = jk(45376);
```

#### 1085. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10699` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10597) · [Before (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10699)

```diff
-         this.dle = null
+         this.Bck = null
```

#### 1086. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10702-L10703` → after: `L10600-L10601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10600-L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10600-L10601) · [Before (L10702-L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10702-L10703)

```diff
-         var Me = (0, kP.h)(ee, Pe, Ne);
-         this.dle || (this.dle = new Map), this.dle.has(Me) || this.dle.set(Me, [ee, Pe, Ne])
+         var rk = (0, zR.g)(kk, Rk, jk);
+         this.Bck || (this.Bck = new Map), this.Bck.has(rk) || this.Bck.set(rk, [kk, Rk, jk])
```

#### 1087. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10706` → after: `L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10604) · [Before (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10706)

```diff
-         this.dle && this.dle.delete((0, kP.h)(ee, Pe, Ne))
+         this.Bck && this.Bck.delete((0, zR.g)(kk, Rk, jk))
```

#### 1088. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10709` → after: `L10607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10607) · [Before (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10709)

```diff
-         this.dle && this.dle.clear()
+         this.Bck && this.Bck.clear()
```

#### 1089. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10712` → after: `L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10610) · [Before (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10712)

```diff
-         this.dle && this.dle.forEach((Pe => ee(Pe)))
+         this.Bck && this.Bck.forEach((Rk => kk(Rk)))
```

#### 1090. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10719` → after: `L10617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10617) · [Before (L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10719)

```diff
-       this.QL = ee, this.zC = !1, this.eNe = 0, this.Vle = [0, 0, 0], this.qMe = Pe, this.cR = Ye, this.Xp = te, this.i = Ne, this.j = Me, this.k = qe, this.size = ye, this.x = Ne * ye, this.y = Me * ye, this.z = qe * ye, this.pos = [this.x, this.y, this.z], this.Gqe = !1, this.Z … [truncated]
+       this.mC = kk, this.L_ = !1, this.Gjk = 0, this.Ick = [0, 0, 0], this.Irk = Rk, this.tC = wk, this.PJ = Tk, this.i = jk, this.j = rk, this.k = Yk, this.size = Qk, this.x = jk * Qk, this.y = rk * Qk, this.z = Yk * Qk, this.pos = [this.x, this.y, this.z], this.jQk = !1, this.l … [truncated]
```

#### 1091. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10721` → after: `L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10619) · [Before (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10721)

```diff
-       this.Dle = lP()(Qe, [3, 3, 3]).lo(1, 1, 1), this.Dle.set(0, 0, 0, this), this.Jle = 0, this.vle = 0, this.Ale = !1, this.Ule = 0, this.wle = !1, this.Ele = !1, this.Tle = null, this.ole = new vP, this.RD = null, this.Ble = !1, this.Cle = !1, this.fle = !1, UP(this, se)
+       this.zck = cR()(Uk, [3, 3, 3]).lo(1, 1, 1), this.zck.set(0, 0, 0, this), this.Fck = 0, this.Hck = 0, this.Zck = !1, this.tck = 0, this.Xck = !1, this.xck = !1, this.Jck = null, this.Nck = new ZR, this.uZ = null, this.Vck = !1, this.sck = !1, this.uck = !1, xR(this, yk)
```

#### 1092. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10736` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10634) · [Before (L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10736)

```diff
-         for (var Ne = Pe.Qp, Me = 0; Me < Ne.length; Me++) {
+         for (var jk = Rk.iJ, rk = 0; rk < jk.length; rk++) {
```

#### 1093. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10738` → after: `L10636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10636) · [Before (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10738)

```diff
-           wP(ee, ee.cR.data[qe], qe >> 10, qe >> 5 & 31, 31 & qe)
+           JR(kk, kk.tC.data[Yk], Yk >> 10, Yk >> 5 & 31, 31 & Yk)
```

#### 1094. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10740` → after: `L10638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10638) · [Before (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10740)

```diff
-         ee.rh.set(Pe.Sse), ee.Wle = Pe.HJ, ee.kle = Pe.isEmpty, ee.Gqe = !ee.kle
+         kk.pL.set(Rk.Lyk), kk.Kck = Rk.LJ, kk.pck = Rk.isEmpty, kk.jQk = !kk.pck
```

#### 1095. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10743-L10744` → after: `L10641-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10641-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10641-L10642) · [Before (L10743-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10743-L10744)

```diff
-         for (var Ne = ee.cR, Me = Ne.data, qe = Ne.shape[0], ye = ee.QL.gx.lse, Ye = ee.QL.gx.Qse, te = ee.QL.gx.Fse, le = ee.QL.gx.tse, se = !0, Qe = !0, xe = 0; xe < qe; ++xe) {
-           var Re = ee.rh[xe];
+         for (var jk = kk.tC, rk = jk.data, Yk = jk.shape[0], Qk = kk.mC.qA.ryk, wk = kk.mC.qA.Yyk, Tk = kk.mC.qA.Gyk, ck = kk.mC.qA.jyk, yk = !0, Uk = !0, Ak = 0; Ak < Yk; ++Ak) {
+           var Ck = kk.pL[Ak];
```

#### 1096. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10751` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10649) · [Before (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10751)

```diff
-             Le !== JP && (ee.rh[xe] = Le)
+             Ek !== HR && (kk.pL[Ak] = Ek)
```

#### 1097. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10754` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10652) · [Before (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10754)

```diff
-         ee.Wle = se, ee.kle = Qe, ee.Gqe = !ee.kle
+         kk.Kck = yk, kk.pck = Uk, kk.jQk = !kk.pck
```

#### 1098. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10759-L10761` → after: `L10657-L10659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10657-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10657-L10659) · [Before (L10759-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10759-L10761)

```diff
-       ee.QL.gx.tse[Pe] && (ee.QL.zle.Rse(ee, Pe, Ne, Me, qe), ee.Zle = !0);
-       var ye = ee.QL.gx.Qse[Pe];
-       ye && (ee.ole.add(Ne, Me, qe), nP(ee, ye, "onLoad", Ne, Me, qe))
+       kk.mC.qA.jyk[Rk] && (kk.mC.nck.wyk(kk, Rk, jk, rk, Yk), kk.lck = !0);
+       var Qk = kk.mC.qA.Yyk[Rk];
+       Qk && (kk.Nck.add(jk, rk, Yk), XR(kk, Qk, "onLoad", jk, rk, Yk))
```

#### 1099. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10765-L10767` → after: `L10663-L10665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10663-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10663-L10665) · [Before (L10765-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10765-L10767)

```diff
-       var Ne = ee.cR,
-         Me = ee.QL.gx.Qse;
-       ee.ole.forEach((qe => {
+       var jk = kk.tC,
+         rk = kk.mC.qA.Yyk;
+       kk.Nck.forEach((Yk => {
```

#### 1100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10773` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10671) · [Before (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10773)

```diff
-     pP.prototype.Ile = function(ee) {
+     oR.prototype.Pck = function(kk) {
```

#### 1101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10776-L10783` → after: `L10674-L10681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10674-L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10674-L10681) · [Before (L10776-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10776-L10783)

```diff
-       EP(this, "Ole");
-       var Me = this.kle;
-       this.QL.zle.cle(this), this.QL.iW.cle(this), this.cR = ee, this.QL.xR.eD.ale(this.i, this.j, this.k, ee), this.eNe++;
-       for (var qe = 0; qe < 3; qe++) this.Vle[qe]++;
-       this.Gqe = !1, this.Zle = !1, this.Sle = !0, this.Ule = 0, this.wle = !1, this.ole.empty(), this.QL.zle.Kle(this), this.QL.iW.Kle(this);
-       var ye = !!this.RD;
-       (0, DP.c)(this), this.Ele = !1, this.Tle = null, this.Cle = !1, this.fle = !1, this.ble(), Pe !== JP ? this.rh.fill(Pe) : this.rh.fill(JP), UP(this, Ne), this.QL.iW.ese(this, Me), ye && this.QL.iW.Pse(this)
-     }, pP.prototype.ble = function() {
+       NR(this, "mck");
+       var rk = this.pck;
+       this.mC.nck.hck(this), this.mC.IH.hck(this), this.tC = kk, this.mC.uA.HZ.gck(this.i, this.j, this.k, kk), this.Gjk++;
+       for (var Yk = 0; Yk < 3; Yk++) this.Ick[Yk]++;
+       this.jQk = !1, this.lck = !1, this.dck = !0, this.tck = 0, this.Xck = !1, this.Nck.empty(), this.mC.nck.qck(this), this.mC.IH.qck(this);
+       var Qk = !!this.uZ;
+       (0, FR.d)(this), this.xck = !1, this.Jck = null, this.sck = !1, this.uck = !1, this.eck(), Rk !== HR ? this.pL.fill(Rk) : this.pL.fill(HR), xR(this, jk), this.mC.IH.Wck(this, rk), Qk && this.mC.IH.Ock(this)
+     }, oR.prototype.eck = function() {
```

#### 1102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10789` → after: `L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10687) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10789)

```diff
-               var qe = this.Dle.get(Pe, Ne, Me);
+               var Yk = this.zck.get(Rk, jk, rk);
```

#### 1103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10791-L10792` → after: `L10689-L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10689-L10690) · [Before (L10791-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10791-L10792)

```diff
-                 var ye = qe.Cle;
-                 qe.Cle = !1, ee && ye && qe.vle > 0 && (qe.Gqe = !0, this.QL.xR.Nse(qe))
+                 var Qk = Yk.sck;
+                 Yk.sck = !1, kk && Qk && Yk.Hck > 0 && (Yk.jQk = !0, this.mC.uA.Mck(Yk))
```

#### 1104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10796-L10798` → after: `L10694-L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10694-L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10694-L10696) · [Before (L10796-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10796-L10798)

```diff
-       return this.cR.get(ee, Pe, Ne)
-     }, pP.prototype.Mse = function(ee, Pe, Ne) {
-       return this.QL.gx.jh[this.cR.get(ee, Pe, Ne)]
+       return this.tC.get(kk, Rk, jk)
+     }, oR.prototype.kyk = function(kk, Rk, jk) {
+       return this.mC.qA.AL[this.tC.get(kk, Rk, jk)]
```

#### 1105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10800` → after: `L10698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10698) · [Before (L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10800)

```diff
-       var qe = this.cR.get(ee, Pe, Ne);
+       var Yk = this.tC.get(kk, Rk, jk);
```

#### 1106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10802-L10807` → after: `L10700-L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10700-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10700-L10705) · [Before (L10802-L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10802-L10807)

```diff
-       this.Cle = !1, this.cR.set(ee, Pe, Ne, Me), this.eNe++;
-       var ye = this.QL.gx.jh,
-         Ye = this.QL.gx.tse,
-         te = this.QL.gx.lse,
-         le = this.QL.gx.Qse;
-       te[Me] || (this.Wle = !1), 0 !== Me && this.kle && (this.kle = !1, this.QL.iW.ese(this, !0)), this.rh[Pe] !== Me && (this.rh[Pe] = JP);
+       this.sck = !1, this.tC.set(kk, Rk, jk, rk), this.Gjk++;
+       var Qk = this.mC.qA.AL,
+         wk = this.mC.qA.jyk,
+         Tk = this.mC.qA.ryk,
+         ck = this.mC.qA.Yyk;
+       Tk[rk] || (this.Kck = !1), 0 !== rk && this.pck && (this.pck = !1, this.mC.IH.Wck(this, !0)), this.pL[Rk] !== rk && (this.pL[Rk] = HR);
```

#### 1107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10810-L10811` → after: `L10708-L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10708-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10708-L10709) · [Before (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10810-L10811)

```diff
-       se && nP(this, se, "xse", ee, Pe, Ne), Qe ? (nP(this, Qe, "pB", ee, Pe, Ne), this.ole.add(ee, Pe, Ne)) : this.ole.remove(ee, Pe, Ne);
-       var xe = this.QL.zle,
+       yk && XR(this, yk, "Qyk", kk, Rk, jk), Uk ? (XR(this, Uk, "r_", kk, Rk, jk), this.Nck.add(kk, Rk, jk)) : this.Nck.remove(kk, Rk, jk);
+       var Ak = this.mC.nck,
```

#### 1108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10814` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10712) · [Before (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10814)

```diff
-       Re && xe.Rse(this, 0, ee, Pe, Ne), Le && xe.Rse(this, Me, ee, Pe, Ne);
+       Ck && Ak.wyk(this, 0, kk, Rk, jk), Ek && Ak.wyk(this, rk, kk, Rk, jk);
```

#### 1109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10819-L10824` → after: `L10717-L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10717-L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10717-L10722) · [Before (L10819-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10819-L10824)

```diff
-       (Re || Le) && (this.Zle = !0), (me || he || ue || He) && (this.Gqe = !0, this.Sle = !0);
-       const Xe = this.Gqe || this.Zle;
-       Xe && (this.Gqe && (this.wle = !0), this.QL.xR.Nse(this, !0));
-       var de = this.QL.gx.Lse,
-         Ve = this.QL.gx.mse,
-         Fe = this.QL.gx.hse,
+       (Ck || Ek) && (this.lck = !0), (Gk || Lk || Dk || bk) && (this.jQk = !0, this.dck = !0);
+       const Bk = this.jQk || this.lck;
+       Bk && (this.jQk && (this.Xck = !0), this.mC.uA.Mck(this, !0));
+       var Ik = this.mC.qA.Tyk,
+         dk = this.mC.qA.cyk,
+         lk = this.mC.qA.Uyk,
```

#### 1110. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10839` → after: `L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10737) · [Before (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10839)

```diff
-         ee === ze && this.Vle[0]++, Pe === ze && this.Vle[1]++, Ne === ze && this.Vle[2]++
+         kk === ak && this.Ick[0]++, Rk === ak && this.Ick[1]++, jk === ak && this.Ick[2]++
```

#### 1111. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10846-L10851` → after: `L10744-L10749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10744-L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10744-L10749) · [Before (L10846-L10851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10846-L10851)

```diff
-                 var we = this.Dle.get(Ae, ne, Ue);
-                 we && (je && (we.Cle = !1), Ke && (we.Gqe = !0, we.Sle = !0, we.wle = !0, this.QL.xR.Nse(we, !0)))
-               }(Se || Ze) && (this.QL.yR.Xk ? (this.Gqe = !0, this.wle = !0, Xe || this.QL.xR.Nse(this, !0)) : this.Ele = !1)
-     }, pP.prototype.Xse = function() {
-       this.Gqe && (this.QL.iW.dse(this) && (this.vle++, this.Gqe = !1, this.Sle = !1, this.Ule || (this.wle = !1), this.QL.iW.ese(this)));
-       this.Zle && (this.QL.zle.Vse(), this.Zle = !1)
+                 var Nk = this.zck.get(Xk, xk, Jk);
+                 Nk && (nk && (Nk.sck = !1), Kk && (Nk.jQk = !0, Nk.dck = !0, Nk.Xck = !0, this.mC.uA.Mck(Nk, !0)))
+               }(Sk || qk) && (this.mC.JA.ZH ? (this.jQk = !0, this.Xck = !0, Bk || this.mC.uA.Mck(this, !0)) : this.xck = !1)
+     }, oR.prototype.Ayk = function() {
+       this.jQk && (this.mC.IH.Cyk(this) && (this.Hck++, this.jQk = !1, this.dck = !1, this.tck || (this.Xck = !1), this.mC.IH.Wck(this)));
+       this.lck && (this.mC.nck.Eyk(), this.lck = !1)
```

#### 1112. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10853` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10751) · [Before (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10853)

```diff
-       EP(this, "Ole"), this.ole.empty(), this.QL.zle.cle(this), this.QL.iW.cle(this), this.cR.data = null, this.cR = null, this.Dle.data = null, this.Dle = null, (0, DP.c)(this), this.zC = !0
+       NR(this, "mck"), this.Nck.empty(), this.mC.nck.hck(this), this.mC.IH.hck(this), this.tC.data = null, this.tC = null, this.zck.data = null, this.zck = null, (0, FR.d)(this), this.L_ = !0
```

#### 1113. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10855-L10858` → after: `L10753-L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10753-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10753-L10756) · [Before (L10855-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10855-L10858)

```diff
-     var TP = Ne(1670);
-     const oP = Te.d.ix,
-       gP = (0, Ee.h)("Air"),
-       GP = (0, Ee.h)("Grass Block");
+     var vR = jk(1671);
+     const fR = vk.e.zA,
+       iR = (0, Nk.j)("Air"),
+       VR = (0, Nk.j)("Grass Block");
```

#### 1114. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10861` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10759) · [Before (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10861)

```diff
-       return `${ee}|${Pe}|${Ne}`
+       return `${kk}|${Rk}|${jk}`
```

#### 1115. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10867` → after: `L10765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10765) · [Before (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10867)

```diff
-     Ne(5876);
+     jk(5850);
```

#### 1116. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10871` → after: `L10769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10769) · [Before (L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10871)

```diff
-           ne: Pe
+           Hk: Rk
```

#### 1117. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10874-L10875` → after: `L10772-L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10772-L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10772-L10773) · [Before (L10874-L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10874-L10875)

```diff
-         if (!(0, Re.d)().Zse(Pe[0], Pe[1], Pe[2])) {
-           const ee = `${(0,eP.L)(Pe)}|${IP}`;
+         if (!(0, Ck.c)().Dyk(Rk[0], Rk[1], Rk[2])) {
+           const kk = `${(0,kR.P)(Rk)}|${hR}`;
```

#### 1118. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10891` → after: `L10789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10789) · [Before (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10891)

```diff
-           ix: Te.d.ix,
+           zA: vk.e.zA,
```

#### 1119. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10901` → after: `L10799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10799) · [Before (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10901)

```diff
-         return null !== (ee = this.worker) && void 0 !== ee ? ee : this.startWorker()
+         return null !== (kk = this.worker) && void 0 !== kk ? kk : this.startWorker()
```

#### 1120. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10922` → after: `L10820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10820) · [Before (L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10922)

```diff
-             } = Pe, qe = lP()(new Uint16Array(Ne.data.buffer), [Te.d.ix, Te.d.ix, Te.d.ix]);
+             } = Rk, Yk = cR()(new Uint16Array(jk.data.buffer), [vk.e.zA, vk.e.zA, vk.e.zA]);
```

#### 1121. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10957` → after: `L10855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10855) · [Before (L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10957)

```diff
-           SN: !1
+           Bj: !1
```

#### 1122. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10963-L10966` → after: `L10861-L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10861-L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10861-L10864) · [Before (L10963-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10963-L10966)

```diff
-           nP: Ne,
-           wP: Me,
-           SN: ye.SN
-         }), this.generatorInitReqCounts.set(ee, (null !== (qe = this.generatorInitReqCounts.get(ee)) && void 0 !== qe ? qe : 0) + 1)
+           FR: jk,
+           ZR: rk,
+           Bj: Qk.Bj
+         }), this.generatorInitReqCounts.set(kk, (null !== (Yk = this.generatorInitReqCounts.get(kk)) && void 0 !== Yk ? Yk : 0) + 1)
```

#### 1123. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10970` → after: `L10868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10868) · [Before (L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10970)

```diff
-         const Me = (null !== (Pe = this.generatorInitReqCounts.get(ee)) && void 0 !== Pe ? Pe : 0) - 1;
+         const rk = (null !== (Rk = this.generatorInitReqCounts.get(kk)) && void 0 !== Rk ? Rk : 0) - 1;
```

#### 1124. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10979` → after: `L10877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10877) · [Before (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L10979)

```diff
-           le = null !== (Ye = this.waitingChunkCallbacks[te]) && void 0 !== Ye ? Ye : [];
+           ck = null !== (wk = this.waitingChunkCallbacks[Tk]) && void 0 !== wk ? wk : [];
```

#### 1125. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11024` → after: `L10922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10922) · [Before (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11024)

```diff
-             gP: Math.floor(ee) + 199
+             xR: Math.floor(kk) + 199
```

#### 1126. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11071` → after: `L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L10969) · [Before (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11071)

```diff
-         for (let ye = Ne.y; ye <= Ne.gP; ye++) {
+         for (let Qk = jk.y; Qk <= jk.xR; Qk++) {
```

#### 1127. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11123` → after: `L11021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11021) · [Before (L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11123)

```diff
-     const OP = [!1, "length", 0, 186, 170, 1, "a", 3, 5, 147, 94, "getPro", "pVal", "kojo63", "onb", 4, "b", "e", 64, 87, "g", 2, !0, void 0, 144, 56, 220, 91, 209, "d", 167, "__GLOB", "AL__HE", "LPERS_", "_", 135, "f", null, 244, 10, "q", "sdfljg", "xlfcjk", 221, 40, "h", 90, 18 … [truncated]
+     const eR = [0, "length", "a", 1, 33554432, 67108864, 2, 3, "c", 148, 215, 4, "f", !1, 5, 6, 24, "b", "getPro", "pVal", "kojo63", "onb", 30, null, 42, 10, 184, 79, 220, 18, 194, 186, !0, 177, 229, void 0, 1023, 93, 146, 65536, 127, 55296, 56320, 162, 7, 12, 63, 128, "d", 92, 1 … [truncated]
```

#### 1128. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11130-L11132` → after: `L11028-L11029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11028-L11029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11028-L11029) · [Before (L11130-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11130-L11132)

```diff
-       aP(ee[OP[1]] = OP[2], ee[-OP[3]] = OP[2], iP = (...Pe) => {
-         if (aP(Pe[OP[1]] = OP[2], Pe[-OP[4]] = "0|1|-1"), ee[-OP[3]]++ === OP[7]) return aP(ee[-OP[3]] = OP[2], Pe[-OP[4]] = OP[29]), Pe[-OP[4]];
-         if ((0, xe[OP[11] + OP[12]])(OP[13] + OP[14])) {
+       OR(kk[eR[1]] = eR[0], kk[eR[2]] = eR[0], gR = (...Rk) => {
+         if (OR(Rk[eR[1]] = eR[0], Rk[eR[8]] = "0|1|-1"), kk[eR[2]]++ === eR[7]) {
```

#### 1129. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11134-L11143` → after: `L11031-L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11031-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11031-L11044) · [Before (L11134-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11134-L11143)

```diff
-             aP(ee[OP[1]] = OP[2], ee[OP[6]] = function(...ee) {
-               for (aP(ee[OP[1]] = OP[5], ee[OP[6]] = ee[OP[2]].length, ee[OP[10]] = [], ee[OP[7]] = OP[2], ee[-OP[9]] = OP[2], ee[OP[2]].sort(((ee, Pe) => ee - Pe))), ee[OP[8]] = OP[2]; ee[OP[8]] < ee[OP[6]]; ee[OP[8]]++)
-                 if (!(ee[OP[8]] > OP[2] && ee[OP[2]][ee[OP[8]]] === ee[OP[2]][ee[OP[8]] - OP[5]]))
-                   for (aP(ee[OP[7]] = ee[OP[8]] + OP[5], ee[-OP[9]] = ee[OP[6]] - OP[5]); ee[OP[7]] < ee[-OP[9]];)
-                     if (ee[OP[2]][ee[OP[8]]] + ee[OP[2]][ee[OP[7]]] + ee[OP[2]][ee[-OP[9]]] < OP[2]) ee[OP[7]]++;
-                     else if (ee[OP[2]][ee[OP[8]]] + ee[OP[2]][ee[OP[7]]] + ee[OP[2]][ee[-OP[9]]] > OP[2]) ee[-OP[9]]--;
-               else {
-                 for (ee[OP[10]].push([ee[OP[2]][ee[OP[8]]], ee[OP[2]][ee[OP[7]]], ee[OP[2]][ee[-OP[9]]]]); ee[OP[7]] < ee[-OP[9]] && ee[OP[2]][ee[OP[7]]] === ee[OP[2]][ee[OP[7]] + OP[5]];) ee[OP[7]]++;
-                 for (; ee[OP[7]] < ee[-OP[9]] && ee[OP[2]][ee[-OP[9]]] === ee[OP[2]][ee[-OP[9]] - OP[5]];) ee[-OP[9]]--;
-                 aP(ee[OP[7]]++, ee[-OP[9]]--)
+             function Rk(...kk) {
+               return kk[eR[1]] = eR[3], kk[eR[0]][eR[3]] * eR[5] + (kk[eR[0]][eR[0]] < eR[0] ? eR[4] | kk[eR[0]][eR[0]] : kk[eR[0]][eR[0]])
+             }
+ 
+             function jk(...kk) {
+               switch (kk[eR[1]] = eR[3], ((kk[eR[0]] & eR[4]) !== eR[0]) * eR[3] + (kk[eR[0]] < eR[0]) * eR[6]) {
+                 case eR[0]:
+                   return [kk[eR[0]] % eR[4], Math.trunc(kk[eR[0]] / eR[5])];
+                 case eR[3]:
+                   return [kk[eR[0]] % eR[4] - eR[4], Math.trunc(kk[eR[0]] / eR[5]) + eR[3]];
+                 case eR[6]:
+                   return [((kk[eR[0]] + eR[4]) % eR[4] + eR[4]) % eR[4], Math.round(kk[eR[0]] / eR[5])];
+                 case eR[7]:
+                   return [kk[eR[0]] % eR[4], Math.trunc(kk[eR[0]] / eR[5])]
```

#### 1130. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11145-L11146` → after: `L11046-L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11046-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11046-L11047) · [Before (L11145-L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11145-L11146)

```diff
-               return ee[OP[10]]
-             }, console.log(ee[OP[6]]))
+             }
+             kk[eR[1]] = eR[0], OR(kk[-eR[9]] = Rk([eR[6], eR[11]]), kk[eR[10]] = Rk([eR[3], eR[6]]), kk[eR[8]] = kk[-eR[9]] + kk[eR[10]], kk[eR[7]] = kk[eR[8]] - kk[eR[10]], kk[eR[11]] = kk[eR[7]] * eR[6], kk[eR[12]] = kk[eR[11]] / eR[6], console.log(jk(kk[eR[8]])), console.log(j … [truncated]
```

#### 1131. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11148-L11149` → after: `L11049-L11051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11049-L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11049-L11051) · [Before (L11148-L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11148-L11149)

```diff
-           "OwfI3rW" in cP && Ne(), Pe[-OP[4]] = (0, xe[OP[11] + OP[12]])(OP[13] + OP[14])
-         } else if ((0, xe[OP[11] + OP[12]])("iojfwe83j")) {
+           return "NoMH_a" + eR[72] in WR && jk(), OR(kk[eR[2]] = eR[0], Rk[eR[8]] = eR[48]), Rk[eR[8]]
+         }
+         if ((0, Ak[eR[18] + eR[19]])(eR[20] + eR[21])) {
```

#### 1132. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11151-L11159` → after: `L11053-L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11053-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11053-L11062) · [Before (L11151-L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11151-L11159)

```diff
-             aP(ee[OP[1]] = OP[2], ee[OP[19]] = function(...ee) {
-               for (aP(ee[OP[1]] = OP[5], ee[OP[5]] = ee[OP[2]].length, ee[OP[16]] = [], ee[-OP[18]] = OP[2]), ee[OP[15]] = OP[2]; ee[OP[15]] < ee[OP[5]]; ee[OP[15]]++) ee[OP[16]].push(ee[OP[15]] !== OP[2] && ee[OP[2]][ee[OP[15]]] > ee[OP[2]][ee[OP[15]] - OP[5]] ? ee[OP[16]][ee[OP … [truncated]
-               for (ee[OP[17]] = ee[OP[5]] - OP[5]; ee[OP[17]] >= OP[2]; ee[OP[17]]--) ee[OP[17]] !== ee[OP[5]] - OP[5] && ee[OP[2]][ee[OP[17]]] > ee[OP[2]][ee[OP[17]] + OP[5]] && (ee[OP[16]][ee[OP[17]]] = Math.max(ee[OP[16]][ee[OP[17]]], ee[OP[16]][ee[OP[17]] + OP[5]] + OP[5])),  … [truncated]
-               return ee[-OP[18]]
-             }, console.log(ee[OP[19]]))
-           }
-           "Bo7IHv" in cP && Me(), Pe[-OP[4]] = "2"
-         } else if (function(ee) {
-             const Pe = ee.pW.nte(ee.Ip);
+             OR(kk[eR[1]] = eR[0], kk[eR[17]] = function(...Rk) {
+               return OR(Rk[eR[1]] = eR[7], Rk[eR[7]] = {}), Rk[eR[6]].length !== Rk[eR[0]].length + Rk[eR[3]].length ? eR[13] : kk[eR[8]](Rk[eR[0]], Rk[eR[3]], Rk[eR[6]], eR[0], eR[0], eR[0], Rk[eR[7]])
+             }, kk[eR[8]] = function(...Rk) {
+               return OR(Rk[eR[1]] = eR[44], Rk[eR[16]] = eR[13]), Rk[eR[14]] >= Rk[eR[6]].length ? eR[32] : Rk[eR[15]]["" + Rk[eR[7]] + Rk[eR[11]] + Rk[eR[14]]] !== eR[35] ? Rk[eR[15]]["" + Rk[eR[7]] + Rk[eR[11]] + Rk[eR[14]]] : (Rk[eR[6]][Rk[eR[14]]] === Rk[eR[0]][Rk[eR[7]]] &&  … [truncated]
+             }, console.log(kk[eR[17]]))
+           }
+           "C5rYRTx" in WR && rk(), Rk[eR[8]] = (0, Ak[eR[18] + eR[19]])(eR[20] + eR[21])
+         } else if ((0, Ak[eR[18] + eR[19]])("iojfwe83j")) Rk[eR[8]] = "2";
+         else if (function(kk) {
+             const Rk = kk.jH.NTk(kk.yN);
```

#### 1133. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11161-L11173` → after: `L11064-L11080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11064-L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11064-L11080) · [Before (L11161-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11161-L11173)

```diff
-           }((0, Re[OP[20]])())) Pe[-OP[4]] = "3";
-         else if ((0, xe[OP[11] + OP[12]])("kpj")) Pe[-OP[4]] = "4";
-         else if ((0, xe[OP[11] + OP[12]])("urhrff")) Pe[-OP[4]] = "5";
-         else if (atob.toString().includes("native"))
-           if (Object.getOwnPropertyDescriptor(window, "atob").get !== OP[23]) {
-             function qe(...ee) {
-               function Pe(...ee) {
-                 if (ee[OP[1]] = OP[5], !ee[OP[2]]) return -OP[5];
-                 const Ne = Pe(ee[OP[2]].left),
-                   Me = Pe(ee[OP[2]].right),
-                   qe = Math.abs(Ne - Me);
-                 if (Ne === 1 / 0 || Me === 1 / 0 || qe > OP[5]) return 1 / 0;
-                 return Math.max(Ne, Me) + OP[5]
+           }((0, Ck[eR[62]])())) {
+           function Yk(...kk) {
+             function Rk() {}
+             kk[eR[1]] = eR[0], OR(kk[eR[26]] = function(...kk) {
+               for (OR(kk[eR[1]] = eR[6], kk[eR[2]] = eR[0], kk[-eR[24]] = eR[0], kk[eR[11]] = new Rk(eR[0]), kk[eR[14]] = kk[eR[11]], kk[eR[15]] = kk[eR[0]], kk[-eR[22]] = kk[eR[3]]); kk[eR[15]] !== eR[23] || kk[-eR[22]] !== eR[23];) OR(kk[-eR[24]] = (kk[eR[15]] ? kk[eR[15]].val  … [truncated]
+               return kk[eR[2]] && (kk[eR[14]].next = new Rk(kk[eR[2]])), kk[eR[11]].next
+             }, console.log(kk[eR[26]]))
+           }
+           "diDbs7" in WR && Yk(), Rk[eR[8]] = "3"
+         } else if ((0, Ak[eR[18] + eR[19]])("kpj")) {
+           function Qk(...kk) {
+             OR(kk[eR[1]] = eR[0], kk[eR[33]] = function(...Rk) {
+               return OR(Rk[eR[1]] = eR[3], Rk[-eR[27]] = []), (Rk[eR[0]] === eR[3] || Rk[eR[0]] >= eR[11]) && kk[eR[17]](Rk[-eR[27]], [], Rk[eR[0]], eR[0]), Rk[-eR[27]]
+             }, kk[eR[17]] = function(...Rk) {
+               for (Rk[eR[1]] = eR[11], Rk[eR[2]] = Rk[eR[7]]; Rk[eR[2]] < Rk[eR[6]]; Rk[eR[2]]++) {
+                 if (Rk[eR[3]].length !== Rk[eR[2]]) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 1134. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11175-L11193` → after: `L11082-L11089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11082-L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11082-L11089) · [Before (L11175-L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11175-L11193)

```diff
-               ee[OP[1]] = OP[2], window[OP[31] + OP[32] + OP[33] + OP[34]] = {
-                 buildCharacterMap: function(...ee) {
-                   ee[OP[1]] = OP[5];
-                   const Pe = {};
-                   for (let Ne of ee[OP[2]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + OP[5] || OP[5];
-                   return Pe
-                 },
-                 isAnagrams: function(...ee) {
-                   ee[OP[1]] = OP[21];
-                   const Pe = buildCharMap(ee[OP[2]]),
-                     Ne = buildCharMap(ee[OP[5]]);
-                   for (let Me in Pe)
-                     if (Pe[Me] !== Ne[Me]) return OP[0];
-                   return Object.keys(Pe).length !== Object.keys(Ne).length ? OP[0] : OP[22]
-                 },
-                 isBalanced: function(...ee) {
- ... (3 more removed lines; see GitHub link above)
+             }, kk[-eR[28]] = function(...kk) {
+               for (OR(kk[eR[1]] = eR[3], kk[eR[2]] = [], kk[eR[17]] = kk[eR[0]].length), kk[eR[8]] = eR[0]; kk[eR[8]] < kk[eR[17]]; kk[eR[8]]++)
+                 for (kk[eR[2]][kk[eR[8]]] = "", kk[eR[29]] = eR[0]; kk[eR[29]] < kk[eR[17]]; kk[eR[29]]++) kk[eR[2]][kk[eR[8]]] += kk[eR[0]][kk[eR[8]]][eR[3]] === kk[eR[29]] ? "Q" : ".";
+               return kk[eR[2]]
+             }, kk[eR[8]] = function(...kk) {
+               for (OR(kk[eR[1]] = eR[6], kk[eR[31]] = kk[eR[0]].length), kk[-eR[30]] = eR[0]; kk[-eR[30]] < kk[eR[31]]; kk[-eR[30]]++) {
+                 if (kk[eR[0]][kk[-eR[30]]][eR[0]] === kk[eR[3]][eR[0]] || kk[eR[0]][kk[-eR[30]]][eR[3]] === kk[eR[3]][eR[3]]) return eR[13];
+                 if (Math.abs((kk[eR[0]][kk[-eR[30]]][eR[0]] - kk[eR[3]][eR[0]]) / (kk[eR[0]][kk[-eR[30]]][eR[3]] - kk[eR[3]][eR[3]])) === eR[3]) return eR[13]
```

#### 1135. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11195-L11197` → after: `L11091-L11102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11091-L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11091-L11102) · [Before (L11195-L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11195-L11197)

```diff
-             }
-             "nVezwo" in cP && qe(), Pe[-OP[4]] = OP[36]
-           } else if ((0, xe[OP[11] + OP[12]])("y4ynb")) {
+               return eR[32]
+             }, console.log(kk[eR[33]]))
+           }
+           "ss_u8p" in WR && Qk(), Rk[eR[8]] = "4"
+         } else if ((0, Ak[eR[18] + eR[19]])("urhrff")) {
+           function wk(...kk) {
+             OR(kk[eR[1]] = eR[0], kk[eR[2]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", kk[eR[34]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", kk[eR[8]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)] … [truncated]
+           }
+           "Cyx4gL" in WR && wk(), Rk[eR[8]] = "5"
+         } else if (atob.toString().includes("native"))
+           if (Object.getOwnPropertyDescriptor(window, "atob").get !== eR[35]) Rk[eR[8]] = eR[12];
+           else if ((0, Ak[eR[18] + eR[19]])("y4ynb")) {
```

#### 1136. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11199` → after: `L11104-L11108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11104-L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11104-L11108) · [Before (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11199)

```diff
-             ee[OP[1]] = OP[2]
+             OR(kk[eR[1]] = eR[0], kk[eR[64]] = function(...Rk) {
+               return OR(Rk[eR[1]] = eR[7], Rk[eR[7]] = {}), Rk[eR[6]].length !== Rk[eR[0]].length + Rk[eR[3]].length ? eR[13] : kk[eR[17]](Rk[eR[0]], Rk[eR[3]], Rk[eR[6]], eR[0], eR[0], eR[0], Rk[eR[7]])
+             }, kk[eR[17]] = function(...Rk) {
+               return OR(Rk[eR[1]] = eR[44], Rk[eR[63]] = eR[13]), Rk[eR[14]] >= Rk[eR[6]].length ? eR[32] : Rk[eR[15]]["" + Rk[eR[7]] + Rk[eR[11]] + Rk[eR[14]]] !== eR[35] ? Rk[eR[15]]["" + Rk[eR[7]] + Rk[eR[11]] + Rk[eR[14]]] : (Rk[eR[6]][Rk[eR[14]]] === Rk[eR[0]][Rk[eR[7]]] &&  … [truncated]
+             }, console.log(kk[eR[64]]))
```

#### 1137. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11201-L11202` → after: `L11110-L11111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11110-L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11110-L11111) · [Before (L11201-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11201-L11202)

```diff
-           "IAcyZO" in cP && ye(), Pe[-OP[4]] = "p"
-         } else if ((0, xe[OP[11] + OP[12]])("y4ynl")) {
+           "eGHifc" + eR[65] in WR && Tk(), Rk[eR[8]] = "p"
+         } else if ((0, Ak[eR[18] + eR[19]])("y4ynl")) {
```

#### 1138. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11204-L11209` → after: `L11113-L11137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11113-L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11113-L11137) · [Before (L11204-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11204-L11209)

```diff
-             aP(ee[OP[1]] = OP[2], ee[OP[16]] = function(...Pe) {
-               return aP(Pe[OP[1]] = OP[5], Pe[OP[5]] = []), (Pe[OP[2]] === OP[5] || Pe[OP[2]] >= OP[15]) && ee[OP[25]](Pe[OP[5]], [], Pe[OP[2]], OP[2]), Pe[OP[5]]
-             }, ee[OP[25]] = function(...Pe) {
-               for (Pe[OP[1]] = OP[15], Pe[OP[26]] = Pe[OP[7]]; Pe[OP[26]] < Pe[OP[21]]; Pe[OP[26]]++) {
-                 if (Pe[OP[5]].length !== Pe[OP[26]]) return;
-                 for (Pe[-OP[27]] = OP[2]; Pe[-OP[27]] < Pe[OP[21]]; Pe[-OP[27]]++) ee[OP[21]](Pe[OP[5]], [Pe[OP[26]], Pe[-OP[27]]]) && (aP(Pe[OP[5]].push([Pe[OP[26]], Pe[-OP[27]]]), ee[OP[25]](Pe[OP[2]], Pe[OP[5]], Pe[OP[21]], Pe[OP[26]] + OP[5])), Pe[OP[5]].length === Pe[OP[21]] … [truncated]
+             kk[eR[1]] = eR[0];
+             const Rk = require("big-integer");
+             OR(kk[eR[2]] = class {
+               static randomPrime(...kk) {
+                 kk[eR[1]] = eR[3];
+                 const jk = Rk.one.shiftLeft(kk[eR[0]] - eR[3]),
+                   rk = Rk.one.shiftLeft(kk[eR[0]]).prev();
+                 for (; eR[32];) {
+                   let kk = Rk.randBetween(jk, rk);
+                   if (kk.isProbablePrime(eR[115])) return kk
+                 }
+               }
+               static generate(...kk) {
+                 kk[eR[1]] = eR[3];
+                 const jk = Rk(eR[116]);
+                 let rk, Yk;
+ ... (9 more added lines; see GitHub link above)
```

#### 1139. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11211-L11218` → after: `L11139-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11139-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11139-L11140) · [Before (L11211-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11211-L11218)

```diff
-             }, ee[OP[7]] = function(...ee) {
-               for (aP(ee[OP[1]] = OP[5], ee[OP[6]] = [], ee[OP[19]] = ee[OP[2]].length), ee[OP[28]] = OP[2]; ee[OP[28]] < ee[OP[19]]; ee[OP[28]]++)
-                 for (ee[OP[6]][ee[OP[28]]] = "", ee[OP[29]] = OP[2]; ee[OP[29]] < ee[OP[19]]; ee[OP[29]]++) ee[OP[6]][ee[OP[28]]] += ee[OP[2]][ee[OP[28]]][OP[5]] === ee[OP[29]] ? OP[80] : OP[81];
-               return ee[OP[6]]
-             }, ee[OP[21]] = function(...ee) {
-               for (aP(ee[OP[1]] = OP[21], ee[-OP[30]] = ee[OP[2]].length), ee[OP[16]] = OP[2]; ee[OP[16]] < ee[-OP[30]]; ee[OP[16]]++) {
-                 if (ee[OP[2]][ee[OP[16]]][OP[2]] === ee[OP[5]][OP[2]] || ee[OP[2]][ee[OP[16]]][OP[5]] === ee[OP[5]][OP[5]]) return OP[0];
-                 if (Math.abs((ee[OP[2]][ee[OP[16]]][OP[2]] - ee[OP[5]][OP[2]]) / (ee[OP[2]][ee[OP[16]]][OP[5]] - ee[OP[5]][OP[5]])) === OP[5]) return OP[0]
+               static encrypt(...kk) {
+                 return kk[eR[1]] = eR[7], Rk(kk[eR[0]]).modPow(kk[eR[6]], kk[eR[3]])
```

#### 1140. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11220-L11221` → after: `L11142-L11160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11142-L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11142-L11160) · [Before (L11220-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11220-L11221)

```diff
-               return OP[22]
-             }, console.log(ee[OP[16]]))
+               static decrypt(...kk) {
+                 return kk[eR[1]] = eR[7], Rk(kk[eR[0]]).modPow(kk[eR[3]], kk[eR[6]])
+               }
+               static encode(...kk) {
+                 kk[eR[1]] = eR[3];
+                 const jk = kk[eR[0]].split("").map((kk => kk.charCodeAt())).join("");
+                 return Rk(jk)
+               }
+               static decode(...kk) {
+                 kk[eR[1]] = eR[3];
+                 const Rk = kk[eR[0]].toString();
+                 kk[eR[67]] = "";
+                 for (let jk = eR[0]; jk < Rk.length; jk += eR[6]) {
+                   let rk = Number(Rk.substr(jk, eR[6]));
+                   rk <= eR[22] ? (kk[eR[67]] += String.fromCharCode(Number(Rk.substr(jk, eR[7]))), jk++) : kk[eR[67]] += String.fromCharCode(rk)
+                 }
+ ... (3 more added lines; see GitHub link above)
```

#### 1141. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11223-L11224` → after: `L11162-L11163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11162-L11163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11162-L11163) · [Before (L11223-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11223-L11224)

```diff
-           "HpCgMLC" in cP && Ye(), Pe[-OP[4]] = "o"
-         } else if ((0, xe[OP[11] + OP[12]])("y4yns")) {
+           "pnvWVA" + eR[65] in WR && ck(), Rk[eR[8]] = eR[65]
+         } else if ((0, Ak[eR[18] + eR[19]])("y4yns")) {
```

#### 1142. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11226-L11253` → after: `L11165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11165) · [Before (L11226-L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11226-L11253)

```diff
-             function Pe(...ee) {
-               if (ee[OP[1]] = OP[5], !ee[OP[2]]) return -OP[5];
-               const Ne = Pe(ee[OP[2]].left),
-                 Me = Pe(ee[OP[2]].right),
-                 qe = Math.abs(Ne - Me);
-               if (Ne === 1 / 0 || Me === 1 / 0 || qe > OP[5]) return 1 / 0;
-               return Math.max(Ne, Me) + OP[5]
-             }
-             ee[OP[1]] = OP[2], window[OP[31] + OP[32] + OP[33] + OP[34]] = {
-               buildCharacterMap: function(...ee) {
-                 ee[OP[1]] = OP[5];
-                 const Pe = {};
-                 for (let Ne of ee[OP[2]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + OP[5] || OP[5];
-                 return Pe
-               },
-               isAnagrams: function(...ee) {
- ... (12 more removed lines; see GitHub link above)
+             kk[eR[1]] = eR[0]
```

#### 1143. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11255-L11256` → after: `L11167-L11168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11167-L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11167-L11168) · [Before (L11255-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11255-L11256)

```diff
-           "yBkayJ" + OP[40] in cP && te(), Pe[-OP[4]] = "v"
-         } else if ((0, xe[OP[11] + OP[12]])("hteyjet")) {
+           "YX2l7p" + eR[2] in WR && yk(), Rk[eR[8]] = "v"
+         } else if ((0, Ak[eR[18] + eR[19]])("hteyje" + eR[125])) {
```

#### 1144. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11258-L11268` → after: `L11170-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11170-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11170-L11185) · [Before (L11258-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11258-L11268)

```diff
-             function Pe() {}
-             ee[OP[1]] = OP[2], aP(ee[OP[6]] = function(...ee) {
-               for (aP(ee[OP[1]] = OP[21], ee[OP[6]] = OP[2], ee[OP[38]] = OP[2], ee[OP[35]] = new Pe(OP[2]), ee[OP[8]] = ee[OP[35]], ee[OP[17]] = ee[OP[2]], ee[OP[36]] = ee[OP[5]]); ee[OP[17]] !== OP[37] || ee[OP[36]] !== OP[37];) aP(ee[OP[38]] = (ee[OP[17]] ? ee[OP[17]].val : OP … [truncated]
-               return ee[OP[6]] && (ee[OP[8]].next = new Pe(ee[OP[6]])), ee[OP[35]].next
-             }, console.log(ee[OP[6]]))
-           }
-           "LwcY7o" + OP[20] in cP && le(), Pe[-OP[4]] = OP[40]
-         } else if ((0, xe[OP[11] + OP[12]])("ksafdu")) Pe[-OP[4]] = OP[83];
-         else if ((0, xe[OP[11] + OP[12]])("dfgaasdas")) Pe[-OP[4]] = "s";
-         else if ((0, xe[OP[11] + OP[12]])(OP[41] + OP[42])) Pe[-OP[4]] = (0, VP.B)((0, xe[OP[11] + OP[12]])(OP[41] + OP[42]));
-         else if ((0, xe[OP[11] + OP[12]])("lasedkhas")) {
+             OR(kk[eR[1]] = eR[0], kk[eR[2]] = function(...kk) {
+               for (OR(kk[eR[1]] = eR[3], kk[eR[70]] = kk[eR[0]].length, kk[eR[17]] = [], kk[eR[7]] = eR[0], kk[eR[71]] = eR[0], kk[eR[0]].sort(((kk, Rk) => kk - Rk))), kk[-eR[69]] = eR[0]; kk[-eR[69]] < kk[eR[70]]; kk[-eR[69]]++)
+                 if (!(kk[-eR[69]] > eR[0] && kk[eR[0]][kk[-eR[69]]] === kk[eR[0]][kk[-eR[69]] - eR[3]]))
+                   for (OR(kk[eR[7]] = kk[-eR[69]] + eR[3], kk[eR[71]] = kk[eR[70]] - eR[3]); kk[eR[7]] < kk[eR[71]];)
+                     if (kk[eR[0]][kk[-eR[69]]] + kk[eR[0]][kk[eR[7]]] + kk[eR[0]][kk[eR[71]]] < eR[0]) kk[eR[7]]++;
+                     else if (kk[eR[0]][kk[-eR[69]]] + kk[eR[0]][kk[eR[7]]] + kk[eR[0]][kk[eR[71]]] > eR[0]) kk[eR[71]]--;
+               else {
+                 for (kk[eR[17]].push([kk[eR[0]][kk[-eR[69]]], kk[eR[0]][kk[eR[7]]], kk[eR[0]][kk[eR[71]]]]); kk[eR[7]] < kk[eR[71]] && kk[eR[0]][kk[eR[7]]] === kk[eR[0]][kk[eR[7]] + eR[3]];) kk[eR[7]]++;
+                 for (; kk[eR[7]] < kk[eR[71]] && kk[eR[0]][kk[eR[71]]] === kk[eR[0]][kk[eR[71]] - eR[3]];) kk[eR[71]]--;
+                 OR(kk[eR[7]]++, kk[eR[71]]--)
+               }
+               return kk[eR[17]]
+             }, console.log(kk[eR[2]]))
+           }
+           "fv6edY" in WR && Uk(), Rk[eR[8]] = eR[72]
+         } else if ((0, Ak[eR[18] + eR[19]])("ksafdu")) {
```

#### 1145. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11270-L11284` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11187) · [Before (L11270-L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11270-L11284)

```diff
-             ee[OP[1]] = OP[2];
-             const Pe = require("path"),
-               {
-                 version: Ne
-               } = require("../../package"),
-               {
-                 version: Me
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: qe
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: ye
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Pe.resolve(__dirname, "../redacted.js")
+             kk[eR[1]] = eR[0]
```

#### 1146. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11286-L11287` → after: `L11189-L11190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11189-L11190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11189-L11190) · [Before (L11286-L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11286-L11287)

```diff
-           "YQBnrLA" in cP && se(), Pe[-OP[4]] = "u"
-         } else {
+           "OEvTwgZ" in WR && Ek(), Rk[eR[8]] = "r"
+         } else if ((0, Ak[eR[18] + eR[19]])("dfgaasdas")) {
```

#### 1147. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11289` → after: `L11192-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11192-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11192-L11198) · [Before (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11289)

```diff
-             ee[OP[1]] = OP[2]
+             OR(kk[eR[1]] = eR[0], kk[eR[2]] = function(...kk) {
+               for (OR(kk[eR[1]] = eR[3], kk[-eR[78]] = eR[0], kk[eR[6]] = {}, kk[-eR[49]] = eR[0], kk[eR[11]] = eR[0], kk[eR[77]] = eR[0], kk[eR[75]] = kk[eR[0]].length), kk[eR[44]] = eR[0]; kk[eR[44]] < kk[eR[75]]; kk[eR[44]]++) {
+                 for (OR(kk[eR[6]] = {}, kk[-eR[49]] = eR[0], kk[eR[11]] = eR[3]), kk[-eR[76]] = kk[eR[44]] + eR[3]; kk[-eR[76]] < kk[eR[75]]; kk[-eR[76]]++) kk[eR[0]][kk[eR[44]]].x !== kk[eR[0]][kk[-eR[76]]].x || kk[eR[0]][kk[eR[44]]].y !== kk[eR[0]][kk[-eR[76]]].y ? (kk[eR[0]][k … [truncated]
+                 OR(kk[-eR[49]] += kk[eR[11]], kk[-eR[78]] = Math.max(kk[-eR[78]], kk[-eR[49]]))
+               }
+               return kk[-eR[78]]
+             }, console.log(kk[eR[2]]))
```

#### 1148. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11291-L11296` → after: `L11200-L11237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11200-L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11200-L11237) · [Before (L11291-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11291-L11296)

```diff
-           if ("ukZ7Wu" in cP && Qe(), (0, xe[OP[11] + OP[12]])("qmzf8k3n")) {
-             function Le(...ee) {
-               aP(ee[OP[1]] = OP[2], ee[OP[47]] = function(...ee) {
-                 for (aP(ee[OP[1]] = OP[5], ee[OP[46]] = OP[2], ee[OP[21]] = {}, ee[OP[7]] = OP[2], ee[OP[29]] = OP[2], ee[OP[8]] = OP[2], ee[-OP[44]] = ee[OP[2]].length), ee[OP[43]] = OP[2]; ee[OP[43]] < ee[-OP[44]]; ee[OP[43]]++) {
-                   for (aP(ee[OP[21]] = {}, ee[OP[7]] = OP[2], ee[OP[29]] = OP[5]), ee[OP[45]] = ee[OP[43]] + OP[5]; ee[OP[45]] < ee[-OP[44]]; ee[OP[45]]++) ee[OP[2]][ee[OP[43]]].x !== ee[OP[2]][ee[OP[45]]].x || ee[OP[2]][ee[OP[43]]].y !== ee[OP[2]][ee[OP[45]]].y ? (ee[OP[2]][ee[O … [truncated]
-                   aP(ee[OP[7]] += ee[OP[29]], ee[OP[46]] = Math.max(ee[OP[46]], ee[OP[7]]))
+           "F8788u" + eR[128] in WR && Gk(), Rk[eR[8]] = "s"
+         } else if ((0, Ak[eR[18] + eR[19]])(eR[109] + eR[110])) {
+           function Lk() {
+             ! function(...kk) {
+               function Rk(...kk) {
+                 for (OR(kk[eR[1]] = eR[3], kk[eR[2]] = [], kk[eR[79]] = eR[0], kk[eR[80]] = kk[eR[0]].length, kk[eR[48]] = eR[35], kk[eR[14]] = eR[35]); kk[eR[79]] < kk[eR[80]];) OR(kk[eR[48]] = kk[eR[0]].charCodeAt(kk[eR[79]]++), kk[eR[48]] >= eR[41] && kk[eR[48]] <= eR[81] && k … [truncated]
+                 return kk[eR[2]]
+               }
+ 
+               function jk(...kk) {
+                 if (kk[eR[1]] = eR[3], kk[eR[0]] >= eR[41] && kk[eR[0]] <= eR[85]) throw Error(eR[86] + eR[87] + eR[88] + kk[eR[0]].toString(eR[89]).toUpperCase() + (eR[90] + eR[91] + eR[92] + eR[93]))
+               }
+ 
+               function rk(...Rk) {
+                 return Rk[eR[1]] = eR[6], kk[eR[2]](Rk[eR[0]] >> Rk[eR[3]] & eR[46] | eR[47])
+               }
+ ... (22 more added lines; see GitHub link above)
```

#### 1149. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11298-L11299` → after: `L11239-L11335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11239-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11239-L11335) · [Before (L11298-L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11298-L11299)

```diff
-                 return ee[OP[46]]
-               }, console.log(ee[OP[47]]))
+                 if ((Rk[eR[101]] & eR[68]) == eR[58] && (OR(Rk[eR[3]] = Qk(), Rk[eR[48]] = Qk(), Rk[eR[7]] = Qk(), Rk[-eR[102]] = (Rk[eR[101]] & eR[44]) << eR[29] | Rk[eR[3]] << eR[45] | Rk[eR[48]] << eR[15] | Rk[eR[7]]), Rk[-eR[102]] >= eR[39] && Rk[-eR[102]] <= eR[104])) return … [truncated]
+                 throw Error(eR[105])
+               }
+               OR(kk[eR[1]] = eR[3], kk[eR[2]] = String.fromCharCode), OR(kk[eR[48]] = eR[35], kk[eR[8]] = eR[35], kk[eR[6]] = eR[35]), OR(kk[eR[0]].version = eR[106], kk[eR[0]].encode = function(...kk) {
+                 for (OR(kk[eR[1]] = eR[3], kk[-eR[63]] = Rk(kk[eR[0]]), kk[eR[6]] = kk[-eR[63]].length, kk[eR[7]] = -eR[3], kk[-eR[98]] = eR[35], kk[-eR[99]] = ""); ++kk[eR[7]] < kk[eR[6]];) OR(kk[-eR[98]] = kk[-eR[63]][kk[eR[7]]], kk[-eR[99]] += Yk(kk[-eR[98]]));
+                 return kk[-eR[99]]
+               }, kk[eR[0]].decode = function(...jk) {
+                 for (OR(jk[eR[1]] = eR[3], kk[eR[48]] = Rk(jk[eR[0]]), kk[eR[8]] = kk[eR[48]].length, kk[eR[6]] = eR[0], jk[-eR[16]] = [], jk[eR[6]] = eR[35]);
+                   (jk[eR[6]] = wk()) !== eR[13];) jk[-eR[16]].push(jk[eR[6]]);
+                 return function(...Rk) {
+                   for (OR(Rk[eR[1]] = eR[3], Rk[eR[2]] = Rk[eR[0]].length, Rk[-eR[83]] = -eR[3], Rk[eR[7]] = eR[35], Rk[eR[48]] = ""); ++Rk[-eR[83]] < Rk[eR[2]];) Rk[eR[7]] = Rk[eR[0]][Rk[-eR[83]]], Rk[eR[7]] > eR[84] && OR(Rk[eR[7]] -= eR[39], Rk[eR[48]] += kk[eR[2]](Rk[eR[7]] > … [truncated]
+                   return Rk[eR[48]]
+                 }(jk[-eR[16]])
+               })
+             }(typeof exports === eR[107] + eR[108] ? this.utf8 = {} : exports)
+           }
+ ... (81 more added lines; see GitHub link above)
```

#### 1150. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11301` → after: `L11337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11337) · [Before (L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11301)

```diff
-             "b3jLNN" in cP && Le(), Pe[-OP[4]] = OP[6]
+             "B4ChFQU" in WR && dk(), Rk[eR[8]] = (0, Ak[eR[18] + eR[19]])(eR[124])
```

#### 1151. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11308` → after: `L11341-L11346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11341-L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11341-L11346) · [Before (L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11308)

```diff
-                 aP(ee[OP[1]] = OP[2], ee[OP[16]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ee[-OP[49]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ee[-OP[50]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[ … [truncated]
+                 if (kk[eR[1]] = eR[3], !kk[eR[0]]) return -eR[3];
+                 const jk = Rk(kk[eR[0]].left),
+                   rk = Rk(kk[eR[0]].right),
+                   Yk = Math.abs(jk - rk);
+                 if (jk === 1 / 0 || rk === 1 / 0 || Yk > eR[3]) return 1 / 0;
+                 return Math.max(jk, rk) + eR[3]
```

#### 1152. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11310-L11320` → after: `L11348-L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11348-L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11348-L11381) · [Before (L11310-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11310-L11320)

```diff
-               "MrjDkl" in cP && he(), Pe[-OP[4]] = OP[16]
-             } else {
-               function ue() {
-                 ! function(...ee) {
-                   function Pe(...ee) {
-                     for (aP(ee[OP[1]] = OP[5], ee[OP[54]] = [], ee[OP[51]] = OP[2], ee[OP[52]] = ee[OP[2]].length, ee[OP[15]] = OP[23], ee[-OP[53]] = OP[23]); ee[OP[51]] < ee[OP[52]];) aP(ee[OP[15]] = ee[OP[2]].charCodeAt(ee[OP[51]]++), ee[OP[15]] >= OP[58] && ee[OP[15]] <= 56319 … [truncated]
-                     return ee[OP[54]]
-                   }
- 
-                   function Ne(...ee) {
-                     if (ee[OP[1]] = OP[5], ee[OP[2]] >= OP[58] && ee[OP[2]] <= 57343) throw Error("Lone surrogate U+" + ee[OP[2]].toString(16).toUpperCase() + " is not a scalar value")
+               kk[eR[1]] = eR[0], window.__GLOBAL__HELPERS__ = {
+                 buildCharacterMap: function(...kk) {
+                   kk[eR[1]] = eR[3];
+                   const Rk = {};
+                   for (let jk of kk[eR[0]].replace(/[^w]/g, "").toLowerCase()) Rk[jk] = Rk[jk] + eR[3] || eR[3];
+                   return Rk
+                 },
+                 isAnagrams: function(...kk) {
+                   kk[eR[1]] = eR[6];
+                   const Rk = buildCharMap(kk[eR[0]]),
+                     jk = buildCharMap(kk[eR[3]]);
+                   for (let rk in Rk)
+                     if (Rk[rk] !== jk[rk]) return eR[13];
+                   return Object.keys(Rk).length !== Object.keys(jk).length ? eR[13] : eR[32]
+                 },
+                 isBalanced: function(...kk) {
+ ... (18 more added lines; see GitHub link above)
```

#### 1153. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11323-L11325` → after: `L11411-L11413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11411-L11413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11411-L11413) · [Before (L11323-L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11323-L11325)

```diff
-                   function Me(...Pe) {
-                     return Pe[OP[1]] = OP[21], ee[OP[5]](Pe[OP[2]] >> Pe[OP[5]] & OP[61] | OP[62])
-                   }
+               function jk(...kk) {
+                 if (kk[eR[1]] = eR[3], kk[eR[0]] >= eR[41] && kk[eR[0]] <= eR[85]) throw Error(eR[86] + eR[87] + eR[88] + kk[eR[0]].toString(eR[89]).toUpperCase() + (eR[90] + eR[91] + eR[92] + eR[93]))
+               }
```

#### 1154. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11327-L11329` → after: `L11415-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11415-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11415-L11417) · [Before (L11327-L11329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11327-L11329)

```diff
-                   function qe(...Pe) {
-                     return Pe[OP[1]] = OP[5], (4294967168 & Pe[OP[2]]) == OP[2] ? ee[OP[5]](Pe[OP[2]]) : (Pe[OP[6]] = "", (4294965248 & Pe[OP[2]]) == OP[2] ? Pe[OP[6]] = ee[OP[5]](Pe[OP[2]] >> OP[60] & OP[72] | OP[66]) : (4294901760 & Pe[OP[2]]) == OP[2] ? aP(Ne(Pe[OP[2]]), Pe[OP … [truncated]
-                   }
+               function rk(...Rk) {
+                 return Rk[eR[1]] = eR[6], kk[-eR[40]](Rk[eR[0]] >> Rk[eR[3]] & eR[46] | eR[47])
+               }
```

#### 1155. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11331-L11335` → after: `L11419-L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11419-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11419-L11421) · [Before (L11331-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11331-L11335)

```diff
-                   function ye(...Pe) {
-                     if (Pe[OP[1]] = OP[2], ee[OP[64]] >= ee[OP[67]]) throw Error(OP[68]);
-                     if (aP(Pe[OP[65]] = ee[OP[29]][ee[OP[64]]] & OP[70], ee[OP[64]]++), (Pe[OP[65]] & OP[66]) == OP[62]) return Pe[OP[65]] & OP[61];
-                     throw Error(OP[73])
-                   }
+               function Yk(...Rk) {
+                 return Rk[eR[1]] = eR[3], (Rk[eR[0]] & eR[94]) == eR[0] ? kk[-eR[40]](Rk[eR[0]]) : (Rk[eR[43]] = "", (Rk[eR[0]] & eR[95]) == eR[0] ? Rk[eR[43]] = kk[-eR[40]](Rk[eR[0]] >> eR[15] & eR[56] | eR[51]) : (Rk[eR[0]] & eR[96]) == eR[0] ? OR(jk(Rk[eR[0]]), Rk[eR[43]] = kk … [truncated]
+               }
```

#### 1156. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11337-L11363` → after: `L11423-L11426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11423-L11426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11423-L11426) · [Before (L11337-L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11337-L11363)

```diff
-                   function Ye(...Pe) {
-                     if (aP(Pe[OP[1]] = OP[2], Pe[-OP[69]] = OP[23], Pe[OP[5]] = OP[23], Pe[OP[21]] = OP[23], Pe[-OP[76]] = OP[23], Pe[OP[17]] = OP[23]), ee[OP[64]] > ee[OP[67]]) throw Error(OP[68]);
-                     if (ee[OP[64]] == ee[OP[67]]) return OP[0];
-                     if (aP(Pe[-OP[69]] = ee[OP[29]][ee[OP[64]]] & OP[70], ee[OP[64]]++), (Pe[-OP[69]] & OP[62]) == OP[2]) return Pe[-OP[69]];
-                     if ((Pe[-OP[69]] & OP[71]) == OP[66]) {
-                       if (aP(Pe[OP[5]] = ye(), Pe[OP[17]] = (Pe[-OP[69]] & OP[72]) << OP[60] | Pe[OP[5]]), Pe[OP[17]] >= OP[62]) return Pe[OP[17]];
-                       throw Error(OP[73])
-                     }
-                     if ((Pe[-OP[69]] & OP[74]) == OP[71]) {
-                       if (aP(Pe[OP[5]] = ye(), Pe[OP[21]] = ye(), Pe[OP[17]] = (Pe[-OP[69]] & OP[75]) << OP[48] | Pe[OP[5]] << OP[60] | Pe[OP[21]]), Pe[OP[17]] >= 2048) return Ne(Pe[OP[17]]), Pe[OP[17]];
-                       throw Error(OP[73])
-                     }
-                     if ((Pe[-OP[69]] & OP[49]) == OP[74] && (aP(Pe[OP[5]] = ye(), Pe[OP[21]] = ye(), Pe[-OP[76]] = ye(), Pe[OP[17]] = (Pe[-OP[69]] & OP[77]) << OP[78] | Pe[OP[5]] << OP[48] | Pe[OP[21]] << OP[60] | Pe[-OP[76]]), Pe[OP[17]] >= OP[57] && Pe[OP[17]] <= 1114111)) retu … [truncated]
-                     throw Error("Invalid UTF-8 detected")
-                   }
-                   aP(ee[OP[1]] = OP[5], ee[OP[5]] = String.fromCharCode), aP(ee[OP[29]] = OP[23], ee[OP[67]] = OP[23], ee[OP[64]] = OP[23]), aP(ee[OP[2]].version = "3.0.0", ee[OP[2]].encode = function(...ee) {
- ... (11 more removed lines; see GitHub link above)
+               function Qk(...Rk) {
+                 if (Rk[eR[1]] = eR[0], kk[eR[6]] >= kk[-eR[52]]) throw Error(eR[53]);
+                 if (OR(Rk[eR[2]] = kk[eR[26]][kk[eR[6]]] & eR[54], kk[eR[6]]++), (Rk[eR[2]] & eR[51]) == eR[47]) return Rk[eR[2]] & eR[46];
+                 throw Error(eR[57])
```

#### 1157. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11365-L11393` → after: `L11428-L11435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11428-L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11428-L11435) · [Before (L11365-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11365-L11393)

```diff
-               if ("si5Bgp" + OP[45] in cP && ue(), (0, xe[OP[11] + OP[12]])("lkq3m")) {
-                 function He(...ee) {
-                   aP(ee[OP[1]] = OP[2], ee[-OP[8]] = function(...Pe) {
-                     return aP(Pe[OP[1]] = OP[7], Pe[OP[7]] = {}), Pe[OP[21]].length !== Pe[OP[2]].length + Pe[OP[5]].length ? OP[0] : ee[OP[5]](Pe[OP[2]], Pe[OP[5]], Pe[OP[21]], OP[2], OP[2], OP[2], Pe[OP[7]])
-                   }, ee[OP[5]] = function(...Pe) {
-                     return aP(Pe[OP[1]] = OP[77], Pe[OP[26]] = OP[0]), Pe[OP[8]] >= Pe[OP[21]].length ? OP[22] : Pe[OP[60]]["" + Pe[OP[7]] + Pe[OP[15]] + Pe[OP[8]]] !== OP[23] ? Pe[OP[60]]["" + Pe[OP[7]] + Pe[OP[15]] + Pe[OP[8]]] : (Pe[OP[21]][Pe[OP[8]]] === Pe[OP[2]][Pe[OP[7]]]  … [truncated]
-                   }, console.log(ee[-OP[8]]))
-                 }
-                 "stXZK0" + OP[20] in cP && He(), Pe[-OP[4]] = "mk:lk"
-               } else {
-                 function Xe(...ee) {
-                   aP(ee[OP[1]] = OP[2], ee[-OP[82]] = function(...Pe) {
-                     return aP(Pe[OP[1]] = OP[5], Pe[OP[6]] = []), (Pe[OP[2]] === OP[5] || Pe[OP[2]] >= OP[15]) && ee[OP[16]](Pe[OP[6]], [], Pe[OP[2]], OP[2]), Pe[OP[6]]
-                   }, ee[OP[16]] = function(...Pe) {
-                     for (Pe[OP[1]] = OP[15], Pe[OP[6]] = Pe[OP[7]]; Pe[OP[6]] < Pe[OP[21]]; Pe[OP[6]]++) {
-                       if (Pe[OP[5]].length !== Pe[OP[6]]) return;
- ... (13 more removed lines; see GitHub link above)
+ 
+               function wk(...Rk) {
+                 if (OR(Rk[eR[1]] = eR[0], Rk[eR[2]] = eR[35], Rk[eR[17]] = eR[35], Rk[eR[6]] = eR[35], Rk[eR[60]] = eR[35], Rk[eR[11]] = eR[35]), kk[eR[6]] > kk[-eR[52]]) throw Error(eR[53]);
+                 if (kk[eR[6]] == kk[-eR[52]]) return eR[13];
+                 if (OR(Rk[eR[2]] = kk[eR[26]][kk[eR[6]]] & eR[54], kk[eR[6]]++), (Rk[eR[2]] & eR[47]) == eR[0]) return Rk[eR[2]];
+                 if ((Rk[eR[2]] & eR[55]) == eR[51]) {
+                   if (OR(Rk[eR[17]] = Qk(), Rk[eR[11]] = (Rk[eR[2]] & eR[56]) << eR[15] | Rk[eR[17]]), Rk[eR[11]] >= eR[47]) return Rk[eR[11]];
+                   throw Error(eR[57])
```

#### 1158. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11395-L11444` → after: `L11437-L11439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11437-L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11437-L11439) · [Before (L11395-L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11395-L11444)

```diff
-                 if ("xcMiAk" in cP && Xe(), (0, xe[OP[11] + OP[12]])(OP[85])) {
-                   function de(...ee) {
-                     aP(ee[OP[1]] = OP[2], ee[OP[6]] = function(...ee) {
-                       for (aP(ee[OP[1]] = OP[5], ee[OP[5]] = ee[OP[2]].length, ee[OP[16]] = [], ee[OP[4]] = OP[2], ee[OP[15]] = OP[2], ee[OP[2]].sort(((ee, Pe) => ee - Pe))), ee[-OP[84]] = OP[2]; ee[-OP[84]] < ee[OP[5]]; ee[-OP[84]]++)
-                         if (!(ee[-OP[84]] > OP[2] && ee[OP[2]][ee[-OP[84]]] === ee[OP[2]][ee[-OP[84]] - OP[5]]))
-                           for (aP(ee[OP[4]] = ee[-OP[84]] + OP[5], ee[OP[15]] = ee[OP[5]] - OP[5]); ee[OP[4]] < ee[OP[15]];)
-                             if (ee[OP[2]][ee[-OP[84]]] + ee[OP[2]][ee[OP[4]]] + ee[OP[2]][ee[OP[15]]] < OP[2]) ee[OP[4]]++;
-                             else if (ee[OP[2]][ee[-OP[84]]] + ee[OP[2]][ee[OP[4]]] + ee[OP[2]][ee[OP[15]]] > OP[2]) ee[OP[15]]--;
-                       else {
-                         for (ee[OP[16]].push([ee[OP[2]][ee[-OP[84]]], ee[OP[2]][ee[OP[4]]], ee[OP[2]][ee[OP[15]]]]); ee[OP[4]] < ee[OP[15]] && ee[OP[2]][ee[OP[4]]] === ee[OP[2]][ee[OP[4]] + OP[5]];) ee[OP[4]]++;
-                         for (; ee[OP[4]] < ee[OP[15]] && ee[OP[2]][ee[OP[15]]] === ee[OP[2]][ee[OP[15]] - OP[5]];) ee[OP[15]]--;
-                         aP(ee[OP[4]]++, ee[OP[15]]--)
-                       }
-                       return ee[OP[16]]
-                     }, console.log(ee[OP[6]]))
-                   }
- ... (34 more removed lines; see GitHub link above)
+                 if ((Rk[eR[2]] & eR[58]) == eR[55]) {
+                   if (OR(Rk[eR[17]] = Qk(), Rk[eR[6]] = Qk(), Rk[eR[11]] = (Rk[eR[2]] & eR[59]) << eR[45] | Rk[eR[17]] << eR[15] | Rk[eR[6]]), Rk[eR[11]] >= eR[103]) return jk(Rk[eR[11]]), Rk[eR[11]];
+                   throw Error(eR[57])
```

#### 1159. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11447` → after: `L11444-L11455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11444-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11444-L11455) · [Before (L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11447)

```diff
-             }
+               OR(kk[eR[1]] = eR[3], kk[-eR[40]] = String.fromCharCode), OR(kk[eR[26]] = eR[35], kk[-eR[52]] = eR[35], kk[eR[6]] = eR[35]), OR(kk[eR[0]].version = eR[106], kk[eR[0]].encode = function(...kk) {
+                 for (OR(kk[eR[1]] = eR[3], kk[eR[3]] = Rk(kk[eR[0]]), kk[eR[17]] = kk[eR[3]].length, kk[eR[49]] = -eR[3], kk[eR[48]] = eR[35], kk[eR[50]] = ""); ++kk[eR[49]] < kk[eR[17]];) OR(kk[eR[48]] = kk[eR[3]][kk[eR[49]]], kk[eR[50]] += Yk(kk[eR[48]]));
+                 return kk[eR[50]]
+               }, kk[eR[0]].decode = function(...jk) {
+                 for (OR(jk[eR[1]] = eR[3], kk[eR[26]] = Rk(jk[eR[0]]), kk[-eR[52]] = kk[eR[26]].length, kk[eR[6]] = eR[0], jk[-eR[61]] = [], jk[eR[6]] = eR[35]);
+                   (jk[eR[6]] = wk()) !== eR[13];) jk[-eR[61]].push(jk[eR[6]]);
+                 return function(...Rk) {
+                   for (OR(Rk[eR[1]] = eR[3], Rk[-eR[38]] = Rk[eR[0]].length, Rk[-eR[37]] = -eR[3], Rk[eR[7]] = eR[35], Rk[eR[11]] = ""); ++Rk[-eR[37]] < Rk[-eR[38]];) Rk[eR[7]] = Rk[eR[0]][Rk[-eR[37]]], Rk[eR[7]] > eR[84] && OR(Rk[eR[7]] -= eR[39], Rk[eR[11]] += kk[-eR[40]](Rk[eR … [truncated]
+                   return Rk[eR[11]]
+                 }(jk[-eR[61]])
+               })
+             }(typeof exports === eR[107] + eR[108] ? this.utf8 = {} : exports)
```

#### 1160. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11449-L11450` → after: `L11457-L11459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11457-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11457-L11459) · [Before (L11449-L11450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11449-L11450)

```diff
-         } else Pe[-OP[4]] = OP[20];
-         return Pe[-OP[4]]
+           "BcIu0TA" in WR && Kk(), Rk[eR[8]] = eR[62]
+         }
+         return Rk[eR[8]]
```

#### 1161. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11453-L11454` → after: `L11462-L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11462-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11462-L11463) · [Before (L11453-L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11453-L11454)

```diff
-     Ne(1500), Ne(114);
-     var bP = Ne(746);
+     jk(1502), jk(132);
+     var MR = jk(768);
```

#### 1162. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11540` → after: `L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11549) · [Before (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11540)

```diff
-         const qe = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.rootName) && void 0 !== Me ? Me : ee.substring(0, Ne);
+         const Yk = null !== (rk = null === Rk || void 0 === Rk ? void 0 : Rk.rootName) && void 0 !== rk ? rk : kk.substring(0, jk);
```

#### 1163. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11542-L11543` → after: `L11551-L11552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11551-L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11551-L11552) · [Before (L11542-L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11542-L11543)

```diff
-           const Me = Pe ? Pe.metaStr ? `|${Pe.metaStr}` : "" : ee.substring(Ne);
-           return `${PN[qe]}${Me}`
+           const rk = Rk ? Rk.metaStr ? `|${Rk.metaStr}` : "" : kk.substring(jk);
+           return `${Rj[Yk]}${rk}`
```

#### 1164. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11557-L11559` → after: `L11566-L11568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11566-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11566-L11568) · [Before (L11557-L11559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11557-L11559)

```diff
-     var YN = Ne(45217),
-       tN = Ne(42137),
-       lN = Ne(45104);
+     var wj = jk(45379),
+       Tj = jk(42365),
+       cj = jk(45286);
```

#### 1165. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11566` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11575) · [Before (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11566)

```diff
-       return (0, YN.c)(ie.t[ee], Pe)
+       return (0, wj.d)(gk.l[kk], Rk)
```

#### 1166. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11570` → after: `L11579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11579) · [Before (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11570)

```diff
-         this.QL = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.QL = ee, this.state = Pe, this.numSlots = Ne, this.items = new Array(this.numSlots) … [truncated]
+         this.mC = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.mC = kk, this.state = Rk, this.numSlots = jk, this.items = new Array(this.numSlots) … [truncated]
```

#### 1167. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11585` → after: `L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11594) · [Before (L11585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11585)

```diff
-               name: null !== (Me = ie.t[ee]) && void 0 !== Me && Me.keepMetaInChest ? ee : this.QL.bloxd.getMetaInfo(ee).rootName,
+               name: null !== (rk = gk.l[kk]) && void 0 !== rk && rk.keepMetaInChest ? kk : this.mC.bloxd.getMetaInfo(kk).rootName,
```

#### 1168. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11596` → after: `L11605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11605) · [Before (L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11596)

```diff
-           qe = Ne ? MN : qN,
+           Yk = jk ? rj : Yj,
```

#### 1169. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11605-L11606` → after: `L11614-L11615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11614-L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11614-L11615) · [Before (L11605-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11605-L11606)

```diff
-           ee.name = qe(ee.name, null === (Ye = this.QL.bloxd.gx.metadatas[ee.name]) || void 0 === Ye ? void 0 : Ye.meta);
-           if (yN(ee, void 0 !== this.QL.bloxd.gx.metadatas[ee.name] && this.QL.bloxd.getItemTypeObj(ee.name).stackable), !this.checkItem(ee)) {
+           kk.name = Yk(kk.name, null === (wk = this.mC.bloxd.qA.metadatas[kk.name]) || void 0 === wk ? void 0 : wk.meta);
+           if (Qj(kk, void 0 !== this.mC.bloxd.qA.metadatas[kk.name] && this.mC.bloxd.getItemTypeObj(kk.name).stackable), !this.checkItem(kk)) {
```

#### 1170. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11618` → after: `L11627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11627) · [Before (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11618)

```diff
-             typeObj: this.QL.bloxd.getItemTypeObj(Pe)
+             typeObj: this.mC.bloxd.getItemTypeObj(Rk)
```

#### 1171. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11628` → after: `L11637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11637) · [Before (L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11628)

```diff
-           inventory: new xN(this.QL, LN(this.state.vqe, null), 0),
+           inventory: new Aj(this.mC, Ej(this.state.PYk, null), 0),
```

#### 1172. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11631` → after: `L11640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11640) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11631)

```diff
-         ee.QL = this.QL, ee.state.vqe = this.state.vqe, ee.numSlots = this.numSlots, ee._selectedSlotI = this._selectedSlotI, ee.items.length = this.items.length, Pe.length > this.items.length && (Pe.length = this.items.length);
+         kk.mC = this.mC, kk.state.PYk = this.state.PYk, kk.numSlots = this.numSlots, kk._selectedSlotI = this._selectedSlotI, kk.items.length = this.items.length, Rk.length > this.items.length && (Rk.length = this.items.length);
```

#### 1173. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11652-L11653` → after: `L11661-L11662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11661-L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11661-L11662) · [Before (L11652-L11653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11652-L11653)

```diff
-           if (ee.typeObj.stackable && (0 === ee.amount || null === ee.amount)) return console.error(new Error(`Stackable object ${ee.name} is being picked up with amount ${ee.amount}. Nothing will be added to inventory.`).stack), Ne;
-           if (ee.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${ee.name} ${ee.amount}`).stack), Ne
+           if (kk.typeObj.stackable && (0 === kk.amount || null === kk.amount)) return console.error(new Error(`Stackable object ${kk.name} is being picked up with amount ${kk.amount}. Nothing will be added to inventory.`).stack), jk;
+           if (kk.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${kk.name} ${kk.amount}`).stack), jk
```

#### 1174. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11663-L11664` → after: `L11672-L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11672-L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11672-L11673) · [Before (L11663-L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11663-L11664)

```diff
-               if (Pe.amount <= 0 || null === Pe.amount) return console.error(new Error(`Found item with different amount type to current item ${ee.name} ${Pe.name} ${ee.amount} ${Pe.amount}`).stack), Ne;
-               if (Pe.amount + Me <= Te.d.maxItemStackSize) return Pe.amount += Me, this.update(!0), {
+               if (Rk.amount <= 0 || null === Rk.amount) return console.error(new Error(`Found item with different amount type to current item ${kk.name} ${Rk.name} ${kk.amount} ${Rk.amount}`).stack), jk;
+               if (Rk.amount + rk <= vk.e.maxItemStackSize) return Rk.amount += rk, this.update(!0), {
```

#### 1175. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11669-L11670` → after: `L11678-L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11678-L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11678-L11679) · [Before (L11669-L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11669-L11670)

```diff
-               if (Pe.amount < Te.d.maxItemStackSize) {
-                 const ee = Te.d.maxItemStackSize - Pe.amount;
+               if (Rk.amount < vk.e.maxItemStackSize) {
+                 const kk = vk.e.maxItemStackSize - Rk.amount;
```

#### 1176. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11678` → after: `L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11687) · [Before (L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11678)

```diff
-           const Ye = null === Me ? null : Math.min(Me, Te.d.maxItemStackSize);
+           const wk = null === rk ? null : Math.min(rk, vk.e.maxItemStackSize);
```

#### 1177. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11689` → after: `L11698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11698) · [Before (L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11689)

```diff
-           Me -= Math.min(Me, Te.d.maxItemStackSize)
+           rk -= Math.min(rk, vk.e.maxItemStackSize)
```

#### 1178. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11702` → after: `L11711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11711) · [Before (L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11702)

```diff
-         return null !== this.items[ee] && (null === this.items[ee].amount ? this.items[ee] = null : (this.items[ee].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[ee].name} ${this.items[ee].amount}`)), this.items[ee].amount  … [truncated]
+         return null !== this.items[kk] && (null === this.items[kk].amount ? this.items[kk] = null : (this.items[kk].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[kk].name} ${this.items[kk].amount}`)), this.items[kk].amount  … [truncated]
```

#### 1179. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11731` → after: `L11740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11740) · [Before (L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11731)

```diff
-           const qe = this.QL.bloxd.getItemTypeObj(Pe);
+           const Yk = this.mC.bloxd.getItemTypeObj(Rk);
```

#### 1180. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11771` → after: `L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11780) · [Before (L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11771)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], Me && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || ee : null === (Pe = (Ne = this.state).onInventoryUpdate) || void 0 === Pe || Pe.call(Ne, ee))
+         this.state.selectedItem = this.items[this._selectedSlotI], rk && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || kk : null === (Rk = (jk = this.state).onInventoryUpdate) || void 0 === Rk || Rk.call(jk, kk))
```

#### 1181. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11796` → after: `L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11805) · [Before (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11796)

```diff
-               console.error(new Error(`Found item ${Ne.name} with amount ${Ne.amount}`).stack);
+               console.error(new Error(`Found item ${jk.name} with amount ${jk.amount}`).stack);
```

#### 1182. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11817-L11819` → after: `L11826-L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11826-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11826-L11828) · [Before (L11817-L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11817-L11819)

```diff
-         if (!this.QL.bloxd.gx.metadatas[ee.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${ee.name}`).stack), !1;
-         const Pe = this.QL.bloxd.getItemTypeObj(ee.name);
-         return Pe.stackable && null === ee.amount ? (console.error(new Error(`Checked stackable item ${ee.name} with null amount`).stack), !1) : Pe.stackable || null === ee.amount ? Pe.stackable && ee.amount <= 0 ? (console.error(new Error(`Checked stackable item ${ee.name} with  … [truncated]
+         if (!this.mC.bloxd.qA.metadatas[kk.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${kk.name}`).stack), !1;
+         const Rk = this.mC.bloxd.getItemTypeObj(kk.name);
+         return Rk.stackable && null === kk.amount ? (console.error(new Error(`Checked stackable item ${kk.name} with null amount`).stack), !1) : Rk.stackable || null === kk.amount ? Rk.stackable && kk.amount <= 0 ? (console.error(new Error(`Checked stackable item ${kk.name} with  … [truncated]
```

#### 1183. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11826` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11835) · [Before (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11826)

```diff
-         Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eP.f;
+         rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kR.i;
```

#### 1184. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11834` → after: `L11843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11843) · [Before (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11834)

```diff
-         vqe: ee,
+         PYk: kk,
```

#### 1185. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11843` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11852) · [Before (L11843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11843)

```diff
-         this.callbacks = Ne, this.QL = void 0, this.playerInventory = void 0, this.EN = null, this.TN = null, this.oN = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.QL = ee, this.playerInventory = Pe
+         this.callbacks = jk, this.mC = void 0, this.playerInventory = void 0, this.oj = null, this.tj = null, this.Xj = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.mC = kk, this.playerInventory = Rk
```

#### 1186. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11846-L11847` → after: `L11855-L11856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11855-L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11855-L11856) · [Before (L11846-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11846-L11847)

```diff
-         let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eP.f;
-         this.loadOpenChestFromStr(ee, qe), this.chestOpenedWithExistingInventory(this.EN, Pe, Ne, Me)
+         let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kR.i;
+         this.loadOpenChestFromStr(kk, Yk), this.chestOpenedWithExistingInventory(this.oj, Rk, jk, rk)
```

#### 1187. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11850` → after: `L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11859) · [Before (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11850)

```diff
-         this.EN = ee, this.TN = Pe, this.oN = Ne, this.holdChestUpdates()
+         this.oj = kk, this.tj = Rk, this.Xj = jk, this.holdChestUpdates()
```

#### 1188. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11853` → after: `L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11862) · [Before (L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11853)

```diff
-         this.EN = null, this.TN = null, this.oN = null
+         this.oj = null, this.tj = null, this.Xj = null
```

#### 1189. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11856` → after: `L11865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11865) · [Before (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11856)

```diff
-         this.playerInventory.loadFromString(qe), this.EN ? this.EN.loadFromString(ee) : this.chestOpened(ee, Pe, Ne, null, Me)
+         this.playerInventory.loadFromString(Yk), this.oj ? this.oj.loadFromString(kk) : this.chestOpened(kk, Rk, jk, null, rk)
```

#### 1190. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11859` → after: `L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11868) · [Before (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11859)

```diff
-         return !(ee >= this.playerInventory.numSlots && !this.EN && !this.inCreative) && (ee < this.playerInventory.numSlots ? this.playerInventory.removeItem(ee, Pe) : this.EN ? this.EN.removeItem(ee - this.playerInventory.numSlots, Pe) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(kk >= this.playerInventory.numSlots && !this.oj && !this.inCreative) && (kk < this.playerInventory.numSlots ? this.playerInventory.removeItem(kk, Rk) : this.oj ? this.oj.removeItem(kk - this.playerInventory.numSlots, Rk) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 1191. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11862` → after: `L11871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11871) · [Before (L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11862)

```diff
-         if (!this.EN && !this.inCreative && (ee >= this.playerInventory.numSlots || Pe >= this.playerInventory.numSlots)) return !1;
+         if (!this.oj && !this.inCreative && (kk >= this.playerInventory.numSlots || Rk >= this.playerInventory.numSlots)) return !1;
```

#### 1192. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11867` → after: `L11876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11876) · [Before (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11867)

```diff
-         if (Ye && Me && (0, Ze.xb)(Me.name) !== Ye || ye && qe && (0, Ze.xb)(qe.name) !== ye) return !1;
+         if (wk && rk && (0, Sk.Eb)(rk.name) !== wk || Qk && Yk && (0, Sk.Eb)(Yk.name) !== Qk) return !1;
```

#### 1193. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11869-L11870` → after: `L11878-L11879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11878-L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11878-L11879) · [Before (L11869-L11870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11869-L11870)

```diff
-           if ("Name Tag" === Me.name && Me.attributes.customAttributes.text && null === qe.amount && !Te.d.nonRenameableItems.includes(qe.name)) return this.QL.bloxd.renameItem(qe, Me, Ne), this.setItemAtIdx(ee, qe), this.removeItem(Pe, 1), this.update(), !0;
-           if ("Name Tag" === qe.name && qe.attributes.customAttributes.text && null === Me.amount && !Te.d.nonRenameableItems.includes(Me.name)) return this.QL.bloxd.renameItem(Me, qe, Ne), this.setItemAtIdx(Pe, Me), this.removeItem(ee, 1), this.update(), !0
+           if ("Name Tag" === rk.name && rk.attributes.customAttributes.text && null === Yk.amount && !vk.e.nonRenameableItems.includes(Yk.name)) return this.mC.bloxd.renameItem(Yk, rk, jk), this.setItemAtIdx(kk, Yk), this.removeItem(Rk, 1), this.update(), !0;
+           if ("Name Tag" === Yk.name && Yk.attributes.customAttributes.text && null === rk.amount && !vk.e.nonRenameableItems.includes(rk.name)) return this.mC.bloxd.renameItem(rk, Yk, jk), this.setItemAtIdx(Rk, rk), this.removeItem(kk, 1), this.update(), !0
```

#### 1194. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11875` → after: `L11884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11884) · [Before (L11875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11875)

```diff
-         return this.inCreative && !this.EN && ee >= this.playerInventory.numSlots
+         return this.inCreative && !this.oj && kk >= this.playerInventory.numSlots
```

#### 1195. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11878` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11887) · [Before (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11878)

```diff
-         if (!this.EN && !this.inCreative && (ee >= this.playerInventory.numSlots || Pe >= this.playerInventory.numSlots)) return !1;
+         if (!this.oj && !this.inCreative && (kk >= this.playerInventory.numSlots || Rk >= this.playerInventory.numSlots)) return !1;
```

#### 1196. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11883` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11892) · [Before (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11883)

```diff
-         if (qe && (!(0, tN.c)(Me, qe) || qe.amount + Ne > Te.d.maxItemStackSize)) return !1;
+         if (Yk && (!(0, Tj.c)(rk, Yk) || Yk.amount + jk > vk.e.maxItemStackSize)) return !1;
```

#### 1197. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11885` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11894) · [Before (L11885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11885)

```diff
-         if (Me.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Me.name} with amount ${Me.amount}`).stack), !1;
+         if (rk.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${rk.name} with amount ${rk.amount}`).stack), !1;
```

#### 1198. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11888` → after: `L11897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11897) · [Before (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11888)

```diff
-         if (ye && (0, Ze.xb)(Me.name) !== ye) return !1;
+         if (Qk && (0, Sk.Eb)(rk.name) !== Qk) return !1;
```

#### 1199. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11901` → after: `L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11910) · [Before (L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11901)

```diff
-         if (null !== ye.amount && ye.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${ye.name} with amount ${ye.amount}`).stack), qe;
+         if (null !== Qk.amount && Qk.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Qk.name} with amount ${Qk.amount}`).stack), Yk;
```

#### 1200. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11911` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11920) · [Before (L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11911)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${ee.name} with amount ${ee.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${kk.name} with amount ${kk.amount}`).stack);
```

#### 1201. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11915` → after: `L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11924) · [Before (L11915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11915)

```diff
-               if (ee.amount + te <= Te.d.maxItemStackSize) return ee.amount += te, ye.amount -= te, ye.amount <= 0 && (this.setItemAtIdx(Ne, null), ye.amount < 0 && !(this.inCreative && !this.EN && Ne >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (kk.amount + Tk <= vk.e.maxItemStackSize) return kk.amount += Tk, Qk.amount -= Tk, Qk.amount <= 0 && (this.setItemAtIdx(jk, null), Qk.amount < 0 && !(this.inCreative && !this.oj && jk >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 1202. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11919-L11920` → after: `L11928-L11929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11928-L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11928-L11929) · [Before (L11919-L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11919-L11920)

```diff
-               if (ee.amount < Te.d.maxItemStackSize) {
-                 const Pe = Te.d.maxItemStackSize - ee.amount;
+               if (kk.amount < vk.e.maxItemStackSize) {
+                 const Rk = vk.e.maxItemStackSize - kk.amount;
```

#### 1203. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11933` → after: `L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11942) · [Before (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11933)

```diff
-           }), ye.amount -= te, ye.amount <= 0 && (this.setItemAtIdx(Ne, null), ye.amount < 0 && !(this.inCreative && !this.EN && Ne >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${te} ${ye.name} from slot ${Ne} that had ${ee} ${y … [truncated]
+           }), Qk.amount -= Tk, Qk.amount <= 0 && (this.setItemAtIdx(jk, null), Qk.amount < 0 && !(this.inCreative && !this.oj && jk >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${Tk} ${Qk.name} from slot ${jk} that had ${kk} ${Q … [truncated]
```

#### 1204. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11938` → after: `L11947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11947) · [Before (L11938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11938)

```diff
-         return this.update(), null === Ye ? qe : {
+         return this.update(), null === wk ? Yk : {
```

#### 1205. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11944` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11953) · [Before (L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11944)

```diff
-         const Ne = this.playerInventory.numSlots + (this.EN ? this.EN.numSlots : 0);
+         const jk = this.playerInventory.numSlots + (this.oj ? this.oj.numSlots : 0);
```

#### 1206. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11951` → after: `L11960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11960) · [Before (L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11951)

```diff
-           if (this.EN) this.EN.setItemSlot(ee - this.playerInventory.numSlots, Pe, Ne, Me);
+           if (this.oj) this.oj.setItemSlot(kk - this.playerInventory.numSlots, Rk, jk, rk);
```

#### 1207. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11955` → after: `L11964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11964) · [Before (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11955)

```diff
-           if ("Air" !== Pe && (0, Ze.xb)(Pe) !== bP.b[qe]) throw new Error(`Attempting to put invalid item ${Pe} ${Ne} ${Me} \t\t\t\t\tinto armour inven slot idx ${ee}`);
+           if ("Air" !== Rk && (0, Sk.Eb)(Rk) !== MR.b[Yk]) throw new Error(`Attempting to put invalid item ${Rk} ${jk} ${rk} \t\t\t\t\tinto armour inven slot idx ${kk}`);
```

#### 1208. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11961-L11962` → after: `L11970-L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11970-L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11970-L11971) · [Before (L11961-L11962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11961-L11962)

```diff
-         if (Pe && null !== Pe.amount && (Pe.amount < 0 || Pe.amount > Te.d.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${ee} with invalid amount ${Pe.amount}. Slot will be set to null instead`).stack), Pe = null), ee >= this.playerInventory.numSlots) {
-           if (this.EN) this.EN.items[ee - this.playerInventory.numSlots] = Pe;
+         if (Rk && null !== Rk.amount && (Rk.amount < 0 || Rk.amount > vk.e.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${kk} with invalid amount ${Rk.amount}. Slot will be set to null instead`).stack), Rk = null), kk >= this.playerInventory.numSlots) {
+           if (this.oj) this.oj.items[kk - this.playerInventory.numSlots] = Rk;
```

#### 1209. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11967` → after: `L11976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11976) · [Before (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11967)

```diff
-           if (Pe && (0, Ze.xb)(Pe.name) !== bP.b[Ye]) throw new Error(`Attempting to put invalid item ${null===(Ne=Pe)||void 0===Ne?void 0:Ne.name} ${null===(Me=Pe)||void 0===Me?void 0:Me.amount} ${JSON.stringify(null!==(qe=null===(ye=Pe)||void 0===ye?void 0:ye.attributes)&&void  … [truncated]
+           if (Rk && (0, Sk.Eb)(Rk.name) !== MR.b[wk]) throw new Error(`Attempting to put invalid item ${null===(jk=Rk)||void 0===jk?void 0:jk.name} ${null===(rk=Rk)||void 0===rk?void 0:rk.amount} ${JSON.stringify(null!==(Yk=null===(Qk=Rk)||void 0===Qk?void 0:Qk.attributes)&&void  … [truncated]
```

#### 1210. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11973` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11982) · [Before (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11973)

```diff
-           if (this.EN) return this.EN.items[ee - this.playerInventory.numSlots];
+           if (this.oj) return this.oj.items[kk - this.playerInventory.numSlots];
```

#### 1211. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11976-L11977` → after: `L11985-L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11985-L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11985-L11986) · [Before (L11976-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11976-L11977)

```diff
-               Ne = this.QL.bloxd.getItemTypeObj(Pe);
-             if (!Ne) throw new Error(`item ${Pe} defined in creativeItems but not elsewhere`);
+               jk = this.mC.bloxd.getItemTypeObj(Rk);
+             if (!jk) throw new Error(`item ${Rk} defined in creativeItems but not elsewhere`);
```

#### 1212. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11985` → after: `L11994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11994) · [Before (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11985)

```diff
-           return this.QL.dD(`Attempting to get item in high idx ${ee} when not in chest or creative`, new Error(`Attempting to get item in high idx ${ee} when not in chest or creative`)), null
+           return this.mC.cX(`Attempting to get item in high idx ${kk} when not in chest or creative`, new Error(`Attempting to get item in high idx ${kk} when not in chest or creative`)), null
```

#### 1213. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11990` → after: `L11999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L11999) · [Before (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11990)

```diff
-         const Pe = ee - eP.n + bP.b.length;
+         const Rk = kk - kR.o + MR.b.length;
```

#### 1214. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11995` → after: `L12004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12004) · [Before (L11995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L11995)

```diff
-         this.playerInventory.update(!0), null === (ee = this.EN) || void 0 === ee || ee.update(!0)
+         this.playerInventory.update(!0), null === (kk = this.oj) || void 0 === kk || kk.update(!0)
```

#### 1215. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12008` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12017) · [Before (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12008)

```diff
-         this.EN && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.EN) && (this.EN.holdUpdates(), this.chestsWithUpdatesHeld.add(this.EN))
+         this.oj && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.oj) && (this.oj.holdUpdates(), this.chestsWithUpdatesHeld.add(this.oj))
```

#### 1216. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12012-L12016` → after: `L12021-L12025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12021-L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12021-L12025) · [Before (L12012-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12012-L12016)

```diff
-           JP: this.playerInventory.stringify(),
-           EN: this.EN ? this.EN.stringify() : null,
-           TN: this.TN,
-           oN: JSON.stringify(this.oN),
-           gN: this.EN ? this.EN.numSlots : null
+           KR: this.playerInventory.stringify(),
+           oj: this.oj ? this.oj.stringify() : null,
+           tj: this.tj,
+           Xj: JSON.stringify(this.Xj),
+           xj: this.oj ? this.oj.numSlots : null
```

#### 1217. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12021-L12025` → after: `L12030-L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12030-L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12030-L12034) · [Before (L12021-L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12021-L12025)

```diff
-           JP: Pe,
-           EN: Ne,
-           TN: Me,
-           oN: qe,
-           gN: ye
+           KR: Rk,
+           oj: jk,
+           tj: rk,
+           Xj: Yk,
+           xj: Qk
```

#### 1218. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12027` → after: `L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12036) · [Before (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12027)

```diff
-         this.playerInventory.loadFromString(Pe), Ne ? (this.loadOpenChestFromStr(Ne, null !== ye && void 0 !== ye ? ye : eP.f), this.TN = Me || null, this.oN = JSON.parse(qe) || null) : (this.EN = null, this.TN = null, this.oN = null)
+         this.playerInventory.loadFromString(Rk), jk ? (this.loadOpenChestFromStr(jk, null !== Qk && void 0 !== Qk ? Qk : kR.i), this.tj = rk || null, this.Xj = JSON.parse(Yk) || null) : (this.oj = null, this.tj = null, this.Xj = null)
```

#### 1219. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12030-L12031` → after: `L12039-L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12039-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12039-L12040) · [Before (L12030-L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12030-L12031)

```diff
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eP.f;
-         return this.EN = RN(this.QL, this.playerInventory.state.vqe, (ee => {
+         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kR.i;
+         return this.oj = Cj(this.mC, this.playerInventory.state.PYk, (kk => {
```

#### 1220. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12034` → after: `L12043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12043) · [Before (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12034)

```diff
-         }), Pe), this.holdChestUpdates(), this.EN.loadFromString(ee), this.EN
+         }), Rk), this.holdChestUpdates(), this.oj.loadFromString(kk), this.oj
```

#### 1221. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12042-L12046` → after: `L12051-L12055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12051-L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12051-L12055) · [Before (L12042-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12042-L12046)

```diff
-         const ee = (0, Re.d)().client.inventoryPrediction.record(NP.swap(Pe, Ne));
-         (0, xe.sendColyMessage)(Le.Kc, {
-           Gt: Pe,
-           rt: Ne,
-           HY: ee
+         const kk = (0, Ck.c)().client.inventoryPrediction.record(jR.swap(Rk, jk));
+         (0, Ak.sendColyMessage)(Ek.Hc, {
+           xT: Rk,
+           JT: jk,
+           Aw: kk
```

#### 1222. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12054-L12055` → after: `L12063-L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12063-L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12063-L12064) · [Before (L12054-L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12054-L12055)

```diff
-       if (Me && !(0, Re.g)().pW.wte(ee.QL.Ip).isAlive) return !1;
-       if (Pe >= ee.playerInventory.numSlots && !ee.EN && !ee.inCreative) return !1;
+       if (rk && !(0, Ck.g)().jH.fTk(kk.mC.yN).isAlive) return !1;
+       if (Rk >= kk.playerInventory.numSlots && !kk.oj && !kk.inCreative) return !1;
```

#### 1223. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12057` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12066) · [Before (L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12057)

```diff
-       if (null !== qe && void 0 !== qe && qe.amount && qe.amount <= 0) return console.error(new Error(`Found item ${qe.name} with non-positive amount ${qe.amount}`).stack), !1;
+       if (null !== Yk && void 0 !== Yk && Yk.amount && Yk.amount <= 0) return console.error(new Error(`Found item ${Yk.name} with non-positive amount ${Yk.amount}`).stack), !1;
```

#### 1224. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12059-L12060` → after: `L12068-L12069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12068-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12068-L12069) · [Before (L12059-L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12059-L12060)

```diff
-       if (Pe < ee.playerInventory.numSlots ? ye = ee.playerInventory.removeItem(Pe, Ne) : ee.EN ? ye = ee.EN.removeItem(Pe - ee.playerInventory.numSlots, Ne) : (console.assert(ee.inCreative, "Must be in creative to get here"), ye = !0), !ye) return !1;
-       const Ye = (0, Re.d)().client.inventoryPrediction.record(NP.remove(Pe, Ne, qe.name));
+       if (Rk < kk.playerInventory.numSlots ? Qk = kk.playerInventory.removeItem(Rk, jk) : kk.oj ? Qk = kk.oj.removeItem(Rk - kk.playerInventory.numSlots, jk) : (console.assert(kk.inCreative, "Must be in creative to get here"), Qk = !0), !Qk) return !1;
+       const wk = (0, Ck.c)().client.inventoryPrediction.record(jR.remove(Rk, jk, Yk.name));
```

#### 1225. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12064-L12071` → after: `L12073-L12080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12073-L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12073-L12080) · [Before (L12064-L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12064-L12071)

```diff
-           QL: Me
-         } = ee, ye = null !== (te = Me.ote) && void 0 !== te ? te : Me.camera.yqe(), le = [ye[0], ye[1], ye[2]];
-         (0, xe.sendColyMessage)(Le.kb, {
-           Wt: Pe,
-           kt: qe.typeObj.id,
-           Dt: Ne,
-           HY: Ye,
-           Jt: le
+           mC: rk
+         } = kk, Qk = null !== (Tk = rk.sTk) && void 0 !== Tk ? Tk : rk.camera.IYk(), ck = [Qk[0], Qk[1], Qk[2]];
+         (0, Ak.sendColyMessage)(Ek.ab, {
+           qT: Rk,
+           nT: Yk.typeObj.id,
+           KT: jk,
+           Aw: wk,
+           aT: ck
```

#### 1226. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12073` → after: `L12082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12082) · [Before (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12073)

```diff
-         const se = (0, Re.d)(),
+         const yk = (0, Ck.c)(),
```

#### 1227. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12078-L12085` → after: `L12087-L12094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12087-L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12087-L12094) · [Before (L12078-L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12078-L12085)

```diff
-         Qe && se.getClientPredictedOption(Me.Ip, "predictDroppedItems") && se.client.itemDropPrediction.predictPlayerDrop(Ye, qe.typeObj.id, Ne, qe.attributes, se.getLifeformEyePos(Me.Ip, !1), Qe), ee.QL.pW.Ate(ee.QL.Ip).setArmsAreSwinging();
-         const me = (0, Re.g)().pW.yE(ee.QL.Ip);
-         me.hasSwingAnimation() && me.trySwingBlock(Date.now()), (0, Re.d)().client.triggerGameCallback("onPlayerDropItem", ee.QL.Ip, qe.name, Ne, Pe)
-       } else(0, xe.sendColyMessage)(Le.vc, {
-         UQ: Pe,
-         wQ: qe.typeObj.id,
-         EQ: Ne,
-         HY: Ye
+         Uk && yk.getClientPredictedOption(rk.yN, "predictDroppedItems") && yk.client.itemDropPrediction.predictPlayerDrop(wk, Yk.typeObj.id, jk, Yk.attributes, yk.getLifeformEyePos(rk.yN, !1), Uk), kk.mC.jH.JTk(kk.mC.yN).setArmsAreSwinging();
+         const Gk = (0, Ck.g)().jH.YV(kk.mC.yN);
+         Gk.hasSwingAnimation() && Gk.trySwingBlock(Date.now()), (0, Ck.c)().client.triggerGameCallback("onPlayerDropItem", kk.mC.yN, Yk.name, jk, Rk)
+       } else(0, Ak.sendColyMessage)(Ek.tc, {
+         nU: Rk,
+         KU: Yk.typeObj.id,
+         aU: jk,
+         Aw: wk
```

#### 1228. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12092-L12097` → after: `L12101-L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12101-L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12101-L12106) · [Before (L12092-L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12092-L12097)

```diff
-         const ee = (0, Re.d)().client.inventoryPrediction.record(NP.moveWithAmount(Pe, Ne, Me));
-         (0, xe.sendColyMessage)(Le.Cb, {
-           mY: Pe,
-           hY: Ne,
-           uY: Me,
-           HY: ee
+         const kk = (0, Ck.c)().client.inventoryPrediction.record(jR.moveWithAmount(Rk, jk, rk));
+         (0, Ak.sendColyMessage)(Ek.wb, {
+           Tw: Rk,
+           yw: jk,
+           Uw: rk,
+           Aw: kk
```

#### 1229. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12107-L12113` → after: `L12116-L12122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12116-L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12116-L12122) · [Before (L12107-L12113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12107-L12113)

```diff
-         const ee = (0, Re.d)().client.inventoryPrediction.record(NP.moveIntoIdxs(Pe, Ne, Me, Ye));
-         (0, xe.sendColyMessage)(Le.Db, {
-           Et: Pe,
-           Tt: Ne,
-           ot: Me,
-           gt: Ye,
-           HY: ee
+         const kk = (0, Ck.c)().client.inventoryPrediction.record(jR.moveIntoIdxs(Rk, jk, rk, wk));
+         (0, Ak.sendColyMessage)(Ek.yb, {
+           ZT: Rk,
+           oT: jk,
+           tT: rk,
+           XT: wk,
+           Aw: kk
```

#### 1230. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12118` → after: `L12127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12127) · [Before (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12118)

```diff
-     atob("OXU3ZjI4N3Fncw=="), (0, Ee.h)("Air"), (0, Ee.h)("Fat Cactus"), (0, Ee.h)("Fat Cactus|Growing"), (0, Ee.h)("Dry Fat Cactus"), (0, Ee.h)("Obsidian"), ge.i.OneOne;
+     atob("bGRiYXluOGY1dGo="), (0, Nk.j)("Air"), (0, Nk.j)("Fat Cactus"), (0, Nk.j)("Fat Cactus|Growing"), (0, Nk.j)("Dry Fat Cactus"), (0, Nk.j)("Obsidian"), ik.g.OneOne;
```

#### 1231. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12120` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12129) · [Before (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12120)

```diff
-     const XN = ["length", 200, 60, 0, 4, 2, 3, 24, 1e3, "b", "expire", "s=", "=", 1, ";", ";path=", "/", "a", 34, 195, 112, "d", 175, 239, !1, 53, "g", 6, "c", 177, "h", "e", 220];
+     const Bj = ["a", 1, 228, "length", 0, "?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];cas", "e T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-19", "9)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144", ")", 225, 1023, 162, "c", 65536, 121, 234, 10, 55296, 56320, 2, 6, 12, 63, … [truncated]
```

#### 1232. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12127-L12128` → after: `L12136-L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12136-L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12136-L12137) · [Before (L12127-L12128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12127-L12128)

```diff
-     "hYEJQP" in dN && function(...ee) {
-       ee[XN[0]] = XN[3]
+     "jvHhdb" in Ij && function(...kk) {
+       dj(kk[Bj[3]] = Bj[4], kk[Bj[0]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", kk[Bj[1]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + Bj[5], kk[-Bj[2]] = Bj[6] + Bj[7] + Bj[8] + Bj[9], kk[Bj[0]].match(kk[Bj[1]] + kk[-Bj[2]]))
```

#### 1233. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12130-L12166` → after: `L12139-L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12139-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12139-L12151) · [Before (L12130-L12166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12130-L12166)

```diff
-       VN(ee[XN[0]] = XN[3], ee[XN[17]] = XN[3], HN = (...Pe) => {
-         if (Pe[XN[0]] = XN[5], "D6qYMT" + XN[9] in dN && function(...ee) {
-             ee[XN[0]] = XN[3]
-           }(), VN(Pe[XN[5]] = Pe[XN[3]].getItemId(null === Pe[XN[13]] || void 0 === Pe[XN[13]] ? void 0 : Pe[XN[13]].name), Pe[XN[5]] = Pe[XN[5]] << XN[6]), (0, xe.isInitSendColyMessage)(xe.sendColyMessage)) {
-           function Ne(...ee) {
-             VN(ee[XN[0]] = XN[3], ee[-XN[25]] = function(ee) {
-               var Pe, Ne, Me, qe, ye = ee.length;
-               for (VN(Pe = [], Ne = XN[3]), Me = XN[3]; Me < ye; Me++) Pe.push(Me !== XN[3] && ee[Me] > ee[Me - XN[13]] ? Pe[Me - XN[13]] + XN[13] : XN[13]);
-               for (qe = ye - XN[13]; qe >= XN[3]; qe--) qe !== ye - XN[13] && ee[qe] > ee[qe + XN[13]] && (Pe[qe] = Math.max(Pe[qe], Pe[qe + XN[13]] + XN[13])), Ne += Pe[qe];
-               return Ne
-             }, console.log(ee[-XN[25]]))
-           }
-           if ("DpLANTI" in dN && Ne(), Ie) {
-             function Me(...ee) {
-               ee[XN[0]] = XN[3];
-               const Pe = require("path"),
- ... (21 more removed lines; see GitHub link above)
+       kk[Bj[3]] = Bj[4], "wTqV1c" in Ij && function() {
+         var kk, Rk, jk = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from";
+         dj(kk = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + Bj[5], Rk = Bj[6] + Bj[7] + Bj[8] + Bj[9], jk.match(kk + Rk))
+       }(), dj(kk[-Bj[54]] = Bj[4], bj = (...Rk) => {
+         if (dj(Rk[Bj[3]] = Bj[20], Rk[-Bj[10]] = Rk[Bj[4]].getItemId(Rk[Bj[1]] === Bj[46] || void 0 === Rk[Bj[1]] ? void 0 : Rk[Bj[1]].name), Rk[-Bj[10]] = Rk[-Bj[10]] << Bj[59]), (0, Ak.isInitSendColyMessage)(Ak.sendColyMessage))
+           if (hk) Rk[-Bj[10]] = Rk[-Bj[10]] | Bj[25];
+           else {
+             function jk() {
+               ! function(...kk) {
+                 function Rk(kk) {
+                   var Rk, jk, rk, Yk, Qk = [];
+                   for (dj(Rk = Bj[4], jk = kk.length, rk = void 0, Yk = void 0); Rk < jk;) dj(rk = kk.charCodeAt(Rk++), rk >= Bj[18] && rk <= Bj[56] && Rk < jk ? ((Yk = kk.charCodeAt(Rk++)) & Bj[58]) == Bj[19] ? Qk.push(((rk & Bj[11]) << Bj[17]) + (Yk & Bj[11]) + Bj[14]) : (Qk.pu … [truncated]
+                   return Qk
```

#### 1234. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12168-L12197` → after: `L12153-L12280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12153-L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12153-L12280) · [Before (L12168-L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12168-L12197)

```diff
-                 return ee[-XN[22]]
-               }, console.log(ee[XN[32]]))
-             }
-             "vsEuoXf" in dN && qe(), Pe[XN[5]] = 5 | Pe[XN[5]]
-           } else ee[XN[17]]++ === XN[4] ? (ee[XN[17]] = XN[3], Pe[XN[5]] = Pe[XN[5]] | XN[5]) : Pe[XN[5]] = Pe[XN[5]] | XN[6]
-         } else {
-           function ye() {
-             var ee, Pe, Ne;
-             VN(ee = function(...Me) {
-               for (Me[XN[0]] = XN[4], Me[XN[17]] = Me[XN[6]]; Me[XN[17]] < Me[XN[5]]; Me[XN[17]]++) {
-                 if (Me[XN[13]].length !== Me[XN[17]]) return;
-                 for (Me[XN[18]] = XN[3]; Me[XN[18]] < Me[XN[5]]; Me[XN[18]]++) Ne(Me[XN[13]], [Me[XN[17]], Me[XN[18]]]) && (VN(Me[XN[13]].push([Me[XN[17]], Me[XN[18]]]), ee(Me[XN[3]], Me[XN[13]], Me[XN[5]], Me[XN[17]] + XN[13])), Me[XN[13]].length === Me[XN[5]] && Me[XN[3]].push( … [truncated]
-               }
-             }, Pe = function(...ee) {
-               for (VN(ee[XN[0]] = XN[13], ee[XN[20]] = [], ee[-XN[19]] = ee[XN[3]].length), ee[XN[6]] = XN[3]; ee[XN[6]] < ee[-XN[19]]; ee[XN[6]]++)
-                 for (ee[XN[20]][ee[XN[6]]] = "", ee[XN[21]] = XN[3]; ee[XN[21]] < ee[-XN[19]]; ee[XN[21]]++) ee[XN[20]][ee[XN[6]]] += ee[XN[3]][ee[XN[6]]][XN[13]] === ee[XN[21]] ? "Q" : ".";
- ... (14 more removed lines; see GitHub link above)
+ 
+                 function jk(kk) {
+                   if (kk >= Bj[18] && kk <= Bj[64]) throw Error(Bj[65] + Bj[66] + Bj[67] + kk.toString(Bj[68]).toUpperCase() + (Bj[69] + Bj[70] + Bj[71] + Bj[72]))
+                 }
+ 
+                 function rk(...Rk) {
+                   return Rk[Bj[3]] = Bj[20], kk[-Bj[16]](Rk[Bj[4]] >> Rk[Bj[1]] & Bj[23] | Bj[24])
+                 }
+ 
+                 function Yk(Rk) {
+                   var Yk;
+                   return (Rk & Bj[73]) == Bj[4] ? kk[-Bj[16]](Rk) : (Yk = "", (Rk & Bj[74]) == Bj[4] ? Yk = kk[-Bj[16]](Rk >> Bj[21] & Bj[37] | Bj[29]) : (Rk & Bj[76]) == Bj[4] ? dj(jk(Rk), Yk = kk[-Bj[16]](Rk >> Bj[22] & Bj[41] | Bj[35]), Yk += rk(Rk, Bj[21])) : (Rk & Bj[77]) == … [truncated]
+                 }
+ 
+                 function Qk(...Rk) {
+                   if (Rk[Bj[3]] = Bj[4], kk[-Bj[30]] >= kk[Bj[13]]) throw Error(Bj[31]);
+ ... (112 more added lines; see GitHub link above)
```

#### 1235. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12200-L12204` → after: `L12283-L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12283-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12283-L12287) · [Before (L12200-L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12200-L12204)

```diff
-     Ne(1818), Ne(45021), Ne(45004), Ne(44649), Ne(44629);
-     Ne(44885);
-     var FN = Ne(44834),
-       SN = Ne(44681),
-       ZN = Ne(45348);
+     jk(1802), jk(45197), jk(45182), jk(44809), jk(44794);
+     jk(45039);
+     var lj = jk(44994),
+       Sj = jk(44832),
+       qj = jk(45514);
```

#### 1236. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12209-L12210` → after: `L12292-L12293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12292-L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12292-L12293) · [Before (L12209-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12209-L12210)

```diff
-     Ne(45133), Ne(45161), Ne(45175);
-     Ne(44061), Ne(3437);
+     jk(45306), jk(45334), jk(45357);
+     jk(44244), jk(3414);
```

#### 1237. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12212` → after: `L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12295) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12212)

```diff
-     const KN = ["length", 0, null, 1, 2, 64, 118, 3, "e", "a", "b", 6, 5, 187, 4, "d"];
+     const Kj = [1, "length", 0, !1, 2, void 0, "c", 146, 5, 160, 1023, 4, "b", 88, 3, 65536, "a", 10, 55296, 56320, 6, 12, 63, 128, "d", "e", 213, 192, "Invalid byte index", 24, 255, 224, 31, "Invalid continuation byte", 240, 15, "f", 7, 18, 139, 130, null, 175, 60];
```

#### 1238. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12219-L12254` → after: `L12302-L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12302-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12302-L12372) · [Before (L12219-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12219-L12254)

```diff
-     "SdviCOx" in zN && function(...ee) {
-       var Pe;
-       WN(ee[KN[0]] = KN[1], Pe = function(...ee) {
-         WN(ee[KN[0]] = KN[3], this.capacity = ee[KN[1]], this.length = KN[1], this.map = {}, this.head = KN[2], this.tail = KN[2])
-       }, Pe.prototype.get = function(...ee) {
-         var Pe;
-         return WN(ee[KN[0]] = KN[3], Pe = this.map[ee[KN[1]]]), Pe ? (this.remove(Pe), this.insert(Pe.key, Pe.val), Pe.val) : -KN[3]
-       }, Pe.prototype.put = function(...ee) {
-         WN(ee[KN[0]] = KN[4], this.map[ee[KN[1]]] ? (this.remove(this.map[ee[KN[1]]]), this.insert(ee[KN[1]], ee[KN[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ee[KN[1]], ee[KN[3]])) : (this.insert(ee[KN[1]], ee[KN[3]]), this.length++))
-       }, Pe.prototype.remove = function(...ee) {
-         WN(ee[KN[0]] = KN[3], ee[KN[3]] = ee[KN[1]].prev, ee[KN[4]] = ee[KN[1]].next), ee[KN[4]] && (ee[KN[4]].prev = ee[KN[3]]), ee[KN[3]] && (ee[KN[3]].next = ee[KN[4]]), this.head === ee[KN[1]] && (this.head = ee[KN[4]]), this.tail === ee[KN[1]] && (this.tail = ee[KN[3]]), del … [truncated]
-       }, Pe.prototype.insert = function(...ee) {
-         WN(ee[KN[0]] = KN[4], ee[KN[4]] = new List(ee[KN[1]], ee[KN[3]]), this.tail ? (this.tail.next = ee[KN[4]], ee[KN[4]].prev = this.tail, this.tail = ee[KN[4]]) : (this.tail = ee[KN[4]], this.head = ee[KN[4]]), this.map[ee[KN[1]]] = ee[KN[4]])
-       }, console.log(Pe))
-     }(), jN = (ee, Pe, Ne, Me) => {
-       var qe, ye, Ye, te, le;
- ... (20 more removed lines; see GitHub link above)
+     nj = (...kk) => {
+       kk[Kj[1]] = Kj[11], "P752dF" in aj && function() {
+         ! function(...kk) {
+           function Rk(...kk) {
+             for (pj(kk[Kj[1]] = Kj[0], kk[-Kj[9]] = [], kk[Kj[4]] = Kj[2], kk[Kj[6]] = kk[Kj[2]].length, kk[-Kj[7]] = Kj[5], kk[Kj[8]] = Kj[5]); kk[Kj[4]] < kk[Kj[6]];) pj(kk[-Kj[7]] = kk[Kj[2]].charCodeAt(kk[Kj[4]]++), kk[-Kj[7]] >= Kj[18] && kk[-Kj[7]] <= 56319 && kk[Kj[4]] < k … [truncated]
+             return kk[-Kj[9]]
+           }
+ 
+           function jk(...Rk) {
+             for (pj(Rk[Kj[1]] = Kj[0], Rk[Kj[13]] = Rk[Kj[2]].length, Rk[Kj[12]] = -Kj[0], Rk[Kj[14]] = Kj[5], Rk[Kj[11]] = ""); ++Rk[Kj[12]] < Rk[Kj[13]];) Rk[Kj[14]] = Rk[Kj[2]][Rk[Kj[12]]], Rk[Kj[14]] > 65535 && pj(Rk[Kj[14]] -= Kj[15], Rk[Kj[11]] += kk[Kj[16]](Rk[Kj[14]] >>>  … [truncated]
+             return Rk[Kj[11]]
+           }
+ 
+           function rk(...kk) {
+             if (kk[Kj[1]] = Kj[0], kk[Kj[2]] >= Kj[18] && kk[Kj[2]] <= 57343) throw Error("Lone surrogate U+" + kk[Kj[2]].toString(16).toUpperCase() + " is not a scalar value")
+           }
+ ... (55 more added lines; see GitHub link above)
```

#### 1239. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12261-L12265` → after: `L12379-L12383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12379-L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12379-L12383) · [Before (L12261-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12261-L12265)

```diff
-     Ne(44622);
-     new he.g, new he.d, new he.d;
-     Ne(45356);
-     var DN = Ne(44619);
-     Ne(45360), Ne(45032), Ne(44624);
+     jk(44781);
+     new Lk.e, new Lk.d, new Lk.d;
+     jk(45521);
+     var Fj = jk(44779);
+     jk(45527), jk(45206), jk(44785);
```

#### 1240. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12268` → after: `L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12386) · [Before (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12268)

```diff
-       const Me = ee.pW.getState(Pe, "rigAnimation");
+       const rk = kk.jH.getState(Rk, "rigAnimation");
```

#### 1241. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12274` → after: `L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12392) · [Before (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12274)

```diff
-       return null !== (Ne = ee.pW.getState(Pe, "animator")) && void 0 !== Ne ? Ne : null
+       return null !== (jk = kk.jH.getState(Rk, "animator")) && void 0 !== jk ? jk : null
```

#### 1242. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12278-L12279` → after: `L12396-L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12396-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12396-L12397) · [Before (L12278-L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12278-L12279)

```diff
-       const Ne = vN(ee, Pe.vqe);
-       return null !== Ne && Ne.uC.xye && !(0, DN.d)(ee, Pe.vqe, Pe.eC)
+       const jk = Zj(kk, Rk.PYk);
+       return null !== jk && jk.A_.qQk && !(0, Fj.d)(kk, Rk.PYk, Rk.Q_)
```

#### 1243. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12281-L12283` → after: `L12399-L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12399-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12399-L12401) · [Before (L12281-L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12281-L12283)

```diff
-     new he.k(1, 0, 0), new he.g, new he.d, new he.g;
-     new me.g(1, 0, 0, .5), new me.g(1, 0, 0, 1), new me.g(1, .75, .1, 1);
-     new me.g(0, 0, 0, 0);
+     new Lk.j(1, 0, 0), new Lk.e, new Lk.d, new Lk.e;
+     new Gk.h(1, 0, 0, .5), new Gk.h(1, 0, 0, 1), new Gk.h(1, .75, .1, 1);
+     new Gk.h(0, 0, 0, 0);
```

#### 1244. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12287-L12288` → after: `L12405-L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12405-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12405-L12406) · [Before (L12287-L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12287-L12288)

```diff
-     var UN = Ne(45102),
-       wN = Ne(9787);
+     var xj = jk(45280),
+       Jj = jk(9713);
```

#### 1245. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12299` → after: `L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12417) · [Before (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12299)

```diff
-       if ((null === (Me = Ee.e[ee]) || void 0 === Me ? void 0 : Me.meta.rootId) !== Pe) return !1;
+       if ((null === (rk = Nk.h[kk]) || void 0 === rk ? void 0 : rk.meta.rootId) !== Rk) return !1;
```

#### 1246. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12304` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12422) · [Before (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12304)

```diff
-         } = Ee.e[ee].meta;
+         } = Nk.h[kk].meta;
```

#### 1247. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12312-L12313` → after: `L12430-L12431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12430-L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12430-L12431) · [Before (L12312-L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12312-L12313)

```diff
-       const Ne = null === (Pe = Ee.e[ee]) || void 0 === Pe ? void 0 : Pe.slabFullBlock;
-       return void 0 === Ne ? null : Ee.e[Ne].id
+       const jk = null === (Rk = Nk.h[kk]) || void 0 === Rk ? void 0 : Rk.slabFullBlock;
+       return void 0 === jk ? null : Nk.h[jk].id
```

#### 1248. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12328-L12342` → after: `L12446-L12460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12446-L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12446-L12460) · [Before (L12328-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12328-L12342)

```diff
-     Ne(45379), Ne(9802);
-     var GN = Ne(9798),
-       rN = Ne(1889),
-       BN = (Ne(45366), Ne(6263)),
-       CN = Ne(6197),
-       fN = Ne(45094),
-       IN = Ne(6199),
-       iN = Ne(45142),
-       ON = Ne(44748),
-       cN = Ne(44780),
-       aN = Ne(44775),
-       bN = Ne(44689),
-       eM = Ne(45069),
-       PM = Ne(44922),
-       NM = Ne(45145);
+     jk(45546), jk(9730);
+     var Vj = jk(9725),
+       sj = jk(1888),
+       uj = (jk(45536), jk(6242)),
+       Pj = jk(6164),
+       mj = jk(45267),
+       hj = jk(6173),
+       gj = jk(45311),
+       ej = jk(44892),
+       Wj = jk(44913),
+       Oj = jk(44903),
+       Mj = jk(44837),
+       kr = jk(45247),
+       Rr = jk(45091),
+       jr = jk(45318);
```

#### 1249. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12346-L12347` → after: `L12464-L12465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12464-L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12464-L12465) · [Before (L12346-L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12346-L12347)

```diff
-       (0, NM.c)(ee);
-       const Ne = CN.d.getTexture(Pe, IN.f.BLOCK).url,
+       (0, jr.e)(kk);
+       const jk = Pj.c.getTexture(Rk, hj.j.BLOCK).url,
```

#### 1250. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12350` → after: `L12468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12468) · [Before (L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12350)

```diff
-       const qe = (0, aN.k)(ee, {
+       const Yk = (0, Oj.n)(kk, {
```

#### 1251. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12354` → after: `L12472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12472) · [Before (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12354)

```diff
-           samplingMode: aN.c.nearestNearestMipLinear,
+           samplingMode: Oj.d.nearestNearestMipLinear,
```

#### 1252. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12356-L12357` → after: `L12474-L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12474-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12474-L12475) · [Before (L12356-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12356-L12357)

```diff
-             wrapU: aN.b.clamp,
-             wrapV: aN.b.clamp,
+             wrapU: Oj.c.clamp,
+             wrapV: Oj.c.clamp,
```

#### 1253. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12363-L12365` → after: `L12481-L12483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12481-L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12481-L12483) · [Before (L12363-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12363-L12365)

```diff
-         } = (0, ON.c)({
-           name: `${Pe}BlockModelMeshMat`,
-           AN: ee,
+         } = (0, ej.g)({
+           name: `${Rk}BlockModelMeshMat`,
+           OR: kk,
```

#### 1254. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12368` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12486) · [Before (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12368)

```diff
-             transparencyMode: bN.b.MATERIAL_ALPHATEST,
+             transparencyMode: Mj.e.MATERIAL_ALPHATEST,
```

#### 1255. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12388` → after: `L12506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12506) · [Before (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12388)

```diff
-       return (0, eM.g)((0, Re.g)().yR, ee, (0, PM.i)({
+       return (0, kr.h)((0, Ck.g)().JA, kk, (0, Rr.h)({
```

#### 1256. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12403-L12404` → after: `L12521-L12522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12521-L12522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12521-L12522) · [Before (L12403-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12403-L12404)

```diff
-         const Ne = YM(`${Pe}CstmPlnMdl1`);
-         Ne.pU = !1, Ne.rotation.set(...te.rotation), Ne.bakeCurrentTransformIntoVertices();
+         const jk = wr(`${Rk}CstmPlnMdl1`);
+         jk.fN = !1, jk.rotation.set(...Tk.rotation), jk.bakeCurrentTransformIntoVertices();
```

#### 1257. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12408-L12409` → after: `L12526-L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12526-L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12526-L12527) · [Before (L12408-L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12408-L12409)

```diff
-       const Ye = (0, eM.f)(qe, ye.size > 1, !1);
-       return Ye.pU = !1, Ye
+       const wk = (0, kr.g)(Yk, Qk.size > 1, !1);
+       return wk.fN = !1, wk
```

#### 1258. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12440` → after: `L12558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12558) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12440)

```diff
-     new he.k(.5, .5, .5);
+     new Lk.j(.5, .5, .5);
```

#### 1259. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12444` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12562) · [Before (L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12444)

```diff
-       (0, NM.c)(ee);
+       (0, jr.e)(kk);
```

#### 1260. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12450` → after: `L12568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12568) · [Before (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12450)

```diff
-       const qe = fN.d.getBlockAtlasMaterialForPlacement(ee, !!Pe.transTex, !!Pe.unlitStandaloneMesh),
+       const Yk = mj.e.getBlockAtlasMaterialForPlacement(kk, !!Rk.transTex, !!Rk.unlitStandaloneMesh),
```

#### 1261. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12456` → after: `L12574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12574) · [Before (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12456)

```diff
-       return ye.bZ(!0), ye
+       return Qk.zK(!0), Qk
```

#### 1262. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12458-L12461` → after: `L12576-L12579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12576-L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12576-L12579) · [Before (L12458-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12458-L12461)

```diff
-     var LM = Ne(45172),
-       mM = Ne(9792),
-       hM = Ne(9818),
-       uM = Ne(45078);
+     var Er = jk(45348),
+       Gr = jk(9722),
+       Lr = jk(9751),
+       Dr = jk(45250);
```

#### 1263. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12465` → after: `L12583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12583) · [Before (L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12465)

```diff
-         oP: Ne,
+         XR: jk,
```

#### 1264. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12477` → after: `L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12595) · [Before (L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12477)

```diff
-           oP: Ne[1],
+           XR: jk[1],
```

#### 1265. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12482-L12483` → after: `L12600-L12601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12600-L12601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12600-L12601) · [Before (L12482-L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12482-L12483)

```diff
-       }(Pe((0, mM.n)(ee.postPiece, null))), Ye = he.d.Translation(-qe, -Ne, -ye).multiply(he.d.Scaling(1 / Me, 1 / Me, 1 / Me)).multiply(he.d.Translation(0, -.5, 0)), te = (ee, Ne) => {
-         const Me = Me => (0, uM.i)((0, uM.d)(Pe((0, mM.n)(ee, Me))), Ne.m);
+       }(Rk((0, Gr.j)(kk.postPiece, null))), wk = Lk.d.Translation(-Yk, -jk, -Qk).multiply(Lk.d.Scaling(1 / rk, 1 / rk, 1 / rk)).multiply(Lk.d.Translation(0, -.5, 0)), Tk = (kk, jk) => {
+         const rk = rk => (0, Dr.d)((0, Dr.b)(Rk((0, Gr.j)(kk, rk))), jk.m);
```

#### 1266. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12486` → after: `L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12604) · [Before (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12486)

```diff
-           arms: mM.p.map(((ee, Pe) => Me(Pe)))
+           arms: Gr.m.map(((kk, Rk) => rk(Rk)))
```

#### 1267. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12494` → after: `L12612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12612) · [Before (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12494)

```diff
-           arms: le.arms.map(((ee, Pe) => (0, uM.f)([
+           arms: ck.arms.map(((kk, Rk) => (0, Dr.c)([
```

#### 1268. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12508` → after: `L12626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12626) · [Before (L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12508)

```diff
-       return (0, uM.f)([Ne, ...qe].map((ee => [ee, null])))
+       return (0, Dr.c)([jk, ...Yk].map((kk => [kk, null])))
```

#### 1269. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12520-L12521` → after: `L12638-L12639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12638-L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12638-L12639) · [Before (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12520-L12521)

```diff
-       if (!Me) throw new Error(`"${Ne}" has no node named "${Pe}"`);
-       if (!Me.length) throw new Error(`"${Ne}" node "${Pe}" has no mesh`);
+       if (!rk) throw new Error(`"${jk}" has no node named "${Rk}"`);
+       if (!rk.length) throw new Error(`"${jk}" node "${Rk}" has no mesh`);
```

#### 1270. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12523-L12524` → after: `L12641-L12642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12641-L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12641-L12642) · [Before (L12523-L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12523-L12524)

```diff
-         const Ne = (0, SN.o)(ee, Pe);
-         return (0, uM.i)(Ne, ee.worldMatrix(Pe, !1)),
+         const jk = (0, Sj.q)(kk, Rk);
+         return (0, Dr.d)(jk, kk.worldMatrix(Rk, !1)),
```

#### 1271. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12538` → after: `L12656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12656) · [Before (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12538)

```diff
-       return (0, uM.f)(qe)
+       return (0, Dr.c)(Yk)
```

#### 1272. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12540` → after: `L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12658) · [Before (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12540)

```diff
-     var FM = Ne(45127);
+     var lr = jk(45304);
```

#### 1273. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12542` → after: `L12660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12660) · [Before (L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12542)

```diff
-         fence: mM.r
+         fence: Gr.n
```

#### 1274. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12548-L12549` → after: `L12666-L12667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12666-L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12666-L12667) · [Before (L12548-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12548-L12549)

```diff
-       const Me = CN.d.getModel(Pe, IN.e.BLOCK).url,
-         qe = await (0, cN.j)("", ee, Me, (() => CN.d.getModelOverride(Pe) ? {
+       const rk = Pj.c.getModel(Rk, hj.f.BLOCK).url,
+         Yk = await (0, Wj.g)("", kk, rk, (() => Pj.c.getModelOverride(Rk) ? {
```

#### 1275. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12552` → after: `L12670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12670) · [Before (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12552)

```diff
-             rootUrl: CN.d.getModel(Pe, IN.e.BLOCK, !0).url
+             rootUrl: Pj.c.getModel(Rk, hj.f.BLOCK, !0).url
```

#### 1276. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12564` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12682) · [Before (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12564)

```diff
-       const ye = Ee.s[(0, hM.k)(Pe.textureInfo)];
+       const Qk = Nk.u[(0, Lr.k)(Rk.textureInfo)];
```

#### 1277. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12569` → after: `L12687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12687) · [Before (L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12569)

```diff
-         const Me = (0, FM.g)();
+         const rk = (0, lr.e)();
```

#### 1278. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12576` → after: `L12694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12694) · [Before (L12576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12576)

```diff
-         } = null !== (qe = Me.named) && void 0 !== qe ? qe : {},
+         } = null !== (Yk = rk.named) && void 0 !== Yk ? Yk : {},
```

#### 1279. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12578` → after: `L12696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12696) · [Before (L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12578)

```diff
-         Qe = (0, eM.g)((0, Re.g)().yR, Ne, {
+         Uk = (0, kr.h)((0, Ck.g)().JA, jk, {
```

#### 1280. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12583` → after: `L12701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12701) · [Before (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12583)

```diff
-             color: (0, SN.n)(Ye, SN.b, te)
+             color: (0, Sj.o)(wk, Sj.d, Tk)
```

#### 1281. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12586` → after: `L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12704) · [Before (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12586)

```diff
-       return Qe.material = fN.d.getBlockAtlasMaterialForPlacement(ee, !!Pe.transTex, !!Pe.unlitStandaloneMesh), Qe.pU = !1, Qe
+       return Uk.material = mj.e.getBlockAtlasMaterialForPlacement(kk, !!Rk.transTex, !!Rk.unlitStandaloneMesh), Uk.fN = !1, Uk
```

#### 1282. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12590` → after: `L12708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12708) · [Before (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12590)

```diff
-       if (!Ne) throw new Error(`"${Pe.name}" has no connecting model GLB for model "${Pe.model}"`);
+       if (!jk) throw new Error(`"${Rk.name}" has no connecting model GLB for model "${Rk.model}"`);
```

#### 1283. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12595-L12596` → after: `L12713-L12714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12713-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12713-L12714) · [Before (L12595-L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12595-L12596)

```diff
-       }(ee, Ne), qe = void 0 !== Pe.attachedTop, ye = qe ? [...mM.f, ...mM.f.map((ee => ee | mM.g))] : mM.f, Ye = new Map;
-       for (const te of ye) Ye.set(te, (() => kM(ee, Pe, `${Pe.name}|${te}ConnectingModel`, XM(WM(Me, qe, te), te))));
+       }(kk, jk), Yk = void 0 !== Rk.attachedTop, Qk = Yk ? [...Gr.e, ...Gr.e.map((kk => kk | Gr.g))] : Gr.e, wk = new Map;
+       for (const Tk of Qk) wk.set(Tk, (() => zr(kk, Rk, `${Rk.name}|${Tk}ConnectingModel`, Br(pr(rk, Yk, Tk), Tk))));
```

#### 1284. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12616` → after: `L12734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12734) · [Before (L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12616)

```diff
-       const [Pe, Ne] = GN.m.bottom.map(ee), {
+       const [Rk, jk] = Vj.l.bottom.map(kk), {
```

#### 1285. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12622-L12623` → after: `L12740-L12741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12740-L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12740-L12741) · [Before (L12622-L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12622-L12623)

```diff
-           left: (0, uM.i)((0, uM.d)(Ne), Pe.m),
-           right: (0, uM.i)((0, uM.d)(Me), Pe.m)
+           left: (0, Dr.d)((0, Dr.b)(jk), Rk.m),
+           right: (0, Dr.d)((0, Dr.b)(rk), Rk.m)
```

#### 1286. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12625` → after: `L12743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12743) · [Before (L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12625)

```diff
-       }, [le, se] = GN.m.top.map(ee);
+       }, [ck, yk] = Vj.l.top.map(kk);
```

#### 1287. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12637` → after: `L12755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12755) · [Before (L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12637)

```diff
-       return (0, uM.i)((0, uM.d)(ee), Ye.m)
+       return (0, Dr.d)((0, Dr.b)(kk), wk.m)
```

#### 1288. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12646` → after: `L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12764) · [Before (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12646)

```diff
-         Ye = (0, uM.f)([
+         wk = (0, Dr.c)([
```

#### 1289. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12650` → after: `L12768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12768) · [Before (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12650)

```diff
-       return (0, uM.i)(Ye, he.d.RotationY((Pe - 1) * Math.PI / 2).m)
+       return (0, Dr.d)(wk, Lk.d.RotationY((Rk - 1) * Math.PI / 2).m)
```

#### 1290. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12657` → after: `L12775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12775) · [Before (L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12657)

```diff
-       return `${ee}|${Pe}`
+       return `${kk}|${Rk}`
```

#### 1291. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12659-L12661` → after: `L12777-L12779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12777-L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12777-L12779) · [Before (L12659-L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12659-L12661)

```diff
-     var TM = Ne(44765),
-       oM = Ne(44778);
-     Ne(7312);
+     var vr = jk(44897),
+       fr = jk(44908);
+     jk(7294);
```

#### 1292. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12665` → after: `L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12783) · [Before (L12665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12665)

```diff
-       alpha: ZN.p
+       alpha: qj.n
```

#### 1293. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12667-L12668` → after: `L12785-L12786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12785-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12785-L12786) · [Before (L12667-L12668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12667-L12668)

```diff
-     ZN.u, ZN.r, TM.g.always;
-     const GM = BM(iN.i),
+     qj.s, qj.p, vr.c.always;
+     const Vr = ur(gj.k),
```

#### 1294. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12684-L12685` → after: `L12802-L12803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12802-L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12802-L12803) · [Before (L12684-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12684-L12685)

```diff
-                 const Ye = YM(`${Pe.name}BlkMdl${Me<2?1:2}`);
-                 return Ye.pU = !1, Ye.rotation.set(...qe), Ye.position.set(...ye), Ye.bakeCurrentTransformIntoVertices(), Ye.material = Ne, Ye
+                 const wk = wr(`${Rk.name}BlkMdl${rk<2?1:2}`);
+                 return wk.fN = !1, wk.rotation.set(...Yk), wk.position.set(...Qk), wk.bakeCurrentTransformIntoVertices(), wk.material = jk, wk
```

#### 1295. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12687-L12688` → after: `L12805-L12806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12805-L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12805-L12806) · [Before (L12687-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12687-L12688)

```diff
-               qe = (0, eM.f)(Me, !1, !1);
-             return qe.pU = !1, qe
+               Yk = (0, kr.g)(rk, !1, !1);
+             return Yk.fN = !1, Yk
```

#### 1296. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12698` → after: `L12816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12816) · [Before (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12698)

```diff
-             return RM(ee, Pe, xM(ee, Pe.name, se.e))
+             return Cr(kk, Rk, Ar(kk, Rk.name, yk.c))
```

#### 1297. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12701` → after: `L12819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12819) · [Before (L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12701)

```diff
-             const Ne = (0, Re.d)().getMetaInfo(Pe).metaStr;
+             const jk = (0, Ck.c)().getMetaInfo(Rk).metaStr;
```

#### 1298. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12707` → after: `L12825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12825) · [Before (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12707)

```diff
-             return RM(ee, Pe, xM(ee, Pe.name, se.i), Ne)
+             return Cr(kk, Rk, Ar(kk, Rk.name, yk.g), jk)
```

#### 1299. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12710-L12711` → after: `L12828-L12829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12828-L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12828-L12829) · [Before (L12710-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12710-L12711)

```diff
-             const Ne = (0, Re.d)().getMetaInfo(Pe);
-             ee.rotation.y = (0, LM.n)(Ne.rot, Ne.stairsCorner)
+             const jk = (0, Ck.c)().getMetaInfo(Rk);
+             kk.rotation.y = (0, Er.l)(jk.rot, jk.stairsCorner)
```

#### 1300. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12716` → after: `L12834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12834) · [Before (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12716)

```diff
-             (0, NM.c)(ee);
+             (0, jr.e)(kk);
```

#### 1301. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12724` → after: `L12842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12842) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12724)

```diff
-             (0, NM.c)(ee);
+             (0, jr.e)(kk);
```

#### 1302. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12727` → after: `L12845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12845) · [Before (L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12727)

```diff
-               nM ??= zM(ee, GN.e, vM);
+               Xr ??= ar(kk, Vj.c, Zr);
```

#### 1303. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12729` → after: `L12847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12847) · [Before (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12729)

```diff
-                 Me = (0, GN.t)(Pe) ? Ne.gate : Ne.top,
+                 rk = (0, Vj.v)(Rk) ? jk.gate : jk.top,
```

#### 1304. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12735` → after: `L12853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12853) · [Before (L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12735)

```diff
-                 of GN.i) {
+                 of Vj.g) {
```

#### 1305. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12737` → after: `L12855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12855) · [Before (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12737)

```diff
-                 qe.set(Ne, (() => kM(ee, Pe, `${Pe.name}|${Ne}FenceGateModel`, AM(Me, ye, Ye))))
+                 Yk.set(jk, (() => zr(kk, Rk, `${Rk.name}|${jk}FenceGateModel`, tr(rk, Qk, wk))))
```

#### 1306. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12747` → after: `L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12865) · [Before (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12747)

```diff
-             (0, Re.d)().getMetaInfo(Pe).halfblockPlacement === wN.d.top && (ee.rotation.x = Math.PI)
+             (0, Ck.c)().getMetaInfo(Rk).halfblockPlacement === Jj.d.top && (kk.rotation.x = Math.PI)
```

#### 1307. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12755-L12758` → after: `L12873-L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12873-L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12873-L12876) · [Before (L12755-L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12755-L12758)

```diff
-               ye = Ee.e[Pe].name,
-               Ye = "open" === (null !== (Ne = ye.split("|")[3]) && void 0 !== Ne ? Ne : "closed"),
-               te = `rot${(0,BN.d)(Number((null!==(Me=ye.split("|")[2])&&void 0!==Me?Me:"rot1").slice(3)),Ye,(0,BN.l)(ye))}`;
-             "rot1" === te && Ye ? (ee.position.x += qe, ee.rotation.y += 3 * Math.PI / 2) : "rot1" !== te || Ye ? "rot2" === te && Ye ? ee.position.z -= qe : "rot2" !== te || Ye ? "rot3" === te && Ye ? (ee.position.x -= qe, ee.rotation.y += Math.PI / 2) : "rot3" !== te || Ye ? "r … [truncated]
+               Qk = Nk.h[Rk].name,
+               wk = "open" === (null !== (jk = Qk.split("|")[3]) && void 0 !== jk ? jk : "closed"),
+               Tk = `rot${(0,uj.c)(Number((null!==(rk=Qk.split("|")[2])&&void 0!==rk?rk:"rot1").slice(3)),wk,(0,uj.f)(Qk))}`;
+             "rot1" === Tk && wk ? (kk.position.x += Yk, kk.rotation.y += 3 * Math.PI / 2) : "rot1" !== Tk || wk ? "rot2" === Tk && wk ? kk.position.z -= Yk : "rot2" !== Tk || wk ? "rot3" === Tk && wk ? (kk.position.x -= Yk, kk.rotation.y += Math.PI / 2) : "rot3" !== Tk || wk ? "r … [truncated]
```

#### 1308. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12765-L12766` → after: `L12883-L12884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12883-L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12883-L12884) · [Before (L12765-L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12765-L12766)

```diff
-             const Me = Ee.e[Pe].name,
-               qe = "open" === (null !== (Ne = Me.split("|")[3]) && void 0 !== Ne ? Ne : "closed"),
+             const rk = Nk.h[Rk].name,
+               Yk = "open" === (null !== (jk = rk.split("|")[3]) && void 0 !== jk ? jk : "closed"),
```

#### 1309. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12770-L12771` → after: `L12888-L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12888-L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12888-L12889) · [Before (L12770-L12771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12770-L12771)

```diff
-               const Pe = null !== (Ye = Me.split("|")[2]) && void 0 !== Ye ? Ye : "rot1";
-               "rot4" === Pe ? (ee.position.x += ye, ee.rotation.y += 3 * Math.PI / 2) : "rot1" === Pe ? ee.position.z -= ye : "rot2" === Pe ? (ee.position.x -= ye, ee.rotation.y += Math.PI / 2) : "rot3" === Pe && (ee.position.z += ye, ee.rotation.y += Math.PI)
+               const Rk = null !== (wk = rk.split("|")[2]) && void 0 !== wk ? wk : "rot1";
+               "rot4" === Rk ? (kk.position.x += Qk, kk.rotation.y += 3 * Math.PI / 2) : "rot1" === Rk ? kk.position.z -= Qk : "rot2" === Rk ? (kk.position.x -= Qk, kk.rotation.y += Math.PI / 2) : "rot3" === Rk && (kk.position.z += Qk, kk.rotation.y += Math.PI)
```

#### 1310. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12792` → after: `L12910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12910) · [Before (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12792)

```diff
-       if (!Ne) throw new Error(`Unknown block mesh type: ${ee}`);
+       if (!jk) throw new Error(`Unknown block mesh type: ${kk}`);
```

#### 1311. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12807` → after: `L12925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12925) · [Before (L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12807)

```diff
-       } = Ee.e[Pe];
+       } = Nk.h[Rk];
```

#### 1312. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12814-L12816` → after: `L12932-L12934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12932-L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/127.js#L12932-L12934) · [Before (L12814-L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/127.js#L12814-L12816)

```diff
-       OM(ee, Pe), void 0 !== Ee.e[Pe].rotatableOffsetAmt && (Me = Ee.e[Pe].rotatableOffsetAmt);
-       const qe = null !== (Ne = Ee.e[Pe].name.split("|")[2]) && void 0 !== Ne ? Ne : "rot1";
-       "rot1" === qe ? ee.position.z -= Me : "rot2" === qe ? ee.position.x -= Me : "rot3" === qe ? ee.position.z += Me : "rot4" === qe && (ee.position.x += Me)
+       er(kk, Rk), void 0 !== Nk.h[Rk].rotatableOffsetAmt && (rk = Nk.h[Rk].rotatableOffsetAmt);
+       const Yk = null !== (jk = Nk.h[Rk].name.split("|")[2]) && void 0 !== jk ? jk : "rot1";
+       "rot1" === Yk ? kk.position.z -= rk : "rot2" === Yk ? kk.position.x -= rk : "rot3" === Yk ? kk.position.z += rk : "rot4" === Yk && (kk.position.x += rk)
```
