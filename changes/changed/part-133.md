# Changed — Bundle Modifications Report (Part 133 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `133 / 235` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 132](part-132.md) · [Part 134 →](part-134.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/651.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/651.js` (11005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada)

#### 4010. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62029-L62030` → after: `L62029-L62030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62029-L62030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62029-L62030) · [Before (L62029-L62030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62029-L62030)

```diff
-         253: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateBreakStatement(FF, sF(FF.label, cF, Ma))
+         253: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateBreakStatement(ss, as(ss.label, Ms, QK))
```

#### 4011. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62032-L62033` → after: `L62032-L62033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62032-L62033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62032-L62033) · [Before (L62032-L62033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62032-L62033)

```diff
-         254: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateReturnStatement(FF, sF(FF.expression, cF, pk))
+         254: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateReturnStatement(ss, as(ss.expression, Ms, td))
```

#### 4012. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62035-L62036` → after: `L62035-L62036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62035-L62036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62035-L62036) · [Before (L62035-L62036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62035-L62036)

```diff
-         255: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateWithStatement(FF, JK.checkDefined(sF(FF.expression, cF, pk)), JK.checkDefined(sF(FF.statement, cF, jk, IF.factory.liftToBlock)))
+         255: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateWithStatement(ss, tP.checkDefined(as(ss.expression, Ms, td)), tP.checkDefined(as(ss.statement, Ms, Cd, qs.factory.liftToBlock)))
```

#### 4013. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62038-L62039` → after: `L62038-L62039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62038-L62039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62038-L62039) · [Before (L62038-L62039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62038-L62039)

```diff
-         256: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateSwitchStatement(FF, JK.checkDefined(sF(FF.expression, cF, pk)), JK.checkDefined(sF(FF.caseBlock, cF, UP)))
+         256: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateSwitchStatement(ss, tP.checkDefined(as(ss.expression, Ms, td)), tP.checkDefined(as(ss.caseBlock, Ms, CI)))
```

#### 4014. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62041-L62042` → after: `L62041-L62042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62041-L62042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62041-L62042) · [Before (L62041-L62042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62041-L62042)

```diff
-         257: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateLabeledStatement(FF, JK.checkDefined(sF(FF.label, cF, Ma)), JK.checkDefined(sF(FF.statement, cF, jk, IF.factory.liftToBlock)))
+         257: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateLabeledStatement(ss, tP.checkDefined(as(ss.label, Ms, QK)), tP.checkDefined(as(ss.statement, Ms, Cd, qs.factory.liftToBlock)))
```

#### 4015. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62044-L62045` → after: `L62044-L62045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62044-L62045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62044-L62045) · [Before (L62044-L62045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62044-L62045)

```diff
-         258: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateThrowStatement(FF, JK.checkDefined(sF(FF.expression, cF, pk)))
+         258: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateThrowStatement(ss, tP.checkDefined(as(ss.expression, Ms, td)))
```

#### 4016. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62047-L62048` → after: `L62047-L62048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62047-L62048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62047-L62048) · [Before (L62047-L62048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62047-L62048)

```diff
-         259: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateTryStatement(FF, JK.checkDefined(sF(FF.tryBlock, cF, kP)), sF(FF.catchClause, cF, DT), sF(FF.finallyBlock, cF, kP))
+         259: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateTryStatement(ss, tP.checkDefined(as(ss.tryBlock, Ms, BI)), as(ss.catchClause, Ms, Hk), as(ss.finallyBlock, Ms, BI))
```

#### 4017. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62050-L62051` → after: `L62050-L62051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62050-L62051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62050-L62051) · [Before (L62050-L62051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62050-L62051)

```diff
-         261: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateVariableDeclaration(FF, JK.checkDefined(sF(FF.name, cF, qG)), AF ? sF(FF.exclamationToken, AF, Va) : FF.exclamationToken, sF(FF.type, cF, gG), sF(FF.initializer, cF, pk))
+         261: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateVariableDeclaration(ss, tP.checkDefined(as(ss.name, Ms, SX)), Ys ? as(ss.exclamationToken, Ys, DK) : ss.exclamationToken, as(ss.type, Ms, NX), as(ss.initializer, Ms, td))
```

#### 4018. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62053` → after: `L62053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62053) · [Before (L62053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62053)

```diff
-         262: function(FF, cF, IF, KF, sF, AF) {
+         262: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4019. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62056-L62057` → after: `L62056-L62057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62056-L62057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62056-L62057) · [Before (L62056-L62057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62056-L62057)

```diff
-         263: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateFunctionDeclaration(FF, KF(FF.modifiers, cF, CG), AF ? sF(FF.asteriskToken, AF, Sa) : FF.asteriskToken, sF(FF.name, cF, Ma), KF(FF.typeParameters, cF, ha), zn(FF.parameters, cF, IF, KF), sF(FF.type, cF, gG), Jn(FF.body, cF, IF, sF))
+         263: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateFunctionDeclaration(ss, Ps(ss.modifiers, Ms, WX), Ys ? as(ss.asteriskToken, Ys, iK) : ss.asteriskToken, as(ss.name, Ms, QK), Ps(ss.typeParameters, Ms, RK), Oe(ss.parameters, Ms, qs, Ps), as(ss.type, Ms, NX), ie(ss.body, Ms, qs, as))
```

#### 4020. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62059-L62060` → after: `L62059-L62060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62059-L62060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62059-L62060) · [Before (L62059-L62060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62059-L62060)

```diff
-         264: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateClassDeclaration(FF, KF(FF.modifiers, cF, jG), sF(FF.name, cF, Ma), KF(FF.typeParameters, cF, ha), KF(FF.heritageClauses, cF, eT), KF(FF.members, cF, OG))
+         264: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateClassDeclaration(ss, Ps(ss.modifiers, Ms, yX), as(ss.name, Ms, QK), Ps(ss.typeParameters, Ms, RK), Ps(ss.heritageClauses, Ms, pk), Ps(ss.members, Ms, LX))
```

#### 4021. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62062-L62063` → after: `L62062-L62063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62062-L62063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62062-L62063) · [Before (L62062-L62063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62062-L62063)

```diff
-         265: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateInterfaceDeclaration(FF, KF(FF.modifiers, cF, jG), JK.checkDefined(sF(FF.name, cF, Ma)), KF(FF.typeParameters, cF, ha), KF(FF.heritageClauses, cF, eT), KF(FF.members, cF, NG))
+         265: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateInterfaceDeclaration(ss, Ps(ss.modifiers, Ms, yX), tP.checkDefined(as(ss.name, Ms, QK)), Ps(ss.typeParameters, Ms, RK), Ps(ss.heritageClauses, Ms, pk), Ps(ss.members, Ms, CX))
```

#### 4022. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62065-L62066` → after: `L62065-L62066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62065-L62066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62065-L62066) · [Before (L62065-L62066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62065-L62066)

```diff
-         266: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateTypeAliasDeclaration(FF, KF(FF.modifiers, cF, jG), JK.checkDefined(sF(FF.name, cF, Ma)), KF(FF.typeParameters, cF, ha), JK.checkDefined(sF(FF.type, cF, gG)))
+         266: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateTypeAliasDeclaration(ss, Ps(ss.modifiers, Ms, yX), tP.checkDefined(as(ss.name, Ms, QK)), Ps(ss.typeParameters, Ms, RK), tP.checkDefined(as(ss.type, Ms, NX)))
```

#### 4023. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62068-L62069` → after: `L62068-L62069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62068-L62069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62068-L62069) · [Before (L62068-L62069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62068-L62069)

```diff
-         267: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateEnumDeclaration(FF, KF(FF.modifiers, cF, jG), JK.checkDefined(sF(FF.name, cF, Ma)), KF(FF.members, cF, aT))
+         267: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateEnumDeclaration(ss, Ps(ss.modifiers, Ms, yX), tP.checkDefined(as(ss.name, Ms, QK)), Ps(ss.members, Ms, kk))
```

#### 4024. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62071-L62072` → after: `L62071-L62072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62071-L62072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62071-L62072) · [Before (L62071-L62072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62071-L62072)

```diff
-         268: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateModuleDeclaration(FF, KF(FF.modifiers, cF, jG), JK.checkDefined(sF(FF.name, cF, CX)), sF(FF.body, cF, Tk))
+         268: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateModuleDeclaration(ss, Ps(ss.modifiers, Ms, yX), tP.checkDefined(as(ss.name, Ms, HL)), as(ss.body, Ms, Kd))
```

#### 4025. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62074` → after: `L62074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62074) · [Before (L62074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62074)

```diff
-         269: function(FF, cF, IF, KF, sF, AF) {
+         269: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4026. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62077` → after: `L62077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62077) · [Before (L62077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62077)

```diff
-         270: function(FF, cF, IF, KF, sF, AF) {
+         270: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4027. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62080-L62081` → after: `L62080-L62081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62080-L62081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62080-L62081) · [Before (L62080-L62081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62080-L62081)

```diff
-         271: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateNamespaceExportDeclaration(FF, JK.checkDefined(sF(FF.name, cF, Ma)))
+         271: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateNamespaceExportDeclaration(ss, tP.checkDefined(as(ss.name, Ms, QK)))
```

#### 4028. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62083-L62084` → after: `L62083-L62084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62083-L62084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62083-L62084) · [Before (L62083-L62084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62083-L62084)

```diff
-         272: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateImportEqualsDeclaration(FF, KF(FF.modifiers, cF, jG), FF.isTypeOnly, JK.checkDefined(sF(FF.name, cF, Ma)), JK.checkDefined(sF(FF.moduleReference, cF, wk)))
+         272: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateImportEqualsDeclaration(ss, Ps(ss.modifiers, Ms, yX), ss.isTypeOnly, tP.checkDefined(as(ss.name, Ms, QK)), tP.checkDefined(as(ss.moduleReference, Ms, hd)))
```

#### 4029. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62086-L62087` → after: `L62086-L62087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62086-L62087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62086-L62087) · [Before (L62086-L62087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62086-L62087)

```diff
-         273: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateImportDeclaration(FF, KF(FF.modifiers, cF, jG), sF(FF.importClause, cF, ZP), JK.checkDefined(sF(FF.moduleSpecifier, cF, pk)), sF(FF.attributes, cF, EP))
+         273: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateImportDeclaration(ss, Ps(ss.modifiers, Ms, yX), as(ss.importClause, Ms, uI), tP.checkDefined(as(ss.moduleSpecifier, Ms, td)), as(ss.attributes, Ms, jI))
```

#### 4030. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62089` → after: `L62089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62089) · [Before (L62089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62089)

```diff
-         301: function(FF, cF, IF, KF, sF, AF) {
+         301: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4031. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62092-L62093` → after: `L62092-L62093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62092-L62093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62092-L62093) · [Before (L62092-L62093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62092-L62093)

```diff
-         302: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateImportAttribute(FF, JK.checkDefined(sF(FF.name, cF, VG)), JK.checkDefined(sF(FF.value, cF, pk)))
+         302: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateImportAttribute(ss, tP.checkDefined(as(ss.name, Ms, OX)), tP.checkDefined(as(ss.value, Ms, td)))
```

#### 4032. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62095-L62096` → after: `L62095-L62096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62095-L62096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62095-L62096) · [Before (L62095-L62096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62095-L62096)

```diff
-         274: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateImportClause(FF, FF.phaseModifier, sF(FF.name, cF, Ma), sF(FF.namedBindings, cF, yk))
+         274: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateImportClause(ss, ss.phaseModifier, as(ss.name, Ms, QK), as(ss.namedBindings, Ms, kd))
```

#### 4033. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62098-L62099` → after: `L62098-L62099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62098-L62099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62098-L62099) · [Before (L62098-L62099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62098-L62099)

```diff
-         275: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateNamespaceImport(FF, JK.checkDefined(sF(FF.name, cF, Ma)))
+         275: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateNamespaceImport(ss, tP.checkDefined(as(ss.name, Ms, QK)))
```

#### 4034. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62101-L62102` → after: `L62101-L62102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62101-L62102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62101-L62102) · [Before (L62101-L62102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62101-L62102)

```diff
-         281: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateNamespaceExport(FF, JK.checkDefined(sF(FF.name, cF, Ma)))
+         281: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateNamespaceExport(ss, tP.checkDefined(as(ss.name, Ms, QK)))
```

#### 4035. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62104` → after: `L62104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62104) · [Before (L62104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62104)

```diff
-         276: function(FF, cF, IF, KF, sF, AF) {
+         276: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4036. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62107-L62108` → after: `L62107-L62108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62107-L62108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62107-L62108) · [Before (L62107-L62108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62107-L62108)

```diff
-         277: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateImportSpecifier(FF, FF.isTypeOnly, sF(FF.propertyName, cF, uT), JK.checkDefined(sF(FF.name, cF, Ma)))
+         277: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateImportSpecifier(ss, ss.isTypeOnly, as(ss.propertyName, Ms, vk), tP.checkDefined(as(ss.name, Ms, QK)))
```

#### 4037. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62110-L62111` → after: `L62110-L62111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62110-L62111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62110-L62111) · [Before (L62110-L62111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62110-L62111)

```diff
-         278: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateExportAssignment(FF, KF(FF.modifiers, cF, jG), JK.checkDefined(sF(FF.expression, cF, pk)))
+         278: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateExportAssignment(ss, Ps(ss.modifiers, Ms, yX), tP.checkDefined(as(ss.expression, Ms, td)))
```

#### 4038. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62113-L62114` → after: `L62113-L62114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62113-L62114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62113-L62114) · [Before (L62113-L62114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62113-L62114)

```diff
-         279: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateExportDeclaration(FF, KF(FF.modifiers, cF, jG), FF.isTypeOnly, sF(FF.exportClause, cF, cG), sF(FF.moduleSpecifier, cF, pk), sF(FF.attributes, cF, EP))
+         279: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateExportDeclaration(ss, Ps(ss.modifiers, Ms, yX), ss.isTypeOnly, as(ss.exportClause, Ms, rz), as(ss.moduleSpecifier, Ms, td), as(ss.attributes, Ms, jI))
```

#### 4039. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62116` → after: `L62116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62116) · [Before (L62116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62116)

```diff
-         280: function(FF, cF, IF, KF, sF, AF) {
+         280: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4040. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62119-L62120` → after: `L62119-L62120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62119-L62120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62119-L62120) · [Before (L62119-L62120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62119-L62120)

```diff
-         282: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateExportSpecifier(FF, FF.isTypeOnly, sF(FF.propertyName, cF, uT), JK.checkDefined(sF(FF.name, cF, uT)))
+         282: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateExportSpecifier(ss, ss.isTypeOnly, as(ss.propertyName, Ms, vk), tP.checkDefined(as(ss.name, Ms, vk)))
```

#### 4041. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62122-L62123` → after: `L62122-L62123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62122-L62123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62122-L62123) · [Before (L62122-L62123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62122-L62123)

```diff
-         284: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateExternalModuleReference(FF, JK.checkDefined(sF(FF.expression, cF, pk)))
+         284: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateExternalModuleReference(ss, tP.checkDefined(as(ss.expression, Ms, td)))
```

#### 4042. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62125-L62126` → after: `L62125-L62126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62125-L62126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62125-L62126) · [Before (L62125-L62126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62125-L62126)

```diff
-         285: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxElement(FF, JK.checkDefined(sF(FF.openingElement, cF, QT)), KF(FF.children, cF, gk), JK.checkDefined(sF(FF.closingElement, cF, YT)))
+         285: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxElement(ss, tP.checkDefined(as(ss.openingElement, Ms, Jk)), Ps(ss.children, Ms, ud), tP.checkDefined(as(ss.closingElement, Ms, ik)))
```

#### 4043. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62128-L62129` → after: `L62128-L62129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62128-L62129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62128-L62129) · [Before (L62128-L62129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62128-L62129)

```diff
-         286: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxSelfClosingElement(FF, JK.checkDefined(sF(FF.tagName, cF, Ek)), KF(FF.typeArguments, cF, gG), JK.checkDefined(sF(FF.attributes, cF, VT)))
+         286: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxSelfClosingElement(ss, tP.checkDefined(as(ss.tagName, Ms, Nd)), Ps(ss.typeArguments, Ms, NX), tP.checkDefined(as(ss.attributes, Ms, Uk)))
```

#### 4044. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62131-L62132` → after: `L62131-L62132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62131-L62132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62131-L62132) · [Before (L62131-L62132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62131-L62132)

```diff
-         287: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxOpeningElement(FF, JK.checkDefined(sF(FF.tagName, cF, Ek)), KF(FF.typeArguments, cF, gG), JK.checkDefined(sF(FF.attributes, cF, VT)))
+         287: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxOpeningElement(ss, tP.checkDefined(as(ss.tagName, Ms, Nd)), Ps(ss.typeArguments, Ms, NX), tP.checkDefined(as(ss.attributes, Ms, Uk)))
```

#### 4045. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62134-L62135` → after: `L62134-L62135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62134-L62135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62134-L62135) · [Before (L62134-L62135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62134-L62135)

```diff
-         288: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxClosingElement(FF, JK.checkDefined(sF(FF.tagName, cF, Ek)))
+         288: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxClosingElement(ss, tP.checkDefined(as(ss.tagName, Ms, Nd)))
```

#### 4046. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62137-L62138` → after: `L62137-L62138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62137-L62138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62137-L62138) · [Before (L62137-L62138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62137-L62138)

```diff
-         296: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxNamespacedName(FF, JK.checkDefined(sF(FF.namespace, cF, Ma)), JK.checkDefined(sF(FF.name, cF, Ma)))
+         296: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxNamespacedName(ss, tP.checkDefined(as(ss.namespace, Ms, QK)), tP.checkDefined(as(ss.name, Ms, QK)))
```

#### 4047. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62140-L62141` → after: `L62140-L62141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62140-L62141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62140-L62141) · [Before (L62140-L62141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62140-L62141)

```diff
-         289: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxFragment(FF, JK.checkDefined(sF(FF.openingFragment, cF, BT)), KF(FF.children, cF, gk), JK.checkDefined(sF(FF.closingFragment, cF, JT)))
+         289: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxFragment(ss, tP.checkDefined(as(ss.openingFragment, Ms, tk)), Ps(ss.children, Ms, ud), tP.checkDefined(as(ss.closingFragment, Ms, Gk)))
```

#### 4048. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62143-L62144` → after: `L62143-L62144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62143-L62144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62143-L62144) · [Before (L62143-L62144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62143-L62144)

```diff
-         292: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxAttribute(FF, JK.checkDefined(sF(FF.name, cF, zL)), sF(FF.initializer, cF, vk))
+         292: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxAttribute(ss, tP.checkDefined(as(ss.name, Ms, oS)), as(ss.initializer, Ms, wd))
```

#### 4049. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62146` → after: `L62146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62146) · [Before (L62146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62146)

```diff
-         293: function(FF, cF, IF, KF, sF, AF) {
+         293: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4050. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62149-L62150` → after: `L62149-L62150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62149-L62150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62149-L62150) · [Before (L62149-L62150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62149-L62150)

```diff
-         294: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxSpreadAttribute(FF, JK.checkDefined(sF(FF.expression, cF, pk)))
+         294: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxSpreadAttribute(ss, tP.checkDefined(as(ss.expression, Ms, td)))
```

#### 4051. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62152-L62153` → after: `L62152-L62153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62152-L62153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62152-L62153) · [Before (L62152-L62153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62152-L62153)

```diff
-         295: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateJsxExpression(FF, sF(FF.expression, cF, pk))
+         295: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateJsxExpression(ss, as(ss.expression, Ms, td))
```

#### 4052. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62155-L62156` → after: `L62155-L62156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62155-L62156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62155-L62156) · [Before (L62155-L62156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62155-L62156)

```diff
-         297: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateCaseClause(FF, JK.checkDefined(sF(FF.expression, cF, pk)), KF(FF.statements, cF, jk))
+         297: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateCaseClause(ss, tP.checkDefined(as(ss.expression, Ms, td)), Ps(ss.statements, Ms, Cd))
```

#### 4053. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62158` → after: `L62158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62158) · [Before (L62158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62158)

```diff
-         298: function(FF, cF, IF, KF, sF, AF) {
+         298: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4054. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62161` → after: `L62161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62161) · [Before (L62161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62161)

```diff
-         299: function(FF, cF, IF, KF, sF, AF) {
+         299: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4055. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62164-L62165` → after: `L62164-L62165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62164-L62165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62164-L62165) · [Before (L62164-L62165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62164-L62165)

```diff
-         300: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateCatchClause(FF, sF(FF.variableDeclaration, cF, qP), JK.checkDefined(sF(FF.block, cF, kP)))
+         300: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateCatchClause(ss, as(ss.variableDeclaration, Ms, kI), tP.checkDefined(as(ss.block, Ms, BI)))
```

#### 4056. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62167-L62168` → after: `L62167-L62168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62167-L62168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62167-L62168) · [Before (L62167-L62168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62167-L62168)

```diff
-         304: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updatePropertyAssignment(FF, JK.checkDefined(sF(FF.name, cF, aG)), JK.checkDefined(sF(FF.initializer, cF, pk)))
+         304: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updatePropertyAssignment(ss, tP.checkDefined(as(ss.name, Ms, cX)), tP.checkDefined(as(ss.initializer, Ms, td)))
```

#### 4057. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62170-L62171` → after: `L62170-L62171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62170-L62171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62170-L62171) · [Before (L62170-L62171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62170-L62171)

```diff
-         305: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateShorthandPropertyAssignment(FF, JK.checkDefined(sF(FF.name, cF, Ma)), sF(FF.objectAssignmentInitializer, cF, pk))
+         305: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateShorthandPropertyAssignment(ss, tP.checkDefined(as(ss.name, Ms, QK)), as(ss.objectAssignmentInitializer, Ms, td))
```

#### 4058. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62173-L62174` → after: `L62173-L62174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62173-L62174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62173-L62174) · [Before (L62173-L62174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62173-L62174)

```diff
-         306: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateSpreadAssignment(FF, JK.checkDefined(sF(FF.expression, cF, pk)))
+         306: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateSpreadAssignment(ss, tP.checkDefined(as(ss.expression, Ms, td)))
```

#### 4059. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62176-L62177` → after: `L62176-L62177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62176-L62177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62176-L62177) · [Before (L62176-L62177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62176-L62177)

```diff
-         307: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updateEnumMember(FF, JK.checkDefined(sF(FF.name, cF, aG)), sF(FF.initializer, cF, pk))
+         307: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updateEnumMember(ss, tP.checkDefined(as(ss.name, Ms, cX)), as(ss.initializer, Ms, td))
```

#### 4060. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62179` → after: `L62179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62179) · [Before (L62179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62179)

```diff
-         308: function(FF, cF, IF, KF, sF, AF) {
+         308: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4061. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62182-L62183` → after: `L62182-L62183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62182-L62183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62182-L62183) · [Before (L62182-L62183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62182-L62183)

```diff
-         356: function(FF, cF, IF, KF, sF, AF) {
-           return IF.factory.updatePartiallyEmittedExpression(FF, JK.checkDefined(sF(FF.expression, cF, pk)))
+         356: function(ss, Ms, qs, Ps, as, Ys) {
+           return qs.factory.updatePartiallyEmittedExpression(ss, tP.checkDefined(as(ss.expression, Ms, td)))
```

#### 4062. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62185` → after: `L62185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62185) · [Before (L62185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62185)

```diff
-         357: function(FF, cF, IF, KF, sF, AF) {
+         357: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4063. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62194` → after: `L62194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62194) · [Before (L62194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62194)

```diff
-       function fn(FF, cF, IF, KF, sF) {
+       function Qe(ss, Ms, qs, Ps, as) {
```

#### 4064. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62198` → after: `L62198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62198) · [Before (L62198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62198)

```diff
-           } = sF.extendedDiagnostics ? Fs("Source Map", "beforeSourcemap", "afterSourcemap") : Ks,
+           } = as.extendedDiagnostics ? qa("Source Map", "beforeSourcemap", "afterSourcemap") : Ya,
```

#### 4065. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62227` → after: `L62227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62227) · [Before (L62227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62227)

```diff
-           appendSourceMap: function(FF, cF, IF, KF, sF, AF) {
+           appendSourceMap: function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4066. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62234` → after: `L62234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62234) · [Before (L62234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62234)

```diff
-               if (sF && (iF.generatedLine < sF.line || sF.line === iF.generatedLine && iF.generatedCharacter < sF.character)) continue;
+               if (as && (gs.generatedLine < as.line || as.line === gs.generatedLine && gs.generatedCharacter < as.character)) continue;
```

#### 4067. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62240-L62241` → after: `L62240-L62241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62240-L62241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62240-L62241) · [Before (L62240-L62241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62240-L62241)

```diff
-                     sF = vu(nu(KF), cF);
-                   uF[iF.sourceIndex] = bF = qF(sF), IF.sourcesContent && "string" === typeof IF.sourcesContent[iF.sourceIndex] && PF(bF, IF.sourcesContent[iF.sourceIndex])
+                     as = mb(eb(Ps), Ms);
+                   bs[gs.sourceIndex] = vs = Is(as), qs.sourcesContent && "string" === typeof qs.sourcesContent[gs.sourceIndex] && ks(vs, qs.sourcesContent[gs.sourceIndex])
```

#### 4068. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62245` → after: `L62245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62245) · [Before (L62245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62245)

```diff
-               const QF = iF.generatedLine - (sF ? sF.line : 0),
+               const os = gs.generatedLine - (as ? as.line : 0),
```

#### 4069. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62247-L62248` → after: `L62247-L62248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62247-L62248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62247-L62248) · [Before (L62247-L62248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62247-L62248)

```diff
-                 zF = sF && sF.line === iF.generatedLine ? iF.generatedCharacter - sF.character : iF.generatedCharacter;
-               dF(YF, 0 === QF ? zF + cF : zF, bF, rF, GF, kF)
+                 Os = as && as.line === gs.generatedLine ? gs.generatedCharacter - as.character : gs.generatedCharacter;
+               Ls(Bs, 0 === os ? Os + Ms : Os, vs, zs, Xs, ds)
```

#### 4070. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62259-L62260` → after: `L62259-L62260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62259-L62260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62259-L62260) · [Before (L62259-L62260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62259-L62260)

```diff
-           let sF = GF.get(IF);
-           return void 0 === sF && (sF = rF.length, rF.push(IF), oF.push(cF), GF.set(IF, sF)), bF(), sF
+           let as = Xs.get(qs);
+           return void 0 === as && (as = zs.length, zs.push(qs), Fs.push(Ms), Xs.set(qs, as)), vs(), as
```

#### 4071. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62277-L62278` → after: `L62277-L62278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62277-L62278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62277-L62278) · [Before (L62277-L62278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62277-L62278)

```diff
-         function dF(FF, cF, IF, KF, sF, AF) {
-           JK.assert(FF >= pF, "generatedLine cannot backtrack"), JK.assert(cF >= 0, "generatedCharacter cannot be negative"), JK.assert(void 0 === IF || IF >= 0, "sourceIndex cannot be negative"), JK.assert(void 0 === KF || KF >= 0, "sourceLine cannot be negative"), JK.assert(voi … [truncated]
+         function Ls(ss, Ms, qs, Ps, as, Ys) {
+           tP.assert(ss >= Qs, "generatedLine cannot backtrack"), tP.assert(Ms >= 0, "generatedCharacter cannot be negative"), tP.assert(void 0 === qs || qs >= 0, "sourceIndex cannot be negative"), tP.assert(void 0 === Ps || Ps >= 0, "sourceLine cannot be negative"), tP.assert(voi … [truncated]
```

#### 4072. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62282` → after: `L62282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62282) · [Before (L62282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62282)

```diff
-           }(IF, KF, sF)) && (yF(), pF = FF, fF = cF, xF = !1, aF = !1, CF = !0), void 0 !== IF && void 0 !== KF && void 0 !== sF && (MF = IF, eF = KF, DF = sF, xF = !0, void 0 !== AF && (LF = AF, aF = !0)), bF()
+           }(qs, Ps, as)) && (ls(), Qs = ss, Ws = Ms, Ks = !1, ns = !1, Hs = !0), void 0 !== qs && void 0 !== Ps && void 0 !== as && (Es = qs, cs = Ps, Ss = as, Ks = !0, void 0 !== Ys && (ps = Ys, ns = !0)), vs()
```

#### 4073. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62321` → after: `L62321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62321) · [Before (L62321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62321)

```diff
-             (FF >>= 5) > 0 && (IF |= 32), XF((cF = IF) >= 0 && cF < 26 ? 65 + cF : cF >= 26 && cF < 52 ? 97 + cF - 26 : cF >= 52 && cF < 62 ? 48 + cF - 52 : 62 === cF ? 43 : 63 === cF ? 47 : JK.fail(`${cF}: not a base64 value`))
+             (ss >>= 5) > 0 && (qs |= 32), Ts((Ms = qs) >= 0 && Ms < 26 ? 65 + Ms : Ms >= 26 && Ms < 52 ? 97 + Ms - 26 : Ms >= 52 && Ms < 62 ? 48 + Ms - 52 : 62 === Ms ? 43 : 63 === Ms ? 47 : tP.fail(`${Ms}: not a base64 value`))
```

#### 4074. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62361` → after: `L62361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62361) · [Before (L62361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62361)

```diff
-           sF = 0,
+           as = 0,
```

#### 4075. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62381` → after: `L62381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62381) · [Before (L62381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62381)

```diff
-                 sF++, AF = 0, KF++;
+                 as++, Ys = 0, Ps++;
```

#### 4076. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62421` → after: `L62421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62421) · [Before (L62421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62421)

```diff
-             generatedLine: sF,
+             generatedLine: as,
```

#### 4077. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62423-L62426` → after: `L62423-L62426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62423-L62426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62423-L62426) · [Before (L62423-L62426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62423-L62426)

```diff
-             sourceIndex: FF ? uF : void 0,
-             sourceLine: FF ? iF : void 0,
-             sourceCharacter: FF ? bF : void 0,
-             nameIndex: cF ? oF : void 0
+             sourceIndex: ss ? bs : void 0,
+             sourceLine: ss ? gs : void 0,
+             sourceCharacter: ss ? vs : void 0,
+             nameIndex: Ms ? Fs : void 0
```

#### 4078. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62456` → after: `L62456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62456) · [Before (L62456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62456)

```diff
-             sF = 0;
+             as = 0;
```

#### 4079. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62461` → after: `L62461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62461) · [Before (L62461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62461)

```diff
-             cF = 0 !== (32 & uF), sF |= (31 & uF) << IF, IF += 5
+             Ms = 0 !== (32 & bs), as |= (31 & bs) << qs, qs += 5
```

#### 4080. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62464` → after: `L62464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62464) · [Before (L62464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62464)

```diff
-           return 0 === (1 & sF) ? sF >>= 1 : (sF >>= 1, sF = -sF), sF
+           return 0 === (1 & as) ? as >>= 1 : (as >>= 1, as = -as), as
```

#### 4081. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62502` → after: `L62502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62502) · [Before (L62502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62502)

```diff
-           sF = cF.sourceRoot ? Ii(cF.sourceRoot, KF) : KF,
+           as = Ms.sourceRoot ? qg(Ms.sourceRoot, Ps) : Ps,
```

#### 4082. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62505` → after: `L62505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62505) · [Before (L62505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62505)

```diff
-           iF = cF.sources.map((FF => Ii(FF, sF))),
+           gs = Ms.sources.map((ss => qg(ss, as))),
```

#### 4083. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62544-L62546` → after: `L62544-L62546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62544-L62546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62544-L62546) · [Before (L62544-L62546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62544-L62546)

```diff
-             let sF = Cc(KF, cF.pos, On, MI);
-             sF < 0 && (sF = ~sF);
-             const uF = KF[sF];
+             let as = KM(Ps, Ms.pos, Ae, cq);
+             as < 0 && (as = ~as);
+             const bs = Ps[as];
```

#### 4084. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62557` → after: `L62557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62557) · [Before (L62557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62557)

```diff
-           let sF, AF;
+           let as, Ys;
```

#### 4085. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62560` → after: `L62560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62560) · [Before (L62560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62560)

```diff
-             sF = cF.sources[IF.sourceIndex], AF = void 0 !== KF ? Ib(KF, IF.sourceLine, IF.sourceCharacter, !0) : -1
+             as = Ms.sources[qs.sourceIndex], Ys = void 0 !== Ps ? sv(Ps, qs.sourceLine, qs.sourceCharacter, !0) : -1
```

#### 4086. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62564` → after: `L62564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62564) · [Before (L62564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62564)

```diff
-             source: sF,
+             source: as,
```

#### 4087. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62575` → after: `L62575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62575) · [Before (L62575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62575)

```diff
-             void 0 !== IF.error ? (FF.log && FF.log(`Encountered error while decoding sourcemap: ${IF.error}`), rF = oF) : rF = KF
+             void 0 !== qs.error ? (ss.log && ss.log(`Encountered error while decoding sourcemap: ${qs.error}`), zs = Fs) : zs = Ps
```

#### 4088. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62626` → after: `L62626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62626) · [Before (L62626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62626)

```diff
-           sF = [],
+           as = [],
```

#### 4089. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62637` → after: `L62637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62637) · [Before (L62637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62637)

```diff
-             sF.push(SF), !QF && En(SF) && (QF = !0), !YF && gn(SF) && (YF = !0);
+             as.push(ts), !os && Ve(ts) && (os = !0), !Bs && we(ts) && (Bs = !0);
```

#### 4090. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62640` → after: `L62640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62640) · [Before (L62640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62640)

```diff
-             284 === SF.moduleReference.kind && sF.push(SF);
+             284 === ts.moduleReference.kind && as.push(ts);
```

#### 4091. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62645` → after: `L62645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62645) · [Before (L62645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62645)

```diff
-                 if (sF.push(SF), sT(SF.exportClause)) BF(SF), YF || (YF = Zn(SF.exportClause));
+                 if (as.push(ts), bk(ts.exportClause)) is(ts), Bs || (Bs = ee(ts.exportClause));
```

#### 4092. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62651` → after: `L62651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62651) · [Before (L62651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62651)

```diff
-             else sF.push(SF), kF = !0;
+             else as.push(ts), ds = !0;
```

#### 4093. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62673-L62674` → after: `L62673-L62674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62673-L62674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62673-L62674) · [Before (L62673-L62674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62673-L62674)

```diff
-         return zF && sF.unshift(zF), {
-           externalImports: sF,
+         return Os && as.unshift(Os), {
+           externalImports: as,
```

#### 4094. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62688-L62691` → after: `L62688-L62691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62688-L62691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62688-L62691) · [Before (L62688-L62691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62688-L62691)

```diff
-               const sF = cF.propertyName || cF.name;
-               if (11 !== sF.kind) {
-                 FF.moduleSpecifier || AF.add(sF, cF);
-                 const KF = IF.getReferencedImportDeclaration(sF) || IF.getReferencedValueDeclaration(sF);
+               const as = Ms.propertyName || Ms.name;
+               if (11 !== as.kind) {
+                 ss.moduleSpecifier || Ys.add(as, Ms);
+                 const Ps = qs.getReferencedImportDeclaration(as) || qs.getReferencedValueDeclaration(as);
```

#### 4095. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62717` → after: `L62717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62717) · [Before (L62717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62717)

```diff
-           for (const sF of FF.name.elements) cP(sF) || (IF = vn(sF, cF, IF, KF));
+           for (const as of ss.name.elements) PI(as) || (qs = je(as, Ms, qs, Ps));
```

#### 4096. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62719-L62720` → after: `L62719-L62720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62719-L62720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62719-L62720) · [Before (L62719-L62720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62719-L62720)

```diff
-           const sF = ho(FF.name);
-           cF.get(sF) || (cF.set(sF, !0), IF = ic(IF, FF.name), jd(FF.name) && FZ(KF, nn(FF), FF.name))
+           const as = lF(ss.name);
+           Ms.get(as) || (Ms.set(as, !0), qs = FM(qs, ss.name), ux(ss.name) && me(Ps, Ce(ss), ss.name))
```

#### 4097. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62760-L62761` → after: `L62760-L62761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62760-L62761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62760-L62761) · [Before (L62760-L62761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62760-L62761)

```diff
-                   sF = Or(KF) && KF !== cF ? FF.toKey(KF) : `(generated@${gm(KF)})`;
-                 return NX(!1, IF.prefix, sF, IF.suffix, FF.toKey)
+                   as = Lz(Ps) && Ps !== Ms ? ss.toKey(Ps) : `(generated@${se(Ps)})`;
+                 return VL(!1, qs.prefix, as, qs.suffix, ss.toKey)
```

#### 4098. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62763` → after: `L62763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62763) · [Before (L62763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62763)

```diff
-                 const cF = `(auto@${IF.id})`;
+                 const Ms = `(auto@${qs.id})`;
```

#### 4099. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62831` → after: `L62831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62831) · [Before (L62831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62831)

```diff
-         return Nz(cF) ? cF : void 0
+         return NO(Ms) ? Ms : void 0
```

#### 4100. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62876` → after: `L62876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62876) · [Before (L62876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62876)

```diff
-             sF = KF ? 1 : 0,
+             as = Ps ? 1 : 0,
```

#### 4101. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62879` → after: `L62879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62879) · [Before (L62879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62879)

```diff
-             const KF = IF[FF + sF];
+             const Ps = qs[ss + as];
```

#### 4102. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62903` → after: `L62903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62903) · [Before (L62903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62903)

```diff
-                 secondAccessor: sF,
+                 secondAccessor: as,
```

#### 4103. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62906` → after: `L62906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62906) · [Before (L62906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62906)

```diff
-               } = oR(cF.members, FF), iF = PR(KF) ? KF : sF && PR(sF) ? sF : void 0;
+               } = zZ(Ms.members, ss), gs = kZ(Ps) ? Ps : as && kZ(as) ? as : void 0;
```

#### 4104. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62983` → after: `L62983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62983) · [Before (L62983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62983)

```diff
-       function LZ(FF, cF, IF, KF, sF, AF) {
+       function ch(ss, Ms, qs, Ps, as, Ys) {
```

#### 4105. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L62996-L62998` → after: `L62996-L62998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR62996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L62996-L62998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L62996-L62998) · [Before (L62996-L62998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L62996-L62998)

```diff
-           emitBindingOrAssignment: function(FF, KF, sF, uF) {
-             JK.assertNode(FF, AF ? Ma : pk);
-             const iF = AF ? AF(FF, KF, sF) : Iy(IF.factory.createAssignment(JK.checkDefined(rn(FF, cF, pk)), KF), sF);
+           emitBindingOrAssignment: function(ss, Ps, as, bs) {
+             tP.assertNode(ss, Ys ? QK : td);
+             const gs = Ys ? Ys(ss, Ps, as) : PT(qs.factory.createAssignment(tP.checkDefined(ze(ss, Ms, td)), Ps), as);
```

#### 4106. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63010` → after: `L63010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63010) · [Before (L63010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63010)

```diff
-         if (uF && (uF = rn(uF, cF, pk), JK.assert(uF), Ma(uF) && CZ(FF, uF.escapedText) || xZ(FF) ? uF = dZ(oF, uF, !1, bF) : sF ? uF = dZ(oF, uF, !0, bF) : jV(FF) && (bF = uF)), qZ(oF, FF, uF, bF, Kp(FF)), uF && sF) {
+         if (bs && (bs = ze(bs, Ms, td), tP.assert(bs), QK(bs) && Sh(ss, bs.escapedText) || ph(ss) ? bs = kh(Fs, bs, !1, vs) : as ? bs = kh(Fs, bs, !0, vs) : Vt(ss) && (vs = bs)), Kh(Fs, ss, bs, vs, aU(ss)), bs && as) {
```

#### 4107. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63038` → after: `L63038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63038) · [Before (L63038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63038)

```diff
-       function aZ(FF, cF, IF, KF, sF) {
+       function Hh(ss, Ms, qs, Ps, as) {
```

#### 4108. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63067` → after: `L63067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63067) · [Before (L63067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63067)

```diff
-         if (qZ(rF, FF, sF, FF, iF), AF) {
+         if (Kh(zs, ss, as, ss, gs), Ys) {
```

#### 4109. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63091` → after: `L63091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63091) · [Before (L63091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63091)

```diff
-         function GF(FF, cF, KF, sF) {
+         function Xs(ss, Ms, Ps, as) {
```

#### 4110. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63097` → after: `L63097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63097) · [Before (L63097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63097)

```diff
-             original: sF
+             original: as
```

#### 4111. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63102` → after: `L63102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63102) · [Before (L63102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63102)

```diff
-       function qZ(FF, cF, IF, KF, sF) {
+       function Kh(ss, Ms, qs, Ps, as) {
```

#### 4112. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63104-L63106` → after: `L63104-L63106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63104-L63106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63104-L63106) · [Before (L63104-L63106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63104-L63106)

```diff
-         if (!sF) {
-           const sF = rn(kX(cF), FF.visitor, pk);
-           sF ? IF ? (IF = function(FF, cF, IF, KF) {
+         if (!as) {
+           const as = ze(oL(Ms), ss.visitor, td);
+           as ? qs ? (qs = function(ss, Ms, qs, Ps) {
```

#### 4113. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63108` → after: `L63108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63108) · [Before (L63108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63108)

```diff
-           }(FF, IF, sF, KF), !sZ(sF) && sk(AF) && (IF = dZ(FF, IF, !0, KF))) : IF = sF : IF || (IF = FF.context.factory.createVoidZero())
+           }(ss, qs, as, Ps), !Ph(as) && sd(Ys) && (qs = kh(ss, qs, !0, Ps))) : qs = as : qs || (qs = ss.context.factory.createVoidZero())
```

#### 4114. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63110` → after: `L63110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63110) · [Before (L63110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63110)

```diff
-         Ak(AF) ? function(FF, cF, IF, KF, sF) {
+         Md(Ys) ? function(ss, Ms, qs, Ps, as) {
```

#### 4115. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63114` → after: `L63114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63114) · [Before (L63114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63114)

```diff
-             KF = dZ(FF, KF, !Ik(cF) || 0 !== uF, sF)
+             Ps = kh(ss, Ps, !jX(Ms) || 0 !== bs, as)
```

#### 4116. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63121` → after: `L63121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63121) · [Before (L63121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63121)

```diff
-                 iF && (FF.emitBindingOrAssignment(FF.createObjectBindingOrAssignmentPattern(iF), KF, sF, IF), iF = void 0);
+                 gs && (ss.emitBindingOrAssignment(ss.createObjectBindingOrAssignmentPattern(gs), Ps, as, qs), gs = void 0);
```

#### 4117. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63128` → after: `L63128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63128) · [Before (L63128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63128)

```diff
-                 iF && (FF.emitBindingOrAssignment(FF.createObjectBindingOrAssignmentPattern(iF), KF, sF, IF), iF = void 0);
+                 gs && (ss.emitBindingOrAssignment(ss.createObjectBindingOrAssignmentPattern(gs), Ps, as, qs), gs = void 0);
```

#### 4118. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63134-L63135` → after: `L63134-L63135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63134-L63135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63134-L63135) · [Before (L63134-L63135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63134-L63135)

```diff
-           iF && FF.emitBindingOrAssignment(FF.createObjectBindingOrAssignmentPattern(iF), KF, sF, IF)
-         }(FF, cF, AF, IF, KF) : ik(AF) ? function(FF, cF, IF, KF, sF) {
+           gs && ss.emitBindingOrAssignment(ss.createObjectBindingOrAssignmentPattern(gs), Ps, as, qs)
+         }(ss, Ms, Ys, qs, Ps) : Pd(Ys) ? function(ss, Ms, qs, Ps, as) {
```

#### 4119. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63138` → after: `L63138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63138) · [Before (L63138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63138)

```diff
-           if (FF.level < 1 && FF.downlevelIteration) KF = dZ(FF, Iy(FF.context.getEmitHelperFactory().createReadHelper(KF, uF > 0 && YX(AF[uF - 1]) ? void 0 : uF), sF), !1, sF);
+           if (ss.level < 1 && ss.downlevelIteration) Ps = kh(ss, PT(ss.context.getEmitHelperFactory().createReadHelper(Ps, bs > 0 && OL(Ys[bs - 1]) ? void 0 : bs), as), !1, as);
```

#### 4120. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63140` → after: `L63140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63140) · [Before (L63140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63140)

```diff
-             KF = dZ(FF, KF, !Ik(cF) || 0 !== uF, sF)
+             Ps = kh(ss, Ps, !jX(Ms) || 0 !== bs, as)
```

#### 4121. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63164` → after: `L63164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63164) · [Before (L63164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63164)

```diff
-           iF && FF.emitBindingOrAssignment(FF.createArrayBindingOrAssignmentPattern(iF), KF, sF, IF);
+           gs && ss.emitBindingOrAssignment(ss.createArrayBindingOrAssignmentPattern(gs), Ps, as, qs);
```

#### 4122. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63188-L63189` → after: `L63188-L63189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63188-L63189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63188-L63189) · [Before (L63188-L63189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63188-L63189)

```diff
-           const sF = KF.cloneNode(IF);
-           return FF.context.factory.createElementAccessExpression(cF, sF)
+           const as = Ps.cloneNode(qs);
+           return ss.context.factory.createElementAccessExpression(Ms, as)
```

#### 4123. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63222` → after: `L63222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63222) · [Before (L63222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63222)

```diff
-         const sF = function(FF, cF) {
+         const as = function(ss, Ms) {
```

#### 4124. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63225-L63226` → after: `L63225-L63226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63225-L63226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63225-L63226) · [Before (L63225-L63226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63225-L63226)

```diff
-             sF = FF.createExpressionStatement(KF),
-             AF = FF.createBlock([sF], !1),
+             as = ss.createExpressionStatement(Ps),
+             Ys = ss.createBlock([as], !1),
```

#### 4125. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63230-L63231` → after: `L63230-L63231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63230-L63231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63230-L63231) · [Before (L63230-L63231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63230-L63231)

```diff
-         cF.name && UC(sF.body.statements[0], cF.name);
-         const AF = FF.createNodeArray([sF, ...cF.members]);
+         Ms.name && Ap(as.body.statements[0], Ms.name);
+         const Ys = ss.createNodeArray([as, ...Ms.members]);
```

#### 4126. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63264-L63265` → after: `L63264-L63265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63264-L63265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63264-L63265) · [Before (L63264-L63265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63264-L63265)

```diff
-         const sF = KF.getGeneratedNameForNode(cF);
-         FF.hoistVariableDeclaration(sF);
+         const as = Ps.getGeneratedNameForNode(Ms);
+         ss.hoistVariableDeclaration(as);
```

#### 4127. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63267` → after: `L63267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63267) · [Before (L63267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63267)

```diff
-           uF = KF.createAssignment(sF, AF);
+           bs = Ps.createAssignment(as, Ys);
```

#### 4128. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63269` → after: `L63269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63269) · [Before (L63269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63269)

```diff
-           assignedName: sF,
+           assignedName: as,
```

#### 4129. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63293` → after: `L63293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63293) · [Before (L63293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63293)

```diff
-           factory: sF
+           factory: as
```

#### 4130. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63298` → after: `L63298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63298) · [Before (L63298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63298)

```diff
-           } = FF, sF = FF.getEmitHelperFactory().createSetFunctionNameHelper(IF, cF), AF = KF.createExpressionStatement(sF), uF = KF.createBlock([AF], !1), iF = KF.createClassStaticBlockDeclaration(uF);
+           } = ss, as = ss.getEmitHelperFactory().createSetFunctionNameHelper(qs, Ms), Ys = Ps.createExpressionStatement(as), bs = Ps.createBlock([Ys], !1), gs = Ps.createClassStaticBlockDeclaration(bs);
```

#### 4131. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63305-L63306` → after: `L63305-L63306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63305-L63306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63305-L63306) · [Before (L63305-L63306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63305-L63306)

```diff
-           oF = sF.createNodeArray([...iF, AF, ...bF]);
-         return Iy(oF, cF.members), PC(cF = dP(cF) ? sF.updateClassDeclaration(cF, cF.modifiers, cF.name, cF.typeParameters, cF.heritageClauses, oF) : sF.updateClassExpression(cF, cF.modifiers, cF.name, cF.typeParameters, cF.heritageClauses, oF)).assignedName = IF, cF
+           Fs = as.createNodeArray([...gs, Ys, ...vs]);
+         return PT(Fs, Ms.members), Kp(Ms = TI(Ms) ? as.updateClassDeclaration(Ms, Ms.modifiers, Ms.name, Ms.typeParameters, Ms.heritageClauses, Fs) : as.updateClassExpression(Ms, Ms.modifiers, Ms.name, Ms.typeParameters, Ms.heritageClauses, Fs)).assignedName = qs, Ms
```

#### 4132. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63312` → after: `L63312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63312) · [Before (L63312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63312)

```diff
-           factory: sF
+           factory: as
```

#### 4133. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63314` → after: `L63314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63314) · [Before (L63314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63314)

```diff
-         return sF.restoreOuterExpressions(cF, uF)
+         return as.restoreOuterExpressions(Ms, bs)
```

#### 4134. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63322` → after: `L63322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63322) · [Before (L63322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63322)

```diff
-                 factory: sF
+                 factory: as
```

#### 4135. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63327` → after: `L63327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63327) · [Before (L63327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63327)

```diff
-               return sF.updatePropertyAssignment(cF, uF, iF)
+               return as.updatePropertyAssignment(Ms, bs, gs)
```

#### 4136. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63332-L63334` → after: `L63332-L63334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63332-L63334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63332-L63334) · [Before (L63332-L63334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63332-L63334)

```diff
-                 factory: sF
-               } = FF, AF = void 0 !== KF ? sF.createStringLiteral(KF) : OZ(sF, cF.name, cF.objectAssignmentInitializer), uF = jZ(FF, cF.objectAssignmentInitializer, AF, IF);
-               return sF.updateShorthandPropertyAssignment(cF, cF.name, uF)
+                 factory: as
+               } = ss, Ys = void 0 !== Ps ? as.createStringLiteral(Ps) : Ah(as, Ms.name, Ms.objectAssignmentInitializer), bs = hh(ss, Ms.objectAssignmentInitializer, Ys, qs);
+               return as.updateShorthandPropertyAssignment(Ms, Ms.name, bs)
```

#### 4137. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63339-L63341` → after: `L63339-L63341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63339-L63341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63339-L63341) · [Before (L63339-L63341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63339-L63341)

```diff
-                 factory: sF
-               } = FF, AF = void 0 !== KF ? sF.createStringLiteral(KF) : OZ(sF, cF.name, cF.initializer), uF = jZ(FF, cF.initializer, AF, IF);
-               return sF.updateVariableDeclaration(cF, cF.name, cF.exclamationToken, cF.type, uF)
+                 factory: as
+               } = ss, Ys = void 0 !== Ps ? as.createStringLiteral(Ps) : Ah(as, Ms.name, Ms.initializer), bs = hh(ss, Ms.initializer, Ys, qs);
+               return as.updateVariableDeclaration(Ms, Ms.name, Ms.exclamationToken, Ms.type, bs)
```

#### 4138. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63346-L63348` → after: `L63346-L63348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63346-L63348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63346-L63348) · [Before (L63346-L63348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63346-L63348)

```diff
-                 factory: sF
-               } = FF, AF = void 0 !== KF ? sF.createStringLiteral(KF) : OZ(sF, cF.name, cF.initializer), uF = jZ(FF, cF.initializer, AF, IF);
-               return sF.updateParameterDeclaration(cF, cF.modifiers, cF.dotDotDotToken, cF.name, cF.questionToken, cF.type, uF)
+                 factory: as
+               } = ss, Ys = void 0 !== Ps ? as.createStringLiteral(Ps) : Ah(as, Ms.name, Ms.initializer), bs = hh(ss, Ms.initializer, Ys, qs);
+               return as.updateParameterDeclaration(Ms, Ms.modifiers, Ms.dotDotDotToken, Ms.name, Ms.questionToken, Ms.type, bs)
```

#### 4139. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63353-L63355` → after: `L63353-L63355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63353-L63355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63353-L63355) · [Before (L63353-L63355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63353-L63355)

```diff
-                 factory: sF
-               } = FF, AF = void 0 !== KF ? sF.createStringLiteral(KF) : OZ(sF, cF.name, cF.initializer), uF = jZ(FF, cF.initializer, AF, IF);
-               return sF.updateBindingElement(cF, cF.dotDotDotToken, cF.propertyName, cF.name, uF)
+                 factory: as
+               } = ss, Ys = void 0 !== Ps ? as.createStringLiteral(Ps) : Ah(as, Ms.name, Ms.initializer), bs = hh(ss, Ms.initializer, Ys, qs);
+               return as.updateBindingElement(Ms, Ms.dotDotDotToken, Ms.propertyName, Ms.name, bs)
```

#### 4140. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63360` → after: `L63360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63360) · [Before (L63360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63360)

```diff
-                 factory: sF
+                 factory: as
```

#### 4141. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63365` → after: `L63365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63365) · [Before (L63365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63365)

```diff
-               return sF.updatePropertyDeclaration(cF, cF.modifiers, uF, cF.questionToken ?? cF.exclamationToken, cF.type, iF)
+               return as.updatePropertyDeclaration(Ms, Ms.modifiers, bs, Ms.questionToken ?? Ms.exclamationToken, Ms.type, gs)
```

#### 4142. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63370-L63372` → after: `L63370-L63372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63370-L63372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63370-L63372) · [Before (L63370-L63372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63370-L63372)

```diff
-                 factory: sF
-               } = FF, AF = void 0 !== KF ? sF.createStringLiteral(KF) : OZ(sF, cF.left, cF.right), uF = jZ(FF, cF.right, AF, IF);
-               return sF.updateBinaryExpression(cF, cF.left, cF.operatorToken, uF)
+                 factory: as
+               } = ss, Ys = void 0 !== Ps ? as.createStringLiteral(Ps) : Ah(as, Ms.left, Ms.right), bs = hh(ss, Ms.right, Ys, qs);
+               return as.updateBinaryExpression(Ms, Ms.left, Ms.operatorToken, bs)
```

#### 4143. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63377-L63379` → after: `L63377-L63379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63377-L63379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63377-L63379) · [Before (L63377-L63379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63377-L63379)

```diff
-                 factory: sF
-               } = FF, AF = void 0 !== KF ? sF.createStringLiteral(KF) : sF.createStringLiteral(cF.isExportEquals ? "" : "default"), uF = jZ(FF, cF.expression, AF, IF);
-               return sF.updateExportAssignment(cF, cF.modifiers, uF)
+                 factory: as
+               } = ss, Ys = void 0 !== Ps ? as.createStringLiteral(Ps) : as.createStringLiteral(Ms.isExportEquals ? "" : "default"), bs = hh(ss, Ms.expression, Ys, qs);
+               return as.updateExportAssignment(Ms, Ms.modifiers, bs)
```

#### 4144. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63385` → after: `L63385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63385) · [Before (L63385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63385)

```diff
-       function EZ(FF, cF, IF, KF, sF, AF) {
+       function Vh(ss, Ms, qs, Ps, as, Ys) {
```

#### 4145. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63404` → after: `L63404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63404) · [Before (L63404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63404)

```diff
-           sF(FF), iF[0] = GF.createLogicalOr(FF, GF.createAssignment(FF, kF))
+           as(ss), gs[0] = Xs.createLogicalOr(ss, Xs.createAssignment(ss, ds))
```

#### 4146. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63429` → after: `L63429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63429) · [Before (L63429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63429)

```diff
-           resumeLexicalEnvironment: sF,
+           resumeLexicalEnvironment: as,
```

#### 4147. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63436` → after: `L63436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63436) · [Before (L63436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63436)

```diff
-             sF = zF;
+             as = Os;
```

#### 4148. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63444` → after: `L63444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63444) · [Before (L63444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63444)

```diff
-           QF(FF, cF, IF), tF = KF, zF = sF
+           os(ss, Ms, qs), Zs = Ps, Os = as
```

#### 4149. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63466-L63467` → after: `L63466-L63467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63466-L63467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63466-L63467) · [Before (L63466-L63467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63466-L63467)

```diff
-                   const sF = cF.createAssignment(KF, FF.objectAssignmentInitializer);
-                   return Iy(cF.createPropertyAssignment(IF, sF), FF)
+                   const as = Ms.createAssignment(Ps, ss.objectAssignmentInitializer);
+                   return PT(Ms.createPropertyAssignment(qs, as), ss)
```

#### 4150. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63508-L63509` → after: `L63508-L63509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63508-L63509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63508-L63509) · [Before (L63508-L63509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63508-L63509)

```diff
-           const sF = cF(FF);
-           return SF !== IF && (VF = KF), SF = IF, sF
+           const as = Ms(ss);
+           return ts !== qs && (Gs = Ps), ts = qs, as
```

#### 4151. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63607` → after: `L63607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63607) · [Before (L63607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63607)

```diff
-                     sF();
+                     as();
```

#### 4152. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63621-L63623` → after: `L63621-L63623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63621-L63623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63621-L63623) · [Before (L63621-L63623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63621-L63623)

```diff
-                   let sF = UG(IF) ? Gn(FF.modifiers, KF ? XF : MF, jG) : Gn(FF.modifiers, dF, jG);
-                   if (sF = nF(sF, FF, IF), KF) return cF.updatePropertyDeclaration(FF, EF(sF, cF.createModifiersFromModifierFlags(128)), JK.checkDefined(rn(FF.name, MF, aG)), void 0, void 0, void 0);
-                   return cF.updatePropertyDeclaration(FF, sF, WF(FF), void 0, void 0, rn(FF.initializer, MF, pk))
+                   let as = TX(qs) ? Xe(ss.modifiers, Ps ? Ts : Es, yX) : Xe(ss.modifiers, Ls, yX);
+                   if (as = hs(as, ss, qs), Ps) return Ms.updatePropertyDeclaration(ss, rs(as, Ms.createModifiersFromModifierFlags(128)), tP.checkDefined(ze(ss.name, Es, cX)), void 0, void 0, void 0);
+                   return Ms.updatePropertyDeclaration(ss, as, sM(ss), void 0, void 0, ze(ss.initializer, Es, td))
```

#### 4153. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63738` → after: `L63738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63738) · [Before (L63738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63738)

```diff
-                   sF = oF <= 1 && !!(7 & KF);
+                   as = Fs <= 1 && !!(7 & Ps);
```

#### 4154. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63742-L63744` → after: `L63742-L63744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63742-L63744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63742-L63744) · [Before (L63742-L63744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63742-L63744)

```diff
-                 sF && FF.startLexicalEnvironment();
-                 const AF = sF || 8 & KF;
-                 let uF = Gn(IF.modifiers, AF ? XF : MF, jG);
+                 as && ss.startLexicalEnvironment();
+                 const Ys = as || 8 & Ps;
+                 let bs = Xe(qs.modifiers, Ys ? Ts : Es, yX);
```

#### 4155. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63751` → after: `L63751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63751) · [Before (L63751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63751)

```diff
-                 if (XC(rF, QF), sF) {
+                 if (kp(zs, os), as) {
```

#### 4156. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63753` → after: `L63753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63753) · [Before (L63753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63753)

```diff
-                     sF = lp(Sb(zF.text, IF.members.end), 20),
+                     as = lU(Jv(Os.text, qs.members.end), 20),
```

#### 4157. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63756` → after: `L63756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63756) · [Before (L63756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63756)

```diff
-                   dD(uF, sF.end), XC(uF, 3072);
+                   Ic(bs, as.end), kp(bs, 3072);
```

#### 4158. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63758` → after: `L63758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63758) · [Before (L63758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63758)

```diff
-                   TD(iF, sF.pos), XC(iF, 3840), KF.push(iF), BY(KF, FF.endLexicalEnvironment());
+                   nc(gs, as.pos), kp(gs, 3840), Ps.push(gs), OB(Ps, ss.endLexicalEnvironment());
```

#### 4159. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63872` → after: `L63872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63872) · [Before (L63872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63872)

```diff
-                 let sF = 4;
+                 let as = 4;
```

#### 4160. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63874` → after: `L63874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63874) · [Before (L63874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63874)

```diff
-                 uF && (4 === rF && SF === zF || (sF |= 1024));
+                 bs && (4 === zs && ts === Os || (as |= 1024));
```

#### 4161. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63884` → after: `L63884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63884) · [Before (L63884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63884)

```diff
-                   const sF = JF;
+                   const as = Ds;
```

#### 4162. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63889` → after: `L63889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63889) · [Before (L63889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63889)

```diff
-                   return BY(uF, AF()), rc(uF, iF), JF = sF, cF.createBlock(Iy(cF.createNodeArray(uF), FF.members), !0)
+                   return OB(bs, Ys()), dM(bs, gs), Ds = as, Ms.createBlock(PT(Ms.createNodeArray(bs), ss.members), !0)
```

#### 4163. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63892` → after: `L63892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63892) · [Before (L63892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63892)

```diff
-                 return Iy(QF, FF), yC(QF, sF), IF.push(QF), IF
+                 return PT(os, ss), xp(os, as), qs.push(os), qs
```

#### 4164. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63938-L63939` → after: `L63938-L63939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63938-L63939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63938-L63939) · [Before (L63938-L63939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63938-L63939)

```diff
-           const sF = FR(FF),
-             AF = sF && LF(sF.parameters, (FF => po(FF, sF)));
+           const as = MZ(ss),
+             Ys = as && ps(as.parameters, (ss => GF(ss, as)));
```

#### 4165. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63959-L63960` → after: `L63959-L63960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63959-L63960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63959-L63960) · [Before (L63959-L63960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63959-L63960)

```diff
-             const sF = ZF(IF, KF);
-             if (NF(sF)) {
+             const as = Ns(qs, Ps);
+             if (Vs(as)) {
```

#### 4166. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63962` → after: `L63962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63962) · [Before (L63962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63962)

```diff
-               rc(IF, LF(FF, na)), rc(IF, sF), rc(IF, LF(FF, CG)), FF = Iy(cF.createNodeArray(IF), FF)
+               dM(qs, ps(ss, CK)), dM(qs, as), dM(qs, ps(ss, WX)), ss = PT(Ms.createNodeArray(qs), ss)
```

#### 4167. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63971` → after: `L63971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63971) · [Before (L63971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63971)

```diff
-               let sF;
+               let as;
```

#### 4168. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63973` → after: `L63973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63973) · [Before (L63973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63973)

```diff
-                 sF = ic(sF, cF.createPropertyAssignment("type", cF.createArrowFunction(void 0, void 0, [], void 0, cF.createToken(39), kF.serializeTypeOfNode({
+                 as = FM(as, Ms.createPropertyAssignment("type", Ms.createArrowFunction(void 0, void 0, [], void 0, Ms.createToken(39), ds.serializeTypeOfNode({
```

#### 4169. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63979` → after: `L63979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63979) · [Before (L63979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63979)

```diff
-                 sF = ic(sF, cF.createPropertyAssignment("paramTypes", cF.createArrowFunction(void 0, void 0, [], void 0, cF.createToken(39), kF.serializeParameterTypesOfNode({
+                 as = FM(as, Ms.createPropertyAssignment("paramTypes", Ms.createArrowFunction(void 0, void 0, [], void 0, Ms.createToken(39), ds.serializeParameterTypesOfNode({
```

#### 4170. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63985` → after: `L63985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63985) · [Before (L63985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63985)

```diff
-                 sF = ic(sF, cF.createPropertyAssignment("returnType", cF.createArrowFunction(void 0, void 0, [], void 0, cF.createToken(39), kF.serializeReturnTypeOfNode({
+                 as = FM(as, Ms.createPropertyAssignment("returnType", Ms.createArrowFunction(void 0, void 0, [], void 0, Ms.createToken(39), ds.serializeReturnTypeOfNode({
```

#### 4171. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63990-L63991` → after: `L63990-L63991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63990-L63991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63990-L63991) · [Before (L63990-L63991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63990-L63991)

```diff
-               if (sF) {
-                 const FF = IF().createMetadataHelper("design:typeinfo", cF.createObjectLiteralExpression(sF, !0));
+               if (as) {
+                 const ss = qs().createMetadataHelper("design:typeinfo", Ms.createObjectLiteralExpression(as, !0));
```

#### 4172. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63997` → after: `L63997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR63997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L63997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L63997) · [Before (L63997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L63997)

```diff
-               let sF;
+               let as;
```

#### 4173. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64003` → after: `L64003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64003) · [Before (L64003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64003)

```diff
-                 sF = ic(sF, cF.createDecorator(AF))
+                 as = FM(as, Ms.createDecorator(Ys))
```

#### 4174. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64010` → after: `L64010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64010) · [Before (L64010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64010)

```diff
-                 sF = ic(sF, cF.createDecorator(AF))
+                 as = FM(as, Ms.createDecorator(Ys))
```

#### 4175. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64017` → after: `L64017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64017) · [Before (L64017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64017)

```diff
-                 sF = ic(sF, cF.createDecorator(AF))
+                 as = FM(as, Ms.createDecorator(Ys))
```

#### 4176. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64019` → after: `L64019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64019) · [Before (L64019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64019)

```diff
-               return sF
+               return as
```

#### 4177. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64063-L64064` → after: `L64063-L64064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64063-L64064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64063-L64064) · [Before (L64063-L64064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64063-L64064)

```diff
-         function Fc(FF, IF, KF, sF, AF, uF) {
-           const iF = sF[AF],
+         function qM(ss, qs, Ps, as, Ys, bs) {
+           const gs = as[Ys],
```

#### 4178. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64068` → after: `L64068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64068) · [Before (L64068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64068)

```diff
-             Fc(IF, bF.tryBlock.statements, 0, sF, AF + 1, uF);
+             qM(qs, vs.tryBlock.statements, 0, as, Ys + 1, bs);
```

#### 4179. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64079-L64080` → after: `L64079-L64080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64079-L64080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64079-L64080) · [Before (L64079-L64080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64079-L64080)

```diff
-           const sF = HD(Iy(cF.cloneNode(IF), IF), IF.parent);
-           return XC(sF, 3072), AX(dC(Iy(qC(cF.createExpressionStatement(cF.createAssignment(Iy(cF.createPropertyAccessExpression(cF.createThis(), KF), FF.name), sF)), FF), dp(FF, -1))))
+           const as = Tc(PT(Ms.cloneNode(qs), qs), qs.parent);
+           return kp(as, 3072), bL(Ip(PT(Hp(Ms.createExpressionStatement(Ms.createAssignment(PT(Ms.createPropertyAccessExpression(Ms.createThis(), Ps), ss.name), as)), ss), xU(ss, -1))))
```

#### 4180. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64086-L64087` → after: `L64086-L64087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64086-L64087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64086-L64087) · [Before (L64086-L64087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64086-L64087)

```diff
-           let sF = UG(KF) ? Gn(IF.modifiers, MF, jG) : Gn(IF.modifiers, dF, jG);
-           return sF = nF(sF, IF, KF), cF.updateMethodDeclaration(IF, sF, IF.asteriskToken, WF(IF), void 0, void 0, zn(IF.parameters, MF, FF), void 0, Jn(IF.body, MF, FF))
+           let as = TX(Ps) ? Xe(qs.modifiers, Es, yX) : Xe(qs.modifiers, Ls, yX);
+           return as = hs(as, qs, Ps), Ms.updateMethodDeclaration(qs, as, qs.asteriskToken, sM(qs), void 0, void 0, Oe(qs.parameters, Es, ss), void 0, ie(qs.body, Es, ss))
```

#### 4181. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64097-L64098` → after: `L64097-L64098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64097-L64098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64097-L64098) · [Before (L64097-L64098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64097-L64098)

```diff
-           let sF = UG(KF) ? Gn(IF.modifiers, MF, jG) : Gn(IF.modifiers, dF, jG);
-           return sF = nF(sF, IF, KF), cF.updateGetAccessorDeclaration(IF, sF, WF(IF), zn(IF.parameters, MF, FF), void 0, Jn(IF.body, MF, FF) || cF.createBlock([]))
+           let as = TX(Ps) ? Xe(qs.modifiers, Es, yX) : Xe(qs.modifiers, Ls, yX);
+           return as = hs(as, qs, Ps), Ms.updateGetAccessorDeclaration(qs, as, sM(qs), Oe(qs.parameters, Es, ss), void 0, ie(qs.body, Es, ss) || Ms.createBlock([]))
```

#### 4182. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64104-L64105` → after: `L64104-L64105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64104-L64105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64104-L64105) · [Before (L64104-L64105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64104-L64105)

```diff
-           let sF = UG(KF) ? Gn(IF.modifiers, MF, jG) : Gn(IF.modifiers, dF, jG);
-           return sF = nF(sF, IF, KF), cF.updateSetAccessorDeclaration(IF, sF, WF(IF), zn(IF.parameters, MF, FF), Jn(IF.body, MF, FF) || cF.createBlock([]))
+           let as = TX(Ps) ? Xe(qs.modifiers, Es, yX) : Xe(qs.modifiers, Ls, yX);
+           return as = hs(as, qs, Ps), Ms.updateSetAccessorDeclaration(qs, as, sM(qs), Oe(qs.parameters, Es, ss), ie(qs.body, Es, ss) || Ms.createBlock([]))
```

#### 4183. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64118` → after: `L64118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64118) · [Before (L64118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64118)

```diff
-             sF = iF.getEnumMemberValue(IF),
+             as = gs.getEnumMemberValue(qs),
```

#### 4184. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64121` → after: `L64121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64121) · [Before (L64121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64121)

```diff
-             }(IF, null == sF ? void 0 : sF.value),
+             }(qs, null == as ? void 0 : as.value),
```

#### 4185. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64123` → after: `L64123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64123) · [Before (L64123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64123)

```diff
-             bF = "string" === typeof(null == sF ? void 0 : sF.value) || (null == sF ? void 0 : sF.isSyntacticallyString) ? uF : cF.createAssignment(cF.createElementAccessExpression(JF, uF), KF);
+             vs = "string" === typeof(null == as ? void 0 : as.value) || (null == as ? void 0 : as.isSyntacticallyString) ? bs : Ms.createAssignment(Ms.createElementAccessExpression(Ds, bs), Ps);
```

#### 4186. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64139-L64140` → after: `L64139-L64140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64139-L64140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64139-L64140) · [Before (L64139-L64140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64139-L64140)

```diff
-             sF = 308 === SF.kind ? 0 : 1,
-             AF = cF.createVariableStatement(Gn(IF.modifiers, yF, CG), cF.createVariableDeclarationList([KF], sF));
+             as = 308 === ts.kind ? 0 : 1,
+             Ys = Ms.createVariableStatement(Xe(qs.modifiers, ls, WX), Ms.createVariableDeclarationList([Ps], as));
```

#### 4187. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64156` → after: `L64156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64156) · [Before (L64156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64156)

```diff
-           const sF = [];
+           const as = [];
```

#### 4188. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64158` → after: `L64158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64158) · [Before (L64158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64158)

```diff
-           const iF = kc(sF, IF);
+           const gs = BM(as, qs);
```

#### 4189. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64169` → after: `L64169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64169) · [Before (L64169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64169)

```diff
-             const sF = JF,
+             const as = Ds,
```

#### 4190. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64181` → after: `L64181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64181) · [Before (L64181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64181)

```diff
-               } BY(bF, AF()), JF = sF, BF = uF, VF = iF;
+               } OB(vs, Ys()), Ds = as, is = bs, Gs = gs;
```

#### 4191. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64186` → after: `L64186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64186) · [Before (L64186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64186)

```diff
-           return qC(YF, IF), iF && (EC(YF, void 0), vC(YF, void 0)), Iy(YF, IF), yC(YF, uF), sF.push(YF), sF
+           return Hp(Bs, qs), gs && (Vp(Bs, void 0), jp(Bs, void 0)), PT(Bs, qs), xp(Bs, bs), as.push(Bs), as
```

#### 4192. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64203` → after: `L64203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64203) · [Before (L64203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64203)

```diff
-           if (275 === FF.kind) return ac(FF) ? FF : void 0;
+           if (275 === ss.kind) return IM(ss) ? ss : void 0;
```

#### 4193. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64212` → after: `L64212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64212) · [Before (L64212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64212)

```diff
-           return !FF.isTypeOnly && ac(FF) ? FF : void 0
+           return !ss.isTypeOnly && IM(ss) ? ss : void 0
```

#### 4194. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64229-L64230` → after: `L64229-L64230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64229-L64230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64229-L64230) · [Before (L64229-L64230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64229-L64230)

```diff
-           return XC(KF, 7168), pc(IF) || !tc(IF) ? qC(Iy(cF.createVariableStatement(Gn(IF.modifiers, yF, CG), cF.createVariableDeclarationList([qC(cF.createVariableDeclaration(IF.name, void 0, void 0, KF), IF)])), IF), IF) : qC((sF = IF.name, AF = KF, uF = IF, Iy(cF.createExpress … [truncated]
-           var sF, AF, uF
+           return kp(Ps, 7168), WM(qs) || !UM(qs) ? Hp(PT(Ms.createVariableStatement(Xe(qs.modifiers, ls, WX), Ms.createVariableDeclarationList([Hp(Ms.createVariableDeclaration(qs.name, void 0, void 0, Ps), qs)])), qs), qs) : Hp((as = qs.name, Ys = Ps, bs = qs, PT(Ms.createExpress … [truncated]
+           var as, Ys, bs
```

#### 4195. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64285` → after: `L64285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64285) · [Before (L64285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64285)

```diff
-             const sF = "string" === typeof IF ? cF.createStringLiteral(IF) : IF < 0 ? cF.createPrefixUnaryExpression(41, cF.createNumericLiteral(-IF)) : cF.createNumericLiteral(IF);
+             const as = "string" === typeof qs ? Ms.createStringLiteral(qs) : qs < 0 ? Ms.createPrefixUnaryExpression(41, Ms.createNumericLiteral(-qs)) : Ms.createNumericLiteral(qs);
```

#### 4196. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64288` → after: `L64288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64288) · [Before (L64288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64288)

```diff
-               Fx(sF, 3, ` ${KF=PY(cF),KF.replace(/\*\//g,"*_/")} `)
+               mp(as, 3, ` ${Ps=nB(Ms),Ps.replace(/\*\//g,"*_/")} `)
```

#### 4197. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64290` → after: `L64290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64290) · [Before (L64290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64290)

```diff
-             return sF
+             return as
```

#### 4198. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64306` → after: `L64306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64306) · [Before (L64306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64306)

```diff
-           endLexicalEnvironment: sF,
+           endLexicalEnvironment: as,
```

#### 4199. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64336-L64337` → after: `L64336-L64337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64336-L64337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64336-L64337) · [Before (L64336-L64337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64336-L64337)

```diff
-                       classThis: sF
-                     } = CF.data, AF = yF ? sF ?? KF : KF;
+                       classThis: as
+                     } = Hs.data, Ys = ls ? as ?? Ps : Ps;
```

#### 4200. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64351-L64352` → after: `L64351-L64352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64351-L64352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64351-L64352) · [Before (L64351-L64352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64351-L64352)

```diff
-             sF = PF.get(KF);
-           if (sF) {
+             as = ks.get(Ps);
+           if (as) {
```

#### 4201. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64355` → after: `L64355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64355) · [Before (L64355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64355)

```diff
-             return CF = sF, lF = yF, yF = !Ea(KF) || !(32 & yY(KF)), fF(FF, cF, IF), yF = lF, lF = uF, void(CF = AF)
+             return Hs = as, As = ls, ls = !VK(Ps) || !(32 & LB(Ps)), Ws(ss, Ms, qs), ls = As, As = bs, void(Hs = Ys)
```

#### 4202. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64367-L64368` → after: `L64367-L64368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64367-L64368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64367-L64368) · [Before (L64367-L64368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64367-L64368)

```diff
-                 sF = lF;
-               return CF = void 0, lF = yF, yF = !1, fF(FF, cF, IF), yF = lF, lF = sF, void(CF = KF)
+                 as = As;
+               return Hs = void 0, As = ls, ls = !1, Ws(ss, Ms, qs), ls = As, As = as, void(Hs = Ps)
```

#### 4203. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64372-L64373` → after: `L64372-L64373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64372-L64373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64372-L64373) · [Before (L64372-L64373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64372-L64373)

```diff
-                 sF = yF;
-               return CF = null == CF ? void 0 : CF.previous, yF = lF, fF(FF, cF, IF), yF = sF, void(CF = KF)
+                 as = ls;
+               return Hs = null == Hs ? void 0 : Hs.previous, ls = As, Ws(ss, Ms, qs), ls = as, void(Hs = Ps)
```

#### 4204. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64392` → after: `L64392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64392) · [Before (L64392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64392)

```diff
-           return 129 === FF.kind ? sc() ? void 0 : FF : uI(FF, CG)
+           return 129 === ss.kind ? bM() ? void 0 : ss : vq(ss, WX)
```

#### 4205. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64422-L64423` → after: `L64422-L64423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64422-L64423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64422-L64423) · [Before (L64422-L64423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64422-L64423)

```diff
-                   sF = NF(DF) ? [KF, ...DF] : KF;
-                 return DF = IF, sF
+                   as = Vs(Ss) ? [Ps, ...Ss] : Ps;
+                 return Ss = qs, as
```

#### 4206. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64446` → after: `L64446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64446) · [Before (L64446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64446)

```diff
-                     facts: sF
+                     facts: as
```

#### 4207. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64448` → after: `L64448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64448) · [Before (L64448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64448)

```diff
-                   if (1 & sF) return qc(IF);
+                   if (1 & as) return kM(qs);
```

#### 4208. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64450-L64451` → after: `L64450-L64451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64450-L64451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64450-L64451) · [Before (L64450-L64451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64450-L64451)

```diff
-                     const sF = cF.createReflectGetCall(KF, cF.createStringLiteralFromNode(IF.name), FF);
-                     return qC(sF, IF.expression), Iy(sF, IF.expression), sF
+                     const as = Ms.createReflectGetCall(Ps, Ms.createStringLiteralFromNode(qs.name), ss);
+                     return Hp(as, qs.expression), PT(as, qs.expression), as
```

#### 4209. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64462` → after: `L64462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64462) · [Before (L64462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64462)

```diff
-                     facts: sF
+                     facts: as
```

#### 4210. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64464` → after: `L64464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64464) · [Before (L64464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64464)

```diff
-                   if (1 & sF) return qc(IF);
+                   if (1 & as) return kM(qs);
```

#### 4211. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64466-L64467` → after: `L64466-L64467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64466-L64467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64466-L64467) · [Before (L64466-L64467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64466-L64467)

```diff
-                     const sF = cF.createReflectGetCall(KF, rn(IF.argumentExpression, OF, pk), FF);
-                     return qC(sF, IF.expression), Iy(sF, IF.expression), sF
+                     const as = Ms.createReflectGetCall(Ps, ze(qs.argumentExpression, Rs, td), ss);
+                     return Hp(as, qs.expression), PT(as, qs.expression), as
```

#### 4212. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64481` → after: `L64481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64481) · [Before (L64481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64481)

```diff
-                 var sF;
+                 var as;
```

#### 4213. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64485` → after: `L64485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64485) · [Before (L64485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64485)

```diff
-                     target: sF
+                     target: as
```

#### 4214. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64487` → after: `L64487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64487) · [Before (L64487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64487)

```diff
-                   return nr(IF) ? cF.updateCallChain(IF, cF.createPropertyAccessChain(rn(sF, OF, pk), IF.questionDotToken, "call"), void 0, void 0, [rn(FF, OF, pk), ...Gn(IF.arguments, OF, pk)]) : cF.updateCallExpression(IF, cF.createPropertyAccessExpression(rn(sF, OF, pk), "call … [truncated]
+                   return fz(qs) ? Ms.updateCallChain(qs, Ms.createPropertyAccessChain(ze(as, Rs, td), qs.questionDotToken, "call"), void 0, void 0, [ze(ss, Rs, td), ...Xe(qs.arguments, Rs, td)]) : Ms.updateCallExpression(qs, Ms.createPropertyAccessExpression(ze(as, Rs, td), "call … [truncated]
```

#### 4215. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64489` → after: `L64489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64489) · [Before (L64489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64489)

```diff
-                 if (VF && XF && jB(IF.expression) && Ij(XF) && (null == (sF = null == CF ? void 0 : CF.data) ? void 0 : sF.classConstructor)) {
+                 if (Gs && Ts && hJ(qs.expression) && MN(Ts) && (null == (as = null == Hs ? void 0 : Hs.data) ? void 0 : as.classConstructor)) {
```

#### 4216. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64501` → after: `L64501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64501) · [Before (L64501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64501)

```diff
-                 var sF;
+                 var as;
```

#### 4217. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64505` → after: `L64505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64505) · [Before (L64505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64505)

```diff
-                     target: sF
+                     target: as
```

#### 4218. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64507` → after: `L64507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64507) · [Before (L64507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64507)

```diff
-                   return cF.updateTaggedTemplateExpression(IF, cF.createCallExpression(cF.createPropertyAccessExpression(rn(sF, OF, pk), "bind"), void 0, [rn(FF, OF, pk)]), void 0, rn(IF.template, OF, zk))
+                   return Ms.updateTaggedTemplateExpression(qs, Ms.createCallExpression(Ms.createPropertyAccessExpression(ze(as, Rs, td), "bind"), void 0, [ze(ss, Rs, td)]), void 0, ze(qs.template, Rs, Xd))
```

#### 4219. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64509` → after: `L64509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64509) · [Before (L64509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64509)

```diff
-                 if (VF && XF && jB(IF.tag) && Ij(XF) && (null == (sF = null == CF ? void 0 : CF.data) ? void 0 : sF.classConstructor)) {
+                 if (Gs && Ts && hJ(qs.tag) && MN(Ts) && (null == (as = null == Hs ? void 0 : Hs.data) ? void 0 : as.classConstructor)) {
```

#### 4220. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64572-L64573` → after: `L64572-L64573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64572-L64573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64572-L64573) · [Before (L64572-L64573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64572-L64573)

```diff
-                 var sF;
-                 if (4 & ((null == (sF = null == CF ? void 0 : CF.data) ? void 0 : sF.facts) || 0)) {
+                 var as;
+                 if (4 & ((null == (as = null == Hs ? void 0 : Hs.data) ? void 0 : as.facts) || 0)) {
```

#### 4221. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64650` → after: `L64650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64650) · [Before (L64650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64650)

```diff
-           const sF = function(FF) {
+           const as = function(ss) {
```

#### 4222. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64659` → after: `L64659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64659) · [Before (L64659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64659)

```diff
-           sF && dc().push(cF.createAssignment(sF, cF.createFunctionExpression(LF(IF.modifiers, (FF => CG(FF) && !Pa(FF) && !Xa(FF))), IF.asteriskToken, sF, void 0, zn(IF.parameters, OF, FF), void 0, Jn(IF.body, OF, FF))))
+           as && TM().push(Ms.createAssignment(as, Ms.createFunctionExpression(ps(qs.modifiers, (ss => WX(ss) && !nK(ss) && !xK(ss))), qs.asteriskToken, as, void 0, Oe(qs.parameters, Rs, ss), void 0, ie(qs.body, Rs, ss))))
```

#### 4223. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64666-L64667` → after: `L64666-L64667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64666-L64667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64666-L64667) · [Before (L64666-L64667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64666-L64667)

```diff
-             const sF = cF(IF);
-             return XF = KF, sF
+             const as = Ms(qs);
+             return Ts = Ps, as
```

#### 4224. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64674` → after: `L64674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64674) · [Before (L64674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64674)

```diff
-             sF = OC(FF),
+             as = lp(ss),
```

#### 4225. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64685-L64686` → after: `L64685-L64686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64685-L64686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64685-L64686) · [Before (L64685-L64686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64685-L64686)

```diff
-                 sF = cF.createAssignment(FF, IF);
-               UC(sF, AF.expression), uF = cF.updateComputedPropertyName(AF, sF), iF = cF.updateComputedPropertyName(AF, FF)
+                 as = Ms.createAssignment(ss, qs);
+               Ap(as, Ys.expression), bs = Ms.updateComputedPropertyName(Ys, as), gs = Ms.updateComputedPropertyName(Ys, ss)
```

#### 4226. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64691` → after: `L64691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64691) · [Before (L64691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64691)

```diff
-           qC(oF, FF), XC(oF, 3072), UC(oF, sF);
+           Hp(Fs, ss), kp(Fs, 3072), Ap(Fs, as);
```

#### 4227. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64697` → after: `L64697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64697) · [Before (L64697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64697)

```diff
-           qC(GF, FF), NC(GF, IF), UC(GF, sF);
+           Hp(Xs, ss), hp(Xs, qs), Ap(Xs, as);
```

#### 4228. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64700` → after: `L64700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64700) · [Before (L64700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64700)

```diff
-           return qC(QF, FF), XC(QF, 3072), UC(QF, sF), kn([oF, GF, QF], wF, OG)
+           return Hp(os, ss), kp(os, 3072), Ap(os, as), de([Fs, Xs, os], ws, LX)
```

#### 4229. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64708` → after: `L64708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64708) · [Before (L64708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64708)

```diff
-                 const sF = WX(FF),
+                 const as = mL(ss),
```

#### 4230. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64712` → after: `L64712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64712) · [Before (L64712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64712)

```diff
-                 if (!(!!sF || Ip(uF) && tG(uF.left)) && !oF && IF) {
+                 if (!(!!as || PU(bs) && JX(bs.left)) && !Fs && qs) {
```

#### 4231. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64780` → after: `L64780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64780) · [Before (L64780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64780)

```diff
-         function kc(IF, sF) {
+         function BM(qs, as) {
```

#### 4232. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64793` → after: `L64793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64793) · [Before (L64793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64793)

```diff
-                 const rF = jq(IF) || sF ? void 0 : cF.createTempVariable(KF);
+                 const zs = Vn(qs) || as ? void 0 : Ms.createTempVariable(Ps);
```

#### 4233. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64811` → after: `L64811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64811) · [Before (L64811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64811)

```diff
-                   const rF = sF ? void 0 : cF.createTempVariable(KF);
+                   const zs = as ? void 0 : Ms.createTempVariable(Ps);
```

#### 4234. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64821` → after: `L64821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64821) · [Before (L64821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64821)

```diff
-           const IF = jV(FF) ? FF : cF.cloneNode(FF);
+           const qs = Vt(ss) ? ss : Ms.cloneNode(ss);
```

#### 4235. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64826` → after: `L64826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64826) · [Before (L64826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64826)

```diff
-           const sF = cF.createTempVariable(KF);
+           const as = Ms.createTempVariable(Ps);
```

#### 4236. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64828-L64829` → after: `L64828-L64829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64828-L64829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64828-L64829) · [Before (L64828-L64829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64828-L64829)

```diff
-             readExpression: sF,
-             initializeExpression: cF.createAssignment(sF, IF)
+             readExpression: as,
+             initializeExpression: Ms.createAssignment(as, qs)
```

#### 4237. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64843` → after: `L64843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64843) · [Before (L64843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64843)

```diff
-             IF = cF.mergeLexicalEnvironment(IF, sF());
+             qs = Ms.mergeLexicalEnvironment(qs, as());
```

#### 4238. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64858-L64859` → after: `L64858-L64859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64858-L64859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64858-L64859) · [Before (L64858-L64859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64858-L64859)

```diff
-         function Bc(sF, AF) {
-           if (Kp(sF)) {
+         function DM(as, Ys) {
+           if (aU(as)) {
```

#### 4239. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64861-L64862` → after: `L64861-L64862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64861-L64862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64861-L64862) · [Before (L64861-L64862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64861-L64862)

```diff
-             eF = void 0, sF = cF.updateBinaryExpression(sF, rn(sF.left, nF, pk), sF.operatorToken, rn(sF.right, OF, pk));
-             const IF = NF(eF) ? cF.inlineExpressions(Ac([...eF, sF])) : sF;
+             cs = void 0, as = Ms.updateBinaryExpression(as, ze(as.left, hs, td), as.operatorToken, ze(as.right, Rs, td));
+             const qs = Vs(cs) ? Ms.inlineExpressions(gM([...cs, as])) : as;
```

#### 4240. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64865-L64867` → after: `L64865-L64867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64865-L64867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64865-L64867) · [Before (L64865-L64867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64865-L64867)

```diff
-           if (Ip(sF)) {
-             UV(sF, zc) && (sF = NZ(FF, sF), JK.assertNode(sF, Ip));
-             const IF = KX(sF.left, 9);
+           if (PU(as)) {
+             Ct(as, iM) && (as = Nh(ss, as), tP.assertNode(as, PU));
+             const qs = aL(as.left, 9);
```

#### 4241. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64870-L64871` → after: `L64870-L64871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64870-L64871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64870-L64871) · [Before (L64870-L64871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64870-L64871)

```diff
-               if (FF) return Iy(qC(Sc(FF, IF.expression, sF.right, sF.operatorToken.kind), sF), sF)
-             } else if (VF && XF && jB(sF.left) && Ij(XF) && (null == CF ? void 0 : CF.data)) {
+               if (ss) return PT(Hp(GM(ss, qs.expression, as.right, as.operatorToken.kind), as), as)
+             } else if (Gs && Ts && hJ(as.left) && MN(Ts) && (null == Hs ? void 0 : Hs.data)) {
```

#### 4242. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64877` → after: `L64877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64877) · [Before (L64877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64877)

```diff
-               if (1 & uF) return cF.updateBinaryExpression(sF, qc(sF.left), sF.operatorToken, rn(sF.right, OF, pk));
+               if (1 & bs) return Ms.updateBinaryExpression(as, kM(as.left), as.operatorToken, ze(as.right, Rs, td));
```

#### 4243. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64879` → after: `L64879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64879) · [Before (L64879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64879)

```diff
-                 let uF = Tq(sF.left) ? rn(sF.left.argumentExpression, OF, pk) : Ma(sF.left.name) ? cF.createStringLiteralFromNode(sF.left.name) : void 0;
+                 let bs = xn(as.left) ? ze(as.left.argumentExpression, Rs, td) : QK(as.left.name) ? Ms.createStringLiteralFromNode(as.left.name) : void 0;
```

#### 4244. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64881-L64882` → after: `L64881-L64882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64881-L64882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64881-L64882) · [Before (L64881-L64882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64881-L64882)

```diff
-                   let iF = rn(sF.right, OF, pk);
-                   if (AZ(sF.operatorToken.kind)) {
+                   let gs = ze(as.right, Rs, td);
+                   if (ah(as.operatorToken.kind)) {
```

#### 4245. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64886` → after: `L64886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64886) · [Before (L64886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64886)

```diff
-                     qC(bF, sF.left), Iy(bF, sF.left), iF = cF.createBinaryExpression(bF, uZ(sF.operatorToken.kind), iF), Iy(iF, sF)
+                     Hp(vs, as.left), PT(vs, as.left), gs = Ms.createBinaryExpression(vs, Yh(as.operatorToken.kind), gs), PT(gs, as)
```

#### 4246. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64889` → after: `L64889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64889) · [Before (L64889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64889)

```diff
-                   return bF && (iF = cF.createAssignment(bF, iF), Iy(bF, sF)), iF = cF.createReflectSetCall(IF, uF, iF, FF), qC(iF, sF), Iy(iF, sF), bF && (iF = cF.createComma(iF, bF), Iy(iF, sF)), iF
+                   return vs && (gs = Ms.createAssignment(vs, gs), PT(vs, as)), gs = Ms.createReflectSetCall(qs, bs, gs, ss), Hp(gs, as), PT(gs, as), vs && (gs = Ms.createComma(gs, vs), PT(gs, as)), gs
```

#### 4247. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64896` → after: `L64896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64896) · [Before (L64896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64896)

```diff
-           }(sF) ? function(cF) {
+           }(as) ? function(Ms) {
```

#### 4248. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64903` → after: `L64903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64903) · [Before (L64903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64903)

```diff
-           }(sF) : tn(sF, OF, FF)
+           }(as) : Ge(as, Rs, ss)
```

#### 4249. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64907-L64909` → after: `L64907-L64909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64907-L64909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64907-L64909) · [Before (L64907-L64909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64907-L64909)

```diff
-           const KF = IF ? hF : OF,
-             sF = rn(FF.expression, KF, pk);
-           return cF.updateParenthesizedExpression(FF, sF)
+           const Ps = qs ? Cs : Rs,
+             as = ze(ss.expression, Ps, td);
+           return Ms.updateParenthesizedExpression(ss, as)
```

#### 4250. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64912-L64913` → after: `L64912-L64913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64912-L64913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64912-L64913) · [Before (L64912-L64913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64912-L64913)

```diff
-         function Sc(FF, KF, sF, AF) {
-           if (KF = rn(KF, OF, pk), sF = rn(sF, OF, pk), bc(KF), AZ(AF)) {
+         function GM(ss, Ps, as, Ys) {
+           if (Ps = ze(Ps, Rs, td), as = ze(as, Rs, td), zM(Ps), ah(Ys)) {
```

#### 4251. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64918` → after: `L64918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64918) · [Before (L64918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64918)

```diff
-             KF = uF || IF, sF = cF.createBinaryExpression(Gc(FF, IF), uZ(AF), sF)
+             Ps = bs || qs, as = Ms.createBinaryExpression(oM(ss, qs), Yh(Ys), as)
```

#### 4252. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64922` → after: `L64922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64922) · [Before (L64922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64922)

```diff
-               return IF().createClassPrivateFieldSetHelper(KF, FF.brandCheckIdentifier, sF, FF.kind, FF.setterName);
+               return qs().createClassPrivateFieldSetHelper(Ps, ss.brandCheckIdentifier, as, ss.kind, ss.setterName);
```

#### 4253. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64924` → after: `L64924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64924) · [Before (L64924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64924)

```diff
-               return IF().createClassPrivateFieldSetHelper(KF, FF.brandCheckIdentifier, sF, FF.kind, void 0);
+               return qs().createClassPrivateFieldSetHelper(Ps, ss.brandCheckIdentifier, as, ss.kind, void 0);
```

#### 4254. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64926` → after: `L64926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64926) · [Before (L64926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64926)

```diff
-               return IF().createClassPrivateFieldSetHelper(KF, FF.brandCheckIdentifier, sF, FF.kind, FF.isStatic ? FF.variableName : void 0);
+               return qs().createClassPrivateFieldSetHelper(Ps, ss.brandCheckIdentifier, as, ss.kind, ss.isStatic ? ss.variableName : void 0);
```

#### 4255. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64939` → after: `L64939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64939) · [Before (L64939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64939)

```diff
-           var sF;
+           var as;
```

#### 4256. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64951` → after: `L64951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64951) · [Before (L64951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64951)

```diff
-             else if ((null == (sF = IF.emitNode) ? void 0 : sF.assignedName) && ia(IF.emitNode.assignedName))
+             else if ((null == (as = qs.emitNode) ? void 0 : as.assignedName) && bK(qs.emitNode.assignedName))
```

#### 4257. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64967` → after: `L64967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64967) · [Before (L64967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64967)

```diff
-             let sF = !1,
+             let as = !1,
```

#### 4258. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64971-L64972` → after: `L64971-L64972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64971-L64972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64971-L64972) · [Before (L64971-L64972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64971-L64972)

```diff
-             for (const oF of FF.members) eR(oF) ? (oF.name && (ea(oF.name) || mG(oF)) && BF ? IF |= 2 : !mG(oF) || -1 !== JF || FF.name || (null == (cF = FF.emitNode) ? void 0 : cF.classThis) || (IF |= 2), (ja(oF) || Ea(oF)) && (SF && 16384 & oF.transformFlags && (IF |= 8, 1 & IF … [truncated]
-             return (YF && sF || QF && AF || BF && uF || BF && iF && -1 === JF) && (IF |= 16), IF
+             for (const Fs of ss.members) cZ(Fs) ? (Fs.name && (WK(Fs.name) || AX(Fs)) && is ? qs |= 2 : !AX(Fs) || -1 !== Ds || ss.name || (null == (Ms = ss.emitNode) ? void 0 : Ms.classThis) || (qs |= 2), (hK(Fs) || VK(Fs)) && (ts && 16384 & Fs.transformFlags && (qs |= 8, 1 & qs … [truncated]
+             return (Bs && as || os && Ys || is && bs || is && gs && -1 === Ds) && (qs |= 16), qs
```

#### 4259. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64980` → after: `L64980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64980) · [Before (L64980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64980)

```diff
-           var sF, AF;
+           var as, Ys;
```

#### 4260. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L64983` → after: `L64983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR64983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L64983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L64983) · [Before (L64983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L64983)

```diff
-             if (BF && (null == (sF = FF.emitNode) ? void 0 : sF.classThis)) Pc().classConstructor = FF.emitNode.classThis, uF = cF.createAssignment(FF.emitNode.classThis, cF.getInternalName(FF));
+             if (is && (null == (as = ss.emitNode) ? void 0 : as.classThis)) xM().classConstructor = ss.emitNode.classThis, bs = Ms.createAssignment(ss.emitNode.classThis, Ms.getInternalName(ss));
```

#### 4261. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65010` → after: `L65010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65010) · [Before (L65010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65010)

```diff
-           var sF, AF, uF;
+           var as, Ys, bs;
```

#### 4262. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65020-L65022` → after: `L65020-L65022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65020-L65022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65020-L65022) · [Before (L65020-L65022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65020-L65022)

```diff
-             const sF = cF.createTempVariable(kF ? iF : KF, !0);
-             return Pc().classConstructor = cF.cloneNode(sF), sF
-           }(null == (sF = FF.emitNode) ? void 0 : sF.classThis) && (Pc().classThis = FF.emitNode.classThis), 2 & IF && (QF ?? (QF = YF()));
+             const as = Ms.createTempVariable(ds ? gs : Ps, !0);
+             return xM().classConstructor = Ms.cloneNode(as), as
+           }(null == (as = ss.emitNode) ? void 0 : as.classThis) && (xM().classThis = ss.emitNode.classThis), 2 & qs && (os ?? (os = Bs()));
```

#### 4263. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65084-L65085` → after: `L65084-L65085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65084-L65085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65084-L65085) · [Before (L65084-L65085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65084-L65085)

```diff
-           let sF, AF, uF, iF = Gn(FF.members, ZF, OG);
-           if (NF(iF, ga) || (sF = ec(void 0, FF)), !BF && NF(eF)) {
+           let as, Ys, bs, gs = Xe(ss.members, Ns, LX);
+           if (Vs(gs, wK) || (as = SM(void 0, ss)), !is && Vs(cs)) {
```

#### 4264. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65089-L65090` → after: `L65089-L65090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65089-L65090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65089-L65090) · [Before (L65089-L65090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65089-L65090)

```diff
-                 sF = cF.createArrowFunction(void 0, void 0, [], void 0, void 0, cF.createBlock([FF]));
-               AF = cF.createAssignment(IF, sF), FF = cF.createExpressionStatement(cF.createCallExpression(IF, void 0, []))
+                 as = Ms.createArrowFunction(void 0, void 0, [], void 0, void 0, Ms.createBlock([ss]));
+               Ys = Ms.createAssignment(qs, as), ss = Ms.createExpressionStatement(Ms.createCallExpression(qs, void 0, []))
```

#### 4265. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65095` → after: `L65095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65095) · [Before (L65095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65095)

```diff
-           if (sF || uF) {
+           if (as || bs) {
```

#### 4266. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65099` → after: `L65099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65099) · [Before (L65099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65099)

```diff
-             IF = ic(IF, KF), IF = ic(IF, AF), IF = ic(IF, sF), IF = ic(IF, uF);
+             qs = FM(qs, Ps), qs = FM(qs, Ys), qs = FM(qs, as), qs = FM(qs, bs);
```

#### 4267. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65130` → after: `L65130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65130) · [Before (L65130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65130)

```diff
-                     weakSetName: sF
+                     weakSetName: as
```

#### 4268. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65132` → after: `L65132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65132) · [Before (L65132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65132)

```diff
-                   JK.assert(sF, "weakSetName should be set in private identifier environment"), FF.push(cF.createExpressionStatement(function(FF, cF, IF) {
+                   tP.assert(as, "weakSetName should be set in private identifier environment"), ss.push(Ms.createExpressionStatement(function(ss, Ms, qs) {
```

#### 4269. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65134` → after: `L65134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65134) · [Before (L65134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65134)

```diff
-                   }(cF, KF, sF)))
+                   }(Ms, Ps, as)))
```

#### 4270. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65152` → after: `L65152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65152) · [Before (L65152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65152)

```diff
-               if (zF = cF.mergeLexicalEnvironment(zF, sF()), 0 === zF.length && !KF) return;
+               if (Os = Ms.mergeLexicalEnvironment(Os, as()), 0 === Os.length && !Ps) return;
```

#### 4271. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65159-L65160` → after: `L65159-L65160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65159-L65160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65159-L65160) · [Before (L65159-L65160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65159-L65160)

```diff
-         function Dc(FF, IF, KF, sF, AF, uF, iF) {
-           const bF = sF[AF],
+         function pM(ss, qs, Ps, as, Ys, bs, gs) {
+           const vs = as[Ys],
```

#### 4272. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65164` → after: `L65164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65164) · [Before (L65164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65164)

```diff
-             Dc(IF, oF.tryBlock.statements, 0, sF, AF + 1, uF, iF);
+             pM(qs, Fs.tryBlock.statements, 0, as, Ys + 1, bs, gs);
```

#### 4273. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65187-L65188` → after: `L65187-L65188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65187-L65188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65187-L65188) · [Before (L65187-L65188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65187-L65188)

```diff
-           const sF = cF.createExpressionStatement(KF);
-           qC(sF, FF), yC(sF, 3072 & XY(FF)), NC(sF, FF);
+           const as = Ms.createExpressionStatement(Ps);
+           Hp(as, ss), xp(as, 3072 & xB(ss)), hp(as, ss);
```

#### 4274. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65190` → after: `L65190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65190) · [Before (L65190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65190)

```diff
-           return ma(AF) ? (UC(sF, AF), dC(sF)) : UC(sF, yp(FF)), EC(KF, void 0), vC(KF, void 0), aR(AF) && yC(sF, 3072), sF
+           return yK(Ys) ? (Ap(as, Ys), Ip(as)) : Ap(as, TU(ss)), Vp(Ps, void 0), jp(Ps, void 0), nZ(Ys) && xp(as, 3072), as
```

#### 4275. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65194` → after: `L65194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65194) · [Before (L65194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65194)

```diff
-           var sF;
+           var as;
```

#### 4276. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65197` → after: `L65197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65197) · [Before (L65197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65197)

```diff
-               const sF = !GF;
+               const as = !Xs;
```

#### 4277. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65218` → after: `L65218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65218) · [Before (L65218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65218)

```diff
-               if (sF || ea(AF)) {
+               if (as || WK(Ys)) {
```

#### 4278. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65233` → after: `L65233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65233) · [Before (L65233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65233)

```diff
-           return uF && DR(IF) && (null == (sF = null == CF ? void 0 : CF.data) ? void 0 : sF.facts) && (qC(uF, IF), yC(uF, 4), UC(uF, OC(IF.name)), PF.set(To(IF), CF)), XF = AF, uF
+           return bs && SZ(qs) && (null == (as = null == Hs ? void 0 : Hs.data) ? void 0 : as.facts) && (Hp(bs, qs), xp(bs, 4), Ap(bs, lp(qs.name)), ks.set(nF(qs), Hs)), Ts = Ys, bs
```

#### 4279. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65264-L65265` → after: `L65264-L65265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65264-L65265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65264-L65265) · [Before (L65264-L65265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65264-L65265)

```diff
-         function Xc(FF, cF, IF, KF, sF, AF, uF) {
-           mG(FF) ? function(FF, cF, IF, KF, sF, AF) {
+         function lM(ss, Ms, qs, Ps, as, Ys, bs) {
+           AX(ss) ? function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4280. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65268` → after: `L65268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65268) · [Before (L65268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65268)

```diff
-               bF = sF ? JK.checkDefined(IF.classThis ?? IF.classConstructor, "classConstructor should be set in private identifier environment") : JK.checkDefined(KF.data.weakSetName, "weakSetName should be set in private identifier environment");
+               vs = as ? tP.checkDefined(qs.classThis ?? qs.classConstructor, "classConstructor should be set in private identifier environment") : tP.checkDefined(Ps.data.weakSetName, "weakSetName should be set in private identifier environment");
```

#### 4281. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65274` → after: `L65274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65274) · [Before (L65274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65274)

```diff
-               isStatic: sF,
+               isStatic: as,
```

#### 4282. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65277` → after: `L65277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65277) · [Before (L65277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65277)

```diff
-           }(0, cF, IF, KF, sF, AF) : ja(FF) ? yc(FF, cF, IF, KF, sF, AF, uF) : wa(FF) ? function(FF, cF, IF, KF, sF, AF) {
+           }(0, Ms, qs, Ps, as, Ys) : hK(ss) ? AM(ss, Ms, qs, Ps, as, Ys, bs) : uK(ss) ? function(ss, Ms, qs, Ps, as, Ys) {
```

#### 4283. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65279` → after: `L65279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65279) · [Before (L65279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65279)

```diff
-               iF = sF ? JK.checkDefined(IF.classThis ?? IF.classConstructor, "classConstructor should be set in private identifier environment") : JK.checkDefined(KF.data.weakSetName, "weakSetName should be set in private identifier environment");
+               gs = as ? tP.checkDefined(qs.classThis ?? qs.classConstructor, "classConstructor should be set in private identifier environment") : tP.checkDefined(Ps.data.weakSetName, "weakSetName should be set in private identifier environment");
```

#### 4284. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65284` → after: `L65284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65284) · [Before (L65284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65284)

```diff
-               isStatic: sF,
+               isStatic: as,
```

#### 4285. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65287` → after: `L65287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65287) · [Before (L65287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65287)

```diff
-           }(0, cF, IF, KF, sF, AF) : Wa(FF) ? function(FF, cF, IF, KF, sF, AF, uF) {
+           }(0, Ms, qs, Ps, as, Ys) : rK(ss) ? function(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 4286. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65289-L65290` → after: `L65289-L65290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65289-L65290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65289-L65290) · [Before (L65289-L65290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65289-L65290)

```diff
-               bF = sF ? JK.checkDefined(IF.classThis ?? IF.classConstructor, "classConstructor should be set in private identifier environment") : JK.checkDefined(KF.data.weakSetName, "weakSetName should be set in private identifier environment");
-             "a" !== (null == uF ? void 0 : uF.kind) || uF.isStatic !== sF || uF.getterName ? RZ(KF, cF, {
+               vs = as ? tP.checkDefined(qs.classThis ?? qs.classConstructor, "classConstructor should be set in private identifier environment") : tP.checkDefined(Ps.data.weakSetName, "weakSetName should be set in private identifier environment");
+             "a" !== (null == bs ? void 0 : bs.kind) || bs.isStatic !== as || bs.getterName ? Gh(Ps, Ms, {
```

#### 4287. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65295` → after: `L65295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65295) · [Before (L65295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65295)

```diff
-               isStatic: sF,
+               isStatic: as,
```

#### 4288. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65298` → after: `L65298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65298) · [Before (L65298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65298)

```diff
-           }(0, cF, IF, KF, sF, AF, uF) : va(FF) && function(FF, cF, IF, KF, sF, AF, uF) {
+           }(0, Ms, qs, Ps, as, Ys, bs) : jK(ss) && function(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 4289. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65300-L65301` → after: `L65300-L65301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65300-L65301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65300-L65301) · [Before (L65300-L65301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65300-L65301)

```diff
-               bF = sF ? JK.checkDefined(IF.classThis ?? IF.classConstructor, "classConstructor should be set in private identifier environment") : JK.checkDefined(KF.data.weakSetName, "weakSetName should be set in private identifier environment");
-             "a" !== (null == uF ? void 0 : uF.kind) || uF.isStatic !== sF || uF.setterName ? RZ(KF, cF, {
+               vs = as ? tP.checkDefined(qs.classThis ?? qs.classConstructor, "classConstructor should be set in private identifier environment") : tP.checkDefined(Ps.data.weakSetName, "weakSetName should be set in private identifier environment");
+             "a" !== (null == bs ? void 0 : bs.kind) || bs.isStatic !== as || bs.setterName ? Gh(Ps, Ms, {
```

#### 4290. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65306` → after: `L65306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65306) · [Before (L65306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65306)

```diff
-               isStatic: sF,
+               isStatic: as,
```

#### 4291. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65309` → after: `L65309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65309) · [Before (L65309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65309)

```diff
-           }(0, cF, IF, KF, sF, AF, uF)
+           }(0, Ms, qs, Ps, as, Ys, bs)
```

#### 4292. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65312` → after: `L65312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65312) · [Before (L65312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65312)

```diff
-         function yc(FF, IF, KF, sF, AF, uF, iF) {
+         function AM(ss, qs, Ps, as, Ys, bs, gs) {
```

#### 4293. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65314` → after: `L65314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65314) · [Before (L65314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65314)

```diff
-             RZ(sF, IF, {
+             Gh(as, qs, {
```

#### 4294. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65323` → after: `L65323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65323) · [Before (L65323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65323)

```diff
-             RZ(sF, IF, {
+             Gh(as, qs, {
```

#### 4295. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65334-L65335` → after: `L65334-L65335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65334-L65335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65334-L65335) · [Before (L65334-L65335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65334-L65335)

```diff
-             sF = Tc(),
-             AF = tZ(sF, cF),
+             as = LM(),
+             Ys = th(as, Ms),
```

#### 4296. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65340` → after: `L65340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65340) · [Before (L65340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65340)

```diff
-           IF(FF, cF, KF, sF, uF, iF, AF)
+           qs(ss, Ms, Ps, as, bs, gs, Ys)
```

#### 4297. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65343` → after: `L65343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65343) · [Before (L65343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65343)

```diff
-         function Hc(FF, IF, sF) {
+         function RM(ss, qs, as) {
```

#### 4298. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65350` → after: `L65350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65350) · [Before (L65350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65350)

```diff
-           } : "_", oF = "object" === typeof FF ? cF.getGeneratedNameForNode(FF, 24, uF, sF) : "string" === typeof FF ? cF.createUniqueName(FF, 16, uF, sF) : cF.createTempVariable(void 0, !0, uF, sF);
+           } : "_", Fs = "object" === typeof ss ? Ms.getGeneratedNameForNode(ss, 24, bs, as) : "string" === typeof ss ? Ms.createUniqueName(ss, 16, bs, as) : Ms.createTempVariable(void 0, !0, bs, as);
```

#### 4299. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65367` → after: `L65367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65367) · [Before (L65367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65367)

```diff
-             const sF = cF.getGeneratedNameForNode(IF),
+             const as = Ms.getGeneratedNameForNode(qs),
```

#### 4300. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65371` → after: `L65371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65371) · [Before (L65371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65371)

```diff
-             return (NB(IF) || jB(IF) || !KZ(IF.expression)) && (uF = cF.createTempVariable(KF, !0), dc().push(cF.createBinaryExpression(uF, 64, rn(IF.expression, OF, pk)))), cF.createAssignmentTargetWrapper(sF, Sc(AF, uF, sF, 64))
+             return (NJ(qs) || hJ(qs) || !qh(qs.expression)) && (bs = Ms.createTempVariable(Ps, !0), TM().push(Ms.createBinaryExpression(bs, 64, ze(qs.expression, Rs, td)))), Ms.createAssignmentTargetWrapper(as, GM(Ys, bs, as, 64))
```

#### 4301. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65377` → after: `L65377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65377) · [Before (L65377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65377)

```diff
-               facts: sF
+               facts: as
```

#### 4302. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65379` → after: `L65379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65379) · [Before (L65379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65379)

```diff
-             if (1 & sF) return qc(IF);
+             if (1 & as) return kM(qs);
```

#### 4303. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65381-L65382` → after: `L65381-L65382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65381-L65382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65381-L65382) · [Before (L65381-L65382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65381-L65382)

```diff
-               const sF = Tq(IF) ? rn(IF.argumentExpression, OF, pk) : Ma(IF.name) ? cF.createStringLiteralFromNode(IF.name) : void 0;
-               if (sF) {
+               const as = xn(qs) ? ze(qs.argumentExpression, Rs, td) : QK(qs.name) ? Ms.createStringLiteralFromNode(qs.name) : void 0;
+               if (as) {
```

#### 4304. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65384` → after: `L65384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65384) · [Before (L65384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65384)

```diff
-                 return cF.createAssignmentTargetWrapper(IF, cF.createReflectSetCall(KF, sF, IF, FF))
+                 return Ms.createAssignmentTargetWrapper(qs, Ms.createReflectSetCall(Ps, as, qs, ss))
```

#### 4305. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65452` → after: `L65452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65452) · [Before (L65452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65452)

```diff
-         } = FF, KF = FF.getEmitResolver(), sF = FF.getCompilerOptions(), AF = MM(sF), uF = NM(sF, "strictNullChecks");
+         } = ss, Ps = ss.getEmitResolver(), as = ss.getCompilerOptions(), Ys = UW(as), bs = hW(as, "strictNullChecks");
```

#### 4306. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65462` → after: `L65462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65462) · [Before (L65462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65462)

```diff
-           const sF = iF,
+           const as = gs,
```

#### 4307. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65466` → after: `L65466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65466) · [Before (L65466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65466)

```diff
-           return iF = sF, bF = AF, uF
+           return gs = as, vs = Ys, bs
```

#### 4308. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65490-L65491` → after: `L65490-L65491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65490-L65491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65490-L65491) · [Before (L65490-L65491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65490-L65491)

```diff
-           const KF = UG(FF) ? FR(FF) : PG(FF) && rY(FF.body) ? FF : void 0,
-             sF = [];
+           const Ps = TX(ss) ? MZ(ss) : pX(ss) && FB(ss.body) ? ss : void 0,
+             as = [];
```

#### 4309. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65505` → after: `L65505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65505) · [Before (L65505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65505)

```diff
-               0 === KF && Ma(cF.name) && "this" === cF.name.escapedText || (cF.dotDotDotToken ? sF.push(QF(zB(cF.type))) : sF.push(rF(cF, IF)))
+               0 === Ps && QK(Ms.name) && "this" === Ms.name.escapedText || (Ms.dotDotDotToken ? as.push(os(BJ(Ms.type))) : as.push(zs(Ms, qs)))
```

#### 4310. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65508` → after: `L65508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65508) · [Before (L65508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65508)

```diff
-           return cF.createArrayLiteralExpression(sF)
+           return Ms.createArrayLiteralExpression(as)
```

#### 4311. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65547-L65548` → after: `L65547-L65548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65547-L65548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65547-L65548) · [Before (L65547-L65548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65547-L65548)

```diff
-                 const sF = KF.getTypeReferenceSerializationKind(FF.typeName, bF ?? iF);
-                 switch (sF) {
+                 const as = Ps.getTypeReferenceSerializationKind(ss.typeName, vs ?? gs);
+                 switch (as) {
```

#### 4312. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65577` → after: `L65577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65577) · [Before (L65577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65577)

```diff
-                     return JK.assertNever(sF)
+                     return tP.assertNever(as)
```

#### 4313. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65644-L65645` → after: `L65644-L65645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65644-L65645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65644-L65645) · [Before (L65644-L65645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65644-L65645)

```diff
-           for (let sF of FF) {
-             if (sF = ES(sF), 146 === sF.kind) {
+           for (let as of ss) {
+             if (as = rD(as), 146 === as.kind) {
```

#### 4314. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65649` → after: `L65649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65649) · [Before (L65649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65649)

```diff
-             if (159 === sF.kind) {
+             if (159 === as.kind) {
```

#### 4315. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65653-L65655` → after: `L65653-L65655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65653-L65655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65653-L65655) · [Before (L65653-L65655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65653-L65655)

```diff
-             if (133 === sF.kind) return cF.createIdentifier("Object");
-             if (!uF && (fq(sF) && 106 === sF.literal.kind || 157 === sF.kind)) continue;
-             const FF = QF(sF);
+             if (133 === as.kind) return Ms.createIdentifier("Object");
+             if (!bs && (Wn(as) && 106 === as.literal.kind || 157 === as.kind)) continue;
+             const ss = os(as);
```

#### 4316. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65679-L65680` → after: `L65679-L65680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65679-L65680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65679-L65680) · [Before (L65679-L65680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65679-L65680)

```diff
-             sF = cF.createTempVariable(IF);
-           return cF.createLogicalAnd(cF.createLogicalAnd(KF.left, cF.createStrictInequality(cF.createAssignment(sF, KF.right), cF.createVoidZero())), cF.createPropertyAccessExpression(sF, FF.right))
+             as = Ms.createTempVariable(qs);
+           return Ms.createLogicalAnd(Ms.createLogicalAnd(Ps.left, Ms.createStrictInequality(Ms.createAssignment(as, Ps.right), Ms.createVoidZero())), Ms.createPropertyAccessExpression(as, ss.right))
```

#### 4317. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65707` → after: `L65707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65707) · [Before (L65707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65707)

```diff
-         } = FF, sF = FF.getEmitResolver(), AF = FF.getCompilerOptions(), uF = MM(AF), iF = FF.onSubstituteNode;
+         } = ss, as = ss.getEmitResolver(), Ys = ss.getCompilerOptions(), bs = UW(Ys), gs = ss.onSubstituteNode;
```

#### 4318. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65713-L65714` → after: `L65713-L65714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65713-L65714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65713-L65714) · [Before (L65713-L65714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65713-L65714)

```diff
-                 if (bF && sF.hasNodeCheckFlag(FF, 536870912)) {
-                   const IF = sF.getReferencedValueDeclaration(FF);
+                 if (vs && as.hasNodeCheckFlag(ss, 536870912)) {
+                   const qs = as.getReferencedValueDeclaration(ss);
```

#### 4319. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65752` → after: `L65752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65752) · [Before (L65752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65752)

```diff
-                       if (sF.hasNodeCheckFlag(IF, 262144)) {
+                       if (as.hasNodeCheckFlag(qs, 262144)) {
```

#### 4320. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65754-L65755` → after: `L65754-L65755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65754-L65755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65754-L65755) · [Before (L65754-L65755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65754-L65755)

```diff
-                         const sF = cF.createUniqueName(IF.name && !tG(IF.name) ? ho(IF.name) : "default");
-                         return bF[nn(IF)] = sF, KF(sF), sF
+                         const as = Ms.createUniqueName(qs.name && !JX(qs.name) ? lF(qs.name) : "default");
+                         return vs[Ce(qs)] = as, Ps(as), as
```

#### 4321. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65778` → after: `L65778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65778) · [Before (L65778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65778)

```diff
-                       const sF = function(FF) {
+                       const as = function(ss) {
```

#### 4322. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65780-L65781` → after: `L65780-L65781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65780-L65781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65780-L65781) · [Before (L65780-L65781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65780-L65781)

```diff
-                           sF = BF(KF);
-                         if (!sF) return;
+                           as = is(Ps);
+                         if (!as) return;
```

#### 4323. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65784` → after: `L65784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65784) · [Before (L65784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65784)

```diff
-                           oF = IF().createDecorateHelper(sF, iF),
+                           Fs = qs().createDecorateHelper(as, gs),
```

#### 4324. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65788` → after: `L65788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65788) · [Before (L65788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65788)

```diff
-                       sF && FF.push(qC(cF.createExpressionStatement(sF), KF))
+                       as && ss.push(Hp(Ms.createExpressionStatement(as), Ps))
```

#### 4325. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65799` → after: `L65799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65799) · [Before (L65799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65799)

```diff
-                     sF = Gn(FF.heritageClauses, rF, eT);
+                     as = Xe(ss.heritageClauses, zs, pk);
```

#### 4326. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65806` → after: `L65806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65806) · [Before (L65806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65806)

```diff
-                   const iF = cF.updateClassDeclaration(FF, KF, IF, void 0, sF, AF);
+                   const gs = Ms.updateClassDeclaration(ss, Ps, qs, void 0, as, Ys);
```

#### 4327. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65893-L65894` → after: `L65893-L65894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65893-L65894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65893-L65894) · [Before (L65893-L65894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65893-L65894)

```diff
-                 return sF = cF, cJ(!0, KF = IF, FF) && sF === eR(KF);
-                 var KF, sF
+                 return as = Ms, si(!0, Ps = qs, ss) && as === cZ(Ps);
+                 var Ps, as
```

#### 4328. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65898` → after: `L65898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65898) · [Before (L65898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65898)

```diff
-             for (const sF of IF) KF = ic(KF, SF(FF, sF));
+             for (const as of qs) Ps = FM(Ps, ts(ss, as));
```

#### 4329. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65904-L65905` → after: `L65904-L65905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65904-L65905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65904-L65905) · [Before (L65904-L65905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65904-L65905)

```diff
-           const sF = BF(JZ(KF, FF, !0));
-           if (!sF) return;
+           const as = is(Jh(Ps, ss, !0));
+           if (!as) return;
```

#### 4330. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65916` → after: `L65916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65916) · [Before (L65916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65916)

```diff
-             bF = IF().createDecorateHelper(sF, AF, uF, iF);
+             vs = qs().createDecorateHelper(as, Ys, bs, gs);
```

#### 4331. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65928-L65930` → after: `L65928-L65930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65928-L65930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65928-L65930) · [Before (L65928-L65930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65928-L65930)

```diff
-             for (const sF of FF) {
-               const FF = IF().createParamHelper(VF(sF), cF);
-               Iy(FF, sF.expression), XC(FF, 3072), KF.push(FF)
+             for (const as of ss) {
+               const ss = qs().createParamHelper(Gs(as), Ms);
+               PT(ss, as.expression), kp(ss, 3072), Ps.push(ss)
```

#### 4332. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65942` → after: `L65942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65942) · [Before (L65942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65942)

```diff
-           endLexicalEnvironment: sF,
+           endLexicalEnvironment: as,
```

#### 4333. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65977` → after: `L65977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65977) · [Before (L65977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65977)

```diff
-           JK.assert("class" === (null == iF ? void 0 : iF.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class' but got '${null==iF?void 0:iF.kind}' instead.`)), GF = iF.savedPendingExpressions, iF = iF.next, QF()
+           tP.assert("class" === (null == gs ? void 0 : gs.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class' but got '${null==gs?void 0:gs.kind}' instead.`)), Xs = gs.savedPendingExpressions, gs = gs.next, os()
```

#### 4334. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65982` → after: `L65982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65982) · [Before (L65982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65982)

```diff
-           JK.assert("class" === (null == iF ? void 0 : iF.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class' but got '${null==iF?void 0:iF.kind}' instead.`)), iF = {
+           tP.assert("class" === (null == gs ? void 0 : gs.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class' but got '${null==gs?void 0:gs.kind}' instead.`)), gs = {
```

#### 4335. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65990` → after: `L65990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65990) · [Before (L65990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65990)

```diff
-           JK.assert("class-element" === (null == iF ? void 0 : iF.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class-element' but got '${null==iF?void 0:iF.kind}' instead.`)), JK.assert("class" === (null == (FF = iF.next) ? void 0 : FF.kind), "Incorrec … [truncated]
+           tP.assert("class-element" === (null == gs ? void 0 : gs.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class-element' but got '${null==gs?void 0:gs.kind}' instead.`)), tP.assert("class" === (null == (ss = gs.next) ? void 0 : ss.kind), "Incorrec … [truncated]
```

#### 4336. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65992` → after: `L65992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65992) · [Before (L65992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65992)

```diff
-             return `Expected top.next.kind to be 'class' but got '${null==(FF=iF.next)?void 0:FF.kind}' instead.`
+             return `Expected top.next.kind to be 'class' but got '${null==(ss=gs.next)?void 0:ss.kind}' instead.`
```

#### 4337. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L65997` → after: `L65997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR65997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L65997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L65997) · [Before (L65997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L65997)

```diff
-           JK.assert("class-element" === (null == iF ? void 0 : iF.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class-element' but got '${null==iF?void 0:iF.kind}' instead.`)), iF = {
+           tP.assert("class-element" === (null == gs ? void 0 : gs.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'class-element' but got '${null==gs?void 0:gs.kind}' instead.`)), gs = {
```

#### 4338. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66004` → after: `L66004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66004) · [Before (L66004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66004)

```diff
-           JK.assert("name" === (null == iF ? void 0 : iF.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'name' but got '${null==iF?void 0:iF.kind}' instead.`)), iF = iF.next, QF()
+           tP.assert("name" === (null == gs ? void 0 : gs.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'name' but got '${null==gs?void 0:gs.kind}' instead.`)), gs = gs.next, os()
```

#### 4339. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66018-L66019` → after: `L66018-L66019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66018-L66019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66018-L66019) · [Before (L66018-L66019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66018-L66019)

```diff
-                     sF = To(IF, UG) ?? IF,
-                     AF = sF.name ? cF.createStringLiteralFromNode(sF.name) : cF.createStringLiteral("default"),
+                     as = nF(qs, TX) ?? qs,
+                     Ys = as.name ? Ms.createStringLiteralFromNode(as.name) : Ms.createStringLiteral("default"),
```

#### 4340. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66025-L66027` → after: `L66025-L66027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66025-L66027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66025-L66027) · [Before (L66025-L66027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66025-L66027)

```diff
-                       const sF = cF.createVariableDeclaration(cF.getLocalName(IF), void 0, void 0, FF);
-                       qC(sF, IF);
-                       const AF = cF.createVariableDeclarationList([sF], 1),
+                       const as = Ms.createVariableDeclaration(Ms.getLocalName(qs), void 0, void 0, ss);
+                       Hp(as, qs);
+                       const Ys = Ms.createVariableDeclarationList([as], 1),
```

#### 4341. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66033-L66034` → after: `L66033-L66034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66033-L66034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66033-L66034) · [Before (L66033-L66034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66033-L66034)

```diff
-                       const sF = cF.createExportDefault(FF);
-                       qC(sF, IF), NC(sF, jC(IF)), UC(sF, Xp(IF)), KF.push(sF)
+                       const as = Ms.createExportDefault(ss);
+                       Hp(as, qs), hp(as, ep(qs)), Ap(as, LU(qs)), Ps.push(as)
```

#### 4342. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66039-L66040` → after: `L66039-L66040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66039-L66040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66039-L66040) · [Before (L66039-L66040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66039-L66040)

```diff
-                       sF = uF ? FF => Da(FF) ? void 0 : pF(FF) : pF,
-                       AF = Gn(IF.modifiers, sF, CG),
+                       as = bs ? ss => EK(ss) ? void 0 : Qs(ss) : Qs,
+                       Ys = Xe(qs.modifiers, as, WX),
```

#### 4343. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66056-L66057` → after: `L66056-L66057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66056-L66057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66056-L66057) · [Before (L66056-L66057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66056-L66057)

```diff
-                   const sF = Gn(IF.members, fF, OG);
-                   return zF(), cF.updateClassDeclaration(IF, FF, IF.name, void 0, KF, sF)
+                   const as = Xe(qs.members, Ws, LX);
+                   return Os(), Ms.updateClassDeclaration(qs, ss, qs.name, void 0, Ps, as)
```

#### 4344. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66069-L66070` → after: `L66069-L66070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66069-L66070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66069-L66070) · [Before (L66069-L66070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66069-L66070)

```diff
-                   const sF = Gn(FF.members, fF, OG);
-                   return zF(), cF.updateClassExpression(FF, IF, FF.name, void 0, KF, sF)
+                   const as = Xe(ss.members, Ws, LX);
+                   return Os(), Ms.updateClassExpression(ss, qs, ss.name, void 0, Ps, as)
```

#### 4345. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66116-L66118` → after: `L66116-L66118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66116-L66118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66116-L66118) · [Before (L66116-L66118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66116-L66118)

```diff
-                 const KF = IF ? MF : tF,
-                   sF = rn(FF.expression, KF, pk);
-                 return cF.updatePartiallyEmittedExpression(FF, sF)
+                 const Ps = qs ? Es : Zs,
+                   as = ze(ss.expression, Ps, td);
+                 return Ms.updatePartiallyEmittedExpression(ss, as)
```

#### 4346. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66125-L66126` → after: `L66125-L66126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66125-L66126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66125-L66126) · [Before (L66125-L66126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66125-L66126)

```diff
-                     sF = cF.createFunctionCallCall(FF, oF, KF);
-                   return qC(sF, IF), Iy(sF, IF), sF
+                     as = Ms.createFunctionCallCall(ss, Fs, Ps);
+                   return Hp(as, qs), PT(as, qs), as
```

#### 4347. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66136-L66137` → after: `L66136-L66137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66136-L66137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66136-L66137) · [Before (L66136-L66137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66136-L66137)

```diff
-                   const sF = rn(IF.template, tF, zk);
-                   return cF.updateTaggedTemplateExpression(IF, KF, void 0, sF)
+                   const as = ze(qs.template, Zs, Xd);
+                   return Ms.updateTaggedTemplateExpression(qs, Ps, void 0, as)
```

#### 4348. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66176` → after: `L66176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66176) · [Before (L66176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66176)

```diff
-               return JK.assert("other" === (null == iF ? void 0 : iF.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'other' but got '${null==iF?void 0:iF.kind}' instead.`)), iF.depth > 0 ? (JK.assert(!GF), iF.depth--) : (GF = iF.savedPendingExpressions, i … [truncated]
+               return tP.assert("other" === (null == gs ? void 0 : gs.kind), "Incorrect value for top.kind.", (() => `Expected top.kind to be 'other' but got '${null==gs?void 0:gs.kind}' instead.`)), gs.depth > 0 ? (tP.assert(!Xs), gs.depth--) : (Xs = gs.savedPendingExpressions, g … [truncated]
```

#### 4349. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66198` → after: `L66198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66198) · [Before (L66198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66198)

```diff
-                 let sF;
+                 let as;
```

#### 4350. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66205` → after: `L66205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66205) · [Before (L66205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66205)

```diff
-                     uF.length > 0 ? qF(KF, FF.body.statements, AF, uF, 0, IF) : (rc(KF, IF), rc(KF, Gn(FF.body.statements, tF, jk))), sF = cF.createBlock(KF, !0), qC(sF, FF.body), Iy(sF, FF.body)
+                     bs.length > 0 ? Is(Ps, ss.body.statements, Ys, bs, 0, qs) : (dM(Ps, qs), dM(Ps, Xe(ss.body.statements, Zs, Cd))), as = Ms.createBlock(Ps, !0), Hp(as, ss.body), PT(as, ss.body)
```

#### 4351. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66208` → after: `L66208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66208) · [Before (L66208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66208)

```diff
-                 return sF ?? (sF = rn(FF.body, tF, kP)), JF(), cF.updateConstructorDeclaration(FF, IF, KF, sF)
+                 return as ?? (as = ze(ss.body, Zs, BI)), Ds(), Ms.updateConstructorDeclaration(ss, qs, Ps, as)
```

#### 4352. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66216` → after: `L66216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66216) · [Before (L66216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66216)

```diff
-                   descriptorName: sF
+                   descriptorName: as
```

#### 4353. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66218-L66220` → after: `L66218-L66220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66218-L66220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66218-L66220) · [Before (L66218-L66220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66218-L66220)

```diff
-                 if (sF) return JF(), PF(function(FF, IF, KF) {
-                   return FF = Gn(FF, (FF => Pa(FF) ? FF : void 0), CG), cF.createGetAccessorDeclaration(FF, IF, [], void 0, cF.createBlock([cF.createReturnStatement(cF.createPropertyAccessExpression(KF, cF.createIdentifier("value")))]))
-                 }(IF, KF, sF), FF);
+                 if (as) return Ds(), ks(function(ss, qs, Ps) {
+                   return ss = Xe(ss, (ss => nK(ss) ? ss : void 0), WX), Ms.createGetAccessorDeclaration(ss, qs, [], void 0, Ms.createBlock([Ms.createReturnStatement(Ms.createPropertyAccessExpression(Ps, Ms.createIdentifier("value")))]))
+                 }(qs, Ps, as), ss);
```

#### 4354. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66222` → after: `L66222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66222) · [Before (L66222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66222)

```diff
-                   const sF = Gn(FF.parameters, tF, ma),
+                   const as = Xe(ss.parameters, Zs, yK),
```

#### 4355. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66224` → after: `L66224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66224) · [Before (L66224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66224)

```diff
-                   return JF(), PF(cF.updateMethodDeclaration(FF, IF, FF.asteriskToken, KF, void 0, void 0, sF, void 0, AF), FF)
+                   return Ds(), ks(Ms.updateMethodDeclaration(ss, qs, ss.asteriskToken, Ps, void 0, void 0, as, void 0, Ys), ss)
```

#### 4356. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66233` → after: `L66233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66233) · [Before (L66233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66233)

```diff
-                   descriptorName: sF
+                   descriptorName: as
```

#### 4357. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66235` → after: `L66235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66235) · [Before (L66235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66235)

```diff
-                 if (sF) return JF(), PF(uc(IF, KF, sF), FF);
+                 if (as) return Ds(), ks(vM(qs, Ps, as), ss);
```

#### 4358. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66237` → after: `L66237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66237) · [Before (L66237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66237)

```diff
-                   const sF = Gn(FF.parameters, tF, ma),
+                   const as = Xe(ss.parameters, Zs, yK),
```

#### 4359. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66239` → after: `L66239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66239) · [Before (L66239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66239)

```diff
-                   return JF(), PF(cF.updateGetAccessorDeclaration(FF, IF, KF, sF, void 0, AF), FF)
+                   return Ds(), ks(Ms.updateGetAccessorDeclaration(ss, qs, Ps, as, void 0, Ys), ss)
```

#### 4360. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66248` → after: `L66248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66248) · [Before (L66248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66248)

```diff
-                   descriptorName: sF
+                   descriptorName: as
```

#### 4361. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66250` → after: `L66250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66250) · [Before (L66250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66250)

```diff
-                 if (sF) return JF(), PF(bc(IF, KF, sF), FF);
+                 if (as) return Ds(), ks(zM(qs, Ps, as), ss);
```

#### 4362. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66252` → after: `L66252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66252) · [Before (L66252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66252)

```diff
-                   const sF = Gn(FF.parameters, tF, ma),
+                   const as = Xe(ss.parameters, Zs, yK),
```

#### 4363. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66254` → after: `L66254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66254) · [Before (L66254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66254)

```diff
-                   return JF(), PF(cF.updateSetAccessorDeclaration(FF, IF, KF, sF, AF), FF)
+                   return Ds(), ks(Ms.updateSetAccessorDeclaration(ss, qs, Ps, as, Ys), ss)
```

#### 4364. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66268` → after: `L66268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66268) · [Before (L66268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66268)

```diff
-                 } = TF(uF, bF, aR(uF) ? Ac : void 0);
+                 } = xs(bs, vs, nZ(bs) ? gM : void 0);
```

#### 4365. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66273` → after: `L66273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66273) · [Before (L66273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66273)

```diff
-                 const zF = sF();
+                 const Os = as();
```

#### 4366. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66280` → after: `L66280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66280) · [Before (L66280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66280)

```diff
-                   let sF = KF,
+                   let as = Ps,
```

#### 4367. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66284` → after: `L66284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66284) · [Before (L66284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66284)

```diff
-                     if (FF) sF = cF.updateComputedPropertyName(KF, rn(KF.expression, tF, pk)), bF = cF.updateComputedPropertyName(KF, FF.left);
+                     if (ss) as = Ms.updateComputedPropertyName(Ps, ze(Ps.expression, Zs, td)), vs = Ms.updateComputedPropertyName(Ps, ss.left);
```

#### 4368. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66290` → after: `L66290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66290) · [Before (L66290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66290)

```diff
-                       UC(uF, KF.expression), sF = cF.updateComputedPropertyName(KF, uF), bF = cF.updateComputedPropertyName(KF, FF)
+                       Ap(bs, Ps.expression), as = Ms.updateComputedPropertyName(Ps, bs), vs = Ms.updateComputedPropertyName(Ps, ss)
```

#### 4369. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66293` → after: `L66293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66293) · [Before (L66293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66293)

```diff
-                   const oF = Gn(iF, (FF => 129 !== FF.kind ? FF : void 0), CG),
+                   const Fs = Xe(gs, (ss => 129 !== ss.kind ? ss : void 0), WX),
```

#### 4370. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66296` → after: `L66296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66296) · [Before (L66296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66296)

```diff
-                   const GF = uc(oF, sF, kF);
+                   const Xs = vM(Fs, as, ds);
```

#### 4371. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66343` → after: `L66343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66343) · [Before (L66343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66343)

```diff
-           return cF.createUniqueName(`${function(FF){let cF=FF.name&&Ma(FF.name)&&!tG(FF.name)?ho(FF.name):FF.name&&ea(FF.name)&&!tG(FF.name)?ho(FF.name).slice(1):FF.name&&ia(FF.name)&&yb(FF.name.text,99)?FF.name.text:UG(FF)?"class":"member";return iQ(FF)&&(cF=`get_${cF}`),uQ(FF) … [truncated]
+           return Ms.createUniqueName(`${function(ss){let Ms=ss.name&&QK(ss.name)&&!JX(ss.name)?lF(ss.name):ss.name&&WK(ss.name)&&!JX(ss.name)?lF(ss.name).slice(1):ss.name&&bK(ss.name)&&xv(ss.name.text,99)?ss.name.text:TX(ss)?"class":"member";return ao(ss)&&(Ms=`get_${Ms}`),Po(ss) … [truncated]
```

#### 4372. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66355` → after: `L66355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66355) · [Before (L66355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66355)

```diff
-               let sF, AF, uF, iF, bF, oF = !1,
+               let as, Ys, bs, gs, vs, Fs = !1,
```

#### 4373. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66371-L66373` → after: `L66371-L66373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66371-L66373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66371-L66373) · [Before (L66371-L66373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66371-L66373)

```diff
-                     if (!sF) {
-                       sF = cF.createUniqueName("_instanceExtraInitializers", 48);
-                       const KF = IF().createRunInitializersHelper(cF.createThis(), sF);
+                     if (!as) {
+                       as = Ms.createUniqueName("_instanceExtraInitializers", 48);
+                       const Ps = qs().createRunInitializersHelper(Ms.createThis(), as);
```

#### 4374. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66376-L66377` → after: `L66376-L66377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66376-L66377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66376-L66377) · [Before (L66376-L66377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66376-L66377)

```diff
-                     sF ?? (sF = cF.createUniqueName("_instanceExtraInitializers", 48))
-                   } if (Ea(kF) ? hZ(kF) || (oF = !0) : ja(kF) && (DR(kF) ? oF || (oF = !!kF.initializer || PR(kF)) : rF || (rF = !Kz(kF))), (fG(kF) || mG(kF)) && DR(kF) && (GF = !0), AF && sF && oF && rF && GF) break
+                     as ?? (as = Ms.createUniqueName("_instanceExtraInitializers", 48))
+                   } if (VK(ds) ? Rh(ds) || (Fs = !0) : hK(ds) && (SZ(ds) ? Fs || (Fs = !!ds.initializer || kZ(ds)) : zs || (zs = !qO(ds))), (tX(ds) || AX(ds)) && SZ(ds) && (Xs = !0), Ys && as && Fs && zs && Xs) break
```

#### 4375. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66383` → after: `L66383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66383) · [Before (L66383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66383)

```diff
-                 instanceMethodExtraInitializersName: sF,
+                 instanceMethodExtraInitializersName: as,
```

#### 4376. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66405-L66406` → after: `L66405-L66406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66405-L66406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66405-L66406) · [Before (L66405-L66406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66405-L66406)

```diff
-               sF = cF.updateHeritageClause(VF, [KF]);
-             BF = cF.createNodeArray([sF])
+               as = Ms.updateHeritageClause(Gs, [Ps]);
+             is = Ms.createNodeArray([as])
```

#### 4377. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66414` → after: `L66414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66414) · [Before (L66414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66414)

```diff
-           if (eF = Gn(eF, (FF => ga(FF) ? FF : fF(FF)), OG), eF = Gn(eF, (FF => ga(FF) ? fF(FF) : FF), OG), GF) {
+           if (cs = Xe(cs, (ss => wK(ss) ? ss : Ws(ss)), LX), cs = Xe(cs, (ss => wK(ss) ? Ws(ss) : ss), LX), Xs) {
```

#### 4378. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66417-L66418` → after: `L66417-L66418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66417-L66418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66417-L66418) · [Before (L66417-L66418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66417-L66418)

```diff
-               KF = rn(KF, (function KF(sF) {
-                 return 16384 & sF.transformFlags ? 110 === sF.kind ? (IF || (IF = cF.createUniqueName("_outerThis", 16), bF.unshift(DF(IF, cF.createThis()))), IF) : tn(sF, KF, FF) : sF
+               Ps = ze(Ps, (function Ps(as) {
+                 return 16384 & as.transformFlags ? 110 === as.kind ? (qs || (qs = Ms.createUniqueName("_outerThis", 16), vs.unshift(Ss(qs, Ms.createThis()))), qs) : Ge(as, Ps, ss) : as
```

#### 4379. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66435-L66436` → after: `L66435-L66436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66435-L66436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66435-L66436) · [Before (L66435-L66436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66435-L66436)

```diff
-               const sF = cF.createBlock(KF, !0);
-               QF = cF.createConstructorDeclaration(void 0, [], sF)
+               const as = Ms.createBlock(Ps, !0);
+               os = Ms.createConstructorDeclaration(void 0, [], as)
```

#### 4380. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66447` → after: `L66447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66447) · [Before (L66447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66447)

```diff
-               sF = cF.createAssignment(iF.classDescriptorName, KF),
+               as = Ms.createAssignment(gs.classDescriptorName, Ps),
```

#### 4381. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66449` → after: `L66449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66449) · [Before (L66449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66449)

```diff
-               rF = IF().createESDecorateHelper(cF.createNull(), sF, iF.classDecoratorsName, {
+               zs = qs().createESDecorateHelper(Ms.createNull(), as, gs.classDecoratorsName, {
```

#### 4382. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66490` → after: `L66490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66490) · [Before (L66490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66490)

```diff
-           const aF = sF();
+           const ns = as();
```

#### 4383. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66517-L66518` → after: `L66517-L66518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66517-L66518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66517-L66518) · [Before (L66517-L66518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66517-L66518)

```diff
-         function qF(FF, IF, KF, sF, AF, uF) {
-           const iF = sF[AF],
+         function Is(ss, qs, Ps, as, Ys, bs) {
+           const gs = as[Ys],
```

#### 4384. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66522` → after: `L66522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66522) · [Before (L66522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66522)

```diff
-             qF(IF, bF.tryBlock.statements, 0, sF, AF + 1, uF);
+             Is(qs, vs.tryBlock.statements, 0, as, Ys + 1, bs);
```

#### 4385. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66532` → after: `L66532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66532) · [Before (L66532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66532)

```diff
-         function TF(FF, KF, sF) {
+         function xs(ss, Ps, as) {
```

#### 4386. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66589-L66590` → after: `L66589-L66590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66589-L66590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66589-L66590) · [Before (L66589-L66590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66589-L66590)

```diff
-                 const sF = IF().createPropKeyHelper(rn(FF.expression, tF, pk)),
-                   uF = cF.createAssignment(KF, sF),
+                 const as = qs().createPropKeyHelper(ze(ss.expression, Zs, td)),
+                   bs = Ms.createAssignment(Ps, as),
```

#### 4387. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66615` → after: `L66615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66615) · [Before (L66615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66615)

```diff
-               JK.assertIsDefined(AF), fG(FF) && sF && (uF = sF(FF, Gn(YF, (FF => uI(FF, Ca)), CG)), RF.memberDescriptorName = kF = eF(FF, "descriptor"), uF = cF.createAssignment(kF, uF));
+               tP.assertIsDefined(Ys), tX(ss) && as && (bs = as(ss, Xe(Bs, (ss => vq(ss, SK)), WX)), Us.memberDescriptorName = ds = cs(ss, "descriptor"), bs = Ms.createAssignment(ds, bs));
```

#### 4388. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66621` → after: `L66621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66621) · [Before (L66621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66621)

```diff
-               bF = RF.memberInitializersName ?? (RF.memberInitializersName = eF(FF, "initializers")), oF = RF.memberExtraInitializersName ?? (RF.memberExtraInitializersName = eF(FF, "extraInitializers")), eR(FF) && (rF = KF.classThis), fG(FF) && aR(FF) && sF && (AF = sF(FF, void  … [truncated]
+               vs = Us.memberInitializersName ?? (Us.memberInitializersName = cs(ss, "initializers")), Fs = Us.memberExtraInitializersName ?? (Us.memberExtraInitializersName = cs(ss, "extraInitializers")), cZ(ss) && (zs = Ps.classThis), tX(ss) && nZ(ss) && as && (Ys = as(ss, void  … [truncated]
```

#### 4389. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66658` → after: `L66658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66658) · [Before (L66658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66658)

```diff
-                 let sF = rn(IF.right, tF, pk);
+                 let as = ze(qs.right, Zs, td);
```

#### 4390. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66663` → after: `L66663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66663) · [Before (L66663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66663)

```diff
-                   qC(uF, IF.left), Iy(uF, IF.left), sF = cF.createBinaryExpression(uF, uZ(IF.operatorToken.kind), sF), Iy(sF, IF)
+                   Hp(bs, qs.left), PT(bs, qs.left), as = Ms.createBinaryExpression(bs, Yh(qs.operatorToken.kind), as), PT(as, qs)
```

#### 4391. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66666` → after: `L66666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66666) · [Before (L66666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66666)

```diff
-                 return uF && (sF = cF.createAssignment(uF, sF), Iy(uF, IF)), sF = cF.createReflectSetCall(rF, FF, sF, oF), qC(sF, IF), Iy(sF, IF), uF && (sF = cF.createComma(sF, uF), Iy(sF, IF)), sF
+                 return bs && (as = Ms.createAssignment(bs, as), PT(bs, qs)), as = Ms.createReflectSetCall(zs, ss, as, Fs), Hp(as, qs), PT(as, qs), bs && (as = Ms.createComma(as, bs), PT(as, qs)), as
```

#### 4392. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66672-L66673` → after: `L66672-L66673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66672-L66673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66672-L66673) · [Before (L66672-L66673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66672-L66673)

```diff
-               sF = rn(IF.right, KF ? MF : tF, pk);
-             return cF.updateBinaryExpression(IF, FF, IF.operatorToken, sF)
+               as = ze(qs.right, Ps ? Es : Zs, td);
+             return Ms.updateBinaryExpression(qs, ss, qs.operatorToken, as)
```

#### 4393. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66682-L66685` → after: `L66682-L66685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66682-L66685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66682-L66685) · [Before (L66682-L66685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66682-L66685)

```diff
-               let sF = Tq(FF) ? rn(FF.argumentExpression, tF, pk) : Ma(FF.name) ? cF.createStringLiteralFromNode(FF.name) : void 0;
-               if (sF) {
-                 let FF = sF;
-                 sZ(sF) || (FF = cF.createTempVariable(AF), sF = cF.createAssignment(FF, sF));
+               let as = xn(ss) ? ze(ss.argumentExpression, Zs, td) : QK(ss.name) ? Ms.createStringLiteralFromNode(ss.name) : void 0;
+               if (as) {
+                 let ss = as;
+                 Ph(as) || (ss = Ms.createTempVariable(Ys), as = Ms.createAssignment(ss, as));
```

#### 4394. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66689` → after: `L66689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66689) · [Before (L66689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66689)

```diff
-                 return uF = nd(cF, IF, uF, AF, iF), uF = cF.createReflectSetCall(rF, sF, uF, oF), qC(uF, IF), Iy(uF, IF), iF && (uF = cF.createComma(uF, iF), Iy(uF, IF)), uF
+                 return bs = hx(Ms, qs, bs, Ys, gs), bs = Ms.createReflectSetCall(zs, as, bs, Fs), Hp(bs, qs), PT(bs, qs), gs && (bs = Ms.createComma(bs, gs), PT(bs, qs)), bs
```

#### 4395. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66716-L66717` → after: `L66716-L66717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66716-L66717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66716-L66717) · [Before (L66716-L66717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66716-L66717)

```diff
-                 sF = cF.createAssignmentTargetWrapper(KF, cF.createReflectSetCall(rF, FF, KF, oF));
-               return qC(sF, IF), Iy(sF, IF), sF
+                 as = Ms.createAssignmentTargetWrapper(Ps, Ms.createReflectSetCall(zs, ss, Ps, Fs));
+               return Hp(as, qs), PT(as, qs), as
```

#### 4396. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66727-L66728` → after: `L66727-L66728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66727-L66728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66727-L66728) · [Before (L66727-L66728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66727-L66728)

```diff
-               sF = rn(IF.right, tF, pk);
-             return cF.updateBinaryExpression(IF, KF, IF.operatorToken, sF)
+               as = ze(qs.right, Zs, td);
+             return Ms.updateBinaryExpression(qs, Ps, qs.operatorToken, as)
```

#### 4397. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66777-L66779` → after: `L66777-L66779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66777-L66779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66777-L66779) · [Before (L66777-L66779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66777-L66779)

```diff
-           const KF = IF ? MF : tF,
-             sF = rn(FF.expression, KF, pk);
-           return cF.updateParenthesizedExpression(FF, sF)
+           const Ps = qs ? Es : Zs,
+             as = ze(ss.expression, Ps, td);
+           return Ms.updateParenthesizedExpression(ss, as)
```

#### 4398. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66815-L66816` → after: `L66815-L66816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66815-L66816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66815-L66816) · [Before (L66815-L66816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66815-L66816)

```diff
-         function cc(FF, KF, sF, AF, uF, iF, bF) {
-           const oF = cF.createFunctionExpression(sF, AF, void 0, void 0, iF, void 0, bF ?? cF.createBlock([]));
+         function PM(ss, Ps, as, Ys, bs, gs, vs) {
+           const Fs = Ms.createFunctionExpression(as, Ys, void 0, void 0, gs, void 0, vs ?? Ms.createBlock([]));
```

#### 4399. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66818` → after: `L66818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66818) · [Before (L66818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66818)

```diff
-           const rF = "get" === uF || "set" === uF ? uF : void 0,
+           const zs = "get" === bs || "set" === bs ? bs : void 0,
```

#### 4400. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66842` → after: `L66842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66842) · [Before (L66842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66842)

```diff
-           return FF = Gn(FF, (FF => Pa(FF) ? FF : void 0), CG), cF.createGetAccessorDeclaration(FF, IF, [], void 0, cF.createBlock([cF.createReturnStatement(cF.createFunctionCallCall(cF.createPropertyAccessExpression(KF, cF.createIdentifier("get")), cF.createThis(), []))]))
+           return ss = Xe(ss, (ss => nK(ss) ? ss : void 0), WX), Ms.createGetAccessorDeclaration(ss, qs, [], void 0, Ms.createBlock([Ms.createReturnStatement(Ms.createFunctionCallCall(Ms.createPropertyAccessExpression(Ps, Ms.createIdentifier("get")), Ms.createThis(), []))]))
```

#### 4401. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66846` → after: `L66846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66846) · [Before (L66846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66846)

```diff
-           return FF = Gn(FF, (FF => Pa(FF) ? FF : void 0), CG), cF.createSetAccessorDeclaration(FF, IF, [cF.createParameterDeclaration(void 0, void 0, "value")], cF.createBlock([cF.createReturnStatement(cF.createFunctionCallCall(cF.createPropertyAccessExpression(KF, cF.createIden … [truncated]
+           return ss = Xe(ss, (ss => nK(ss) ? ss : void 0), WX), Ms.createSetAccessorDeclaration(ss, qs, [Ms.createParameterDeclaration(void 0, void 0, "value")], Ms.createBlock([Ms.createReturnStatement(Ms.createFunctionCallCall(Ms.createPropertyAccessExpression(Ps, Ms.createIden … [truncated]
```

#### 4402. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66859` → after: `L66859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66859) · [Before (L66859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66859)

```diff
-           endLexicalEnvironment: sF,
+           endLexicalEnvironment: as,
```

#### 4403. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66875-L66876` → after: `L66875-L66876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66875-L66876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66875-L66876) · [Before (L66875-L66876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66875-L66876)

```diff
-               const sF = zF;
-               return zF = KF, SF(FF, cF, IF), void(zF = sF)
+               const as = Os;
+               return Os = Ps, ts(ss, Ms, qs), void(Os = as)
```

#### 4404. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66911` → after: `L66911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR66911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L66911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L66911) · [Before (L66911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L66911)

```diff
-           JF = cF ? JF | FF : JF & ~FF
+           Ds = Ms ? Ds | ss : Ds & ~ss
```

#### 4405. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67019-L67020` → after: `L67019-L67020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67019-L67020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67019-L67020) · [Before (L67019-L67020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67019-L67020)

```diff
-                   const sF = tn(cF, DF, FF);
-                   return oF = IF, sF
+                   const as = Ge(Ms, Ss, ss);
+                   return Fs = qs, as
```

#### 4406. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67045-L67046` → after: `L67045-L67046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67045-L67046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67045-L67046) · [Before (L67045-L67046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67045-L67046)

```diff
-           const sF = cF.updateConstructorDeclaration(IF, Gn(IF.modifiers, eF, CG), zn(IF.parameters, eF, FF), hF(IF));
-           return QF = KF, sF
+           const as = Ms.updateConstructorDeclaration(qs, Xe(qs.modifiers, cs, WX), Oe(qs.parameters, cs, ss), Cs(qs));
+           return os = Ps, as
```

#### 4407. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67051` → after: `L67051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67051) · [Before (L67051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67051)

```diff
-           const sF = eV(IF),
+           const as = St(qs),
```

#### 4408. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67054` → after: `L67054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67054) · [Before (L67054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67054)

```diff
-           const uF = cF.updateMethodDeclaration(IF, Gn(IF.modifiers, eF, jG), IF.asteriskToken, IF.name, void 0, void 0, KF = 2 & sF ? nF(IF) : zn(IF.parameters, eF, FF), void 0, 2 & sF ? ZF(IF, KF) : hF(IF));
+           const bs = Ms.updateMethodDeclaration(qs, Xe(qs.modifiers, cs, yX), qs.asteriskToken, qs.name, void 0, void 0, Ps = 2 & as ? hs(qs) : Oe(qs.parameters, cs, ss), void 0, 2 & as ? Ns(qs, Ps) : Cs(qs));
```

#### 4409. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67061-L67062` → after: `L67061-L67062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67061-L67062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67061-L67062) · [Before (L67061-L67062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67061-L67062)

```diff
-           const sF = cF.updateGetAccessorDeclaration(IF, Gn(IF.modifiers, eF, jG), IF.name, zn(IF.parameters, eF, FF), void 0, hF(IF));
-           return QF = KF, sF
+           const as = Ms.updateGetAccessorDeclaration(qs, Xe(qs.modifiers, cs, yX), qs.name, Oe(qs.parameters, cs, ss), void 0, Cs(qs));
+           return os = Ps, as
```

#### 4410. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67068-L67069` → after: `L67068-L67069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67068-L67069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67068-L67069) · [Before (L67068-L67069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67068-L67069)

```diff
-           const sF = cF.updateSetAccessorDeclaration(IF, Gn(IF.modifiers, eF, jG), IF.name, zn(IF.parameters, eF, FF), hF(IF));
-           return QF = KF, sF
+           const as = Ms.updateSetAccessorDeclaration(qs, Xe(qs.modifiers, cs, yX), qs.name, Oe(qs.parameters, cs, ss), Cs(qs));
+           return os = Ps, as
```

#### 4411. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67074` → after: `L67074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67074) · [Before (L67074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67074)

```diff
-           const sF = QF;
+           const as = os;
```

#### 4412. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67078` → after: `L67078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67078) · [Before (L67078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67078)

```diff
-           return QF = sF, uF
+           return os = as, bs
```

#### 4413. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67083` → after: `L67083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67083) · [Before (L67083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67083)

```diff
-           const sF = QF;
+           const as = os;
```

#### 4414. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67087` → after: `L67087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67087) · [Before (L67087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67087)

```diff
-           return QF = sF, uF
+           return os = as, bs
```

#### 4415. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67092-L67093` → after: `L67092-L67093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67092-L67093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67092-L67093) · [Before (L67092-L67093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67092-L67093)

```diff
-           const sF = eV(IF);
-           return cF.updateArrowFunction(IF, Gn(IF.modifiers, eF, CG), void 0, KF = 2 & sF ? nF(IF) : zn(IF.parameters, eF, FF), void 0, IF.equalsGreaterThanToken, 2 & sF ? ZF(IF, KF) : Jn(IF.body, eF, FF))
+           const as = St(qs);
+           return Ms.updateArrowFunction(qs, Xe(qs.modifiers, cs, WX), void 0, Ps = 2 & as ? hs(qs) : Oe(qs.parameters, cs, ss), void 0, qs.equalsGreaterThanToken, 2 & as ? Ns(qs, Ps) : ie(qs.body, cs, ss))
```

#### 4416. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67144` → after: `L67144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67144) · [Before (L67144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67144)

```diff
-             sF = GF;
+             as = Xs;
```

#### 4417. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67157` → after: `L67157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67157) · [Before (L67157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67157)

```diff
-           return rF = KF, GF = sF, AF
+           return zs = Ps, Xs = as, Ys
```

#### 4418. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67178-L67179` → after: `L67178-L67179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67178-L67179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67178-L67179) · [Before (L67178-L67179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67178-L67179)

```diff
-             const sF = cF.createParameterDeclaration(void 0, void 0, cF.getGeneratedNameForNode(FF.name, 8));
-             KF.push(sF)
+             const as = Ms.createParameterDeclaration(void 0, void 0, Ms.getGeneratedNameForNode(ss.name, 8));
+             Ps.push(as)
```

#### 4419. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67181-L67182` → after: `L67181-L67182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67181-L67182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67181-L67182) · [Before (L67181-L67182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67181-L67182)

```diff
-           const sF = cF.createNodeArray(KF);
-           return Iy(sF, IF.parameters), sF
+           const as = Ms.createNodeArray(Ps);
+           return PT(as, qs.parameters), as
```

#### 4420. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L67208-L67210` → after: `L67208-L67210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR67208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L67208-L67210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/651.js#L67208-L67210) · [Before (L67208-L67210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/651.js#L67208-L67210)

```diff
-                   sF = iF[IF];
-                 if (JK.assertNode(sF.name, Ma), KF.initializer || KF.dotDotDotToken) {
-                   JK.assert(IF === iF.length - 1), FF.push(cF.createSpreadElement(sF.name));
+                   as = gs[qs];
+                 if (tP.assertNode(as.name, QK), Ps.initializer || Ps.dotDotDotToken) {
+                   tP.assert(qs === gs.length - 1), ss.push(Ms.createSpreadElement(as.name));
```
