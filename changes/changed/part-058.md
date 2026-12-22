# Changed — Bundle Modifications Report (Part 058 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `58 / 134` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 057](part-057.md) · [Part 059 →](part-059.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (2235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1117. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18019-L18027` → after: `L18019-L18027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18019-L18027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18019-L18027) · [Before (L18019-L18027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18019-L18027)

```diff
-           qk = Uk.RD[5],
-           Ck = Uk.RD[6];
-         qk.Hmk(Zk).scaleInPlace(-lk * pk), Ck.Hmk(kk).addInPlace(qk);
-         const Rk = Uk.RD[4],
-           Pk = Uk.RD[5],
-           Lk = Uk.RD[7],
-           ik = Uk.RD[8];
-         Rk.Hmk(xk).scaleInPlace(1 / nk), ik.Hmk(Jk).scaleInPlace(1 / ek), Rk.addInPlace(ik).scaleInPlace(-1), Pk.Hmk(xk).scaleInPlace(-1 / nk), ik.Hmk(dk).scaleInPlace(1 / Xk), Pk.addInPlace(ik).scaleInPlace(-1), Lk.Hmk(dk).scaleInPlace(-1 / Xk), ik.Hmk(Jk).scaleInPlace(-1 / ek), … [truncated]
-         const Ik = Uk.RD[9];
+           MF = eF.qD[5],
+           wF = eF.qD[6];
+         MF.KLF(NF).scaleInPlace(-vF * QF), wF.KLF(FF).addInPlace(MF);
+         const aF = eF.qD[4],
+           RF = eF.qD[5],
+           qF = eF.qD[7],
+           gF = eF.qD[8];
+         aF.KLF(ZF).scaleInPlace(1 / CF), gF.KLF(uF).scaleInPlace(1 / JF), aF.addInPlace(gF).scaleInPlace(-1), RF.KLF(ZF).scaleInPlace(-1 / CF), gF.KLF(HF).scaleInPlace(1 / GF), RF.addInPlace(gF).scaleInPlace(-1), qF.KLF(HF).scaleInPlace(-1 / GF), gF.KLF(uF).scaleInPlace(-1 / JF), … [truncated]
+         const fF = eF.qD[9];
```

#### 1118. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18029` → after: `L18029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18029) · [Before (L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18029)

```diff
-         Ik.Hmk(Ck).uGk(mk), Mk.CrossToRef(Rk, Ik, ik), Tk = Mk.Dot(ik, Zk);
+         fF.KLF(wF).uEF(LF), AF.CrossToRef(aF, fF, gF), tF = AF.Dot(gF, NF);
```

#### 1119. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18031` → after: `L18031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18031) · [Before (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18031)

```diff
-         Ik.Hmk(Ck).uGk(Gk), Mk.CrossToRef(Pk, Ik, ik), Tk = Mk.Dot(ik, Zk);
+         fF.KLF(wF).uEF(yF), AF.CrossToRef(RF, fF, gF), tF = AF.Dot(gF, NF);
```

#### 1120. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18033` → after: `L18033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18033) · [Before (L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18033)

```diff
-         Ik.Hmk(Ck).uGk(hk), Mk.CrossToRef(Lk, Ik, ik), Tk = Mk.Dot(ik, Zk);
+         fF.KLF(wF).uEF(VF), AF.CrossToRef(qF, fF, gF), tF = AF.Dot(gF, NF);
```

#### 1121. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18035` → after: `L18035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18035) · [Before (L18035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18035)

```diff
-           Dk = Uk.RD[10];
+           nF = eF.qD[10];
```

#### 1122. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18037-L18039` → after: `L18037-L18039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18037-L18039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18037-L18039) · [Before (L18037-L18039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18037-L18039)

```diff
-         vk > 0 && Sk < 0 ? (Dk.Hmk(xk), ak = mk, wk = Gk) : Sk > 0 && uk < 0 ? (Dk.Hmk(dk), ak = Gk, wk = hk) : (Dk.Hmk(Jk).scaleInPlace(-1), ak = hk, wk = mk);
-         const Ek = Uk.RD[9],
-           Yk = Uk.RD[4];
+         XF > 0 && kF < 0 ? (nF.KLF(ZF), IF = LF, DF = yF) : kF > 0 && PF < 0 ? (nF.KLF(HF), IF = yF, DF = VF) : (nF.KLF(uF).scaleInPlace(-1), IF = VF, DF = LF);
+         const WF = eF.qD[9],
+           KF = eF.qD[4];
```

#### 1123. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18041-L18042` → after: `L18041-L18042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18041-L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18041-L18042) · [Before (L18041-L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18041-L18042)

```diff
-         if (!(Mk.Dot(Yk, Zk) < 0)) return ck.Hmk(Ck), Math.abs(lk * pk);
-         const Ok = Uk.RD[5];
+         if (!(AF.Dot(KF, NF) < 0)) return UF.KLF(wF), Math.abs(vF * QF);
+         const cF = eF.qD[5];
```

#### 1124. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18044-L18045` → after: `L18044-L18045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18044-L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18044-L18045) · [Before (L18044-L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18044-L18045)

```diff
-         const Kk = Uk.RD[9];
-         Kk.Hmk(ak).uGk(Ck);
+         const mF = eF.qD[9];
+         mF.KLF(IF).uEF(wF);
```

#### 1125. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18047` → after: `L18047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18047) · [Before (L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18047)

```diff
-         if (bk < Qk.d) return ck.Hmk(ak), Mk.Distance(kk, ak);
+         if (hF < EF.e) return UF.KLF(IF), AF.Distance(FF, IF);
```

#### 1126. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18050-L18053` → after: `L18050-L18053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18050-L18053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18050-L18053) · [Before (L18050-L18053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18050-L18053)

```diff
-           Bk = Uk.RD[7];
-         Bk.Hmk(Ck).addInPlace(Ok.scaleInPlace(bk * tk)), ik.Hmk(Bk).uGk(ak), lk = Dk.length(), Dk.normalizeFromLength(lk);
-         let Nk = Mk.Dot(ik, Dk) / Math.max(lk, Qk.d);
-         return Nk = (0, Hk.d)(Nk, 0, 1), Bk.Hmk(ak).addInPlace(Dk.scaleInPlace(Nk * lk)), ck.Hmk(Bk), Mk.Distance(kk, Bk)
+           BF = eF.qD[7];
+         BF.KLF(wF).addInPlace(cF.scaleInPlace(hF * zF)), gF.KLF(BF).uEF(IF), vF = nF.length(), nF.normalizeFromLength(vF);
+         let oF = AF.Dot(gF, nF) / Math.max(vF, EF.e);
+         return oF = (0, pF.c)(oF, 0, 1), BF.KLF(IF).addInPlace(nF.scaleInPlace(oF * vF)), UF.KLF(BF), AF.Distance(FF, BF)
```

#### 1127. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18059` → after: `L18059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18059) · [Before (L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18059)

```diff
-         return Gk.dGk((kk._x + mk._x) / 2, (kk._y + mk._y) / 2, (kk._z + mk._z) / 2)
+         return yF.cyF((FF._x + LF._x) / 2, (FF._y + LF._y) / 2, (FF._z + LF._z) / 2)
```

#### 1128. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18113` → after: `L18113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18113) · [Before (L18113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18113)

```diff
-       cGk() {
+       DyF() {
```

#### 1129. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18135` → after: `L18135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18135) · [Before (L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18135)

```diff
-       uGk(kk) {
+       uEF(FF) {
```

#### 1130. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18175-L18176` → after: `L18175-L18176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18175-L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18175-L18176) · [Before (L18175-L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18175-L18176)

```diff
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.d;
-         return kk && (0, Hk.u)(this._x, kk.x, mk) && (0, Hk.u)(this._y, kk.y, mk) && (0, Hk.u)(this._z, kk.z, mk) && (0, Hk.u)(this._w, kk.w, mk)
+         let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF.e;
+         return FF && (0, pF.w)(this._x, FF.x, LF) && (0, pF.w)(this._y, FF.y, LF) && (0, pF.w)(this._z, FF.z, LF) && (0, pF.w)(this._w, FF.w, LF)
```

#### 1131. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18178` → after: `L18178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18178) · [Before (L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18178)

```diff
-       zGk(kk, mk, Gk, Qk) {
+       aEF(FF, LF, yF, EF) {
```

#### 1132. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18251` → after: `L18251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18251) · [Before (L18251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18251)

```diff
-       Hmk(kk) {
+       KLF(FF) {
```

#### 1133. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18254` → after: `L18254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18254) · [Before (L18254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18254)

```diff
-       dGk(kk, mk, Gk, Qk) {
+       cyF(FF, LF, yF, EF) {
```

#### 1134. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18258` → after: `L18258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18258) · [Before (L18258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18258)

```diff
-         return this.dGk(kk, mk, Gk, Qk)
+         return this.cyF(FF, LF, yF, EF)
```

#### 1135. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18260` → after: `L18260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18260) · [Before (L18260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18260)

```diff
-       YGk(kk) {
+       CEF(FF) {
```

#### 1136. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18299` → after: `L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18299) · [Before (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18299)

```diff
-         return Qk.x = (0, Hk.d)(kk.x, mk.x, Gk.x), Qk.y = (0, Hk.d)(kk.y, mk.y, Gk.y), Qk.z = (0, Hk.d)(kk.z, mk.z, Gk.z), Qk.w = (0, Hk.d)(kk.w, mk.w, Gk.w), Qk
+         return EF.x = (0, pF.c)(FF.x, LF.x, yF.x), EF.y = (0, pF.c)(FF.y, LF.y, yF.y), EF.z = (0, pF.c)(FF.z, LF.z, yF.z), EF.w = (0, pF.c)(FF.w, LF.w, yF.w), EF
```

#### 1137. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18315` → after: `L18315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18315) · [Before (L18315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18315)

```diff
-         return Gk.Hmk(kk), Gk.minimizeInPlace(mk), Gk
+         return yF.KLF(FF), yF.minimizeInPlace(LF), yF
```

#### 1138. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18319` → after: `L18319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18319) · [Before (L18319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18319)

```diff
-         return Gk.Hmk(kk), Gk.maximizeInPlace(mk), Gk
+         return yF.KLF(FF), yF.maximizeInPlace(LF), yF
```

#### 1139. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18416` → after: `L18416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18416) · [Before (L18416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18416)

```diff
-       cGk() {
+       DyF() {
```

#### 1140. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18431-L18432` → after: `L18431-L18432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18431-L18432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18431-L18432) · [Before (L18431-L18432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18431-L18432)

```diff
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.d;
-         return kk && (0, Hk.u)(this._x, kk._x, mk) && (0, Hk.u)(this._y, kk._y, mk) && (0, Hk.u)(this._z, kk._z, mk) && (0, Hk.u)(this._w, kk._w, mk)
+         let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF.e;
+         return FF && (0, pF.w)(this._x, FF._x, LF) && (0, pF.w)(this._y, FF._y, LF) && (0, pF.w)(this._z, FF._z, LF) && (0, pF.w)(this._w, FF._w, LF)
```

#### 1141. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18435-L18436` → after: `L18435-L18436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18435-L18436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18435-L18436) · [Before (L18435-L18436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18435-L18436)

```diff
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.d;
-         return kk && ((0, Hk.u)(this._x, kk._x, mk) && (0, Hk.u)(this._y, kk._y, mk) && (0, Hk.u)(this._z, kk._z, mk) && (0, Hk.u)(this._w, kk._w, mk) || (0, Hk.u)(this._x, -kk._x, mk) && (0, Hk.u)(this._y, -kk._y, mk) && (0, Hk.u)(this._z, -kk._z, mk) && (0, Hk.u)(this._w, -kk._ … [truncated]
+         let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF.e;
+         return FF && ((0, pF.w)(this._x, FF._x, LF) && (0, pF.w)(this._y, FF._y, LF) && (0, pF.w)(this._z, FF._z, LF) && (0, pF.w)(this._w, FF._w, LF) || (0, pF.w)(this._x, -FF._x, LF) && (0, pF.w)(this._y, -FF._y, LF) && (0, pF.w)(this._z, -FF._z, LF) && (0, pF.w)(this._w, -FF._ … [truncated]
```

#### 1142. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18441` → after: `L18441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18441) · [Before (L18441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18441)

```diff
-       Hmk(kk) {
+       KLF(FF) {
```

#### 1143. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18444` → after: `L18444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18444) · [Before (L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18444)

```diff
-       dGk(kk, mk, Gk, Qk) {
+       cyF(FF, LF, yF, EF) {
```

#### 1144. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18448` → after: `L18448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18448) · [Before (L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18448)

```diff
-         return this.dGk(kk, mk, Gk, Qk)
+         return this.cyF(FF, LF, yF, EF)
```

#### 1145. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18450-L18451` → after: `L18450-L18451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18450-L18451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18450-L18451) · [Before (L18450-L18451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18450-L18451)

```diff
-       YGk(kk) {
-         return this.dGk(kk, kk, kk, kk)
+       CEF(FF) {
+         return this.cyF(FF, FF, FF, FF)
```

#### 1146. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18477` → after: `L18477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18477) · [Before (L18477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18477)

```diff
-       uGk(kk) {
+       uEF(FF) {
```

#### 1147. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18501` → after: `L18501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18501) · [Before (L18501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18501)

```diff
-         return mk.dGk(Gk, Qk, hk, ck), mk
+         return LF.cyF(yF, EF, VF, UF), LF
```

#### 1148. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18539` → after: `L18539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18539) · [Before (L18539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18539)

```diff
-       zGk(kk, mk, Gk, Qk) {
+       aEF(FF, LF, yF, EF) {
```

#### 1149. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18555` → after: `L18555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18555) · [Before (L18555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18555)

```diff
-         return kk.dGk(-this._x, -this._y, -this._z, this._w), kk
+         return FF.cyF(-this._x, -this._y, -this._z, this._w), FF
```

#### 1150. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18591` → after: `L18591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18591) · [Before (L18591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18591)

```diff
-         return 0 === mk || 1 === mk ? kk.dGk(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / mk, kk)
+         return 0 === LF || 1 === LF ? FF.cyF(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / LF, FF)
```

#### 1151. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18680` → after: `L18680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18680) · [Before (L18680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18680)

```diff
-         return ck = (0, Hk.d)(ck, 0, 1), ek.SlerpToRef(kk, mk, ck, hk), hk
+         return UF = (0, pF.c)(UF, 0, 1), JF.SlerpToRef(FF, LF, UF, VF), VF
```

#### 1152. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18712` → after: `L18712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18712) · [Before (L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18712)

```diff
-         return hk.dGk(kk, mk, Gk, Qk), hk
+         return VF.cyF(FF, LF, yF, EF), VF
```

#### 1153. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18729` → after: `L18729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18729) · [Before (L18729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18729)

```diff
-         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk.d;
+         let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EF.e;
```

#### 1154. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18731` → after: `L18731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18731) · [Before (L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18731)

```diff
-         return ck < hk ? Math.abs(kk.x) > Math.abs(kk.z) ? Gk.set(-kk.y, kk.x, 0, 0) : Gk.set(0, -kk.z, kk.y, 0) : (Mk.CrossToRef(kk, mk, gk.RD[0]), Gk.set(gk.RD[0].x, gk.RD[0].y, gk.RD[0].z, ck)), Gk.normalize()
+         return UF < VF ? Math.abs(FF.x) > Math.abs(FF.z) ? yF.set(-FF.y, FF.x, 0, 0) : yF.set(0, -FF.z, FF.y, 0) : (AF.CrossToRef(FF, LF, bF.qD[0]), yF.set(bF.qD[0].x, bF.qD[0].y, bF.qD[0].z, UF)), yF.normalize()
```

#### 1155. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18765` → after: `L18765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18765) · [Before (L18765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18765)

```diff
-         return kk = kk.normalizeToRef(Uk.RD[0]), mk = mk.normalizeToRef(Uk.RD[1]), Gk = Gk.normalizeToRef(Uk.RD[2]), Xk.FromXYZAxesToRef(kk, mk, Gk, hk), ek.FromRotationMatrixToRef(hk, Qk), Qk
+         return FF = FF.normalizeToRef(eF.qD[0]), LF = LF.normalizeToRef(eF.qD[1]), yF = yF.normalizeToRef(eF.qD[2]), GF.FromXYZAxesToRef(FF, LF, yF, VF), JF.FromRotationMatrixToRef(VF, EF), EF
```

#### 1156. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18790` → after: `L18790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18790) · [Before (L18790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18790)

```diff
-         if (xk < 0 && (Hk = !0, xk = -xk), xk > .999999) ck = 1 - Gk, hk = Hk ? -Gk : Gk;
+         if (ZF < 0 && (pF = !0, ZF = -ZF), ZF > .999999) UF = 1 - yF, VF = pF ? -yF : yF;
```

#### 1157. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18794` → after: `L18794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18794) · [Before (L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18794)

```diff
-           ck = Math.sin((1 - Gk) * kk) * mk, hk = Hk ? -Math.sin(Gk * kk) * mk : Math.sin(Gk * kk) * mk
+           UF = Math.sin((1 - yF) * FF) * LF, VF = pF ? -Math.sin(yF * FF) * LF : Math.sin(yF * FF) * LF
```

#### 1158. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18831` → after: `L18831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18831) · [Before (L18831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18831)

```diff
-         return Qk.dGk((0, Hk.d)(kk.x, mk.x, Gk.x), (0, Hk.d)(kk.y, mk.y, Gk.y), (0, Hk.d)(kk.z, mk.z, Gk.z), (0, Hk.d)(kk.w, mk.w, Gk.w))
+         return EF.cyF((0, pF.c)(FF.x, LF.x, yF.x), (0, pF.c)(FF.y, LF.y, yF.y), (0, pF.c)(FF.z, LF.z, yF.z), (0, pF.c)(FF.w, LF.w, yF.w))
```

#### 1159. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18841` → after: `L18841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18841) · [Before (L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18841)

```diff
-         return (arguments.length > 2 ? arguments[2] : void 0).dGk((0, Hk.o)(kk, mk), (0, Hk.o)(kk, mk), (0, Hk.o)(kk, mk), (0, Hk.o)(kk, mk))
+         return (arguments.length > 2 ? arguments[2] : void 0).cyF((0, pF.o)(FF, LF), (0, pF.o)(FF, LF), (0, pF.o)(FF, LF), (0, pF.o)(FF, LF))
```

#### 1160. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18863` → after: `L18863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18863) · [Before (L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18863)

```diff
-         return Gk.dGk((kk.x + mk.x) / 2, (kk.y + mk.y) / 2, (kk.z + mk.z) / 2, (kk.w + mk.w) / 2)
+         return yF.cyF((FF.x + LF.x) / 2, (FF.y + LF.y) / 2, (FF.z + LF.z) / 2, (FF.w + LF.w) / 2)
```

#### 1161. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18869` → after: `L18869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18869) · [Before (L18869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18869)

```diff
-         return ck.c.MatrixUse64Bits
+         return UF.e.MatrixUse64Bits
```

#### 1162. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18875` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18875) · [Before (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18875)

```diff
-         this.updateFlag = Jk.p._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
+         this.updateFlag = uF.j._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
```

#### 1163. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18884` → after: `L18884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18884) · [Before (L18884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18884)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, ck.c.MatrixTrackPrecisionChange && ck.c.MatrixTrackedMatrices.push(this), this._m = new ck.c.MatrixCurrentType(16), this.markAsUpdated()
+         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, UF.e.MatrixTrackPrecisionChange && UF.e.MatrixTrackedMatrices.push(this), this._m = new UF.e.MatrixCurrentType(16), this.markAsUpdated()
```

#### 1164. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18935` → after: `L18935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18935) · [Before (L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18935)

```diff
-       cGk() {
+       DyF() {
```

#### 1165. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18942` → after: `L18942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18942) · [Before (L18942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18942)

```diff
-       dGk() {
+       cyF() {
```

#### 1166. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18951` → after: `L18951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R18951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L18951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L18951) · [Before (L18951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L18951)

```diff
-       YGk(kk) {
+       CEF(FF) {
```

#### 1167. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19002` → after: `L19002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19002) · [Before (L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19002)

```diff
-       uGk(kk) {
+       uEF(FF) {
```

#### 1168. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19022` → after: `L19022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19022) · [Before (L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19022)

```diff
-         return !0 === this._isIdentity ? (Xk.IdentityToRef(kk), kk) : ((0, Jk.i)(this, kk.cGk()) ? kk.markAsUpdated() : kk.Hmk(this), kk)
+         return !0 === this._isIdentity ? (GF.IdentityToRef(FF), FF) : ((0, uF.f)(this, FF.DyF()) ? FF.markAsUpdated() : FF.KLF(this), FF)
```

#### 1169. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19049` → after: `L19049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19049) · [Before (L19049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19049)

```diff
-       Hmk(kk) {
+       KLF(FF) {
```

#### 1170. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19056` → after: `L19056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19056) · [Before (L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19056)

```diff
-         return (0, Jk.e)(this, kk, mk), this
+         return (0, uF.b)(this, FF, LF), this
```

#### 1171. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19083` → after: `L19083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19083) · [Before (L19083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19083)

```diff
-         return this._isIdentity ? (mk.Hmk(kk), mk) : kk._isIdentity ? (mk.Hmk(this), mk) : (this.multiplyToArray(kk, mk._m, 0), mk.markAsUpdated(), mk)
+         return this._isIdentity ? (LF.KLF(FF), LF) : FF._isIdentity ? (LF.KLF(this), LF) : (this.multiplyToArray(FF, LF._m, 0), LF.markAsUpdated(), LF)
```

#### 1172. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19086` → after: `L19086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19086) · [Before (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19086)

```diff
-         return (0, Jk.q)(this, kk, mk, Gk), this
+         return (0, uF.l)(this, FF, LF, yF), this
```

#### 1173. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19153` → after: `L19153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19153) · [Before (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19153)

```diff
-           if (!(0, Hk.u)(Gk[hk], Qk[hk], mk)) return !1;
+           if (!(0, pF.w)(yF[VF], EF[VF], LF)) return !1;
```

#### 1174. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19156` → after: `L19156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19156) · [Before (L19156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19156)

```diff
-       zGk() {
+       aEF() {
```

#### 1175. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19182` → after: `L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19182) · [Before (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19182)

```diff
-         return kk.Hmk(this), kk
+         return FF.KLF(this), FF
```

#### 1176. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19193` → after: `L19193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19193) · [Before (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19193)

```diff
-         return kk.rotationQuaternion = kk.rotationQuaternion || new ek, this.decompose(kk.Fj, kk.rotationQuaternion, kk.position)
+         return FF.rotationQuaternion = FF.rotationQuaternion || new JF, this.decompose(FF.nr, FF.rotationQuaternion, FF.position)
```

#### 1177. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19197` → after: `L19197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19197) · [Before (L19197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19197)

```diff
-         if (this._isIdentity) return Gk && Gk.YGk(0), kk && kk.YGk(1), mk && mk.dGk(0, 0, 0, 1), !0;
+         if (this._isIdentity) return yF && yF.CEF(0), FF && FF.CEF(1), LF && LF.cyF(0, 0, 0, 1), !0;
```

#### 1178. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19199-L19202` → after: `L19199-L19202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19199-L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19199-L19202) · [Before (L19199-L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19199-L19202)

```diff
-         if (Gk && Gk.dGk(ck[12], ck[13], ck[14]), (kk = kk || Uk.RD[0]).x = Math.sqrt(ck[0] * ck[0] + ck[1] * ck[1] + ck[2] * ck[2]), kk.y = Math.sqrt(ck[4] * ck[4] + ck[5] * ck[5] + ck[6] * ck[6]), kk.z = Math.sqrt(ck[8] * ck[8] + ck[9] * ck[9] + ck[10] * ck[10]), Qk) {
-           const mk = (hk ? Qk.absoluteScaling.x : Qk.Fj.x) < 0 ? -1 : 1,
-             Gk = (hk ? Qk.absoluteScaling.y : Qk.Fj.y) < 0 ? -1 : 1,
-             ck = (hk ? Qk.absoluteScaling.z : Qk.Fj.z) < 0 ? -1 : 1;
+         if (yF && yF.cyF(UF[12], UF[13], UF[14]), (FF = FF || eF.qD[0]).x = Math.sqrt(UF[0] * UF[0] + UF[1] * UF[1] + UF[2] * UF[2]), FF.y = Math.sqrt(UF[4] * UF[4] + UF[5] * UF[5] + UF[6] * UF[6]), FF.z = Math.sqrt(UF[8] * UF[8] + UF[9] * UF[9] + UF[10] * UF[10]), EF) {
+           const LF = (VF ? EF.absoluteScaling.x : EF.nr.x) < 0 ? -1 : 1,
+             yF = (VF ? EF.absoluteScaling.y : EF.nr.y) < 0 ? -1 : 1,
+             UF = (VF ? EF.absoluteScaling.z : EF.nr.z) < 0 ? -1 : 1;
```

#### 1179. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19205` → after: `L19205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19205) · [Before (L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19205)

```diff
-         if (0 === kk._x || 0 === kk._y || 0 === kk._z) return mk && mk.dGk(0, 0, 0, 1), !1;
+         if (0 === FF._x || 0 === FF._y || 0 === FF._z) return LF && LF.cyF(0, 0, 0, 1), !1;
```

#### 1180. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19269` → after: `L19269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19269) · [Before (L19269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19269)

```diff
-         const mk = Uk.RD[0];
+         const LF = eF.qD[0];
```

#### 1181. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19389` → after: `L19389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19389) · [Before (L19389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19389)

```diff
-         kk = kk.normalizeToRef(Uk.RD[0]);
+         FF = FF.normalizeToRef(eF.qD[0]);
```

#### 1182. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19397` → after: `L19397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19397) · [Before (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19397)

```diff
-         if (ck < -1 + Qk.d) xk[0] = -1, xk[1] = 0, xk[2] = 0, xk[3] = 0, xk[4] = 0, xk[5] = hk ? 1 : -1, xk[6] = 0, xk[7] = 0, xk[8] = 0, xk[9] = 0, xk[10] = hk ? -1 : 1, xk[11] = 0;
+         if (UF < -1 + EF.e) ZF[0] = -1, ZF[1] = 0, ZF[2] = 0, ZF[3] = 0, ZF[4] = 0, ZF[5] = VF ? 1 : -1, ZF[6] = 0, ZF[7] = 0, ZF[8] = 0, ZF[9] = 0, ZF[10] = VF ? -1 : 1, ZF[11] = 0;
```

#### 1183. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19442` → after: `L19442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19442) · [Before (L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19442)

```diff
-         const hk = Uk.RD[0],
+         const VF = eF.qD[0],
```

#### 1184. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19444` → after: `L19444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19444) · [Before (L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19444)

```diff
-           xk = Uk.RD[1];
+           ZF = eF.qD[1];
```

#### 1185. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19446` → after: `L19446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19446) · [Before (L19446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19446)

```diff
-         const Hk = Uk.RD[2],
+         const pF = eF.qD[2],
```

#### 1186. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19448` → after: `L19448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19448) · [Before (L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19448)

```diff
-           dk = Uk.RD[3];
+           HF = eF.qD[3];
```

#### 1187. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19450` → after: `L19450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19450) · [Before (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19450)

```diff
-         const Zk = Uk.RD[4];
+         const NF = eF.qD[4];
```

#### 1188. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19454` → after: `L19454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19454) · [Before (L19454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19454)

```diff
-         const nk = Uk.RD[5];
+         const CF = eF.qD[5];
```

#### 1189. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19462-L19464` → after: `L19462-L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19462-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19462-L19464) · [Before (L19462-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19462-L19464)

```diff
-         const hk = Uk.RD[0],
-           ck = Uk.RD[1],
-           xk = Uk.RD[2];
+         const VF = eF.qD[0],
+           UF = eF.qD[1],
+           ZF = eF.qD[2];
```

#### 1190. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19478-L19480` → after: `L19478-L19480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19478-L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19478-L19480) · [Before (L19478-L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19478-L19480)

```diff
-         const hk = Uk.RD[0],
-           ck = Uk.RD[1],
-           xk = Uk.RD[2];
+         const VF = eF.qD[0],
+           UF = eF.qD[1],
+           ZF = eF.qD[2];
```

#### 1191. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19494-L19496` → after: `L19494-L19496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19494-L19496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19494-L19496) · [Before (L19494-L19496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19494-L19496)

```diff
-         const Qk = Uk.RD[0];
-         Qk.Hmk(kk), Qk.scaleInPlace(-1);
-         const hk = Uk.RD[1];
+         const EF = eF.qD[0];
+         EF.KLF(FF), EF.scaleInPlace(-1);
+         const VF = eF.qD[1];
```

#### 1192. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19504` → after: `L19504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19504) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19504)

```diff
-         const Qk = Uk.RD[2];
+         const EF = eF.qD[2];
```

#### 1193. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19572-L19573` → after: `L19572-L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19572-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19572-L19573) · [Before (L19572-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19572-L19573)

```diff
-           Mk = ck ? jk / mk : jk,
-           nk = ck ? jk : jk * mk,
+           AF = UF ? rF / LF : rF,
+           CF = UF ? rF : rF * LF,
```

#### 1194. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19575` → after: `L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19575) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19575)

```diff
-           Uk = Jk && 0 === dk ? 2 * Zk : 0 !== Zk ? -2 * Zk * dk / (Zk - dk) : -2 * dk,
+           eF = uF && 0 === HF ? 2 * NF : 0 !== NF ? -2 * NF * HF / (NF - HF) : -2 * HF,
```

#### 1195. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19584-L19585` → after: `L19584-L19585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19584-L19585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19584-L19585) · [Before (L19584-L19585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19584-L19585)

```diff
-           dk = ck ? Jk / mk : Jk,
-           Zk = ck ? Jk : Jk * mk,
+           HF = UF ? uF / LF : uF,
+           NF = UF ? uF : uF * LF,
```

#### 1196. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19603-L19604` → after: `L19603-L19604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19603-L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19603-L19604) · [Before (L19603-L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19603-L19604)

```diff
-           Mk = ck ? jk / mk : jk,
-           nk = ck ? jk : jk * mk,
+           AF = UF ? rF / LF : rF,
+           CF = UF ? rF : rF * LF,
```

#### 1197. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19606` → after: `L19606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19606) · [Before (L19606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19606)

```diff
-           Uk = Jk && 0 === dk ? 2 * Zk : 0 !== Zk ? -2 * Zk * dk / (Zk - dk) : -2 * dk,
+           eF = uF && 0 === HF ? 2 * NF : 0 !== NF ? -2 * NF * HF / (NF - HF) : -2 * HF,
```

#### 1198. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19615-L19616` → after: `L19615-L19616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19615-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19615-L19616) · [Before (L19615-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19615-L19616)

```diff
-           dk = ck ? Jk / mk : Jk,
-           Zk = ck ? Jk : Jk * mk,
+           HF = UF ? uF / LF : uF,
+           NF = UF ? uF : uF * LF,
```

#### 1199. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19632` → after: `L19632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19632) · [Before (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19632)

```diff
-         return ck.c.MatrixUse64Bits ? Gk : new Float32Array(Gk)
+         return UF.e.MatrixUse64Bits ? yF : new Float32Array(yF)
```

#### 1200. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19637` → after: `L19637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19637) · [Before (L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19637)

```diff
-         return ck.c.MatrixUse64Bits ? Gk : new Float32Array(Gk)
+         return UF.e.MatrixUse64Bits ? yF : new Float32Array(yF)
```

#### 1201. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19696` → after: `L19696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19696) · [Before (L19696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19696)

```diff
-     Uk.RD = (0, hk.d)(11, Mk.Zero), Uk.Matrix = (0, hk.d)(2, Xk.Identity), Uk.Quaternion = (0, hk.d)(3, ek.Zero);
+     eF.qD = (0, VF.e)(11, AF.Zero), eF.Matrix = (0, VF.e)(2, GF.Identity), eF.Quaternion = (0, VF.e)(3, JF.Zero);
```

#### 1202. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19698` → after: `L19698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19698) · [Before (L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19698)

```diff
-     gk.Vector2 = (0, hk.d)(3, jk.Zero), gk.RD = (0, hk.d)(13, Mk.Zero), gk.Vector4 = (0, hk.d)(3, nk.Zero), gk.Quaternion = (0, hk.d)(3, ek.Zero), gk.Matrix = (0, hk.d)(8, Xk.Identity);
+     bF.Vector2 = (0, VF.e)(3, rF.Zero), bF.qD = (0, VF.e)(13, AF.Zero), bF.Vector4 = (0, VF.e)(3, CF.Zero), bF.Quaternion = (0, VF.e)(3, JF.Zero), bF.Matrix = (0, VF.e)(8, GF.Identity);
```

#### 1203. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19738` → after: `L19738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19738) · [Before (L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19738)

```diff
-       }), (0, dk.g)("BABYLON.Vector2", jk), (0, dk.g)("BABYLON.Vector3", Mk), (0, dk.g)("BABYLON.Vector4", nk), (0, dk.g)("BABYLON.Matrix", Xk))
+       }), (0, HF.f)("BABYLON.Vector2", rF), (0, HF.f)("BABYLON.Vector3", AF), (0, HF.f)("BABYLON.Vector4", CF), (0, HF.f)("BABYLON.Matrix", GF))
```

#### 1204. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19741` → after: `L19741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19741) · [Before (L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19741)

```diff
-   43731: (kk, mk, Gk) => {
+   43806: (FF, LF, yF) => {
```

#### 1205. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19743` → after: `L19743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19743) · [Before (L19743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19743)

```diff
-       c: () => Qk
+       e: () => EF
```

#### 1206. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19760` → after: `L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19760) · [Before (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19760)

```diff
-   43493: (kk, mk, Gk) => {
+   43555: (FF, LF, yF) => {
```

#### 1207. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19765` → after: `L19765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19765) · [Before (L19765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19765)

```diff
-     var Qk = Gk(43497);
+     var EF = yF(43564);
```

#### 1208. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19772` → after: `L19772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19772) · [Before (L19772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19772)

```diff
-         this.preScaled = !1, this.l00 = Qk.m.Zero(), this.l1_1 = Qk.m.Zero(), this.l10 = Qk.m.Zero(), this.l11 = Qk.m.Zero(), this.l2_2 = Qk.m.Zero(), this.l2_1 = Qk.m.Zero(), this.l20 = Qk.m.Zero(), this.l21 = Qk.m.Zero(), this.l22 = Qk.m.Zero()
+         this.preScaled = !1, this.l00 = EF.t.Zero(), this.l1_1 = EF.t.Zero(), this.l10 = EF.t.Zero(), this.l11 = EF.t.Zero(), this.l2_2 = EF.t.Zero(), this.l2_1 = EF.t.Zero(), this.l20 = EF.t.Zero(), this.l21 = EF.t.Zero(), this.l22 = EF.t.Zero()
```

#### 1209. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19775-L19778` → after: `L19775-L19778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19775-L19778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19775-L19778) · [Before (L19775-L19778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19775-L19778)

```diff
-         Qk.i.RD[0].set(mk.r, mk.g, mk.b);
-         const hk = Qk.i.RD[0],
-           ck = Qk.i.RD[1];
-         hk.scaleToRef(Gk, ck), ck.scaleToRef(xk(0, kk), Qk.i.RD[2]), this.l00.addInPlace(Qk.i.RD[2]), ck.scaleToRef(xk(1, kk), Qk.i.RD[2]), this.l1_1.addInPlace(Qk.i.RD[2]), ck.scaleToRef(xk(2, kk), Qk.i.RD[2]), this.l10.addInPlace(Qk.i.RD[2]), ck.scaleToRef(xk(3, kk), Qk.i.RD[2] … [truncated]
+         EF.o.qD[0].set(LF.r, LF.g, LF.b);
+         const VF = EF.o.qD[0],
+           UF = EF.o.qD[1];
+         VF.scaleToRef(yF, UF), UF.scaleToRef(ZF(0, FF), EF.o.qD[2]), this.l00.addInPlace(EF.o.qD[2]), UF.scaleToRef(ZF(1, FF), EF.o.qD[2]), this.l1_1.addInPlace(EF.o.qD[2]), UF.scaleToRef(ZF(2, FF), EF.o.qD[2]), this.l10.addInPlace(EF.o.qD[2]), UF.scaleToRef(ZF(3, FF), EF.o.qD[2] … [truncated]
```

#### 1210. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19793` → after: `L19793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19793) · [Before (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19793)

```diff
-         return Qk.m.FromArrayToRef(kk[0], 0, this.l00), Qk.m.FromArrayToRef(kk[1], 0, this.l1_1), Qk.m.FromArrayToRef(kk[2], 0, this.l10), Qk.m.FromArrayToRef(kk[3], 0, this.l11), Qk.m.FromArrayToRef(kk[4], 0, this.l2_2), Qk.m.FromArrayToRef(kk[5], 0, this.l2_1), Qk.m.FromArrayTo … [truncated]
+         return EF.t.FromArrayToRef(FF[0], 0, this.l00), EF.t.FromArrayToRef(FF[1], 0, this.l1_1), EF.t.FromArrayToRef(FF[2], 0, this.l10), EF.t.FromArrayToRef(FF[3], 0, this.l11), EF.t.FromArrayToRef(FF[4], 0, this.l2_2), EF.t.FromArrayToRef(FF[5], 0, this.l2_1), EF.t.FromArrayTo … [truncated]
```

#### 1211. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19796` → after: `L19796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19796) · [Before (L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19796)

```diff
-         return Qk.m.FromFloatsToRef(kk[0], kk[1], kk[2], this.l00), Qk.m.FromFloatsToRef(kk[3], kk[4], kk[5], this.l1_1), Qk.m.FromFloatsToRef(kk[6], kk[7], kk[8], this.l10), Qk.m.FromFloatsToRef(kk[9], kk[10], kk[11], this.l11), Qk.m.FromFloatsToRef(kk[12], kk[13], kk[14], this. … [truncated]
+         return EF.t.FromFloatsToRef(FF[0], FF[1], FF[2], this.l00), EF.t.FromFloatsToRef(FF[3], FF[4], FF[5], this.l1_1), EF.t.FromFloatsToRef(FF[6], FF[7], FF[8], this.l10), EF.t.FromFloatsToRef(FF[9], FF[10], FF[11], this.l11), EF.t.FromFloatsToRef(FF[12], FF[13], FF[14], this. … [truncated]
```

#### 1212. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19808` → after: `L19808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19808) · [Before (L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19808)

```diff
-         this.x = Qk.m.Zero(), this.y = Qk.m.Zero(), this.z = Qk.m.Zero(), this.xx = Qk.m.Zero(), this.yy = Qk.m.Zero(), this.zz = Qk.m.Zero(), this.xy = Qk.m.Zero(), this.yz = Qk.m.Zero(), this.zx = Qk.m.Zero()
+         this.x = EF.t.Zero(), this.y = EF.t.Zero(), this.z = EF.t.Zero(), this.xx = EF.t.Zero(), this.yy = EF.t.Zero(), this.zz = EF.t.Zero(), this.xy = EF.t.Zero(), this.yz = EF.t.Zero(), this.zx = EF.t.Zero()
```

#### 1213. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19814-L19815` → after: `L19814-L19815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19814-L19815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19814-L19815) · [Before (L19814-L19815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19814-L19815)

```diff
-         Qk.i.RD[0].dGk(kk.r, kk.g, kk.b);
-         const mk = Qk.i.RD[0];
+         EF.o.qD[0].cyF(FF.r, FF.g, FF.b);
+         const LF = EF.o.qD[0];
```

#### 1214. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19822` → after: `L19822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19822) · [Before (L19822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19822)

```diff
-         return this._harmonics = kk, this.x.Hmk(kk.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.Hmk(kk.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.Hmk(kk.l10), this.z.scaleInPlace(1.02333), this.xx.Hmk(kk.l00), Qk.i.RD[0].Hmk(kk.l20).scaleInPlace(. … [truncated]
+         return this._harmonics = FF, this.x.KLF(FF.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.KLF(FF.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.KLF(FF.l10), this.z.scaleInPlace(1.02333), this.xx.KLF(FF.l00), EF.o.qD[0].KLF(FF.l20).scaleInPlace(. … [truncated]
```

#### 1215. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19829` → after: `L19829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19829) · [Before (L19829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19829)

```diff
-         return Qk.m.FromArrayToRef(kk[0], 0, mk.x), Qk.m.FromArrayToRef(kk[1], 0, mk.y), Qk.m.FromArrayToRef(kk[2], 0, mk.z), Qk.m.FromArrayToRef(kk[3], 0, mk.xx), Qk.m.FromArrayToRef(kk[4], 0, mk.yy), Qk.m.FromArrayToRef(kk[5], 0, mk.zz), Qk.m.FromArrayToRef(kk[6], 0, mk.yz), Qk … [truncated]
+         return EF.t.FromArrayToRef(FF[0], 0, LF.x), EF.t.FromArrayToRef(FF[1], 0, LF.y), EF.t.FromArrayToRef(FF[2], 0, LF.z), EF.t.FromArrayToRef(FF[3], 0, LF.xx), EF.t.FromArrayToRef(FF[4], 0, LF.yy), EF.t.FromArrayToRef(FF[5], 0, LF.zz), EF.t.FromArrayToRef(FF[6], 0, LF.yz), EF … [truncated]
```

#### 1216. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19833` → after: `L19833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19833) · [Before (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19833)

```diff
-   43825: (kk, mk, Gk) => {
+   43904: (FF, LF, yF) => {
```

#### 1217. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19835` → after: `L19835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19835) · [Before (L19835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19835)

```diff
-       c: () => dk
+       b: () => HF
```

#### 1218. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19837-L19841` → after: `L19837-L19841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19837-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19837-L19841) · [Before (L19837-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19837-L19841)

```diff
-     var Qk = Gk(43497),
-       hk = Gk(43579),
-       ck = Gk(43830),
-       xk = Gk(43843),
-       Hk = Gk(43847);
+     var EF = yF(43564),
+       VF = yF(43644),
+       UF = yF(43908),
+       ZF = yF(43916),
+       pF = yF(43923);
```

#### 1219. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19879` → after: `L19879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19879) · [Before (L19879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19879)

```diff
-         pk = 0 === kk.sideOrientation ? 0 : kk.sideOrientation || xk.b.DEFAULTSIDE,
+         QF = 0 === FF.sideOrientation ? 0 : FF.sideOrientation || ZF.e.DEFAULTSIDE,
```

#### 1220. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19883` → after: `L19883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19883) · [Before (L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19883)

```diff
-       for (let xk = 0; xk < 6; xk++) void 0 === qk[xk] && (qk[xk] = new Qk.q(0, 0, 1, 1)), Ck && void 0 === Ck[xk] && (Ck[xk] = new hk.f(1, 1, 1, 1));
+       for (let ZF = 0; ZF < 6; ZF++) void 0 === MF[ZF] && (MF[ZF] = new EF.w(0, 0, 1, 1)), wF && void 0 === wF[ZF] && (wF[ZF] = new VF.f(1, 1, 1, 1));
```

#### 1221. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19887-L19888` → after: `L19887-L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19887-L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19887-L19888) · [Before (L19887-L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19887-L19888)

```diff
-       xk.b._ComputeSides(pk, lk, mk, Gk, ck, kk.frontUVs, kk.backUVs);
-       const Pk = new xk.b;
+       ZF.e._ComputeSides(QF, vF, LF, yF, UF, FF.frontUVs, FF.backUVs);
+       const RF = new ZF.e;
```

#### 1222. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19890` → after: `L19890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19890) · [Before (L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19890)

```diff
-         const kk = pk === xk.b.DOUBLESIDE ? Rk.concat(Rk) : Rk;
+         const FF = QF === ZF.e.DOUBLESIDE ? aF.concat(aF) : aF;
```

#### 1223. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19904` → after: `L19904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19904) · [Before (L19904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19904)

```diff
-     Zk || (Zk = !0, xk.b.CreateBox = Jk, ck.d.CreateBox = function(kk, mk) {
+     NF || (NF = !0, ZF.e.CreateBox = uF, UF.d.CreateBox = function(FF, LF) {
```

#### 1224. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19912` → after: `L19912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19912) · [Before (L19912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19912)

```diff
-   43865: (kk, mk, Gk) => {
+   43941: (FF, LF, yF) => {
```

#### 1225. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19916-L19925` → after: `L19916-L19925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19916-L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19916-L19925) · [Before (L19916-L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19916-L19925)

```diff
-     var Qk = Gk(43497),
-       hk = Gk(43830),
-       ck = Gk(43843),
-       xk = Gk(43579),
-       Hk = Gk(43660),
-       Jk = Gk(43376),
-       dk = Gk(43853),
-       Zk = Gk(43630),
-       jk = Gk(43860);
-     class Mk extends dk.e {
+     var EF = yF(43564),
+       VF = yF(43908),
+       UF = yF(43916),
+       ZF = yF(43644),
+       pF = yF(43723),
+       uF = yF(43426),
+       HF = yF(43932),
+       NF = yF(43683),
+       rF = yF(43939);
+     class AF extends HF.c {
```

#### 1226. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19927` → after: `L19927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19927) · [Before (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19927)

```diff
-         super(kk, mk.xGk()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, mk.yGk(this), this._sourceMesh = mk, this._unIndexed = mk._unIndexed, this.position.Hmk(mk.position), this.rotation.Hmk(mk.rotation), this.Fj.Hmk(mk.Fj), mk.rotationQuaternion && ( … [truncated]
+         super(FF, LF.WyF()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, LF.gEF(this), this._sourceMesh = LF, this._unIndexed = LF._unIndexed, this.position.KLF(LF.position), this.rotation.KLF(LF.rotation), this.nr.KLF(LF.nr), LF.rotationQuaternion && ( … [truncated]
```

#### 1227. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19949` → after: `L19949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19949) · [Before (L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19949)

```diff
-         this._sourceMesh?.receiveShadows !== kk && Jk.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
+         this._sourceMesh?.receiveShadows !== FF && uF.b.Warn("Setting receiveShadows on an instanced mesh has no effect")
```

#### 1228. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19955` → after: `L19955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19955) · [Before (L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19955)

```diff
-         this._sourceMesh?.material !== kk && Jk.c.Warn("Setting material on an instanced mesh has no effect")
+         this._sourceMesh?.material !== FF && uF.b.Warn("Setting material on an instanced mesh has no effect")
```

#### 1229. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19961` → after: `L19961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19961) · [Before (L19961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19961)

```diff
-         this._sourceMesh?.visibility !== kk && Jk.c.Warn("Setting visibility on an instanced mesh has no effect")
+         this._sourceMesh?.visibility !== FF && uF.b.Warn("Setting visibility on an instanced mesh has no effect")
```

#### 1230. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19967` → after: `L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19967) · [Before (L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19967)

```diff
-         this._sourceMesh?.skeleton !== kk && Jk.c.Warn("Setting skeleton on an instanced mesh has no effect")
+         this._sourceMesh?.skeleton !== FF && uF.b.Warn("Setting skeleton on an instanced mesh has no effect")
```

#### 1231. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19973` → after: `L19973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19973) · [Before (L19973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19973)

```diff
-         this._sourceMesh && kk !== this._sourceMesh.renderingGroupId && Jk.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
+         this._sourceMesh && FF !== this._sourceMesh.renderingGroupId && uF.b.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
```

#### 1232. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19979` → after: `L19979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19979) · [Before (L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19979)

```diff
-         this._sourceMesh && kk !== this._sourceMesh.meshBlendingTag && Jk.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
+         this._sourceMesh && FF !== this._sourceMesh.meshBlendingTag && uF.b.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
```

#### 1233. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L19987` → after: `L19987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R19987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L19987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L19987) · [Before (L19987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L19987)

```diff
-       get MGk() {
+       get zyF() {
```

#### 1234. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20010` → after: `L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20010) · [Before (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20010)

```diff
-         return this.MGk && this.MGk.setVerticesData(kk, mk, Gk, Qk), this.MGk
+         return this.zyF && this.zyF.setVerticesData(FF, LF, yF, EF), this.zyF
```

#### 1235. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20013` → after: `L20013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20013) · [Before (L20013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20013)

```diff
-         return this.MGk && this.MGk.updateVerticesData(kk, mk, Gk, Qk), this.MGk
+         return this.zyF && this.zyF.updateVerticesData(FF, LF, yF, EF), this.zyF
```

#### 1236. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20017` → after: `L20017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20017) · [Before (L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20017)

```diff
-         return this.MGk && this.MGk.setIndices(kk, mk), this.MGk
+         return this.zyF && this.zyF.setIndices(FF, LF), this.zyF
```

#### 1237. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20022-L20023` → after: `L20022-L20023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20022-L20023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20022-L20023) · [Before (L20022-L20023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20022-L20023)

```diff
-       KGk() {
-         return this._sourceMesh.KGk()
+       GEF() {
+         return this._sourceMesh.GEF()
```

#### 1238. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20032` → after: `L20032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20032) · [Before (L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20032)

```diff
-         kk = "object" === typeof mk ? mk : {
+         FF = "object" === typeof LF ? LF : {
```

#### 1239. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20037` → after: `L20037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20037) · [Before (L20037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20037)

```diff
-         return this._refreshBoundingInfo(this._sourceMesh._getData(kk, null, Hk.f.PositionKind), Qk), this
+         return this._refreshBoundingInfo(this._sourceMesh._getData(FF, null, pF.g.PositionKind), EF), this
```

#### 1240. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20043` → after: `L20043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20043) · [Before (L20043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20043)

```diff
-         if (super._activate(kk, mk), this._sourceMesh.nGk || Jk.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+         if (super._activate(FF, LF), this._sourceMesh.ByF || uF.b.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
```

#### 1241. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20058` → after: `L20058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20058) · [Before (L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20058)

```diff
-           return this._currentLOD._masterMesh = this, Qk.i.RD[7].Hmk(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Hmk(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Hmk(Qk.i.RD[7]), this._currentLOD._masterMes … [truncated]
+           return this._currentLOD._masterMesh = this, EF.o.qD[7].KLF(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.KLF(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.KLF(EF.o.qD[7]), this._currentLOD._masterMes … [truncated]
```

#### 1242. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20062` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20062) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20062)

```diff
-       get jGk() {
+       get hyF() {
```

#### 1243. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20067` → after: `L20067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20067) · [Before (L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20067)

```diff
-         const mk = this.MGk.getLODLevels();
+         const LF = this.zyF.getLODLevels();
```

#### 1244. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20070-L20071` → after: `L20070-L20071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20070-L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20070-L20071) · [Before (L20070-L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20070-L20071)

```diff
-           this._currentLOD = this.MGk.getLOD(kk, mk.boundingSphere)
-         } else this._currentLOD = this.MGk;
+           this._currentLOD = this.zyF.getLOD(FF, LF.boundingSphere)
+         } else this._currentLOD = this.zyF;
```

#### 1245. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20075` → after: `L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20075) · [Before (L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20075)

```diff
-         return this.MGk._preActivateForIntermediateRendering(kk)
+         return this.zyF._preActivateForIntermediateRendering(FF)
```

#### 1246. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20078-L20079` → after: `L20078-L20079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20078-L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20078-L20079) · [Before (L20078-L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20078-L20079)

```diff
-         if (this.releaseSubMeshes(), this._sourceMesh.nGk)
-           for (let kk = 0; kk < this._sourceMesh.nGk.length; kk++) this._sourceMesh.nGk[kk].clone(this, this._sourceMesh);
+         if (this.releaseSubMeshes(), this._sourceMesh.ByF)
+           for (let FF = 0; FF < this._sourceMesh.ByF.length; FF++) this._sourceMesh.ByF[FF].clone(this, this._sourceMesh);
```

#### 1247. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20092-L20094` → after: `L20092-L20094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20092-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20092-L20094) · [Before (L20092-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20092-L20094)

```diff
-         if (Zk.c.DeepCopy(this, Qk, ["name", "nGk", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "MGk", "jGk", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "eGk", "collider", "edgesRenderer", "forward", "up", "right",  … [truncated]
-           for (let hk = 0; hk < this.xGk().meshes.length; hk++) {
-             const kk = this.xGk().meshes[hk];
+         if (NF.c.DeepCopy(this, EF, ["name", "ByF", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "zyF", "hyF", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "oyF", "collider", "edgesRenderer", "forward", "up", "right",  … [truncated]
+           for (let VF = 0; VF < this.WyF().meshes.length; VF++) {
+             const FF = this.WyF().meshes[VF];
```

#### 1248. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20101` → after: `L20101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20101) · [Before (L20101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20101)

```diff
-         this._sourceMesh.fGk(this), super.dispose(kk, mk)
+         this._sourceMesh.tEF(this), super.dispose(FF, LF)
```

#### 1249. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20116-L20123` → after: `L20116-L20123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20116-L20123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20116-L20123) · [Before (L20116-L20123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20116-L20123)

```diff
-     var nk = Gk(43755),
-       ek = Gk(43569),
-       Xk = Gk(43621),
-       Uk = Gk(43795),
-       gk = Gk(43790),
-       lk = Gk(43776),
-       pk = Gk(43772),
-       qk = Gk(43797);
+     var CF = yF(43831),
+       JF = yF(43628),
+       GF = yF(43671),
+       eF = yF(43877),
+       bF = yF(43869),
+       vF = yF(43861),
+       QF = yF(43855),
+       MF = yF(43884);
```

#### 1250. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20273-L20274` → after: `L20273-L20274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20273-L20274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20273-L20274) · [Before (L20273-L20274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20273-L20274)

```diff
-         const hk = this.xGk(),
-           ck = hk.rU(),
+         const VF = this.WyF(),
+           UF = VF.pG(),
```

#### 1251. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20284` → after: `L20284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20284) · [Before (L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20284)

```diff
-           const kk = 0 === this._options.defines[Hk].indexOf("#define") ? this._options.defines[Hk] : `#define ${this._options.defines[Hk]}`;
+           const FF = 0 === this._options.defines[pF].indexOf("#define") ? this._options.defines[pF] : `#define ${this._options.defines[pF]}`;
```

#### 1252. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20288-L20289` → after: `L20288-L20289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20288-L20289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20288-L20289) · [Before (L20288-L20289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20288-L20289)

```diff
-         if (kk && kk.isVerticesDataPresent(Hk.f.ColorKind) && (-1 === Jk.indexOf(Hk.f.ColorKind) && Jk.push(Hk.f.ColorKind), xk.push("#define VERTEXCOLOR")), mk && (xk.push("#define INSTANCES"), (0, pk.mb)(Jk, this._materialHelperNeedsPreviousMatrices), kk?.hasThinInstances && (x … [truncated]
-           Jk.push(Hk.f.MatricesIndicesKind), Jk.push(Hk.f.MatricesWeightsKind), kk.numBoneInfluencers > 4 && (Jk.push(Hk.f.MatricesIndicesExtraKind), Jk.push(Hk.f.MatricesWeightsExtraKind));
+         if (FF && FF.isVerticesDataPresent(pF.g.ColorKind) && (-1 === uF.indexOf(pF.g.ColorKind) && uF.push(pF.g.ColorKind), ZF.push("#define VERTEXCOLOR")), LF && (ZF.push("#define INSTANCES"), (0, QF.hb)(uF, this._materialHelperNeedsPreviousMatrices), FF?.hasThinInstances && (Z … [truncated]
+           uF.push(pF.g.MatricesIndicesKind), uF.push(pF.g.MatricesWeightsKind), FF.numBoneInfluencers > 4 && (uF.push(pF.g.MatricesIndicesExtraKind), uF.push(pF.g.MatricesWeightsExtraKind));
```

#### 1253. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20301` → after: `L20301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20301) · [Before (L20301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20301)

```diff
-           ek = (0, pk.L)(gk, xk, Jk, kk, !0, hk, Qk, mk, Gk, ck), gk.isUsingTextureForTargets && (-1 === jk.indexOf("morphTargetTextureIndices") && jk.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+           JF = (0, QF.F)(bF, ZF, uF, FF, !0, VF, EF, LF, yF, UF), bF.isUsingTextureForTargets && (-1 === rF.indexOf("morphTargetTextureIndices") && rF.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
```

#### 1254. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20311` → after: `L20311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20311) · [Before (L20311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20311)

```diff
-         kk && this.needAlphaTestingForMesh(kk) && xk.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, lk.b)(jk), (0, lk.h)(this, hk, xk)), hk.fogEnabled && kk?.applyFog && hk.fogMode !== Xk.c.FOGMODE_NONE && (xk.push("#define FOG"), -1 === jk.indexOf("view") & … [truncated]
+         FF && this.needAlphaTestingForMesh(FF) && ZF.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, vF.d)(rF), (0, vF.l)(this, VF, ZF)), VF.fogEnabled && FF?.applyFog && VF.fogMode !== GF.h.FOGMODE_NONE && (ZF.push("#define FOG"), -1 === rF.indexOf("view") & … [truncated]
```

#### 1255. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20315-L20316` → after: `L20315-L20316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20315-L20316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20315-L20316) · [Before (L20315-L20316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20315-L20316)

```diff
-           kk && (this._vertexPullingMetadata = (0, qk.i)(kk), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((kk, mk) => {
-             jk.push(`vp_${mk}_info`)
+           FF && (this._vertexPullingMetadata = (0, MF.f)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, LF) => {
+             rF.push(`vp_${LF}_info`)
```

#### 1256. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20341` → after: `L20341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20341) · [Before (L20341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20341)

```diff
-         }, ck), Qk ? Gk.setEffect(Tk, Ik, this._materialContext) : Pk && Pk.setEffect(Tk, Ik), this._onEffectCreatedObservable && (Ck.effect = Tk, Ck.subMesh = Gk ?? kk?.nGk[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Ck))), Pk._wasPreviouslyUsingInstances = !!mk, … [truncated]
+         }, UF), EF ? yF.setEffect(tF, fF, this._materialContext) : RF && RF.setEffect(tF, fF), this._onEffectCreatedObservable && (wF.effect = tF, wF.subMesh = yF ?? FF?.ByF[0] ?? null, this._onEffectCreatedObservable.notifyObservers(wF))), RF._wasPreviouslyUsingInstances = !!LF, … [truncated]
```

#### 1257. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20347` → after: `L20347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20347) · [Before (L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20347)

```diff
-         const hk = this.xGk(); - 1 !== Qk.indexOf("worldView") && (kk.multiplyToRef(hk.getViewMatrix(), this._cachedWorldViewMatrix), Gk.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Qk.indexOf("worldViewProjection") && (kk.multiplyToRef(hk.getTransformMatrix(), th … [truncated]
+         const VF = this.WyF(); - 1 !== EF.indexOf("worldView") && (FF.multiplyToRef(VF.getViewMatrix(), this._cachedWorldViewMatrix), yF.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== EF.indexOf("worldViewProjection") && (FF.multiplyToRef(VF.getTransformMatrix(), th … [truncated]
```

#### 1258. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20356` → after: `L20356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20356) · [Before (L20356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20356)

```diff
-         const xk = this.xGk();
+         const ZF = this.WyF();
```

#### 1259. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20360` → after: `L20360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20360) · [Before (L20360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20360)

```diff
-         if (ck && Hk && Hk.length > 0 && xk.rU().supportsUniformBuffers)
+         if (UF && pF && pF.length > 0 && ZF.pG().supportsUniformBuffers)
```

#### 1260. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20373` → after: `L20373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20373) · [Before (L20373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20373)

```diff
-           for (kk in Jk || -1 === this._options.uniforms.indexOf("view") || ck.setMatrix("view", xk.getViewMatrix()), Jk || -1 === this._options.uniforms.indexOf("projection") || ck.setMatrix("projection", xk.getProjectionMatrix()), Jk || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (FF in uF || -1 === this._options.uniforms.indexOf("view") || UF.setMatrix("view", ZF.getViewMatrix()), uF || -1 === this._options.uniforms.indexOf("projection") || UF.setMatrix("projection", ZF.getProjectionMatrix()), uF || -1 === this._options.uniforms.indexOf("vi … [truncated]
```

#### 1261. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20403` → after: `L20403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20403) · [Before (L20403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20403)

```diff
-           const Gk = xk.rU(),
+           const yF = ZF.pG(),
```

#### 1262. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20448` → after: `L20448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20448) · [Before (L20448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20448)

```diff
-         const mk = ek.c.Clone((() => new Rk(kk, this.xGk(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         const LF = JF.c.Clone((() => new aF(FF, this.WyF(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
```

#### 1263. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20536-L20537` → after: `L20536-L20537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20536-L20537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20536-L20537) · [Before (L20536-L20537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20536-L20537)

```diff
-         for (mk in kk.quaternions = {}, this._quaternions) kk.quaternions[mk] = this._quaternions[mk].cGk();
-         for (mk in kk.matrices = {}, this._matrices) kk.matrices[mk] = this._matrices[mk].cGk();
+         for (LF in FF.quaternions = {}, this._quaternions) FF.quaternions[LF] = this._quaternions[LF].DyF();
+         for (LF in FF.matrices = {}, this._matrices) FF.matrices[LF] = this._matrices[LF].DyF();
```

#### 1264. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20549` → after: `L20549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20549) · [Before (L20549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20549)

```diff
-     var Pk, Lk, ik = Gk(43401);
+     var RF, qF, gF = yF(43465);
```

#### 1265. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20559` → after: `L20559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20559) · [Before (L20559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20559)

```diff
-         super(kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, mk, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Qk, this.useVertexAlpha = hk, this.color = new  … [truncated]
+         super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, LF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = EF, this.useVertexAlpha = VF, this.color = new  … [truncated]
```

#### 1266. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20561` → after: `L20561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20561) · [Before (L20561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20561)

```diff
-           attributes: [Hk.f.PositionKind],
+           attributes: [pF.g.PositionKind],
```

#### 1267. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20568` → after: `L20568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20568) · [Before (L20568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20568)

```diff
-         if (this.useVertexAlpha ? Jk.defines.push("#define VERTEXALPHA") : Jk.needAlphaBlending = !1, this.useVertexColor ? (Jk.defines.push("#define VERTEXCOLOR"), Jk.attributes.push(Hk.f.ColorKind)) : (Jk.uniforms.push("color"), this._color4 = new xk.f), ck) this.material = ck;
+         if (this.useVertexAlpha ? uF.defines.push("#define VERTEXALPHA") : uF.needAlphaBlending = !1, this.useVertexColor ? (uF.defines.push("#define VERTEXCOLOR"), uF.attributes.push(pF.g.ColorKind)) : (uF.uniforms.push("color"), this._color4 = new ZF.f), UF) this.material = UF;
```

#### 1268. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20570-L20571` → after: `L20570-L20571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20570-L20571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20570-L20571) · [Before (L20570-L20571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20570-L20571)

```diff
-           this.xGk().rU().isWebGPU && !Ik.ForceGLSL && (this._shaderLanguage = 1), Jk.shaderLanguage = this._shaderLanguage, Jk.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([Gk.e(388).then((() => Gk(55300))), Gk.e(389).then((() => Gk(55309)))]) : await Promise.all([Gk.e(382).then((() => Gk(55312))), Gk.e(383).then((() => Gk(55319)))])
+           this.WyF().pG().isWebGPU && !fF.ForceGLSL && (this._shaderLanguage = 1), uF.shaderLanguage = this._shaderLanguage, uF.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([yF.e(388).then((() => yF(55330))), yF.e(389).then((() => yF(55333)))]) : await Promise.all([yF.e(382).then((() => yF(55337))), yF.e(383).then((() => yF(55343)))])
```

#### 1269. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20573` → after: `L20573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20573) · [Before (L20573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20573)

```diff
-           const kk = new Rk("colorShader", this.xGk(), "color", Jk, !1);
+           const FF = new aF("colorShader", this.WyF(), "color", uF, !1);
```

#### 1270. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20590` → after: `L20590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20590) · [Before (L20590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20590)

```diff
-         this._setMaterial(kk), this.material && (this.material.fillMode = nk.e.LineListDrawMode, this.material.disableLighting = !0)
+         this._setMaterial(FF), this.material && (this.material.fillMode = CF.d.LineListDrawMode, this.material.disableLighting = !0)
```

#### 1271. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20611-L20612` → after: `L20611-L20612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20611-L20612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20611-L20612) · [Before (L20611-L20612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20611-L20612)

```diff
-         const Qk = this.xGk().rU();
-         return this._unIndexed ? Qk.drawArraysType(nk.e.LineListDrawMode, kk.verticesStart, kk.verticesCount, Gk) : Qk.drawElementsType(nk.e.LineListDrawMode, kk.indexStart, kk.indexCount, Gk), this
+         const EF = this.WyF().pG();
+         return this._unIndexed ? EF.drawArraysType(CF.d.LineListDrawMode, FF.verticesStart, FF.verticesCount, yF) : EF.drawElementsType(CF.d.LineListDrawMode, FF.indexStart, FF.indexCount, yF), this
```

#### 1272. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20623` → after: `L20623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20623) · [Before (L20623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20623)

```diff
-           return Gk.source = this, new Ik(kk, this.xGk(), Gk.parent, Gk.source, Gk.doNotCloneChildren)
+           return yF.source = this, new fF(FF, this.WyF(), yF.parent, yF.source, yF.doNotCloneChildren)
```

#### 1273. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20625` → after: `L20625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20625) · [Before (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20625)

```diff
-         return new Ik(kk, this.xGk(), mk, this, Gk)
+         return new fF(FF, this.WyF(), LF, this, yF)
```

#### 1274. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20629-L20631` → after: `L20629-L20631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20629-L20631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20629-L20631) · [Before (L20629-L20631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20629-L20631)

```diff
-         if (this.rGk) {
-           mk.rGk = {};
-           for (const kk in this.rGk) mk.rGk[kk] = this.rGk[kk]
+         if (this.XEF) {
+           LF.XEF = {};
+           for (const FF in this.XEF) LF.XEF[FF] = this.XEF[FF]
```

#### 1275. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20636` → after: `L20636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20636) · [Before (L20636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20636)

```diff
-         super.serialize(kk), kk.color = this.color.cGk(), kk.alpha = this.alpha
+         super.serialize(FF), FF.color = this.color.DyF(), FF.alpha = this.alpha
```

#### 1276. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20640` → after: `L20640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20640) · [Before (L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20640)

```diff
-         return Gk.color = xk.d.FromArray(kk.color), Gk.alpha = kk.alpha, Gk
+         return yF.color = ZF.c.FromArray(FF.color), yF.alpha = FF.alpha, yF
```

#### 1277. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20681` → after: `L20681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20681) · [Before (L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20681)

```diff
-       const Jk = new ck.b;
+       const uF = new UF.e;
```

#### 1278. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20692` → after: `L20692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20692) · [Before (L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20692)

```diff
-         dk = Qk.m.Zero();
+         HF = EF.t.Zero();
```

#### 1279. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20702` → after: `L20702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20702) · [Before (L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20702)

```diff
-       const gk = new ck.b;
+       const bF = new UF.e;
```

#### 1280. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20712` → after: `L20712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20712) · [Before (L20712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20712)

```diff
-         const kk = Qk.getVerticesData(Hk.f.PositionKind);
+         const FF = EF.getVerticesData(pF.g.PositionKind);
```

#### 1281. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20714` → after: `L20714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20714) · [Before (L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20714)

```diff
-         ck && (mk = Qk.getVerticesData(Hk.f.ColorKind));
+         UF && (LF = EF.getVerticesData(pF.g.ColorKind));
```

#### 1282. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20721` → after: `L20721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20721) · [Before (L20721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20721)

```diff
-         return Qk.updateVerticesData(Hk.f.PositionKind, kk, !1, !1), ck && mk && Qk.updateVerticesData(Hk.f.ColorKind, mk, !1, !1), Qk.refreshBoundingInfo(), Qk
+         return EF.updateVerticesData(pF.g.PositionKind, FF, !1, !1), UF && LF && EF.updateVerticesData(pF.g.ColorKind, LF, !1, !1), EF.refreshBoundingInfo(), EF
```

#### 1283. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20748` → after: `L20748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20748) · [Before (L20748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20748)

```diff
-           const mk = Qk.m.Zero(),
+           const LF = EF.t.Zero(),
```

#### 1284. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20760` → after: `L20760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20760) · [Before (L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20760)

```diff
-         return (mk.dashNb || mk.dashSize || mk.gapSize || mk.useVertexAlpha || mk.material) && Jk.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), xk.updateMeshPositions(kk, !1), xk
+         return (LF.dashNb || LF.dashSize || LF.gapSize || LF.useVertexAlpha || LF.material) && uF.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), ZF.updateMeshPositions(FF, !1), ZF
```

#### 1285. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20763` → after: `L20763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20763) · [Before (L20763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20763)

```diff
-       return Sk(mk).applyToMesh(Zk, mk.updatable), Zk._creationDataStorage = new hk.h, Zk._creationDataStorage.dashSize = dk, Zk._creationDataStorage.gapSize = Hk, Zk
+       return kF(LF).applyToMesh(NF, LF.updatable), NF._creationDataStorage = new VF.g, NF._creationDataStorage.dashSize = HF, NF._creationDataStorage.gapSize = pF, NF
```

#### 1286. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20766` → after: `L20766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20766) · [Before (L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20766)

```diff
-     wk || (wk = !0, ck.b.CreateLineSystem = vk, ck.b.CreateDashedLines = Sk, hk.d.CreateLines = function(kk, mk) {
+     DF || (DF = !0, UF.e.CreateLineSystem = XF, UF.e.CreateDashedLines = kF, VF.d.CreateLines = function(FF, LF) {
```

#### 1287. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20783` → after: `L20783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20783) · [Before (L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20783)

```diff
-   43448: (kk, mk, Gk) => {
+   43511: (FF, LF, yF) => {
```

#### 1288. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20785` → after: `L20785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20785) · [Before (L20785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20785)

```diff
-       d: () => hk
+       b: () => VF
```

#### 1289. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20787-L20788` → after: `L20787-L20788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20787-L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20787-L20788) · [Before (L20787-L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20787-L20788)

```diff
-     var Qk = Gk(43451);
-     class hk extends Qk.c {
+     var EF = yF(43520);
+     class VF extends EF.d {
```

#### 1290. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20797` → after: `L20797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20797) · [Before (L20797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20797)

```diff
-   43853: (kk, mk, Gk) => {
+   43932: (FF, LF, yF) => {
```

#### 1291. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20799` → after: `L20799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20799) · [Before (L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20799)

```diff
-       e: () => uk
+       c: () => PF
```

#### 1292. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20801-L20809` → after: `L20801-L20809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20801-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20801-L20809) · [Before (L20801-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20801-L20809)

```diff
-     var Qk = Gk(43536),
-       hk = Gk(43349),
-       ck = Gk(43497),
-       xk = Gk(43660),
-       Hk = Gk(43843),
-       Jk = Gk(43860),
-       dk = Gk(43655),
-       Zk = Gk(43764),
-       jk = Gk(43651);
+     var EF = yF(43605),
+       VF = yF(43408),
+       UF = yF(43564),
+       ZF = yF(43723),
+       pF = yF(43916),
+       uF = yF(43939),
+       HF = yF(43714),
+       NF = yF(43837),
+       rF = yF(43705);
```

#### 1293. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20812-L20823` → after: `L20812-L20823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20812-L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20812-L20823) · [Before (L20812-L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20812-L20823)

```diff
-         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new ck.m(0, 0, 0), this._diffPositionForCollisions = new ck.m(0, 0, 0), this._collisionResponse = !0
-       }
-     }
-     var nk, ek, Xk, Uk = Gk(43401),
-       gk = Gk(43612),
-       lk = Gk(43766),
-       pk = Gk(43579),
-       qk = Gk(43506),
-       Ck = Gk(43736),
-       Rk = Gk(43376),
-       Pk = Gk(43545),
-       Lk = Gk(43418);
+         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new UF.t(0, 0, 0), this._diffPositionForCollisions = new UF.t(0, 0, 0), this._collisionResponse = !0
+       }
+     }
+     var CF, JF, GF, eF = yF(43465),
+       bF = yF(43665),
+       vF = yF(43839),
+       QF = yF(43644),
+       MF = yF(43571),
+       wF = yF(43814),
+       aF = yF(43426),
+       RF = yF(43611),
+       qF = yF(43485);
```

#### 1294. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20830` → after: `L20830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20830) · [Before (L20830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20830)

```diff
-       kk instanceof Float32Array ? ck.d.FromArrayToRef(kk, mk, Gk) : Gk.dGk((0, gk.c)(kk[mk]), (0, gk.c)(kk[mk + 1]), (0, gk.c)(kk[mk + 2]), (0, gk.c)(kk[mk + 3]), (0, gk.c)(kk[mk + 4]), (0, gk.c)(kk[mk + 5]), (0, gk.c)(kk[mk + 6]), (0, gk.c)(kk[mk + 7]), (0, gk.c)(kk[mk + 8]), ( … [truncated]
+       FF instanceof Float32Array ? UF.d.FromArrayToRef(FF, LF, yF) : yF.cyF((0, bF.c)(FF[LF]), (0, bF.c)(FF[LF + 1]), (0, bF.c)(FF[LF + 2]), (0, bF.c)(FF[LF + 3]), (0, bF.c)(FF[LF + 4]), (0, bF.c)(FF[LF + 5]), (0, bF.c)(FF[LF + 6]), (0, bF.c)(FF[LF + 7]), (0, bF.c)(FF[LF + 8]), ( … [truncated]
```

#### 1295. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20837` → after: `L20837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20837) · [Before (L20837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20837)

```diff
-       if (!(nk instanceof Float32Array) && !(nk instanceof Uint16Array)) return Rk.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
+       if (!(CF instanceof Float32Array) && !(CF instanceof Uint16Array)) return aF.b.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
```

#### 1296. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20847-L20850` → after: `L20847-L20850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20847-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20847-L20850) · [Before (L20847-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20847-L20850)

```diff
-       if (!isFinite(Xk) || Xk < 0 || Xk >= ek.height) return Rk.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
-       const Uk = ck.i.RD[0],
-         gk = ck.i.Matrix[0],
-         lk = ck.i.Matrix[1],
+       if (!isFinite(GF) || GF < 0 || GF >= JF.height) return aF.b.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
+       const eF = UF.o.qD[0],
+         bF = UF.o.Matrix[0],
+         vF = UF.o.Matrix[1],
```

#### 1297. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20852` → after: `L20852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20852) · [Before (L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20852)

```diff
-         qk = mk === xk.f.NormalKind ? ck.m.TransformNormalFromFloatsToRef : ck.m.TransformCoordinatesFromFloatsToRef;
+         MF = LF === ZF.g.NormalKind ? UF.t.TransformNormalFromFloatsToRef : UF.t.TransformCoordinatesFromFloatsToRef;
```

#### 1298. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20864` → after: `L20864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20864) · [Before (L20864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20864)

```diff
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = ck.m.Zero(), this.subDiv = {
+         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = UF.t.Zero(), this.subDiv = {
```

#### 1299. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L20958` → after: `L20958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R20958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L20958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L20958) · [Before (L20958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L20958)

```diff
-         set OGk(kk) {
+         set JEF(FF) {
```

#### 1300. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21000` → after: `L21000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21000) · [Before (L21000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21000)

```diff
-           this._internalAbstractMeshDataInfo._material !== kk && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshData … [truncated]
+           this._internalAbstractMeshDataInfo._material !== FF && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshData … [truncated]
```

#### 1301. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21095` → after: `L21095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21095) · [Before (L21095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21095)

```diff
-           switch (super(mk, Qk, !1), Gk = this, this._internalAbstractMeshDataInfo = new Sk, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = kk.CULLINGSTRATEGY_B … [truncated]
+           switch (super(LF, EF, !1), yF = this, this._internalAbstractMeshDataInfo = new kF, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = FF.CULLINGSTRATEGY_B … [truncated]
```

#### 1302. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21098-L21099` → after: `L21098-L21099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21098-L21099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21098-L21099) · [Before (L21098-L21099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21098-L21099)

```diff
-               mQk: null
-             }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new hk.b, this._onCollisionPositionChange = function(kk, mk) {
+               nEF: null
+             }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new VF.d, this._onCollisionPositionChange = function(FF, LF) {
```

#### 1303. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21102` → after: `L21102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21102) · [Before (L21102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21102)

```diff
-             }, Qk = this.xGk(), this.layerMask = Qk.defaultRenderableLayerMask, Qk.GQk(this), this._resyncLightSources(), this._uniformBuffer = new jk.b(this.xGk().rU(), void 0, void 0, mk, !this.xGk().rU().isWebGPU), this._buildUniformLayout(), Qk.performancePriority) {
+             }, EF = this.WyF(), this.layerMask = EF.defaultRenderableLayerMask, EF.IEF(this), this._resyncLightSources(), this._uniformBuffer = new rF.b(this.WyF().pG(), void 0, void 0, LF, !this.WyF().pG().isWebGPU), this._buildUniformLayout(), EF.performancePriority) {
```

#### 1304. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21104` → after: `L21104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21104) · [Before (L21104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21104)

```diff
-               this.kQk = !0;
+               this.PEF = !0;
```

#### 1305. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21106` → after: `L21106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21106) · [Before (L21106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21106)

```diff
-               this.iK = !0, this.lK = !1
+               this.CB = !0, this.uB = !1
```

#### 1306. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21114` → after: `L21114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21114) · [Before (L21114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21114)

```diff
-           mk.WGk("world", kk), mk.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), mk.update()
+           LF.MEF("world", FF), LF.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), LF.update()
```

#### 1307. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21127` → after: `L21127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21127) · [Before (L21127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21127)

```diff
-           mk += ", # of submeshes: " + (this.nGk ? this.nGk.length : 0);
+           LF += ", # of submeshes: " + (this.ByF ? this.ByF.length : 0);
```

#### 1308. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21129` → after: `L21129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21129) · [Before (L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21129)

```diff
-           return Gk && (mk += ", skeleton: " + Gk.name), kk && (mk += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], mk += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.mQk ? "YES" : "NO")), mk
+           return yF && (LF += ", skeleton: " + yF.name), FF && (LF += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], LF += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.nEF ? "YES" : "NO")), LF
```

#### 1309. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21144-L21145` → after: `L21144-L21145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21144-L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21144-L21145) · [Before (L21144-L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21144-L21145)

```diff
-           if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.nGk) {
-             for (const kk of this.nGk) kk._rebuild();
+           if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.ByF) {
+             for (const FF of this.ByF) FF._rebuild();
```

#### 1310. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21151` → after: `L21151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21151) · [Before (L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21151)

```diff
-           for (const kk of this.xGk().lights) kk.isEnabled() && kk.canAffectMesh(this) && this._lightSources.push(kk);
+           for (const FF of this.WyF().lights) FF.isEnabled() && FF.canAffectMesh(this) && this._lightSources.push(FF);
```

#### 1311. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21168` → after: `L21168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21168) · [Before (L21168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21168)

```diff
-           for (const kk of this.nGk) kk.setEffect(null)
+           for (const FF of this.ByF) FF.setEffect(null)
```

#### 1312. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21174-L21175` → after: `L21174-L21175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21174-L21175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21174-L21175) · [Before (L21174-L21175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21174-L21175)

```diff
-           if (this.nGk)
-             for (const mk of this.nGk)
+           if (this.ByF)
+             for (const LF of this.ByF)
```

#### 1313. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21191-L21192` → after: `L21191-L21192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21191-L21192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21191-L21192) · [Before (L21191-L21192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21191-L21192)

```diff
-         IGk(kk) {
-           return this._currentRenderId = Number.MAX_VALUE, super.IGk(kk), this._isDirty = !0, this
+         EEF(FF) {
+           return this._currentRenderId = Number.MAX_VALUE, super.EEF(FF), this._isDirty = !0, this
```

#### 1314. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21196-L21197` → after: `L21196-L21197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21196-L21197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21196-L21197) · [Before (L21196-L21197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21196-L21197)

```diff
-           if (this.nGk)
-             for (const Gk of this.nGk) Gk.resetDrawCache(kk, mk)
+           if (this.ByF)
+             for (const yF of this.ByF) yF.resetDrawCache(FF, LF)
```

#### 1315. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21211` → after: `L21211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21211) · [Before (L21211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21211)

```diff
-         KGk() {
+         GEF() {
```

#### 1316. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21251` → after: `L21251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21251) · [Before (L21251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21251)

```diff
-           return this.skeleton && this.xGk().skeletonsEnabled && this.isVerticesDataPresent(xk.f.MatricesIndicesKind) && this.isVerticesDataPresent(xk.f.MatricesWeightsKind)
+           return this.skeleton && this.WyF().skeletonsEnabled && this.isVerticesDataPresent(ZF.g.MatricesIndicesKind) && this.isVerticesDataPresent(ZF.g.MatricesWeightsKind)
```

#### 1317. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21267` → after: `L21267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21267) · [Before (L21267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21267)

```diff
-         get jGk() {
+         get hyF() {
```

#### 1318. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21270` → after: `L21270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21270) · [Before (L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21270)

```diff
-         get eGk() {
+         get oyF() {
```

#### 1319. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21281-L21282` → after: `L21281-L21282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21281-L21282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21281-L21282) · [Before (L21281-L21282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21281-L21282)

```diff
-           (this.rotationQuaternion ? this.rotationQuaternion : ck.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Qk);
-           const hk = ck.m.Zero(),
+           (this.rotationQuaternion ? this.rotationQuaternion : UF.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(EF);
+           const VF = UF.t.Zero(),
```

#### 1320. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21284` → after: `L21284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21284) · [Before (L21284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21284)

```diff
-           return ck.m.TransformCoordinatesFromFloatsToRef(kk * xk, mk, Gk * xk, Qk, hk), hk
+           return UF.t.TransformCoordinatesFromFloatsToRef(FF * ZF, LF, yF * ZF, EF, VF), VF
```

#### 1321. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21291` → after: `L21291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21291) · [Before (L21291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21291)

```diff
-           return new ck.m(kk * Qk, mk, Gk * Qk)
+           return new UF.t(FF * EF, LF, yF * EF)
```

#### 1322. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21295` → after: `L21295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21295) · [Before (L21295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21295)

```diff
-             const Gk = (0, lk.e)(kk, 0, this.getTotalVertices(), mk);
+             const yF = (0, vF.c)(FF, 0, this.getTotalVertices(), LF);
```

#### 1323. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21298-L21299` → after: `L21298-L21299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21298-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21298-L21299) · [Before (L21298-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21298-L21299)

```diff
-           if (this.nGk)
-             for (let Gk = 0; Gk < this.nGk.length; Gk++) this.nGk[Gk].refreshBoundingInfo(kk);
+           if (this.ByF)
+             for (let yF = 0; yF < this.ByF.length; yF++) this.ByF[yF].refreshBoundingInfo(FF);
```

#### 1324. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21303-L21304` → after: `L21303-L21304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21303-L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21303-L21304) · [Before (L21303-L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21303-L21304)

```diff
-           if (this._boundingInfo ? this._boundingInfo.reConstruct(kk.minimum, kk.maximum) : this._boundingInfo = new Zk.b(kk.minimum, kk.maximum), this.nGk)
-             for (let mk = 0; mk < this.nGk.length; mk++) this.nGk[mk].refreshBoundingInfo(null);
+           if (this._boundingInfo ? this._boundingInfo.reConstruct(FF.minimum, FF.maximum) : this._boundingInfo = new NF.b(FF.minimum, FF.maximum), this.ByF)
+             for (let LF = 0; LF < this.ByF.length; LF++) this.ByF[LF].refreshBoundingInfo(null);
```

#### 1325. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21309-L21312` → after: `L21309-L21312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21309-L21312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21309-L21312) · [Before (L21309-L21312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21309-L21312)

```diff
-             const dk = ck.i.RD[0],
-               Zk = ck.i.Matrix[0],
-               jk = ck.i.Matrix[1],
-               Mk = mk === xk.f.NormalKind ? ck.m.TransformNormalFromFloatsToRef : ck.m.TransformCoordinatesFromFloatsToRef;
+             const HF = UF.o.qD[0],
+               NF = UF.o.Matrix[0],
+               rF = UF.o.Matrix[1],
+               AF = LF === ZF.g.NormalKind ? UF.t.TransformNormalFromFloatsToRef : UF.t.TransformCoordinatesFromFloatsToRef;
```

#### 1326. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21323` → after: `L21323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21323) · [Before (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21323)

```diff
-           let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xk.f.PositionKind;
+           let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZF.g.PositionKind;
```

#### 1327. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21336` → after: `L21336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21336) · [Before (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21336)

```diff
-               case xk.f.PositionKind:
+               case ZF.g.PositionKind:
```

#### 1328. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21339` → after: `L21339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21339) · [Before (L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21339)

```diff
-               case xk.f.NormalKind:
+               case ZF.g.NormalKind:
```

#### 1329. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21342` → after: `L21342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21342) · [Before (L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21342)

```diff
-               case xk.f.TangentKind:
+               case ZF.g.TangentKind:
```

#### 1330. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21345` → after: `L21345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21345) · [Before (L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21345)

```diff
-               case xk.f.UVKind:
+               case ZF.g.UVKind:
```

#### 1331. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21348` → after: `L21348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21348) · [Before (L21348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21348)

```diff
-               case xk.f.UV2Kind:
+               case ZF.g.UV2Kind:
```

#### 1332. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21351` → after: `L21351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21351) · [Before (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21351)

```diff
-               case xk.f.ColorKind:
+               case ZF.g.ColorKind:
```

#### 1333. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21373-L21374` → after: `L21373-L21374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21373-L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21373-L21374) · [Before (L21373-L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21373-L21374)

```diff
-             const kk = Hk(xk.f.MatricesIndicesKind),
-               hk = Hk(xk.f.MatricesWeightsKind);
+             const FF = pF(ZF.g.MatricesIndicesKind),
+               VF = pF(ZF.g.MatricesWeightsKind);
```

#### 1334. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21377-L21378` → after: `L21377-L21378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21377-L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21377-L21378) · [Before (L21377-L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21377-L21378)

```diff
-                 Zk = ck ? Hk(xk.f.MatricesIndicesExtraKind) : null,
-                 jk = ck ? Hk(xk.f.MatricesWeightsExtraKind) : null;
+                 NF = UF ? pF(ZF.g.MatricesIndicesExtraKind) : null,
+                 rF = UF ? pF(ZF.g.MatricesWeightsExtraKind) : null;
```

#### 1335. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21383-L21384` → after: `L21383-L21384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21383-L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21383-L21384) · [Before (L21383-L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21383-L21384)

```diff
-             const mk = Hk(xk.f.MatricesIndicesKind),
-               hk = Hk(xk.f.MatricesWeightsKind);
+             const LF = pF(ZF.g.MatricesIndicesKind),
+               VF = pF(ZF.g.MatricesWeightsKind);
```

#### 1336. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21387-L21388` → after: `L21387-L21388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21387-L21388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21387-L21388) · [Before (L21387-L21388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21387-L21388)

```diff
-                 Jk = ck ? Hk(xk.f.MatricesIndicesExtraKind) : null,
-                 dk = ck ? Hk(xk.f.MatricesWeightsExtraKind) : null,
+                 uF = UF ? pF(ZF.g.MatricesIndicesExtraKind) : null,
+                 HF = UF ? pF(ZF.g.MatricesWeightsExtraKind) : null,
```

#### 1337. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21393` → after: `L21393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21393) · [Before (L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21393)

```diff
-           if (!1 !== mk.updatePositionsArray && Qk === xk.f.PositionKind) {
+           if (!1 !== LF.updatePositionsArray && EF === ZF.g.PositionKind) {
```

#### 1338. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21397-L21398` → after: `L21397-L21398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21397-L21398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21397-L21398) · [Before (L21397-L21398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21397-L21398)

```diff
-               for (let Gk = mk; Gk < kk.length; Gk++) kk[Gk] = new ck.m;
-             for (let Qk = 0, hk = 0; Qk < kk.length; Qk++, hk += 3) kk[Qk].dGk(Gk[hk], Gk[hk + 1], Gk[hk + 2]);
+               for (let yF = LF; yF < FF.length; yF++) FF[yF] = new UF.t;
+             for (let EF = 0, VF = 0; EF < FF.length; EF++, VF += 3) FF[EF].cyF(yF[VF], yF[VF + 1], yF[VF + 2]);
```

#### 1339. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21410` → after: `L21410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21410) · [Before (L21410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21410)

```diff
-           }, null, xk.f.NormalKind)
+           }, null, ZF.g.NormalKind)
```

#### 1340. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21412` → after: `L21412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21412) · [Before (L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21412)

```diff
-         QQk() {
+         DEF() {
```

#### 1341. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21420` → after: `L21420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21420) · [Before (L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21420)

```diff
-           }, Gk, xk.f.PositionKind)
+           }, yF, ZF.g.PositionKind)
```

#### 1342. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21423` → after: `L21423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21423) · [Before (L21423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21423)

```diff
-           return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Zk.b(ck.m.Zero(), ck.m.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+           return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new NF.b(UF.t.Zero(), UF.t.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 1343. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21426-L21427` → after: `L21426-L21427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21426-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21426-L21427) · [Before (L21426-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21426-L21427)

```diff
-           if (!this.nGk) return this;
-           const mk = this.nGk.length;
+           if (!this.ByF) return this;
+           const LF = this.ByF.length;
```

#### 1344. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21429` → after: `L21429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21429) · [Before (L21429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21429)

```diff
-             const Qk = this.nGk[Gk];
+             const EF = this.ByF[yF];
```

#### 1345. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21435` → after: `L21435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21435) · [Before (L21435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21435)

```diff
-           this.kQk || (this._boundingInfoIsDirty = !0)
+           this.PEF || (this._boundingInfoIsDirty = !0)
```

#### 1346. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21443` → after: `L21443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21443) · [Before (L21443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21443)

```diff
-         hQk(kk) {
+         WEF(FF) {
```

#### 1347. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21451` → after: `L21451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21451) · [Before (L21451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21451)

```diff
-               if (ck.hQk(kk, mk, !0)) return !0;
+               if (UF.WEF(FF, LF, !0)) return !0;
```

#### 1348. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21469` → after: `L21469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21469) · [Before (L21469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21469)

```diff
-           const Gk = this.xGk().collisionCoordinator;
+           const yF = this.WyF().collisionCoordinator;
```

#### 1349. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21478` → after: `L21478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21478) · [Before (L21478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21478)

```diff
-             for (let hk = Gk; hk < Qk; hk++) kk._lastColliderWorldVertices.push(ck.m.TransformCoordinates(this._positions[hk], mk))
+             for (let VF = yF; VF < EF; VF++) FF._lastColliderWorldVertices.push(UF.t.TransformCoordinates(this._positions[VF], LF))
```

#### 1350. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21480` → after: `L21480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21480) · [Before (L21480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21480)

```diff
-           return Gk._collide(kk._trianglePlanes, kk._lastColliderWorldVertices, this.KGk(), kk.indexStart, kk.indexStart + kk.indexCount, kk.verticesStart, !!kk.VGk(), this, this._shouldConvertRHS(), 7 === kk.VGk()?.fillMode), this
+           return yF._collide(FF._trianglePlanes, FF._lastColliderWorldVertices, this.GEF(), FF.indexStart, FF.indexStart + FF.indexCount, FF.verticesStart, !!FF.wEF(), this, this._shouldConvertRHS(), 7 === FF.wEF()?.fillMode), this
```

#### 1351. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21496-L21497` → after: `L21496-L21497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21496-L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21496-L21497) · [Before (L21496-L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21496-L21497)

```diff
-           const mk = ck.i.Matrix[0],
-             Gk = ck.i.Matrix[1];
+           const LF = UF.o.Matrix[0],
+             yF = UF.o.Matrix[1];
```

#### 1352. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21507` → after: `L21507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21507) · [Before (L21507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21507)

```diff
-           const Hk = new dk.d,
+           const pF = new HF.c,
```

#### 1353. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21511` → after: `L21511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21511) · [Before (L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21511)

```diff
-           if (!this.nGk) return Hk;
+           if (!this.ByF) return pF;
```

#### 1354. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21513` → after: `L21513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21513) · [Before (L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21513)

```diff
-           if (Qk) return Hk.hit = !xk, Hk.pickedMesh = xk ? null : this, Hk.distance = xk ? 0 : ck.m.Distance(kk.origin, jk.boundingSphere.center), Hk.subMeshId = 0, Hk;
+           if (EF) return pF.hit = !ZF, pF.pickedMesh = ZF ? null : this, pF.distance = ZF ? 0 : UF.t.Distance(FF.origin, rF.boundingSphere.center), pF.subMeshId = 0, pF;
```

#### 1355. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21520` → after: `L21520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21520) · [Before (L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21520)

```diff
-             const kk = nk.data[ck].VGk();
+             const FF = CF.data[UF].wEF();
```

#### 1356. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21526` → after: `L21526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21526) · [Before (L21526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21526)

```diff
-           if (!Xk) return Hk.hit = !0, Hk.pickedMesh = this, Hk.distance = ck.m.Distance(kk.origin, jk.boundingSphere.center), Hk.subMeshId = -1, Hk;
+           if (!GF) return pF.hit = !0, pF.pickedMesh = this, pF.distance = UF.t.Distance(FF.origin, rF.boundingSphere.center), pF.subMeshId = -1, pF;
```

#### 1357. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21530` → after: `L21530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21530) · [Before (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21530)

```diff
-             const hk = Qk.intersects(kk, this._positions, this.KGk(), mk, Gk);
+             const VF = EF.intersects(FF, this._positions, this.GEF(), LF, yF);
```

#### 1358. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21535-L21539` → after: `L21535-L21539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21535-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21535-L21539) · [Before (L21535-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21535-L21539)

```diff
-               Gk = ck.i.RD[0],
-               Qk = ck.i.RD[1];
-             ck.m.TransformCoordinatesToRef(kk.origin, mk, Gk), kk.direction.scaleToRef(Mk.distance, Qk);
-             const xk = ck.m.TransformNormal(Qk, mk).addInPlace(Gk);
-             return Hk.hit = !0, Hk.distance = ck.m.Distance(Gk, xk), Hk.pickedPoint = xk, Hk.pickedMesh = this, Hk.bu = Mk.bu || 0, Hk.bv = Mk.bv || 0, Hk.subMeshFaceId = Mk.faceId, Hk.faceId = Mk.faceId + nk.data[Mk._internalSubMeshId].indexStart / (-1 !== this.getClassName().in … [truncated]
+               yF = UF.o.qD[0],
+               EF = UF.o.qD[1];
+             UF.t.TransformCoordinatesToRef(FF.origin, LF, yF), FF.direction.scaleToRef(AF.distance, EF);
+             const ZF = UF.t.TransformNormal(EF, LF).addInPlace(yF);
+             return pF.hit = !0, pF.distance = UF.t.Distance(yF, ZF), pF.pickedPoint = ZF, pF.pickedMesh = this, pF.bu = AF.bu || 0, pF.bv = AF.bv || 0, pF.subMeshFaceId = AF.faceId, pF.faceId = AF.faceId + CF.data[AF._internalSubMeshId].indexStart / (-1 !== this.getClassName().in … [truncated]
```

#### 1359. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21548-L21550` → after: `L21548-L21550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21548-L21550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21548-L21550) · [Before (L21548-L21550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21548-L21550)

```diff
-           if (this.nGk)
-             for (; this.nGk.length;) this.nGk[0].dispose(kk);
-           else this.nGk = [];
+           if (this.ByF)
+             for (; this.ByF.length;) this.ByF[0].dispose(FF);
+           else this.ByF = [];
```

#### 1360. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21555` → after: `L21555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21555) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21555)

```diff
-           const Qk = this.xGk();
+           const EF = this.WyF();
```

#### 1361. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21575-L21576` → after: `L21575-L21576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21575-L21576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21575-L21576) · [Before (L21575-L21576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21575-L21576)

```diff
-           const ck = Qk.rU();
-           if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, ck.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), ck.wipeCaches(), Qk.cQk(this), this._parentContainer) {
+           const UF = EF.pG();
+           if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, UF.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), UF.wipeCaches(), EF.KEF(this), this._parentContainer) {
```

#### 1362. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21581` → after: `L21581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21581) · [Before (L21581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21581)

```diff
-             for (mk = 0; mk < Qk.XGk.length; mk++) Qk.XGk[mk].emitter === this && (Qk.XGk[mk].dispose(), mk--);
+             for (LF = 0; LF < EF.syF.length; LF++) EF.syF[LF].emitter === this && (EF.syF[LF].dispose(), LF--);
```

#### 1363. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21586-L21587` → after: `L21586-L21587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21586-L21587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21586-L21587) · [Before (L21586-L21587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21586-L21587)

```diff
-           kk.facetNormals || (kk.facetNormals = []), kk.facetPositions || (kk.facetPositions = []), kk.facetPartitioning || (kk.facetPartitioning = new Array), kk.facetNb = this.KGk().length / 3 | 0, kk.partitioningSubdivisions = kk.partitioningSubdivisions ? kk.partitioningSubdi … [truncated]
-           for (let mk = 0; mk < kk.facetNb; mk++) kk.facetNormals[mk] = ck.m.Zero(), kk.facetPositions[mk] = ck.m.Zero();
+           FF.facetNormals || (FF.facetNormals = []), FF.facetPositions || (FF.facetPositions = []), FF.facetPartitioning || (FF.facetPartitioning = new Array), FF.facetNb = this.GEF().length / 3 | 0, FF.partitioningSubdivisions = FF.partitioningSubdivisions ? FF.partitioningSubdi … [truncated]
+           for (let LF = 0; LF < FF.facetNb; LF++) FF.facetNormals[LF] = UF.t.Zero(), FF.facetPositions[LF] = UF.t.Zero();
```

#### 1364. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21593-L21595` → after: `L21593-L21595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21593-L21595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21593-L21595) · [Before (L21593-L21595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21593-L21595)

```diff
-           const mk = this.getVerticesData(xk.f.PositionKind),
-             Gk = this.KGk(),
-             Qk = this.getVerticesData(xk.f.NormalKind)?.slice(),
+           const LF = this.getVerticesData(ZF.g.PositionKind),
+             yF = this.GEF(),
+             EF = this.getVerticesData(ZF.g.NormalKind)?.slice(),
```

#### 1365. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21611-L21612` → after: `L21611-L21612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21611-L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21611-L21612) · [Before (L21611-L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21611-L21612)

```diff
-               const mk = this.xGk().activeCamera;
-               kk.facetDepthSortFrom = mk ? mk.position : ck.m.Zero()
+               const LF = this.WyF().activeCamera;
+               FF.facetDepthSortFrom = LF ? LF.position : UF.t.Zero()
```

#### 1366. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21622` → after: `L21622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21622) · [Before (L21622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21622)

```diff
-             kk.invertedMatrix = ck.d.Identity(), kk.facetDepthSortOrigin = ck.m.Zero()
+             FF.invertedMatrix = UF.d.Identity(), FF.facetDepthSortOrigin = UF.t.Zero()
```

#### 1367. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21624` → after: `L21624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21624) · [Before (L21624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21624)

```diff
-           kk.bbSize.x = hk.maximum.x - hk.minimum.x > qk.d ? hk.maximum.x - hk.minimum.x : qk.d, kk.bbSize.y = hk.maximum.y - hk.minimum.y > qk.d ? hk.maximum.y - hk.minimum.y : qk.d, kk.bbSize.z = hk.maximum.z - hk.minimum.z > qk.d ? hk.maximum.z - hk.minimum.z : qk.d;
+           FF.bbSize.x = VF.maximum.x - VF.minimum.x > MF.e ? VF.maximum.x - VF.minimum.x : MF.e, FF.bbSize.y = VF.maximum.y - VF.minimum.y > MF.e ? VF.maximum.y - VF.minimum.y : MF.e, FF.bbSize.z = VF.maximum.z - VF.minimum.z > MF.e ? VF.maximum.z - VF.minimum.z : MF.e;
```

#### 1368. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21626` → after: `L21626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21626) · [Before (L21626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21626)

```diff
-           if (Jk = Jk > kk.bbSize.z ? Jk : kk.bbSize.z, kk.subDiv.max = kk.partitioningSubdivisions, kk.subDiv.X = Math.floor(kk.subDiv.max * kk.bbSize.x / Jk), kk.subDiv.Y = Math.floor(kk.subDiv.max * kk.bbSize.y / Jk), kk.subDiv.Z = Math.floor(kk.subDiv.max * kk.bbSize.z / Jk), … [truncated]
+           if (uF = uF > FF.bbSize.z ? uF : FF.bbSize.z, FF.subDiv.max = FF.partitioningSubdivisions, FF.subDiv.X = Math.floor(FF.subDiv.max * FF.bbSize.x / uF), FF.subDiv.Y = Math.floor(FF.subDiv.max * FF.bbSize.y / uF), FF.subDiv.Z = Math.floor(FF.subDiv.max * FF.bbSize.z / uF), … [truncated]
```

#### 1369. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21650` → after: `L21650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21650) · [Before (L21650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21650)

```diff
-           const mk = ck.m.Zero();
+           const LF = UF.t.Zero();
```

#### 1370. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21656` → after: `L21656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21656) · [Before (L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21656)

```diff
-           return ck.m.TransformCoordinatesToRef(Gk, Qk, mk), this
+           return UF.t.TransformCoordinatesToRef(yF, EF, LF), this
```

#### 1371. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21659` → after: `L21659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21659) · [Before (L21659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21659)

```diff
-           const mk = ck.m.Zero();
+           const LF = UF.t.Zero();
```

#### 1372. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21664` → after: `L21664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21664) · [Before (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21664)

```diff
-           return ck.m.TransformNormalToRef(Gk, this.getWorldMatrix(), mk), this
+           return UF.t.TransformNormalToRef(yF, this.getWorldMatrix(), LF), this
```

#### 1373. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21678` → after: `L21678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21678) · [Before (L21678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21678)

```diff
-             Jk = ck.i.Matrix[5];
+             uF = UF.o.Matrix[5];
```

#### 1374. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21680-L21681` → after: `L21680-L21681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21680-L21681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21680-L21681) · [Before (L21680-L21681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21680-L21681)

```diff
-           const dk = ck.i.RD[8];
-           ck.m.TransformCoordinatesFromFloatsToRef(kk, mk, Gk, Jk, dk);
+           const HF = UF.o.qD[8];
+           UF.t.TransformCoordinatesFromFloatsToRef(FF, LF, yF, uF, HF);
```

#### 1375. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21683` → after: `L21683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21683) · [Before (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21683)

```diff
-           return Qk && ck.m.TransformCoordinatesFromFloatsToRef(Qk.x, Qk.y, Qk.z, Hk, Qk), Zk
+           return EF && UF.t.TransformCoordinatesFromFloatsToRef(EF.x, EF.y, EF.z, pF, EF), NF
```

#### 1376. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21708-L21709` → after: `L21708-L21709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21708-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21708-L21709) · [Before (L21708-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21708-L21709)

```diff
-           const mk = this.getVerticesData(xk.f.PositionKind),
-             Gk = this.KGk();
+           const LF = this.getVerticesData(ZF.g.PositionKind),
+             yF = this.GEF();
```

#### 1377. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21711-L21713` → after: `L21711-L21713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21711-L21713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21711-L21713) · [Before (L21711-L21713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21711-L21713)

```diff
-           return Qk = this.isVerticesDataPresent(xk.f.NormalKind) ? this.getVerticesData(xk.f.NormalKind) : [], Hk.b.ComputeNormals(mk, Gk, Qk, {
-             useRightHandedSystem: this.xGk().useRightHandedSystem
-           }), this.setVerticesData(xk.f.NormalKind, Qk, kk), this
+           return EF = this.isVerticesDataPresent(ZF.g.NormalKind) ? this.getVerticesData(ZF.g.NormalKind) : [], pF.e.ComputeNormals(LF, yF, EF, {
+             useRightHandedSystem: this.WyF().useRightHandedSystem
+           }), this.setVerticesData(ZF.g.NormalKind, EF, FF), this
```

#### 1378. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21716` → after: `L21716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21716) · [Before (L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21716)

```diff
-           const kk = this.KGk();
+           const FF = this.GEF();
```

#### 1379. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21720` → after: `L21720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21720) · [Before (L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21720)

```diff
-           } = await Gk.e(390).then((() => Gk(55297)));
+           } = await yF.e(390).then((() => yF(55324)));
```

#### 1380. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21724-L21727` → after: `L21724-L21727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21724-L21727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21724-L21727) · [Before (L21724-L21727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21724-L21727)

```diff
-           mk || (mk = Ck.e.Y);
-           const Gk = ck.i.RD[0],
-             Qk = ck.i.RD[1];
-           return ck.m.CrossToRef(mk, kk, Qk), ck.m.CrossToRef(kk, Qk, Gk), this.rotationQuaternion ? ck.f.RotationQuaternionFromAxisToRef(Gk, kk, Qk, this.rotationQuaternion) : ck.m.RotationFromAxisToRef(Gk, kk, Qk, this.rotation), this
+           LF || (LF = wF.d.Y);
+           const yF = UF.o.qD[0],
+             EF = UF.o.qD[1];
+           return UF.t.CrossToRef(LF, FF, EF), UF.t.CrossToRef(FF, EF, yF), this.rotationQuaternion ? UF.h.RotationQuaternionFromAxisToRef(yF, FF, EF, this.rotationQuaternion) : UF.t.RotationFromAxisToRef(yF, FF, EF, this.rotation), this
```

#### 1381. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21733` → after: `L21733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21733) · [Before (L21733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21733)

```diff
-           throw (0, Uk.k)("EdgesRenderer")
+           throw (0, eF.i)("EdgesRenderer")
```

#### 1382. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21736` → after: `L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21736) · [Before (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21736)

```diff
-           throw (0, Uk.k)("EdgesRenderer")
+           throw (0, eF.i)("EdgesRenderer")
```

#### 1383. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21739` → after: `L21739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21739) · [Before (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21739)

```diff
-           return this._scene.XGk.filter((kk => kk.emitter === this))
+           return this._scene.syF.filter((FF => FF.emitter === this))
```

#### 1384. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21743` → after: `L21743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21743) · [Before (L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21743)

```diff
-         mk = [Pk.g.filter((function() {
+         LF = [RF.e.filter((function() {
```

#### 1385. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21745` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21745) · [Before (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21745)

```diff
-         }))], (0, Qk.h)(kk, null, mk, {
+         }))], (0, EF.l)(FF, null, LF, {
```

#### 1386. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21761` → after: `L21761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21761) · [Before (L21761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21761)

```diff
-       })(), kk.OCCLUSION_TYPE_NONE = ((0, Qk.l)(kk, nk), 0), kk.OCCLUSION_TYPE_OPTIMISTIC = 1, kk.OCCLUSION_TYPE_STRICT = 2, kk.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, kk.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, kk.CULLINGSTRATEGY_STANDARD = 0, kk.CULLINGSTRATEGY_BOUNDINGSPHERE_ … [truncated]
+       })(), FF.OCCLUSION_TYPE_NONE = ((0, EF.m)(FF, CF), 0), FF.OCCLUSION_TYPE_OPTIMISTIC = 1, FF.OCCLUSION_TYPE_STRICT = 2, FF.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, FF.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, FF.CULLINGSTRATEGY_STANDARD = 0, FF.CULLINGSTRATEGY_BOUNDINGSPHERE_ … [truncated]
```

#### 1387. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21763` → after: `L21763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21763) · [Before (L21763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21763)

```diff
-     (nk = uk.prototype).createOrUpdateSubmeshesOctree ?? (nk.createOrUpdateSubmeshesOctree = (0, Uk.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (ek = uk.prototype).getPhysicsImpostor ?? (ek.getPhysicsImpostor = (0, Uk.h)("AbstractMesh", "getPhysicsImpostor")), (Xk = uk. … [truncated]
+     (CF = PF.prototype).createOrUpdateSubmeshesOctree ?? (CF.createOrUpdateSubmeshesOctree = (0, eF.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (JF = PF.prototype).getPhysicsImpostor ?? (JF.getPhysicsImpostor = (0, eF.h)("AbstractMesh", "getPhysicsImpostor")), (GF = PF. … [truncated]
```

#### 1388. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21765` → after: `L21765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21765) · [Before (L21765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21765)

```diff
-   43830: (kk, mk, Gk) => {
+   43908: (FF, LF, yF) => {
```

#### 1389. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21768` → after: `L21768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21768) · [Before (L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21768)

```diff
-       h: () => Fk
+       g: () => YF
```

#### 1390. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21770-L21782` → after: `L21770-L21782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21770-L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21770-L21782) · [Before (L21770-L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21770-L21782)

```diff
-     var Qk = Gk(43349),
-       hk = Gk(43628),
-       ck = Gk(43588),
-       xk = Gk(43630),
-       Hk = Gk(43571),
-       Jk = Gk(43835),
-       dk = Gk(43718),
-       Zk = Gk(43497),
-       jk = Gk(43579),
-       Mk = Gk(43727),
-       nk = Gk(43660),
-       ek = Gk(43843),
-       Xk = Gk(43759);
+     var EF = yF(43408),
+       VF = yF(43680),
+       UF = yF(43650),
+       ZF = yF(43683),
+       pF = yF(43635),
+       uF = yF(43913),
+       HF = yF(43799),
+       NF = yF(43564),
+       rF = yF(43644),
+       AF = yF(43803),
+       CF = yF(43723),
+       JF = yF(43916),
+       GF = yF(43835);
```

#### 1391. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21810-L21815` → after: `L21810-L21815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21810-L21815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21810-L21815) · [Before (L21810-L21815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21810-L21815)

```diff
-     var gk = Gk(43764),
-       lk = Gk(43376),
-       pk = Gk(43766),
-       qk = Gk(43358),
-       Ck = Gk(43847),
-       Rk = Gk(43605);
+     var bF = yF(43837),
+       vF = yF(43426),
+       QF = yF(43839),
+       MF = yF(43413),
+       wF = yF(43923),
+       aF = yF(43662);
```

#### 1392. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21821` → after: `L21821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21821) · [Before (L21821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21821)

```diff
-         this._boundingBias ? this._boundingBias.Hmk(kk) : this._boundingBias = kk.clone(), this._updateBoundingInfo(!0, null)
+         this._boundingBias ? this._boundingBias.KLF(FF) : this._boundingBias = FF.clone(), this._updateBoundingInfo(!0, null)
```

#### 1393. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21824` → after: `L21824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21824) · [Before (L21824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21824)

```diff
-         const mk = new Pk(Pk.RandomId(), kk.xGk());
+         const LF = new RF(RF.RandomId(), FF.WyF());
```

#### 1394. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21835-L21837` → after: `L21835-L21837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21835-L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21835-L21837) · [Before (L21835-L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21835-L21837)

```diff
-           minimum: new Zk.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-           maximum: new Zk.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
-         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = mk || qk.b.LastCreatedScene, this._scene && (this.id = kk, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
+           minimum: new NF.t(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new NF.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = LF || MF.c.LastCreatedScene, this._scene && (this.id = FF, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 1395. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21842` → after: `L21842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21842) · [Before (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21842)

```diff
-       xGk() {
+       WyF() {
```

#### 1396. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21871` → after: `L21871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21871) · [Before (L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21871)

```diff
-         const hk = new nk.f(this._engine, mk, kk, {
+         const VF = new CF.g(this._engine, LF, FF, {
```

#### 1397. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21889` → after: `L21889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21889) · [Before (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21889)

```diff
-         if (Qk === nk.f.PositionKind) {
+         if (EF === CF.g.PositionKind) {
```

#### 1398. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21891-L21892` → after: `L21891-L21892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21891-L21892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21891-L21892) · [Before (L21891-L21892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21891-L21892)

```diff
-           const Gk = this._extend && this._extend.minimum || new Zk.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-             Qk = this._extend && this._extend.maximum || new Zk.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
+           const yF = this._extend && this._extend.minimum || new NF.t(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+             EF = this._extend && this._extend.maximum || new NF.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
```

#### 1399. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21908` → after: `L21908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21908) · [Before (L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21908)

```diff
-         Qk && (Qk.update(mk), kk === nk.f.PositionKind && this._updateBoundingInfo(Gk, mk), this._notifyUpdate(kk))
+         EF && (EF.update(LF), FF === CF.g.PositionKind && this._updateBoundingInfo(yF, LF), this._notifyUpdate(FF))
```

#### 1400. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21915` → after: `L21915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21915) · [Before (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21915)

```diff
-             const kk = mk.nGk;
+             const FF = LF.ByF;
```

#### 1401. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21942` → after: `L21942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21942) · [Before (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21942)

```diff
-         Qk && (0, Rk.d)(Qk, Gk.getSize(), Gk.type, Gk.byteOffset, Gk.byteStride, Gk.normalized, this._totalVertices, mk[kk])
+         EF && (0, aF.c)(EF, yF.getSize(), yF.type, yF.byteOffset, yF.byteStride, yF.normalized, this._totalVertices, LF[FF])
```

#### 1402. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21992` → after: `L21992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L21992) · [Before (L21992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L21992)

```diff
-       KGk(kk, mk) {
+       GEF(FF, LF) {
```

#### 1403. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22022-L22023` → after: `L22022-L22023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22022-L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22022-L22023) · [Before (L22022-L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22022-L22023)

```diff
-           if (!kk && (kk = this.getVerticesData(nk.f.PositionKind), !kk)) return;
-           this._extend = (0, pk.e)(kk, 0, this._totalVertices, this.boundingBias, 3)
+           if (!FF && (FF = this.getVerticesData(CF.g.PositionKind), !FF)) return;
+           this._extend = (0, QF.c)(FF, 0, this._totalVertices, this.boundingBias, 3)
```

#### 1404. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22029` → after: `L22029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22029) · [Before (L22029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22029)

```diff
-           Gk._buffer.getBuffer() || Gk.create(), mk === nk.f.PositionKind && (this._extend || this._updateExtend(), kk.buildBoundingInfo(this._extend.minimum, this._extend.maximum), kk._createGlobalSubMesh(kk.isUnIndexed), kk._updateBoundingInfo())
+           yF._buffer.getBuffer() || yF.create(), LF === CF.g.PositionKind && (this._extend || this._updateExtend(), FF.buildBoundingInfo(this._extend.minimum, this._extend.maximum), FF._createGlobalSubMesh(FF.isUnIndexed), FF._updateBoundingInfo())
```

#### 1405. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22050` → after: `L22050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22050) · [Before (L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22050)

```diff
-             kk.removePendingData(this), kk.gGk || lk.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Gk}`)
+             FF.removePendingData(this), FF.lyF || vF.b.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${yF}`)
```

#### 1406. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22055` → after: `L22055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22055) · [Before (L22055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22055)

```diff
-         const kk = this.KGk(!1);
+         const FF = this.GEF(!1);
```

#### 1407. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22063` → after: `L22063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22063) · [Before (L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22063)

```diff
-         const mk = this.getVerticesData(nk.f.PositionKind, !1);
+         const LF = this.getVerticesData(CF.g.PositionKind, !1);
```

#### 1408. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22066` → after: `L22066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22066) · [Before (L22066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22066)

```diff
-           this.setVerticesData(nk.f.PositionKind, mk, !1)
+           this.setVerticesData(CF.g.PositionKind, LF, !1)
```

#### 1409. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22068` → after: `L22068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22068) · [Before (L22068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22068)

```diff
-         const Gk = this.getVerticesData(nk.f.NormalKind, !1);
+         const yF = this.getVerticesData(CF.g.NormalKind, !1);
```

#### 1410. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22071` → after: `L22071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22071) · [Before (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22071)

```diff
-           this.setVerticesData(nk.f.NormalKind, Gk, !1)
+           this.setVerticesData(CF.g.NormalKind, yF, !1)
```

#### 1411. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22079` → after: `L22079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22079) · [Before (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22079)

```diff
-         const kk = this.getVerticesData(nk.f.PositionKind);
+         const FF = this.getVerticesData(CF.g.PositionKind);
```

#### 1412. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22081` → after: `L22081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22081) · [Before (L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22081)

```diff
-         for (let mk = 3 * this._positionsCache.length, Gk = this._positionsCache.length; mk < kk.length; mk += 3, ++Gk) this._positionsCache[Gk] = Zk.m.FromArray(kk, mk);
+         for (let LF = 3 * this._positionsCache.length, yF = this._positionsCache.length; LF < FF.length; LF += 3, ++yF) this._positionsCache[yF] = NF.t.FromArray(FF, LF);
```

#### 1413. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22085` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22085) · [Before (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22085)

```diff
-       gGk() {
+       lyF() {
```

#### 1414. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22112` → after: `L22112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22112) · [Before (L22112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22112)

```diff
-           Gk = this.KGk(void 0, !0);
+           yF = this.GEF(void 0, !0);
```

#### 1415. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22133-L22134` → after: `L22133-L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22133-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22133-L22134) · [Before (L22133-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22133-L22134)

```diff
-           const Mk = (0, Rk.r)(Gk, xk, Hk, Jk, dk, jk, !0),
-             ek = new nk.f(this._engine, Mk, Qk, {
+           const AF = (0, aF.n)(yF, ZF, pF, uF, HF, rF, !0),
+             JF = new CF.g(this._engine, AF, EF, {
```

#### 1416. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22152` → after: `L22152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22152) · [Before (L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22152)

```diff
-         return kk.id = this.id, kk.uniqueId = this.uniqueId, kk.updatable = this._updatable, Hk.e && Hk.e.HasTags(this) && (kk.tags = Hk.e.GetTags(this)), kk
+         return FF.id = this.id, FF.uniqueId = this.uniqueId, FF.updatable = this._updatable, pF.c && pF.c.HasTags(this) && (FF.tags = pF.c.GetTags(this)), FF
```

#### 1417. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22155` → after: `L22155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22155) · [Before (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22155)

```diff
-         return Array.isArray(kk) ? kk : Array.prototype.slice.call(kk)
+         return Array.isArray(FF) ? FF : Array.prototype.slice.call(FF)
```

#### 1418. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22163` → after: `L22163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22163) · [Before (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22163)

```diff
-         return this.isVerticesDataPresent(nk.f.PositionKind) && (kk.positions = this._toNumberArray(this.getVerticesData(nk.f.PositionKind)), this.isVertexBufferUpdatable(nk.f.PositionKind) && (kk.positionsUpdatable = !0)), this.isVerticesDataPresent(nk.f.NormalKind) && (kk.norma … [truncated]
+         return this.isVerticesDataPresent(CF.g.PositionKind) && (FF.positions = this._toNumberArray(this.getVerticesData(CF.g.PositionKind)), this.isVertexBufferUpdatable(CF.g.PositionKind) && (FF.positionsUpdatable = !0)), this.isVerticesDataPresent(CF.g.NormalKind) && (FF.norma … [truncated]
```

#### 1419. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22178` → after: `L22178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22178) · [Before (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22178)

```diff
-         const Gk = mk.xGk(),
+         const yF = LF.WyF(),
```

#### 1420. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22188` → after: `L22188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22188) · [Before (L22188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22188)

```diff
-             mk.setVerticesData(nk.f.PositionKind, Qk, !1)
+             LF.setVerticesData(CF.g.PositionKind, EF, !1)
```

#### 1421. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22192` → after: `L22192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22192) · [Before (L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22192)

```diff
-             mk.setVerticesData(nk.f.NormalKind, Qk, !1)
+             LF.setVerticesData(CF.g.NormalKind, EF, !1)
```

#### 1422. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22196` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22196) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22196)

```diff
-             mk.setVerticesData(nk.f.TangentKind, Qk, !1)
+             LF.setVerticesData(CF.g.TangentKind, EF, !1)
```

#### 1423. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22202` → after: `L22202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22202) · [Before (L22202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22202)

```diff
-             mk.setVerticesData(nk.f.UVKind, Qk, !1)
+             LF.setVerticesData(CF.g.UVKind, EF, !1)
```

#### 1424. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22208` → after: `L22208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22208) · [Before (L22208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22208)

```diff
-             mk.setVerticesData(nk.f.UV2Kind, Qk, !1)
+             LF.setVerticesData(CF.g.UV2Kind, EF, !1)
```

#### 1425. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22214` → after: `L22214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22214) · [Before (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22214)

```diff
-             mk.setVerticesData(nk.f.UV3Kind, Qk, !1)
+             LF.setVerticesData(CF.g.UV3Kind, EF, !1)
```

#### 1426. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22220` → after: `L22220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22220) · [Before (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22220)

```diff
-             mk.setVerticesData(nk.f.UV4Kind, Qk, !1)
+             LF.setVerticesData(CF.g.UV4Kind, EF, !1)
```

#### 1427. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22226` → after: `L22226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22226) · [Before (L22226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22226)

```diff
-             mk.setVerticesData(nk.f.UV5Kind, Qk, !1)
+             LF.setVerticesData(CF.g.UV5Kind, EF, !1)
```

#### 1428. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22232` → after: `L22232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22232) · [Before (L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22232)

```diff
-             mk.setVerticesData(nk.f.UV6Kind, Qk, !1)
+             LF.setVerticesData(CF.g.UV6Kind, EF, !1)
```

#### 1429. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22236` → after: `L22236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22236) · [Before (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22236)

```diff
-             mk.setVerticesData(nk.f.ColorKind, Qk, !1, Gk.colorsAttrDesc.stride)
+             LF.setVerticesData(CF.g.ColorKind, EF, !1, yF.colorsAttrDesc.stride)
```

#### 1430. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22245` → after: `L22245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22245) · [Before (L22245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22245)

```diff
-             mk.setVerticesData(nk.f.MatricesIndicesKind, hk, !1)
+             LF.setVerticesData(CF.g.MatricesIndicesKind, VF, !1)
```

#### 1431. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22254` → after: `L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22254) · [Before (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22254)

```diff
-             mk.setVerticesData(nk.f.MatricesIndicesExtraKind, hk, !1)
+             LF.setVerticesData(CF.g.MatricesIndicesExtraKind, VF, !1)
```

#### 1432. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22258` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22258) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22258)

```diff
-             mk.setVerticesData(nk.f.MatricesWeightsKind, Qk, !1)
+             LF.setVerticesData(CF.g.MatricesWeightsKind, EF, !1)
```

#### 1433. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22266` → after: `L22266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22266) · [Before (L22266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22266)

```diff
-             mk.nGk = [];
+             LF.ByF = [];
```

#### 1434. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22273` → after: `L22273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22273) · [Before (L22273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22273)

```diff
-               Xk.c.AddToMesh(Gk, hk, ck, xk, Hk, mk)
+               GF.e.AddToMesh(yF, VF, UF, ZF, pF, LF)
```

#### 1435. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22277-L22278` → after: `L22277-L22278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22277-L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22277-L22278) · [Before (L22277-L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22277-L22278)

```diff
-           if (mk.setVerticesData(nk.f.PositionKind, kk.positions, kk.positions._updatable || kk.positionsUpdatable), mk.setVerticesData(nk.f.NormalKind, kk.normals, kk.normals._updatable || kk.normalsUpdatable), kk.tangents && mk.setVerticesData(nk.f.TangentKind, kk.tangents, kk. … [truncated]
-             if (kk.matricesIndices._isExpanded || kk.matricesIndicesExpanded) delete kk.matricesIndices._isExpanded, delete kk.matricesIndicesExpanded, mk.setVerticesData(nk.f.MatricesIndicesKind, kk.matricesIndices, kk.matricesIndices._updatable || kk.matricesIndicesUpdatable);
+           if (LF.setVerticesData(CF.g.PositionKind, FF.positions, FF.positions._updatable || FF.positionsUpdatable), LF.setVerticesData(CF.g.NormalKind, FF.normals, FF.normals._updatable || FF.normalsUpdatable), FF.tangents && LF.setVerticesData(CF.g.TangentKind, FF.tangents, FF. … [truncated]
+             if (FF.matricesIndices._isExpanded || FF.matricesIndicesExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExpanded, LF.setVerticesData(CF.g.MatricesIndicesKind, FF.matricesIndices, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable);
```

#### 1436. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22285` → after: `L22285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22285) · [Before (L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22285)

```diff
-               mk.setVerticesData(nk.f.MatricesIndicesKind, Gk, kk.matricesIndices._updatable || kk.matricesIndicesUpdatable)
+               LF.setVerticesData(CF.g.MatricesIndicesKind, yF, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable)
```

#### 1437. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22287` → after: `L22287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22287) · [Before (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22287)

```diff
-             if (kk.matricesIndicesExtraExpanded || kk.matricesIndicesExtra._isExpanded) delete kk.matricesIndices._isExpanded, delete kk.matricesIndicesExtraExpanded, mk.setVerticesData(nk.f.MatricesIndicesExtraKind, kk.matricesIndicesExtra, kk.matricesIndicesExtra._updatable ||  … [truncated]
+             if (FF.matricesIndicesExtraExpanded || FF.matricesIndicesExtra._isExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExtraExpanded, LF.setVerticesData(CF.g.MatricesIndicesExtraKind, FF.matricesIndicesExtra, FF.matricesIndicesExtra._updatable ||  … [truncated]
```

#### 1438. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22294-L22295` → after: `L22294-L22295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22294-L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22294-L22295) · [Before (L22294-L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22294-L22295)

```diff
-               mk.setVerticesData(nk.f.MatricesIndicesExtraKind, Gk, kk.matricesIndicesExtra._updatable || kk.matricesIndicesExtraUpdatable)
-             } kk.matricesWeights && (Pk._CleanMatricesWeights(kk, mk), mk.setVerticesData(nk.f.MatricesWeightsKind, kk.matricesWeights, kk.matricesWeights._updatable)), kk.matricesWeightsExtra && mk.setVerticesData(nk.f.MatricesWeightsExtraKind, kk.matricesWeightsExtra, kk.matric … [truncated]
+               LF.setVerticesData(CF.g.MatricesIndicesExtraKind, yF, FF.matricesIndicesExtra._updatable || FF.matricesIndicesExtraUpdatable)
+             } FF.matricesWeights && (RF._CleanMatricesWeights(FF, LF), LF.setVerticesData(CF.g.MatricesWeightsKind, FF.matricesWeights, FF.matricesWeights._updatable)), FF.matricesWeightsExtra && LF.setVerticesData(CF.g.MatricesWeightsExtraKind, FF.matricesWeightsExtra, FF.matric … [truncated]
```

#### 1439. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22297-L22301` → after: `L22297-L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22297-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22297-L22301) · [Before (L22297-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22297-L22301)

```diff
-         if (kk.nGk) {
-           mk.nGk = [];
-           for (let Gk = 0; Gk < kk.nGk.length; Gk++) {
-             const Qk = kk.nGk[Gk];
-             Xk.c.AddToMesh(Qk.materialIndex, Qk.verticesStart, Qk.verticesCount, Qk.indexStart, Qk.indexCount, mk)
+         if (FF.ByF) {
+           LF.ByF = [];
+           for (let yF = 0; yF < FF.ByF.length; yF++) {
+             const EF = FF.ByF[yF];
+             GF.e.AddToMesh(EF.materialIndex, EF.verticesStart, EF.verticesCount, EF.indexStart, EF.indexCount, LF)
```

#### 1440. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22312` → after: `L22312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22312) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22312)

```diff
-           const Gk = mk.xGk().getLastSkeletonById(kk.skeletonId);
+           const yF = LF.WyF().getLastSkeletonById(FF.skeletonId);
```

#### 1441. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22316-L22317` → after: `L22316-L22317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22316-L22317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22316-L22317) · [Before (L22316-L22317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22316-L22317)

```diff
-         const hk = mk.getVerticesData(nk.f.MatricesIndicesKind),
-           ck = mk.getVerticesData(nk.f.MatricesIndicesExtraKind),
+         const VF = LF.getVerticesData(CF.g.MatricesIndicesKind),
+           UF = LF.getVerticesData(CF.g.MatricesIndicesExtraKind),
```

#### 1442. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22341` → after: `L22341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22341) · [Before (L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22341)

```diff
-         mk.setVerticesData(nk.f.MatricesIndicesKind, hk), kk.matricesWeightsExtra && mk.setVerticesData(nk.f.MatricesIndicesExtraKind, ck)
+         LF.setVerticesData(CF.g.MatricesIndicesKind, VF), FF.matricesWeightsExtra && LF.setVerticesData(CF.g.MatricesIndicesExtraKind, UF)
```

#### 1443. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22345` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22345) · [Before (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22345)

```diff
-         return Qk._loadedUniqueId = kk.uniqueId, Hk.e && Hk.e.AddTagsTo(Qk, kk.tags), kk.delayLoadingFile ? (Qk.delayLoadState = 4, Qk.delayLoadingFile = Gk + kk.delayLoadingFile, Qk._boundingInfo = new gk.b(Zk.m.FromArray(kk.boundingBoxMinimum), Zk.m.FromArray(kk.boundingBoxMaxi … [truncated]
+         return EF._loadedUniqueId = FF.uniqueId, pF.c && pF.c.AddTagsTo(EF, FF.tags), FF.delayLoadingFile ? (EF.delayLoadState = 4, EF.delayLoadingFile = yF + FF.delayLoadingFile, EF._boundingInfo = new bF.b(NF.t.FromArray(FF.boundingBoxMinimum), NF.t.FromArray(FF.boundingBoxMaxi … [truncated]
```

#### 1444. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22348-L22352` → after: `L22348-L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22348-L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22348-L22352) · [Before (L22348-L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22348-L22352)

```diff
-     var Lk = Gk(43853),
-       ik = Gk(43755),
-       Ik = Gk(43803);
-     class Tk extends ik.e {
-       get xQk() {
+     var qF = yF(43932),
+       gF = yF(43831),
+       fF = yF(43886);
+     class tF extends gF.d {
+       get cEF() {
```

#### 1445. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22355` → after: `L22355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22355) · [Before (L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22355)

```diff
-       set xQk(kk) {
+       set cEF(FF) {
```

#### 1446. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22359` → after: `L22359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22359) · [Before (L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22359)

```diff
-         return this.xQk
+         return this.cEF
```

#### 1447. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22362` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22362) · [Before (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22362)

```diff
-         super(kk, mk, !0), this._waitingSubMaterialsUniqueIds = [], this.xGk().addMultiMaterial(this), this.xQk = [], this._storeEffectOnSubMeshes = !0
+         super(FF, LF, !0), this._waitingSubMaterialsUniqueIds = [], this.WyF().addMultiMaterial(this), this.cEF = [], this._storeEffectOnSubMeshes = !0
```

#### 1448. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22379` → after: `L22379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22379) · [Before (L22379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22379)

```diff
-         return kk < 0 || kk >= this.xQk.length ? this.xGk().defaultMaterial : this.xQk[kk]
+         return FF < 0 || FF >= this.cEF.length ? this.WyF().defaultMaterial : this.cEF[FF]
```

#### 1449. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22382` → after: `L22382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22382) · [Before (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22382)

```diff
-         return super.getActiveTextures().concat(...this.xQk.map((kk => kk ? kk.getActiveTextures() : [])))
+         return super.getActiveTextures().concat(...this.cEF.map((FF => FF ? FF.getActiveTextures() : [])))
```

#### 1450. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22386-L22387` → after: `L22386-L22387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22386-L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22386-L22387) · [Before (L22386-L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22386-L22387)

```diff
-         for (let mk = 0; mk < this.xQk.length; mk++)
-           if (this.xQk[mk]?.hasTexture(kk)) return !0;
+         for (let LF = 0; LF < this.cEF.length; LF++)
+           if (this.cEF[LF]?.hasTexture(FF)) return !0;
```

#### 1451. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22394-L22395` → after: `L22394-L22395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22394-L22395) · [Before (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22394-L22395)

```diff
-         for (let Qk = 0; Qk < this.xQk.length; Qk++) {
-           const hk = this.xQk[Qk];
+         for (let EF = 0; EF < this.cEF.length; EF++) {
+           const VF = this.cEF[EF];
```

#### 1452. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22407-L22408` → after: `L22407-L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22407-L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22407-L22408) · [Before (L22407-L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22407-L22408)

```diff
-         const Gk = new Tk(kk, this.xGk());
-         for (let Qk = 0; Qk < this.xQk.length; Qk++) {
+         const yF = new tF(FF, this.WyF());
+         for (let EF = 0; EF < this.cEF.length; EF++) {
```

#### 1453. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22410-L22411` → after: `L22410-L22411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22410-L22411) · [Before (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22410-L22411)

```diff
-           const ck = this.xQk[Qk];
-           hk = mk && ck ? ck.clone(kk + "-" + ck.name) : this.xQk[Qk], Gk.xQk.push(hk)
+           const UF = this.cEF[EF];
+           VF = LF && UF ? UF.clone(FF + "-" + UF.name) : this.cEF[EF], yF.cEF.push(VF)
```

#### 1454. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22417-L22419` → after: `L22417-L22419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22417-L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22417-L22419) · [Before (L22417-L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22417-L22419)

```diff
-         kk.name = this.name, kk.id = this.id, kk.uniqueId = this.uniqueId, Hk.e && (kk.tags = Hk.e.GetTags(this)), kk.materialsUniqueIds = [], kk.materials = [];
-         for (let mk = 0; mk < this.xQk.length; mk++) {
-           const Gk = this.xQk[mk];
+         FF.name = this.name, FF.id = this.id, FF.uniqueId = this.uniqueId, pF.c && (FF.tags = pF.c.GetTags(this)), FF.materialsUniqueIds = [], FF.materials = [];
+         for (let LF = 0; LF < this.cEF.length; LF++) {
+           const yF = this.cEF[LF];
```

#### 1455. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22425` → after: `L22425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22425) · [Before (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22425)

```diff
-         const Qk = this.xGk();
+         const EF = this.WyF();
```

#### 1456. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22428-L22429` → after: `L22428-L22429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22428-L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22428-L22429) · [Before (L22428-L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22428-L22429)

```diff
-           for (let ck = 0; ck < this.xQk.length; ck++) {
-             const Gk = this.xQk[ck];
+           for (let UF = 0; UF < this.cEF.length; UF++) {
+             const yF = this.cEF[UF];
```

#### 1457. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22436-L22439` → after: `L22436-L22439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22436-L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22436-L22439) · [Before (L22436-L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22436-L22439)

```diff
-     var vk, Sk, uk, Dk, ak, wk, Ek, Yk, Ok, Kk, bk, tk, Bk, Nk, Wk = Gk(43569),
-       Vk = Gk(43524),
-       zk = Gk(43401),
-       Ak = Gk(43681);
+     var XF, kF, PF, nF, IF, DF, WF, KF, cF, mF, hF, zF, BF, oF, sF = yF(43628),
+       SF = yF(43595),
+       lF = yF(43465),
+       OF = yF(43746);
```

#### 1458. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22478` → after: `L22478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22478) · [Before (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22478)

```diff
-     class Qm extends Lk.e {
+     class yL extends qF.c {
```

#### 1459. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22492` → after: `L22492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22492) · [Before (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22492)

```diff
-         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== kk && (kk && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(nk.f.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== FF && (FF && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(CF.g.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 1460. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22495` → after: `L22495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22495) · [Before (L22495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22495)

```diff
-         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Qk.b), this._internalMeshDataInfo._onBeforeRenderObservable
+         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new EF.d), this._internalMeshDataInfo._onBeforeRenderObservable
```

#### 1461. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22498` → after: `L22498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22498) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22498)

```diff
-         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Qk.b), this._internalMeshDataInfo._onBeforeBindObservable
+         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new EF.d), this._internalMeshDataInfo._onBeforeBindObservable
```

#### 1462. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22501` → after: `L22501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22501) · [Before (L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22501)

```diff
-         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Qk.b), this._internalMeshDataInfo._onAfterRenderObservable
+         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new EF.d), this._internalMeshDataInfo._onAfterRenderObservable
```

#### 1463. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22504` → after: `L22504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22504) · [Before (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22504)

```diff
-         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Qk.b), this._internalMeshDataInfo._onBetweenPassObservable
+         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new EF.d), this._internalMeshDataInfo._onBetweenPassObservable
```

#### 1464. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22507` → after: `L22507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22507) · [Before (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22507)

```diff
-         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Qk.b), this._internalMeshDataInfo._onBeforeDrawObservable
+         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new EF.d), this._internalMeshDataInfo._onBeforeDrawObservable
```

#### 1465. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22512` → after: `L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22512) · [Before (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22512)

```diff
-       get eGk() {
+       get oyF() {
```

#### 1466. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22592-L22593` → after: `L22592-L22593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22592-L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22592-L22593) · [Before (L22592-L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22592-L22593)

```diff
-         const hk = this.xGk();
-         if (kk._geometry && kk._geometry.applyToMesh(this), xk.c.DeepCopy(kk, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "eGk", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+         const VF = this.WyF();
+         if (FF._geometry && FF._geometry.applyToMesh(this), ZF.c.DeepCopy(FF, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "oyF", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22597` → after: `L22597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22597) · [Before (L22597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22597)

```diff
-         if (kk.metadata && kk.metadata.clone ? this.metadata = kk.metadata.clone() : this.metadata = kk.metadata, this._internalMetadata = kk._internalMetadata, this.meshBlendingTag = kk.meshBlendingTag, Hk.e && Hk.e.HasTags(kk) && Hk.e.AddTagsTo(this, Hk.e.GetTags(kk, !0)), this … [truncated]
+         if (FF.metadata && FF.metadata.clone ? this.metadata = FF.metadata.clone() : this.metadata = FF.metadata, this._internalMetadata = FF._internalMetadata, this.meshBlendingTag = FF.meshBlendingTag, pF.c && pF.c.HasTags(FF) && pF.c.AddTagsTo(this, pF.c.GetTags(FF, !0)), this … [truncated]
```

#### 1468. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22604` → after: `L22604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22604) · [Before (L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22604)

```diff
-         if (kk.morphTargetManager && (this.morphTargetManager = kk.morphTargetManager), (0, zk.c)(hk.getPhysicsEngine)) {
+         if (FF.morphTargetManager && (this.morphTargetManager = FF.morphTargetManager), (0, lF.b)(VF.getPhysicsEngine)) {
```

#### 1469. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22612-L22613` → after: `L22612-L22613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22612-L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22612-L22613) · [Before (L22612-L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22612-L22613)

```diff
-         for (let ck = 0; ck < hk.XGk.length; ck++) {
-           const mk = hk.XGk[ck];
+         for (let UF = 0; UF < VF.syF.length; UF++) {
+           const LF = VF.syF[UF];
```

#### 1470. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22616` → after: `L22616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22616) · [Before (L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22616)

```diff
-         if (this.skeleton = kk.skeleton, Qk && (kk._thinInstanceDataStorage.matrixData ? (this.aK("matrix", new Float32Array(kk._thinInstanceDataStorage.matrixData), 16, !kk._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = kk. … [truncated]
+         if (this.skeleton = FF.skeleton, EF && (FF._thinInstanceDataStorage.matrixData ? (this.qB("matrix", new Float32Array(FF._thinInstanceDataStorage.matrixData), 16, !FF._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = FF. … [truncated]
```

#### 1471. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22618` → after: `L22618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22618) · [Before (L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22618)

```diff
-           for (const kk in mk.data) this.aK(kk, new Float32Array(mk.data[kk]), mk.strides[kk], !mk.vertexBuffers?.[kk]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[kk] = mk.sizes[kk]
+           for (const FF in LF.data) this.qB(FF, new Float32Array(LF.data[FF]), LF.strides[FF], !LF.vertexBuffers?.[FF]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[FF] = LF.sizes[FF]
```

#### 1472. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22628` → after: `L22628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22628) · [Before (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22628)

```diff
-         super(kk, Gk), this._internalMeshDataInfo = new mm, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new km, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+         super(FF, yF), this._internalMeshDataInfo = new FL, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new dF, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22636` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22636) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22636)

```diff
-         ck && this._copySource(ck, xk, Hk, Jk), null !== mk && (this.parent = mk), this._instanceDataStorage.hardwareInstancedRendering = this.rU().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = kk => {
+         UF && this._copySource(UF, ZF, pF, uF), null !== LF && (this.parent = LF), this._instanceDataStorage.hardwareInstancedRendering = this.pG().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = FF => {
```

#### 1474. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22640` → after: `L22640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22640) · [Before (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22640)

```diff
-         }, this.onMeshReadyObservable = new Qk.b(this._internalMeshDataInfo._onMeshReadyObserverAdded), ck && ck.onClonedObservable.notifyObservers(this)
+         }, this.onMeshReadyObservable = new EF.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), UF && UF.onClonedObservable.notifyObservers(this)
```

#### 1475. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22647-L22648` → after: `L22647-L22648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22647-L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22647-L22648) · [Before (L22647-L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22647-L22648)

```diff
-         Qk.parent = kk || this.parent, Qk.position = this.position.clone(), Qk.Fj = this.Fj.clone(), this.rotationQuaternion ? Qk.rotationQuaternion = this.rotationQuaternion.clone() : Qk.rotation = this.rotation.clone(), Gk && Gk(this, Qk);
-         for (const hk of this.getChildTransformNodes(!0)) "InstancedMesh" === hk.getClassName() && "Mesh" === Qk.getClassName() && hk.MGk === this ? hk.instantiateHierarchy(Qk, {
+         EF.parent = FF || this.parent, EF.position = this.position.clone(), EF.nr = this.nr.clone(), this.rotationQuaternion ? EF.rotationQuaternion = this.rotationQuaternion.clone() : EF.rotation = this.rotation.clone(), yF && yF(this, EF);
+         for (const VF of this.getChildTransformNodes(!0)) "InstancedMesh" === VF.getClassName() && "Mesh" === EF.getClassName() && VF.zyF === this ? VF.instantiateHierarchy(EF, {
```

#### 1476. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22666-L22667` → after: `L22666-L22667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22666-L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22666-L22667) · [Before (L22666-L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22666-L22667)

```diff
-             const kk = this.KGk(),
-               Gk = this.getVerticesData(nk.f.PositionKind);
+             const FF = this.GEF(),
+               yF = this.getVerticesData(CF.g.PositionKind);
```

#### 1477. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22684` → after: `L22684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22684) · [Before (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22684)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((mk, Gk) => mk.distanceOrScreenCoverage < Gk.distanceOrScreenCoverage ? kk : mk.distanceOrScreenCoverage > Gk.distanceOrScreenCoverage ? -kk : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((LF, yF) => LF.distanceOrScreenCoverage < yF.distanceOrScreenCoverage ? FF : LF.distanceOrScreenCoverage > yF.distanceOrScreenCoverage ? -FF : 0))
```

#### 1478. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22687` → after: `L22687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22687) · [Before (L22687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22687)

```diff
-         if (mk && mk._masterMesh) return lk.c.Warn("You cannot use a mesh as LOD level twice"), this;
+         if (LF && LF._masterMesh) return vF.b.Warn("You cannot use a mesh as LOD level twice"), this;
```

#### 1479. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22708` → after: `L22708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22708) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22708)

```diff
-           hk = kk.mode === dk.c.ORTHOGRAPHIC_CAMERA ? kk.minZ : Qk.centerWorld.subtract(kk.globalPosition).length();
+           VF = FF.mode === HF.e.ORTHOGRAPHIC_CAMERA ? FF.minZ : EF.centerWorld.subtract(FF.globalPosition).length();
```

#### 1480. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22773-L22774` → after: `L22773-L22774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22773-L22774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22773-L22774) · [Before (L22773-L22774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22773-L22774)

```diff
-       KGk(kk, mk) {
-         return this._geometry ? this._geometry.KGk(kk, mk) : []
+       GEF(FF, LF) {
+         return this._geometry ? this._geometry.GEF(FF, LF) : []
```

#### 1481. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22784` → after: `L22784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22784) · [Before (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22784)

```diff
-         if (!this.nGk || 0 === this.nGk.length) return !0;
+         if (!this.ByF || 0 === this.ByF.length) return !0;
```

#### 1482. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22786-L22787` → after: `L22786-L22787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22786-L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22786-L22787) · [Before (L22786-L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22786-L22787)

```diff
-         const Gk = this.rU(),
-           Qk = this.xGk(),
+         const yF = this.pG(),
+           EF = this.WyF(),
```

#### 1483. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22793-L22794` → after: `L22793-L22794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22793-L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22793-L22794) · [Before (L22793-L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22793-L22794)

```diff
-             for (const Hk of this.nGk) {
-               const kk = Hk.VGk();
+             for (const pF of this.ByF) {
+               const FF = pF.wEF();
```

#### 1484. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22811-L22812` → after: `L22811-L22812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22811-L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22811-L22812) · [Before (L22811-L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22811-L22812)

```diff
-                 for (const mk of this.nGk)
-                   if (!kk.isReady(mk, hk, mk.VGk()?.needAlphaBlendingForMesh(this) ?? !1)) return Gk.currentRenderPassId = xk, !1
+                 for (const LF of this.ByF)
+                   if (!FF.isReady(LF, VF, LF.wEF()?.needAlphaBlendingForMesh(this) ?? !1)) return yF.currentRenderPassId = ZF, !1
```

#### 1485. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22825` → after: `L22825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22825) · [Before (L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22825)

```diff
-       HQk() {
+       mEF() {
```

#### 1486. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22842` → after: `L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22842) · [Before (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22842)

```diff
-           mk = this.xGk().getRenderId();
+           LF = this.WyF().getRenderId();
```

#### 1487. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22858` → after: `L22858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22858) · [Before (L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22858)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.kQk || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.PEF || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 1488. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22867` → after: `L22867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22867) · [Before (L22867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22867)

```diff
-         kk = "object" === typeof mk ? mk : {
+         FF = "object" === typeof LF ? LF : {
```

#### 1489. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22872` → after: `L22872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22872) · [Before (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22872)

```diff
-         return this._refreshBoundingInfo(this._getData(kk, null, nk.f.PositionKind), Qk), this
+         return this._refreshBoundingInfo(this._getData(FF, null, CF.g.PositionKind), EF), this
```

#### 1490. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22876-L22878` → after: `L22876-L22878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22876-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22876-L22878) · [Before (L22876-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22876-L22878)

```diff
-         if (!mk || !this.KGk()) return null;
-         if (this.nGk && this.nGk.length > 0) {
-           const Gk = this.KGk();
+         if (!LF || !this.GEF()) return null;
+         if (this.ByF && this.ByF.length > 0) {
+           const yF = this.GEF();
```

#### 1491. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22884` → after: `L22884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22884) · [Before (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22884)

```diff
-             for (const kk of this.nGk) {
+             for (const FF of this.ByF) {
```

#### 1492. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22894` → after: `L22894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22894) · [Before (L22894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22894)

```diff
-           if (!hk) return this.nGk[0]
+           if (!VF) return this.ByF[0]
```

#### 1493. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22896` → after: `L22896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22896) · [Before (L22896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22896)

```diff
-         return this.releaseSubMeshes(), new Xk.c(0, 0, mk, 0, this.getTotalIndices() || (this.isUnIndexed ? mk : 0), this)
+         return this.releaseSubMeshes(), new GF.e(0, 0, LF, 0, this.getTotalIndices() || (this.isUnIndexed ? LF : 0), this)
```

#### 1494. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22905` → after: `L22905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22905) · [Before (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22905)

```diff
-         for (let hk = 0; hk < kk && !(Qk >= mk); hk++) Xk.c.CreateFromIndices(0, Qk, Qk + Gk >= mk ? mk - Qk : Gk, this, void 0, !1), Qk += Gk;
+         for (let VF = 0; VF < FF && !(EF >= LF); VF++) GF.e.CreateFromIndices(0, EF, EF + yF >= LF ? LF - EF : yF, this, void 0, !1), EF += yF;
```

#### 1495. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22913` → after: `L22913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22913) · [Before (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22913)

```diff
-           const Qk = new ek.b;
+           const EF = new JF.e;
```

#### 1496. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22915` → after: `L22915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22915) · [Before (L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22915)

```diff
-           const hk = this.xGk();
+           const VF = this.WyF();
```

#### 1497. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22938` → after: `L22938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22938) · [Before (L22938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22938)

```diff
-         const Gk = this.getVerticesData(nk.f.PositionKind);
+         const yF = this.getVerticesData(CF.g.PositionKind);
```

#### 1498. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22940-L22942` → after: `L22940-L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22940-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22940-L22942) · [Before (L22940-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22940-L22942)

```diff
-         if (kk(Gk), this.updateVerticesData(nk.f.PositionKind, Gk, !1, !1), mk) {
-           const kk = this.KGk(),
-             mk = this.getVerticesData(nk.f.NormalKind);
+         if (FF(yF), this.updateVerticesData(CF.g.PositionKind, yF, !1, !1), LF) {
+           const FF = this.GEF(),
+             LF = this.getVerticesData(CF.g.NormalKind);
```

#### 1499. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22944` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22944) · [Before (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22944)

```diff
-           ek.b.ComputeNormals(Gk, kk, mk), this.updateVerticesData(nk.f.NormalKind, mk, !1, !1)
+           JF.e.ComputeNormals(yF, FF, LF), this.updateVerticesData(CF.g.NormalKind, LF, !1, !1)
```

#### 1500. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22958` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22958) · [Before (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22958)

```diff
-         hk || (hk = new Pk(Pk.RandomId(), this.xGk(), void 0, void 0, this)), hk.setIndexBuffer(kk, mk, Gk, Qk)
+         VF || (VF = new RF(RF.RandomId(), this.WyF(), void 0, void 0, this)), VF.setIndexBuffer(FF, LF, yF, EF)
```

#### 1501. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22966` → after: `L22966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22966) · [Before (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22966)

```diff
-           const Qk = new ek.b;
+           const EF = new JF.e;
```

#### 1502. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22968` → after: `L22968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22968) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22968)

```diff
-           const hk = this.xGk();
+           const VF = this.WyF();
```

#### 1503. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22983` → after: `L22983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22983) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22983)

```diff
-         const hk = this.xGk().rU();
+         const VF = this.WyF().pG();
```

#### 1504. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22986` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22986) · [Before (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22986)

```diff
-           if (this._getRenderingFillMode(Gk) === ik.e.WireFrameFillMode) ck = kk._getLinesIndexBuffer(this.KGk(), hk);
+           if (this._getRenderingFillMode(yF) === gF.d.WireFrameFillMode) UF = FF._getLinesIndexBuffer(this.GEF(), VF);
```

#### 1505. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22989` → after: `L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22989) · [Before (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22989)

```diff
-           case ik.e.PointFillMode:
+           case gF.d.PointFillMode:
```

#### 1506. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22992-L22993` → after: `L22992-L22993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22992-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22992-L22993) · [Before (L22992-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22992-L22993)

```diff
-           case ik.e.WireFrameFillMode:
-             ck = kk._getLinesIndexBuffer(this.KGk(), hk);
+           case gF.d.WireFrameFillMode:
+             UF = FF._getLinesIndexBuffer(this.GEF(), VF);
```

#### 1507. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22996` → after: `L22996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L22996) · [Before (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L22996)

```diff
-           case ik.e.TriangleFillMode:
+           case gF.d.TriangleFillMode:
```

#### 1508. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23016` → after: `L23016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23016) · [Before (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23016)

```diff
-         const Qk = this.xGk().rU(),
+         const EF = this.WyF().pG(),
```

#### 1509. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23019` → after: `L23019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23019) · [Before (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23019)

```diff
-         return this._unIndexed && mk !== ik.e.WireFrameFillMode || mk == ik.e.PointFillMode ? Qk.drawArraysType(mk, kk.verticesStart, kk.verticesCount, this.forcedInstanceCount || Gk) : mk == ik.e.WireFrameFillMode ? Qk.drawElementsType(mk, 0, kk._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && LF !== gF.d.WireFrameFillMode || LF == gF.d.PointFillMode ? EF.drawArraysType(LF, FF.verticesStart, FF.verticesCount, this.forcedInstanceCount || yF) : LF == gF.d.WireFrameFillMode ? EF.drawElementsType(LF, 0, FF._linesIndexCount, this.forcedInst … [truncated]
```

#### 1510. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23040` → after: `L23040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23040) · [Before (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23040)

```diff
-         const Qk = this.xGk(),
+         const EF = this.WyF(),
```

#### 1511. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23068-L23069` → after: `L23068-L23069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23068-L23069) · [Before (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23068-L23069)

```diff
-             this._scene.needsPreviousWorldMatrices && (dk.masterMeshPreviousWorldMatrix ? (dk.masterMeshPreviousWorldMatrix.copyToArray(Jk.instancesPreviousData, ek), dk.masterMeshPreviousWorldMatrix.Hmk(mk)) : (dk.masterMeshPreviousWorldMatrix = mk.clone(), dk.masterMeshPrevious … [truncated]
-             const kk = mk.cGk();
+             this._scene.needsPreviousWorldMatrices && (HF.masterMeshPreviousWorldMatrix ? (HF.masterMeshPreviousWorldMatrix.copyToArray(uF.instancesPreviousData, JF), HF.masterMeshPreviousWorldMatrix.KLF(LF)) : (HF.masterMeshPreviousWorldMatrix = LF.clone(), HF.masterMeshPrevious … [truncated]
+             const FF = LF.DyF();
```

#### 1512. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23073` → after: `L23073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23073) · [Before (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23073)

```diff
-             if (Qm.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && kk.VGk()?.needAlphaBlendingForMesh(kk.getRenderingMesh())) {
+             if (yL.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && FF.wEF()?.needAlphaBlendingForMesh(FF.getRenderingMesh())) {
```

#### 1513. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23077` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23077) · [Before (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23077)

```diff
-                 Gk._distanceToCamera = Zk.m.Distance(Gk.getBoundingInfo().boundingSphere.centerWorld, kk)
+                 yF._distanceToCamera = NF.t.Distance(yF.getBoundingInfo().boundingSphere.centerWorld, FF)
```

#### 1514. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23084-L23085` → after: `L23084-L23085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23084-L23085) · [Before (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23084-L23085)

```diff
-               Gk.copyToArray(Jk.instancesData, ek), this._scene.needsPreviousWorldMatrices && (mk._previousWorldMatrix ? (mk._previousWorldMatrix.copyToArray(Jk.instancesPreviousData, ek), mk._previousWorldMatrix.Hmk(Gk)) : (mk._previousWorldMatrix = Gk.clone(), mk._previousWorld … [truncated]
-               const Qk = Gk.cGk();
+               yF.copyToArray(uF.instancesData, JF), this._scene.needsPreviousWorldMatrices && (LF._previousWorldMatrix ? (LF._previousWorldMatrix.copyToArray(uF.instancesPreviousData, JF), LF._previousWorldMatrix.KLF(yF)) : (LF._previousWorldMatrix = yF.clone(), LF._previousWorld … [truncated]
+               const EF = yF.DyF();
```

#### 1515. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23092` → after: `L23092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23092) · [Before (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23092)

```diff
-           if (jk && jk.dispose(), Mk && Mk.dispose(), jk = new nk.b(Qk, Jk.instancesData, !0, 16, !1, !0), Jk.instancesBuffer = jk, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (rF && rF.dispose(), AF && AF.dispose(), rF = new CF.d(EF, uF.instancesData, !0, 16, !1, !0), uF.instancesBuffer = rF, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 1516. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23097` → after: `L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23097) · [Before (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23097)

```diff
-               vertexArrayObjects: this.rU().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.pG().getCaps().vertexArrayObject ? {} : void 0
```

#### 1517. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23104` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23104) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23104)

```diff
-           kk.world0 = jk.createVertexBuffer("world0", 0, 4), kk.world1 = jk.createVertexBuffer("world1", 4, 4), kk.world2 = jk.createVertexBuffer("world2", 8, 4), kk.world3 = jk.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Mk = new nk.b(Qk, Jk.i … [truncated]
+           FF.world0 = rF.createVertexBuffer("world0", 0, 4), FF.world1 = rF.createVertexBuffer("world1", 4, 4), FF.world2 = rF.createVertexBuffer("world2", 8, 4), FF.world3 = rF.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (AF = new CF.d(EF, uF.i … [truncated]
```

#### 1518. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23106` → after: `L23106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23106) · [Before (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23106)

```diff
-         this._processInstancedBuffers(xk, Uk), ck && void 0 !== hk && (this.xGk()._activeIndices.addCount(kk.indexCount * Xk, !1), Qk._currentDrawContext && (Qk._currentDrawContext.useInstancing = !0), this._bind(kk, ck, hk), this._draw(kk, hk, Xk)), !this._scene.needsPreviousWor … [truncated]
+         this._processInstancedBuffers(ZF, eF), UF && void 0 !== VF && (this.WyF()._activeIndices.addCount(FF.indexCount * GF, !1), EF._currentDrawContext && (EF._currentDrawContext.useInstancing = !0), this._bind(FF, UF, VF), this._draw(FF, VF, GF)), !this._scene.needsPreviousWor … [truncated]
```

#### 1519. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23119` → after: `L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23119) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23119)

```diff
-         this.xGk()._activeIndices.addCount(kk.indexCount * hk, !1), Qk._currentDrawContext && (Qk._currentDrawContext.useInstancing = !0), this._bind(kk, Gk, mk), this._draw(kk, mk, hk), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData & … [truncated]
+         this.WyF()._activeIndices.addCount(FF.indexCount * VF, !1), EF._currentDrawContext && (EF._currentDrawContext.useInstancing = !0), this._bind(FF, yF, LF), this._draw(FF, LF, VF), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData & … [truncated]
```

#### 1520. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23123-L23124` → after: `L23123-L23124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23123-L23124) · [Before (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23123-L23124)

```diff
-         const Jk = this.xGk(),
-           dk = Jk.rU();
+         const uF = this.WyF(),
+           HF = uF.pG();
```

#### 1521. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23175-L23176` → after: `L23175-L23176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23175-L23176) · [Before (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23175-L23176)

```diff
-         if (this.nGk) {
-           for (let kk = 0; kk < this.nGk.length; kk++) this._getInstancesRenderList(kk);
+         if (this.ByF) {
+           for (let FF = 0; FF < this.ByF.length; FF++) this._getInstancesRenderList(FF);
```

#### 1522. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23189` → after: `L23189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23189) · [Before (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23189)

```diff
-         const ck = this._scene.rU(),
+         const UF = this._scene.pG(),
```

#### 1523. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L23193-L23194` → after: `L23193-L23194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R23193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L23193-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/334.js#L23193-L23194) · [Before (L23193-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/334.js#L23193-L23194)

```diff
-           for (let Hk = 0; Hk < this.nGk.length; Hk++) {
-             const kk = this.nGk[Hk];
+           for (let pF = 0; pF < this.ByF.length; pF++) {
+             const FF = this.ByF[pF];
```
