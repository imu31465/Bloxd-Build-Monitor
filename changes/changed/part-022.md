# Changed — Bundle Modifications Report (Part 022 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `22 / 93` (**305** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L57-L61` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L31-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L31-L38) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L57-L61)

```diff
-       let fZ = null;
-       return QZ => {
-         var aZ;
-         return fZ ??= (0, IZ.D)(ZZ, 14759), null !== (aZ = fZ[QZ]) && void 0 !== aZ ? aZ : 0
-       }
+       let {
+         close: ek,
+         children: Ck
+       } = kk;
+       return (0, Ak.createPortal)((0, Rk.jsx)(yk.d, {
+         close: ek,
+         body: Ck
+       }), (0, Uk.d)())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L64-L71` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L41-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L41-L71) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L64-L71)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       const aZ = KZ(ZZ);
-       let sZ = null,
-         GZ = [];
-       return ZZ => {
-         const pZ = aZ(ZZ);
-         if (0 !== pZ) return null === sZ && (sZ = fZ.split(IZ.t), GZ = new Array(sZ.length)), GZ[pZ - 1] ??= QZ(sZ[pZ - 1])
-       }
+     function pk(kk) {
+       let {
+         title: ek,
+         close: Ck,
+         onContinue: Xk
+       } = kk;
+       const {
+         t: Tk
+       } = (0, Sk.D)(), [wk, ik] = (0, dk.useState)(!1);
+       return (0, Rk.jsx)(lk, {
+         close: Ck,
+         children: (0, Rk.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Rk.jsx)(ck.c, {
+             children: ek
+           }), (0, Rk.jsxs)("label", {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L75` → after: `L84-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L84-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L84-L121) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L75)

```diff
-       return ZZ
+       let {
+         card: ek,
+         to: Ck,
+         from: Xk,
+         message: Tk
+       } = kk;
+       const {
+         t: wk
+       } = (0, Sk.D)();
+       return (0, Rk.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Rk.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Ck && (0, Rk.jsx)("div", {
+           children: wk("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L79` → after: `L125-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L125-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L125-L187) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L79)

```diff
-       return ZZ === IZ.c ? null : (0, IZ.H)(ZZ)
+       var ek;
+       let {
+         cards: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, Sk.D)(), [Tk, wk] = (0, dk.useState)(Ck[0].code), [ik, Gk] = (0, dk.useState)(""), [Vk, Yk] = (0, dk.useState)(""), [uk, Kk] = (0, dk.useState)(""), Qk = null !== (ek = Ck.find((kk => kk.code === Tk))) && void 0 !== ek ? ek : Ck[0];
+       (0, bk.e)(jk, !0);
+       const Jk = kk => `${Xk("giftCard:codeGems",{gems:kk.gems.toLocaleString()})} \xb7 ${(0,nk.g)(kk.code)}`,
+         xk = {
+           card: Qk,
+           to: ik,
+           from: Vk,
+           message: uk
+         };
+       return (0, Rk.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L81-L85` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L189-L197) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L81-L85)

```diff
-     const zZ = vZ("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       hZ = vZ("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($&TM%$b(#-$b … [truncated]
-       oZ = new Map,
-       nZ = new Map;
-     let JZ = -1;
+     var hk = Ck(39952),
+       Dk = Ck(39944),
+       Ek = Ck(1522),
+       sk = Ck(1420);
+     const Ik = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       tk = [3e3, 6e3, 12e3, 24e3];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L87-L90` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L199-L205) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L87-L90)

```diff
-     function cZ(ZZ, fZ, QZ) {
-       JZ !== (0, gZ.h)() && (JZ = (0, gZ.h)(), oZ.clear(), nZ.clear());
-       let aZ = ZZ.get(fZ);
-       return void 0 === aZ && (aZ = QZ(), void 0 !== aZ && ZZ.set(fZ, aZ)), aZ
+     function Wk(kk, ek) {
+       const Ck = ek.filter((ek => void 0 !== ek.intentId && kk.includes(ek.intentId))),
+         Xk = new Set(Ck.map((kk => kk.intentId)));
+       return {
+         bought: Ck,
+         unlisted: kk.filter((kk => !Xk.has(kk)))
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L108-L112` → after: `L209-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L209-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L209-L233) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L108-L112)

```diff
-       const fZ = zZ(ZZ);
-       return null !== fZ ? fZ : cZ(oZ, ZZ, (() => {
-         const fZ = (0, gZ.g)(ZZ);
-         return void 0 === fZ ? void 0 : (0, IZ.K)(fZ)
-       }))
+       let {
+         card: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Sk.D)(), Xk = ek.gems.toLocaleString();
+       return (0, Rk.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Rk.jsx)("span", {
+           className: "SmallTextBold",
+           children: Ck("giftCard:codeGems", {
+             gems: Xk
+           })
+         }), "active" === ek.status ? (0, Rk.jsx)(fk.c, {
+           text: (0, nk.g)(ek.code)
+         }) : (0, Rk.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L116-L117` → after: `L237-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L237-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L237-L330) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L116-L117)

```diff
-       const fZ = hZ(ZZ);
-       return null !== fZ ? fZ : cZ(nZ, ZZ, (() => {
+       let {
+         intentIds: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Sk.D)(), [Xk, Tk] = (0, dk.useState)(null), [wk, ik] = (0, dk.useState)(!1), [Gk, Vk] = (0, dk.useState)(!0), [Yk, uk] = (0, dk.useState)(0), [Kk, Qk] = (0, dk.useState)(ek);
+       Kk !== ek && (Qk(ek), uk(0)), (0, dk.useEffect)((() => {
+         let kk, Ck = !1;
+         Vk(!0);
+         const Xk = ek => {
+           Vk(!1);
+           const Ck = tk[Yk];
+           ek || void 0 === Ck || (kk = setTimeout((() => {
+             uk(Yk + 1)
+           }), Ck))
+         };
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L119-L120` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L332-L342) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L119-L120)

```diff
-         return null !== (fZ = (0, IZ.J)(UZ(ZZ))) && void 0 !== fZ ? fZ : void 0
-       }))
+         await sk.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: ek
+         } = await (0, ke.getBillingClient)().getOfferings(Ok.c);
+         return {
+           packages: new Map((null !== (kk = null === ek || void 0 === ek ? void 0 : ek.packages) && void 0 !== kk ? kk : []).filter(Fk.i).map((kk => [kk.productId, kk]))),
+           waiverRequired: (0, Dk.j)(null === ek || void 0 === ek ? void 0 : ek.hostDetails)
+         }
+       }().catch((kk => {
+         throw Se = null, kk
+       })), Se
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L123-L124` → after: `L345-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L345-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L345-L356) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L123-L124)

```diff
-     function VZ(ZZ) {
-       return bZ(ZZ)
+     function Te(kk, ek, Ck, Xk) {
+       var Sk;
+       return {
+         definition: kk,
+         tier: null !== (Sk = Xe.get(kk.sku)) && void 0 !== Sk ? Sk : 0,
+         bonusPercent: (0, Nk.b)({
+           usdPrice: kk.usdPrice,
+           amount: kk.gems
+         }, Xk),
+         package: ek,
+         price: Ck
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L127-L128` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L366-L368) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L127-L128)

```diff
-     function DZ(ZZ) {
-       return AZ(ZZ)
+     function Ve(kk, ek) {
+       const Ck = Ge[kk];
+       return (Math.floor(ek / Ck) + 1) * Ck
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L132` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L379-L385) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L132)

```diff
-       return WZ(ZZ)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: kk
+         }
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L135-L136` → after: `L388-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L388-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L388-L503) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L135-L136)

```diff
-     function OZ(ZZ) {
-       return SZ(ZZ)
+     function ce() {
+       const kk = (0, ue.e)(),
+         [ek, Ck] = (0, dk.useState)(null),
+         [Xk, Sk] = (0, dk.useState)([]),
+         [Tk, wk] = (0, dk.useState)((() => Pe)),
+         [ik] = (0, dk.useState)((() => new Ye.e(ke.getBillingClient, ke.addPurchaseRecordOrTimerListener))),
+         Gk = (0, dk.useRef)(new Set),
+         Vk = (0, dk.useRef)(!1);
+ 
+       function Yk(kk) {
+         Sk((ek => ek.includes(kk) ? ek : [...ek, kk]))
+       }(0, dk.useEffect)((() => {
+         Vk.current = !0;
+         const kk = ik.listen(),
+           ek = Gk.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L140` → after: `L507-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L507-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L507-L511) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L140)

```diff
-       return LZ(ZZ)
+       const ek = Math.max(1, kk);
+       return {
+         "--gift-card-columns": ek,
+         "--gift-card-phone-columns": 4 === ek ? 2 : ek
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L143-L144` → after: `L514-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L514-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L514-L623) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L143-L144)

```diff
-     function TZ(ZZ) {
-       return eZ(ZZ)
+     function ye() {
+       const {
+         t: kk
+       } = (0, Sk.D)(), {
+         onSale: ek,
+         cards: Ck,
+         waiverRequired: Xk
+       } = function() {
+         var kk, ek, Ck;
+         const Xk = null !== (kk = (0, Bk.g)().hidden) && void 0 !== kk && kk,
+           [Sk, Tk] = (0, dk.useState)(null),
+           [wk, ik] = (0, dk.useState)(!0),
+           [Gk, Vk] = (0, dk.useState)(0);
+         (0, dk.useEffect)((() => {
+           let kk, ek = !1;
+           return oe().then((kk => {
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L147-L148` → after: `L629-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L629-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L629-L654) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L147-L148)

```diff
-     function RZ(ZZ) {
-       return MZ(ZZ)
+     function pe() {
+       const {
+         t: kk
+       } = (0, Sk.D)(), [ek, Ck] = (0, dk.useState)(!1);
+       return (0, Rk.jsxs)(Rk.Fragment, {
+         children: [(0, Rk.jsx)(Re.d, {
+           onClick: () => {
+             Ck(!0)
+           },
+           children: kk("giftCard:termsTitle")
+         }), ek && (0, Rk.jsx)(lk, {
+           close: () => {
+             Ck(!1)
+           },
+           children: (0, Rk.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L151-L152` → after: `L659-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L659-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L659-L743) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L151-L152)

```diff
-     function mZ(ZZ) {
-       return 0 !== dZ(ZZ)
+     function Ze() {
+       const {
+         t: kk
+       } = (0, Sk.D)();
+       return (0, Ue.l)() ? (0, Rk.jsxs)(ik.f, {
+         children: [(0, Rk.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Rk.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Rk.jsx)("h1", {
+               className: "FullyFancyText",
+               children: kk("giftCard:heading")
+             }), (0, Rk.jsx)("p", {
+               className: "SmallTextBold",
+               children: kk("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L155-L156` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L746-L752) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L155-L156)

```diff
-     function lZ(ZZ) {
-       return EZ(ZZ)
+     function ae() {
+       const {
+         t: kk
+       } = (0, Sk.D)();
+       return null === (0, Tk.h)() ? null : (0, Rk.jsx)("li", {
+         children: kk("giftCard:what3")
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L160` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L773) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L160)

```diff
-       return 0 !== XZ(ZZ)
+       return Gk.get(kk)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L164-L167` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L786-L789) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L164-L167)

```diff
-       const fZ = tZ(ZZ);
-       if (void 0 === fZ || fZ.startsWith(IZ.q)) return null === fZ || void 0 === fZ ? void 0 : fZ.slice(IZ.q.length);
-       const QZ = (0, gZ.g)(ZZ);
-       return void 0 === QZ ? void 0 : `${QZ}${IZ.t}${fZ}`
+       return new Date(kk).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L171-L172` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L793-L796) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L171-L172)

```diff
-       var fZ;
-       return null !== (fZ = iZ(ZZ)) && void 0 !== fZ ? fZ : CZ
+       const ek = new Date(kk);
+       return ek.toDateString() === (new Date).toDateString() ? ek.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Sk(kk)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L176-L182` → after: `L799-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L799-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L799-L819) · [Before (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L176-L182)

```diff
-     function Zf() {
-       if (null === BZ) {
-         const ZZ = [],
-           fZ = new IZ.w(sZ);
-         let QZ = 0;
-         for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.push(QZ);
-         BZ = Object.freeze(ZZ)
+     function wk(kk, ek) {
+       switch (ek.reason) {
+         case "notYetRedeemable":
+           return kk("giftCardRedeem:notYetRedeemable", {
+             time: Sk(ek.redeemableAt)
+           });
+         case "verifyHuman":
+           return kk("accountRecovery:verifyHuman");
+         case "tooFast":
+           return kk(Xk.g);
+         case "rateLimited":
+         case "dailyLimit":
+           return kk(`giftCardRedeem:${ek.reason}`, {
+             time: Tk(ek.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L189-L203` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L824) · [Before (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L189-L203)

```diff
-       const fZ = Zf(),
-         QZ = function() {
-           if (null === ff) {
-             const ZZ = new Map,
-               fZ = new IZ.w(GZ);
-             let QZ = 0;
-             for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.set(QZ, ZZ.size);
-             ff = ZZ
-           }
-           return ff
-         }();
-       return ZZ.some((ZZ => QZ.has(fZ[ZZ]))) ? ZZ.sort(((ZZ, aZ) => {
-         var sZ, GZ;
-         return (null !== (sZ = QZ.get(fZ[ZZ])) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = QZ.get(fZ[aZ])) && void 0 !== GZ ? GZ : 0)
-       })) : ZZ
+       return "invalid" === kk.reason || "notYetRedeemable" === kk.reason
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L207-L212` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L834-L843) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L207-L212)

```diff
-       return HZ(ZZ)
-     }
- 
-     function sf(ZZ, fZ) {
-       var QZ;
-       return 0 !== ((null !== (QZ = PZ(ZZ)) && void 0 !== QZ ? QZ : 0) & fZ)
+       let {
+         title: ek
+       } = kk;
+       return (0, Xk.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, Xk.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: ek
+         })
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L216` → after: `L857-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L857-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L857-L884) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L216)

```diff
-       return sf(ZZ, IZ.b.OnlyInSearch)
+       let {
+         text: ek,
+         shareLabel: Ck
+       } = kk;
+       const {
+         t: Gk
+       } = (0, Sk.D)(), [Vk, Yk] = (0, Tk.k)(), dk = void 0 !== Ck && (0, Tk.e)();
+       return (0, ik.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, ik.jsx)("div", {
+           className: "CopyTextRowText",
+           children: ek
+         }), (0, ik.jsx)(wk.d, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             dk ? (0, Tk.g)(ek, {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L219-L220` → after: `L893-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L893-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L893-L900) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L219-L220)

```diff
-     function pf(ZZ) {
-       return sf(ZZ, IZ.b.OnlyInCategory)
+     function Sk(kk, ek) {
+       (0, Xk.useLayoutEffect)((() => {
+         if (!ek) return;
+         const Ck = document.documentElement.classList;
+         return Ck.add(kk), () => {
+           Ck.remove(kk)
+         }
+       }), [kk, ek])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L224` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L916) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L224)

```diff
-       return sf(ZZ, IZ.b.DevOnly)
+       return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L226-L228` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L918-L919) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L226-L228)

```diff
- 
-     function rf(ZZ) {
-       return !sf(ZZ, IZ.b.HiddenByDefault) && void 0
+     const ik = {
+       cancellationWaiver: "1"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L231-L234` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L932-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L932-L937) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L231-L234)

```diff
-     function Nf(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       const GZ = null !== (sZ = PZ(ZZ)) && void 0 !== sZ ? sZ : 0;
-       return 0 !== (GZ & IZ.b.DisabledInPublicLobbies) && fZ || 0 !== (GZ & IZ.b.DisabledInProduction) && !0 || !QZ || !aZ && 0 !== (GZ & IZ.b.DevOnly)
+     function wk(kk) {
+       const ek = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ek.length !== Sk) return null;
+       for (const Ck of ek)
+         if (!Xk.includes(Ck)) return null;
+       return ek
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L238-L252` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L940-L943) · [Before (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L238-L252)

```diff
-     function If() {
-       if (null === gf) {
-         const ZZ = yZ.split(IZ.t),
-           fZ = new Map,
-           QZ = new IZ.w(pZ);
-         let aZ = 0,
-           sZ = 0;
-         for (; !QZ.done;) {
-           aZ += (0, IZ.M)(QZ.next());
-           const GZ = QZ.next();
-           fZ.set(aZ, Object.freeze(ZZ.slice(sZ, sZ + GZ))), sZ += GZ
-         }
-         gf = fZ
-       }
-       return gf
+     function ik(kk) {
+       const ek = [];
+       for (let Ck = 0; Ck < kk.length; Ck += Tk) ek.push(kk.slice(Ck, Ck + Tk));
+       return ek.join("-")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L254` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L945-L946) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L254)

```diff
-   }
+   },
+   43431: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   42100: (ZZ, fZ, QZ) => {
+   40018: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L16` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L8) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L16)

```diff
-       b: () => bZ,
-       c: () => AZ,
-       g: () => SZ
-     });
-     var aZ = QZ(42087),
-       sZ = QZ(6883),
-       GZ = QZ(42102),
-       pZ = QZ(6890);
-     const yZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(43), QZ.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       e: () => Tk,
+       h: () => Sk,
+       l: () => Xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L18-L20` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L10) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L18-L20)

```diff
-     var rZ = QZ(1149),
-       NZ = QZ(116);
-     const gZ = 3e4,
+     const Xk = 64,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L22-L38` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L12-L24) · [Before (L22-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L22-L38)

```diff
-     let CZ = null,
-       KZ = !1,
-       vZ = 0;
-     const uZ = new Map;
-     const qZ = !1;
- 
-     function zZ() {
-       return !KZ && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, NZ.isWebKit)()
-     }
- 
-     function hZ(ZZ) {
-       var fZ;
-       KZ || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ZZ}`), KZ = !0, null === (fZ = CZ) || void 0 === fZ || fZ.then((ZZ => {
-         ZZ.terminate()
-       }), (() => {})), CZ = null;
-       for (const QZ of uZ.values()) QZ("failed");
- ... (1 more removed lines; see GitHub link above)
+     class Tk {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(kk, ek) {
+         const Ck = kk - this.timedTotal >>> 0,
+           Tk = ek - this.usTotal >>> 0,
+           wk = this.primed;
+         return this.timedTotal = kk, this.usTotal = ek, this.primed = !0, !(!wk || Ck > Xk || Tk > Ck * Sk) && (this.timed = Ck, this.us = Tk, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L42-L77` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L58) · [Before (L42-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L42-L77)

```diff
-       return CZ ??= (async () => {
-         const ZZ = await async function() {
-           return await yZ.ready(), yZ.start()
-         }(), fZ = new Promise(((fZ, QZ) => {
-           ZZ.onmessage = QZ => {
-             var aZ;
-             let {
-               data: sZ
-             } = QZ;
-             "started" !== sZ.type ? "failed" !== sZ.type ? (null === (aZ = uZ.get(sZ.id)) || void 0 === aZ || aZ(sZ.url), uZ.delete(sZ.id)) : hZ(`failed a picture (${sZ.message})`) : fZ(ZZ)
-           }, ZZ.onerror = ZZ => {
-             ZZ.preventDefault();
-             const fZ = ZZ.message || "its script did not load or run";
-             hZ(`stopped (${fZ})`), QZ(new Error(fZ))
-           }
-         }));
- ... (20 more removed lines; see GitHub link above)
+       return null !== uk && !(0, Tk.isMobile)()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L79-L188` → after: `L60-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L60-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L60-L90) · [Before (L79-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L79-L188)

```diff
- 
-     function bZ(ZZ) {
-       const fZ = Math.min(ZZ.width, Math.round(ZZ.height * sZ.h));
-       return {
-         canvas: ZZ,
-         x: Math.round((ZZ.width - fZ) / 2),
-         width: fZ,
-         y: 0,
-         height: ZZ.height
-       }
-     }
- 
-     function AZ(ZZ, fZ, QZ, sZ) {
-       let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ.d;
-       return new Promise((aZ => {
-         let yZ = !1;
- ... (94 more removed lines; see GitHub link above)
+     var Qk = Ck(6631),
+       Jk = Ck(6644),
+       Pk = Ck(34);
+     class xk {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(kk, ek, Ck) {
+         this.windows += ek, this.fpsSum += kk * ek, this.minFps = Math.min(this.minFps, kk), this.masked ||= Ck.masked, Ck.masked || (this.clean += ek, this.cleanFpsSum += kk * ek, this.cleanMinFps = Math.min(this.cleanMinFps, kk)), this.held += Ck.held, this.mainMs += Ck.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+       slowestFps() {
+         return this.clean > 0 ? this.cleanMinFps : this.minFps
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L190-L200` → after: `L92-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L92-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L92-L117) · [Before (L190-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L190-L200)

```diff
- 
-     function WZ(ZZ) {
-       let {
-         width: fZ,
-         height: QZ
-       } = ZZ;
-       if (fZ <= 0 || QZ <= 0) return null;
-       const aZ = Math.min(1, nZ / QZ);
-       return {
-         width: Math.max(1, Math.round(fZ * aZ)),
-         height: Math.max(1, Math.round(QZ * aZ))
+     const {
+       windows: ck,
+       target: Ak,
+       stepDown: yk,
+       stepUp: Uk,
+       noGain: Rk,
+       probe: lk,
+       gpuBoundStep: pk
+     } = Vk.c, nk = 1e3 / 60 * 1.08, fk = 1e3 / 55, Zk = 1e3 / 45, ak = 1e3 / 30 * .92, qk = 1e3 / 30 * 1.08;
+     class bk {
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
+       }
+       frame(kk, ek) {
+         const Ck = kk - this.lastMs;
+         this.lastMs = kk;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L204-L206` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L121) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L204-L206)

```diff
-     function SZ(ZZ) {
-       const fZ = WZ(ZZ);
-       if (null === fZ) return null;
+     function rk(kk, ek, Ck) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L208-L244` → after: `L123-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L123-L128) · [Before (L208-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L208-L244)

```diff
-         canvas: QZ,
-         x: aZ,
-         width: sZ,
-         y: pZ,
-         height: yZ
-       } = ZZ, rZ = document.createElement("canvas");
-       rZ.width = fZ.width, rZ.height = fZ.height;
-       const NZ = rZ.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return NZ ? (NZ.drawImage(QZ, aZ, pZ, sZ, yZ, 0, 0, rZ.width, rZ.height), (0, GZ.d)(NZ.getImageData(0, 0, rZ.width, rZ.height).data) ? rZ.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   42102: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       for (let fZ = 3; fZ < ZZ.length; fZ += 4)
- ... (21 more removed lines; see GitHub link above)
+         fast: Xk,
+         masked: Sk,
+         longFrame: Tk,
+         paced: wk
+       } = kk;
+       return !Tk && (Xk && !wk || ek) ? Sk && !Ck ? "hold" : "rise" : Sk ? kk.dropping ? "break" : "hold" : (Tk ? Xk || ek : Xk && !Ck) ? "hold" : "break"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L248-L250` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L140) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L248-L250)

```diff
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
+       return ek > 0 ? Math.round(kk / ek * 1e3) / 1e3 : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L253-L256` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L143-L161) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L253-L256)

```diff
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
+       constructor(kk, ek) {
+         let {
+           lowest: Ck,
+           startStep: Xk = 0,
+           noGain: Sk = null,
+           storesNoGain: Tk = !0,
+           upWait: wk = null,
+           probeShare: ik = 0,
+           fpsCap: Gk = null,
+           gpuBoundRung: Vk = null,
+           gpuBoundOnly: Yk = !1,
+           causeStep: dk = null,
+           refresh: uk = new bk
+         } = ek;
+         this.hooks = kk, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
+           kind: "watch"
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L258-L260` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L163-L164) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L258-L260)

```diff
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
+       currentStep() {
+         return this.step
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L262-L267` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L166-L167) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L262-L267)

```diff
-       resize(ZZ, fZ) {
-         var QZ;
-         this.size = {
-           width: ZZ,
-           height: fZ
-         }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
+       hold() {
+         this.held = !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L269-L271` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L169-L170) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L269-L271)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       lastTarget() {
+         return this.lastTargetFps
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L283` → after: `L172-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L172-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L172-L251) · [Before (L273-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L273-L283)

```diff
-     }
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
-           }
-         }))
+       wantsCause() {
+         return this.causeStep >= 0 || this.gpuBoundRung >= 0
+       }
+       gpuFrames(kk, ek) {
+         this.windowGpuTimed += kk, this.windowGpuUs += ek
+       }
+       mainWork(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.wantsCause() && (ek ? this.ownMainMs += kk : this.pendingMainMs += kk)
+       }
+       frame(kk, ek, Ck) {
+         let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(kk, Ck && !Xk), !Ck) return void this.leave(kk);
+         const Sk = kk - this.lastFrameMs,
+           Tk = this.resizeStall(kk);
+         if (Sk > 2e3 && !Tk && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = kk, this.quietUntilMs = Math.max(this.quietUntilMs, kk + Lk), this.graceUntilMs = kk + Lk, this.windowStartMs = -1, void(this.slowStartMs = -1);
+ ... (64 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L285-L286` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L253-L254) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L285-L286)

```diff
-       get dev() {
-         return this.opened.dev
+       leave(kk) {
+         this.wasMeasuring && (this.wasMeasuring = !1, this.left(kk))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L288` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L256-L259) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L288)

```diff
-       isReady() {
+       hitch(kk) {
+         this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, kk + jk)
+       }
+       left(kk) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L290` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L261-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L261-L265) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L290)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
+         const Xk = this.phase;
+         "watch" !== Xk.kind && (this.phase = {
+           kind: "watch"
+         }, "recheck" === Xk.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, kk + Ek)), "down" !== Xk.kind && "confirm" !== Xk.kind || this.unjudgedDown(Xk.from, kk), this.setStep(Xk.from, 0, kk, "left"), "up" === Xk.kind && (this.climbed = Xk.fromClimbed)), null ===  … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L292-L294` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L267-L271) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L292-L294)

```diff
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
+       unjudgedDown(kk, ek) {
+         this.downUntilMs[kk] = ek + Ek, this.noGainFps[kk] = 0, 0 === kk && null !== this.noGain && (this.noGain = {
+           ...this.noGain,
+           untilMs: Math.min(this.noGain.untilMs, ek + Ek)
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L296-L298` → after: `L273-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L273-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L273-L288) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L296-L298)

```diff
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
+       decide(kk, ek, Ck, Xk) {
+         var Sk, Tk, wk, ik;
+         const {
+           dropping: Gk,
+           masked: Vk
+         } = Ck;
+         128 === this.windows.length && this.windows.shift();
+         const Yk = {
+           atMs: Xk,
+           step: this.step,
+           fps: Math.round(10 * kk) / 10,
+           windows: ek,
+           masked: Vk,
+           dropping: Gk
+         };
+         this.windows.push(Yk), null === (Sk = (Tk = this.hooks).window) || void 0 === Sk || Sk.call(Tk, Yk), this.decideFrom(kk, ek, Ck, Xk), null === (wk = (ik = this.hooks).decided) || void 0 === wk || wk.call(ik)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L302` → after: `L290-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L290-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L290-L354) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L300-L302)

```diff
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
+       decideFrom(kk, ek, Ck, Xk) {
+         const {
+           dropping: Sk,
+           masked: Tk
+         } = Ck, wk = this.phase;
+         switch (wk.kind) {
+           case "watch": {
+             if (this.held) return;
+             Tk || 1 !== ek || (this.baseFps[this.baseNext] = kk, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const wk = !Sk && this.keptAfterDip(this.step) && kk >= this.keptFps[this.step] * Uk.recoverGain;
+             return void this.watch(kk, ek, rk(Ck, wk, !1), Ck, Xk)
+           }
+           case "down": {
+             const Sk = wk.judged;
+             if (Sk.add(kk, ek, Ck), Sk.windows < yk.judgeWindows) return;
+             const Tk = Sk.fps(),
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L304-L306` → after: `L356-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L356-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L356-L393) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L304-L306)

```diff
-       setArmour(ZZ) {
-         var fZ;
-         this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
+       watch(kk, ek, Ck, Xk, Sk) {
+         const {
+           dropping: Tk,
+           masked: wk
+         } = Xk, ik = this.climbed;
+         if (null !== ik && !Tk && !wk && ++ik.heldWindows >= Uk.heldWindows && (this.climbed = null, this.record(Sk, kk, "held"), this.hooks.held(this.step)), Tk ? this.dropRun.add(kk, ek, Xk) : this.dropRun.reset(), "hold" !== Ck && (this.cleanRun = "rise" === Ck ? this.cleanRun … [truncated]
+         const Gk = null !== this.climbed ? Uk : yk,
+           Vk = this.dropRun;
+         if (Vk.windows >= (Vk.masked ? Gk.maskedWindows : Gk.dropWindows)) {
+           const ek = Vk.fps(),
+             Ck = Vk.clean >= yk.dropWindows && ek < this.noGainFps[this.step] * Rk.heavierShare,
+             Xk = Vk.cause(ek);
+           this.dropRun.reset();
+           const Tk = this.climbed;
+           if (this.step !== this.causeStep || null !== Tk || this.slowReported || (this.slowReported = !0, this.hooks.slow(Xk)), null !== Tk) this.failUp(this.step, Tk.from, kk, Sk), this.climbed = Tk.below;
+           else if (this.step < this.lowest && (Ck || this.waitOver(Sk))) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L308-L310` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L395-L400) · [Before (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L308-L310)

```diff
-       showScene(ZZ) {
-         var fZ;
-         this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
+       rungBlock(kk) {
+         let {
+           mainShare: ek,
+           gpuBusy: Ck
+         } = kk;
+         return null !== ek && ek >= pk.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Ck ? "gpu_unread" : Ck < pk.gpuBusyShare ? "gpu_light" : null : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L312-L314` → after: `L402-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L402-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L402-L416) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L312-L314)

```diff
-       setParked(ZZ) {
-         var fZ;
-         this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
+       tryUp(kk, ek, Ck) {
+         const Xk = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: Xk,
+           probe: "probe" === Ck,
+           cleanJudged: 0,
+           cleanFpsSum: 0
+         }, this.setStep(this.step - 1, kk, ek, Ck)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L316-L318` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L418-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L418-L439) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L316-L318)

```diff
-       setStill(ZZ) {
-         var fZ;
-         this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
+       judgeRung(kk, ek, Ck, Xk) {
+         const Sk = {
+           gain: Ik(ek, kk.fromFps),
+           afterGain: null,
+           ...kk.cause
+         };
+         if (!this.gpuBoundBarMet(ek, kk.fromFps)) return void this.noGainFrom(kk, this.rungNoGainFps(ek, kk.fromFps), Xk, Sk);
+         const {
+           from: Tk,
+           fromFps: wk,
+           early: ik
+         } = kk;
+         this.watchAt(this.step), this.phase = {
+           kind: "confirm",
+           from: Tk,
+           fromFps: wk,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L322` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L441-L442) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L320-L322)

```diff
-       setOrbit(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
+       rungNoGainFps(kk, ek) {
+         return Math.min(kk, ek * yk.keepGain)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L324-L326` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L444-L445) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L324-L326)

```diff
-       resetCamera() {
-         var ZZ;
-         null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
+       judgingRungTrial(kk, ek, Ck, Xk, Sk, Tk) {
+         return Ck === Dk ? (this.spoilRungTrial(kk, ek, Tk), !1) : (kk.judged.add(ek, Ck, Xk), !(kk.judged.windows < Sk) && (0 !== kk.judged.clean || (this.spoilRungTrial(kk, ek, Tk), !1)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L328-L330` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L447-L448) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L328-L330)

```diff
-       setZoom(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
+       spoilRungTrial(kk, ek, Ck) {
+         "confirm" === kk.kind ? this.unjudgedDown(kk.from, Ck) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Ck + Ek), this.watchAt(kk.from), this.setStep(kk.from, ek, Ck, "spoiled")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L332-L334` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L450-L456) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L332-L334)

```diff
-       async untilDrawn(ZZ) {
-         var fZ;
-         await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
+       gpuBoundBarMet(kk, ek) {
+         const {
+           keepGain: Ck,
+           cleanShare: Xk,
+           cleanKeepGain: Sk
+         } = pk;
+         return kk >= ek * Ck || kk >= this.lastTargetFps * Xk && kk >= ek * Sk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L336-L338` → after: `L458-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L458-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L458-L481) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L336-L338)

```diff
-       async untilShown() {
-         var ZZ, fZ;
-         await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
+       recheckWhenSlow(kk, ek, Ck, Xk) {
+         const Sk = this.rungSlow;
+         if (!Ck.dropping) return Sk.reset(), !1;
+         if (Sk.add(kk, ek, Ck), Sk.windows < pk.releaseDropWindows || Xk < this.recheckUntilMs) return !1;
+         const Tk = Sk.fps(),
+           wk = this.step;
+         return this.watchAt(wk), this.phase = {
+           kind: "recheck",
+           from: wk,
+           rungFps: Tk,
+           cause: Sk.cause(Tk),
+           judged: new xk
+         }, this.setStep(wk - 1, Tk, Xk, "recheck"), !0
+       }
+       probeBarMet(kk, ek) {
+         return 0 === this.probeShare || 0 === ek || kk >= Math.min(ek, this.lastTargetFps) * this.probeShare
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L340` → after: `L483-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L483-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L483-L492) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L340)

```diff
-       lastShown() {
+       keptAfterDip(kk) {
+         return this.keptFps[kk] > 0
+       }
+       keepDown(kk, ek, Ck, Xk, Sk) {
+         let Tk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         this.watchAt(this.step), this.keptFps[this.step] = Xk;
+         const wk = this.lenientUpFps[kk];
+         wk > 0 && Sk - this.lenientUpAtMs[kk] < Uk.lenientFailMs && ek * Uk.recoverGain >= wk && this.failTrial(kk, Sk), this.downBackoffMs[kk] = 0, this.noGainFps[kk] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Tk && this.record( … [truncated]
+       }
+       noGainFrom(kk, ek, Ck, Xk) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L342` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L494-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L494-L507) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L342)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         let {
+           from: wk,
+           fromFps: ik,
+           early: Gk
+         } = kk, Vk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
+         const Yk = 0 === wk && this.storesNoGain,
+           dk = Yk ? null !== (Sk = null === (Tk = this.noGain) || void 0 === Tk ? void 0 : Tk.backoffMs) && void 0 !== Sk ? Sk : 0 : this.downBackoffMs[wk],
+           uk = 0 === dk ? Ek : Gk ? dk : Math.min(2 * dk, sk),
+           Kk = Math.max(ik, ek);
+         this.downBackoffMs[wk] = uk, this.downUntilMs[wk] = Ck + uk, this.noGainFps[wk] = Kk, Yk && (this.noGain = {
+           untilMs: Ck + uk,
+           backoffMs: uk,
+           fps: Kk
+         }, this.hooks.noGain(this.noGain)), this.watchAt(wk), this.setStep(wk, ek, Ck, Vk, Xk)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L344-L348` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L509-L510) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L344-L348)

```diff
-       drawWaitState() {
-         var ZZ, fZ, QZ;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+       spoilTrial(kk, ek, Ck) {
+         kk.probe && (this.probeUntilMs[this.step] = Ck + Uk.failWaitsMs[0]), this.watchAt(kk.from), this.setStep(kk.from, ek, Ck, "spoiled")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L350-L352` → after: `L512-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L512-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L512-L515) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L350-L352)

```diff
-       cantDraw() {
-         var ZZ, fZ, QZ;
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
+       failTrialOf(kk, ek, Ck) {
+         if (!kk.probe) return void this.failUp(this.step, kk.from, ek, Ck);
+         const Xk = Uk.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Ck + Xk[Math.min(++this.probeFailures[this.step], Xk.length) - 1], this.watchAt(kk.from), this.setStep(kk.from, ek, Ck, "up_failed")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L354-L356` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L517-L518) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L354-L356)

```diff
-       resize() {
-         for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
+       failUp(kk, ek, Ck, Xk) {
+         this.failTrial(kk, Xk), this.watchAt(ek), this.setStep(ek, Ck, Xk, "up_failed")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L358-L360` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L520-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L520-L543) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L358-L360)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       failTrial(kk, ek) {
+         this.climbing = !1, this.lenientUpFps[kk] = 0;
+         const Ck = Uk.failWaitsMs;
+         this.upUntilMs[kk] = ek + Ck[Math.min(++this.upFailures[kk], Ck.length) - 1], this.hooks.upFailed(kk)
+       }
+       watchAt(kk) {
+         this.phase = {
+           kind: "watch"
+         }, this.climbed = kk === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
+       }
+       setStep(kk, ek, Ck, Xk, Sk) {
+         const Tk = kk !== this.step;
+         Tk && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = kk, this.record(Ck, ek, Xk, Sk), Tk ? (this.slowStartMs = -1, this.resized(Ck), this.hooks.changed(kk, this.log[this.log.length - 1])) : void 0 !== Sk && this.hooks.judg … [truncated]
+       }
+       record(kk, ek, Ck, Xk) {
+         64 === this.log.length && this.log.shift();
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L365` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L589) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L365)

```diff
-         this.host = null, this.makeDefault = null
+         this.sent = new Set, this.governorSent = 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L367-L368` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L591-L593) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L367-L368)

```diff
-       setHost(ZZ) {
-         this.host = ZZ
+       take(kk) {
+         const ek = !mk.includes(kk) && !Ok.includes(kk);
+         return !(this.sent.has(kk) || ek && this.governorSent >= 3) && (this.sent.add(kk), ek && this.governorSent++, !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L370-L371` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L595-L601) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L370-L371)

```diff
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
+     };
+     var Ce = Ck(40024);
+     const Xe = 0,
+       Se = 1;
+     class oe {
+       constructor(kk, ek, Ck, Xk) {
+         this.od = kk, this.target = ek, this.now = Ck, this.hooks = Xk, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L373-L374` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L603-L606) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L373-L374)

```diff
-       hostNow() {
-         return this.current()
+       start(kk, ek) {
+         var Ck, Xk;
+         const Sk = null !== (Ck = null === (Xk = this.od) || void 0 === Xk ? void 0 : Xk.sharpness) && void 0 !== Ck ? Ck : "coarse_once";
+         !kk && ek && this.hooks.mark("coarse_once" === Sk ? "steady_open_unpicked" : "coarse" === Sk ? "steady_open_coarse" : "steady_open_sharp"), (kk || "coarse_once" !== Sk) && this.hold(!0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L376-L381` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L608-L615) · [Before (L376-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L376-L381)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       window(kk) {
+         let {
+           windows: ek,
+           masked: Ck,
+           dropping: Xk
+         } = kk;
+         const Sk = Ck ? 0 : ek;
+         this.held ? this.watchPick(Sk, Xk) : (this.all += ek, this.clean += Sk, null === this.trial ? (this.run = Xk ? this.run + ek : 0, this.runClean = Xk ? this.runClean + Sk : 0) : this.trial.clean += Sk)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L384` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L617-L618) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L383-L384)

```diff
-       openMob(ZZ) {
-         return new yZ(this.current().openMob(ZZ))
+       settle() {
+         this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L386-L387` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L620-L627) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L386-L387)

```diff
-       openPet(ZZ) {
-         return new yZ(this.current().openPet(ZZ))
+       changed(kk) {
+         if (this.held) return;
+         if ("down" === kk) return void(this.trial = {
+           clean: 0,
+           runRead: this.runClean >= 2
+         });
+         const ek = this.trialRead();
+         this.trial = null, "no_gain" === kk && ek ? this.pickSharp(!0) : this.unread()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L390` → after: `L629-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L629-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L629-L650) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L389-L390)

```diff
-       openMobLineup(ZZ) {
-         return new yZ(this.current().openMobLineup(ZZ))
+       keptCoarse() {
+         var kk;
+         if (this.held) return;
+         const ek = this.trialRead();
+         if (this.trial = null, !ek) return void this.unread();
+         const Ck = "coarse_once" === (null === (kk = this.od) || void 0 === kk ? void 0 : kk.sharpness);
+         this.store(Ck ? "coarse" : "coarse_once"), this.hooks.mark(Ck ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Ck)
+       }
+       stopped() {
+         this.run = 0, this.runClean = 0
+       }
+       disturbed() {
+         this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
+       }
+       reopens() {
+         return !this.settled
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L393` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L652-L653) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L392-L393)

```diff
-       client() {
-         return this.current().client
+       unread() {
+         this.hooks.mark("steady_unread"), this.hold(!1)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L395-L396` → after: `L655-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L655-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L655-L671) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L395-L396)

```diff
-       openCharacter(ZZ, fZ) {
-         return new rZ(this.current().openCharacter(ZZ, fZ))
+       hold(kk) {
+         this.held = !0, this.settled = kk, this.hooks.hold()
+       }
+       store(kk) {
+         this.od = {
+           target: this.target,
+           at: this.now(),
+           sharpness: kk
+         }, this.hooks.store(this.od)
+       }
+       watchPick(kk, ek) {
+         var Ck;
+         const Xk = null === (Ck = this.od) || void 0 === Ck ? void 0 : Ck.sharpness;
+         if (!this.settled || "sharp" !== Xk && "sharp_no_gain" !== Xk) return;
+         if (this.bad = Math.max(0, this.bad + (ek ? kk : -3 * kk)), this.bad < 60) return;
+         const Sk = "sharp_no_gain" === Xk;
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L399-L406` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L674-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L674-L680) · [Before (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L399-L406)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
+     var Te = Ck(6897),
+       we = Ck(3288),
+       ie = Ck(6717),
+       Ge = Ck(7630),
+       Ve = Ck(7635);
+     const Ye = Vk.c.windows.windowMs,
+       de = Vk.c.target.maxFps * Vk.c.target.dropShare;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L409-L416` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L683) · [Before (L409-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L409-L416)

```diff
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
-           return ZZ(fZ)
-         }))
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L418-L419` → after: `L685-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L685-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L685-L691) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L418-L419)

```diff
-       openMob(ZZ) {
-         return this.open((fZ => fZ.openMob(ZZ)))
+       frame(kk, ek, Ck) {
+         const Xk = kk - this.lastMs;
+         if (this.lastMs = kk, this.startMs < 0 || Xk > 15e3) return this.startMs = ek ? kk : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (Ck && (this.lowMs += Xk), !ek) return;
+         this.drawn++;
+         const Sk = kk - this.startMs;
+         Sk < Ye || ((0, Ve.c)(Sk, 1e3 * this.drawn / Sk < de, this.lowMs), this.startMs = kk, this.drawn = 0, this.lowMs = 0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L421-L422` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L693-L694) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L421-L422)

```diff
-       openPet(ZZ) {
-         return this.open((fZ => fZ.openPet(ZZ)))
+       stop() {
+         this.startMs = -1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L424-L428` → after: `L696-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L696-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L696-L725) · [Before (L424-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L424-L428)

```diff
-       openMobLineup(ZZ) {
-         return this.open((fZ => fZ.openMobLineup(ZZ)))
-       }
-       openCharacter(ZZ, fZ) {
-         return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
+     }
+     var Ke = Ck(1635),
+       Qe = Ck(891);
+     const Je = "autoGraphics",
+       Pe = "autoGraphicsProbe",
+       xe = 6048e5,
+       ce = "startScale";
+ 
+     function Ae() {
+       return (0, Gk.U)(Sk.b.get("clientEscMenuOptions").pixelScale) * (0, Gk.M)()
+     }
+ 
+     function ye() {
+       return (0, Yk.b)() || (0, Jk.i)()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L433` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L739) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L433)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return null === (0, dk.k)() || le() ? null : (0, dk.e)((0, Gk.A)(kk), kk)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L435-L467` → after: `L741-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L741-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L741-L748) · [Before (L435-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L435-L467)

```diff
-     aZ.h.setDefaultHost((() => new sZ))
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => LZ,
-       B: () => cZ,
-       F: () => AZ,
-       d: () => dZ,
-       h: () => oZ,
-       i: () => XZ,
-       j: () => WZ,
-       m: () => JZ,
-       q: () => bZ,
-       r: () => nZ,
-       u: () => EZ,
-       y: () => SZ
- ... (17 more removed lines; see GitHub link above)
+     let fe = null,
+       Ze = -1;
+     const ae = new Set;
+ 
+     function qe(kk, ek) {
+       ae.has(kk) || (ae.add(kk), (0, Ke.o)(ek))
+     }
+     let be = null;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L470-L473` → after: `L751-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L751-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L751-L762) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L470-L473)

```diff
-       0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
-       let ZZ = !1;
-       return () => {
-         ZZ || (ZZ = !0, NZ--)
+       if (null === be) {
+         const kk = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: ek,
+             weakKeepShare: Ck
+           } = Vk.c.probe;
+         if (null === kk) be = 0;
+         else {
+           const Xk = Number(kk),
+             Sk = 1 === Xk ? (0, we.i)() ? Ck : ek : Xk > .5 && Xk < 1 ? Xk : 0;
+           0 !== Xk && 0 === Sk && console.warn(`?stepProbe=${kk} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), be = Sk
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L478-L488` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L768-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L768-L780) · [Before (L478-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L478-L488)

```diff
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
-         QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       NZ + gZ.length === 0 && (IZ = !1);
-       const aZ = {
-         fps: fZ,
-         costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
-       };
-       return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
-         const ZZ = gZ.indexOf(aZ);
-         ZZ >= 0 && gZ.splice(ZZ, 1)
+       return re() > 0 ? Pe : Je
+     }
+ 
+     function je() {
+       const kk = Pk.f.getItem(Me());
+       return "object" !== typeof kk || null === kk || "string" !== typeof kk.gpu ? null : kk
+     }
+ 
+     function Le(kk) {
+       return {
+         untilEpochMs: Date.now() + (kk.untilMs - performance.now()),
+         backoffMs: kk.backoffMs,
+         fps: kk.fps
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L493` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L785-L789) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L493)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
+       return void 0 === kk || "number" !== typeof kk.fps ? null : {
+         untilMs: performance.now() + (kk.untilEpochMs - Date.now()),
+         backoffMs: kk.backoffMs,
+         fps: kk.fps
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L501` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L806-L807) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L501)

```diff
-       vZ = ZZ
+       const ek = "number" === typeof kk ? Date.now() - kk : -1;
+       return ek >= 0 && ek < xe
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L505` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L812) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L505)

```diff
-       return vZ
+       return Ie ??= (0, Tk.getDeviceDefaultPixelScale)(), We(Ie)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L509` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L816-L817) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L509)

```diff
-       IZ = ZZ
+       const ek = Sk.b.get("clientEscMenuOptions");
+       return ek.pixelSmoothing && !(0, ik.h)("pixelScale") && ek.pixelScale === kk
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L513` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L821-L823) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L513)

```diff
-       return NZ > 0
+       var kk;
+       const ek = null === (kk = je()) || void 0 === kk ? void 0 : kk.steady;
+       return (null === ek || void 0 === ek ? void 0 : ek.target) === Ae() && se(ek.at) ? ek : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L516-L521` → after: `L826-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L826-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L826-L845) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L516-L521)

```diff
-     function LZ(ZZ) {
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+     function ve() {
+       return Ge.c.isHeld() || ie.c.isHeld()
+     }
+     let me = null,
+       Oe = 0;
+ 
+     function ge() {
+       if (null === me || Oe !== Ae()) {
+         var kk;
+         Oe = Ae();
+         const Ck = Number(null !== (kk = new URLSearchParams(window.location.search).get(ce)) && void 0 !== kk ? kk : ""),
+           Xk = Re();
+         if (Ck > 0 && Ck <= 1) me = (0, Gk.I)(Xk, Xk[0] / Ck);
+         else if (Ue()) me = Math.min("coarse" === (null === (ek = He()) || void 0 === ek ? void 0 : ek.sharpness) ? Se : Xe, Xk.length - 1);
+         else {
+           const kk = je(),
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L523` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L847-L848) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L523)

```diff
-       return uZ = ZZ, !0
+       var ek;
+       return me
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L527` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L851-L852) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L526-L527)

```diff
-     function eZ(ZZ) {
-       return ZZ.costAware
+     function Ne(kk, ek) {
+       return (0, Gk.I)(kk, (0, Gk.L)(ek))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L531` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L870) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L531)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       for (const kk of XC) kk()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L540` → after: `L874-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L874-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L874-L911) · [Before (L535-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L535-L540)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+       return eC ? null : (RC(), null === Fe ? (null !== Ie || null !== (0, Tk.peekGpuVendor)() ? te() : We(1)) ? ge() : null : te() ? Fe.currentStep() : null)
+     }
+ 
+     function TC() {
+       const kk = function(kk) {
+         return Kk() ? uk ? (0, dk.p)(kk) : (0, Gk.L)(kk) : null
+       }(Ae());
+       if (null !== kk) return kk === wC() ? null : kk;
+       const ek = oC();
+       if (null === ek) return null;
+       const Ck = Re(),
+         Xk = Ck[Math.min(ek, Ck.length - 1)];
+       return Xk === wC() ? null : Xk
+     }
+ 
+     function wC() {
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L544-L545` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L915-L916) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L544-L545)

```diff
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       return XC.add(kk), () => {
+         XC.delete(kk)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L550-L558` → after: `L953-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L953-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L953-L1132) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L550-L558)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+       JC && ZC(kk)
+     }
+ 
+     function UC(kk) {
+       var ek;
+       const Ck = null !== (ek = je()) && void 0 !== ek ? ek : {
+           gpu: CC
+         },
+         Xk = Re();
+       KC = Ae();
+       const Sk = ge(),
+         wk = Ue();
+       QC = !wk && Xk[0] === (0, Gk.A)(KC)[0] && null === (0, Yk.h)(), JC = !wk && !(0, Jk.i)();
+       const ik = function(kk, ek, Ck) {
+           const Xk = kk.length - 1;
+           if (!(0, Tk.isMobile)()) return (0, Qk.i)() ? Xk : Math.max(Ck, (0, Gk.s)(kk, ek));
+ ... (164 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L561-L585` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1135-L1137) · [Before (L561-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L561-L585)

```diff
-   },
-   42108: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (9 more removed lines; see GitHub link above)
+     const lC = new class {
+       constructor(kk, ek) {
+         this.send = kk, this.read = ek, this.last = null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L587-L588` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1139-L1142) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L587-L588)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L590-L591` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1144-L1145) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L590-L591)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L593-L594` → after: `L1147-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1147-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1147-L1165) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L593-L594)

```diff
-       get href() {
-         return this.url.href
+       note(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Xk = this.last;
+         null !== Xk && this.guarded((() => {
+           const Sk = this.read();
+           if (Ck || Sk.n !== Xk.n || Sk.target !== Xk.target) {
+             const Ck = "target" === kk && Sk.pixelScale !== Xk.pixelScale ? "chosen" : kk;
+             this.send({
+               fromN: Xk.n,
+               toN: Sk.n,
+               fromTarget: Xk.target,
+               toTarget: Sk.target,
+               pixelScale: Sk.pixelScale,
+               why: Ck,
+               ...ek
+             })
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L596-L604` → after: `L1167-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1167-L1171) · [Before (L596-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L596-L604)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(ZZ) {
-         for (let fZ = 0;; fZ++) {
-           const QZ = new URL(this.url);
-           if (fZ > 0 && QZ.searchParams.set("cache-bust", `${Date.now()}-${fZ}`), await this.fetchWhole(QZ, ZZ)) return this.scriptUrl = QZ, !0;
-           if (fZ >= 3 || ZZ.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** fZ), ZZ.aborted) return !1
+       guarded(kk) {
+         try {
+           kk()
+         } catch (ek) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", ek)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L629` → after: `L1174-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1174-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1174-L1188) · [Before (L607-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L607-L629)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (7 more removed lines; see GitHub link above)
+     }((function(kk) {
+       try {
+         if (!ee.take(kk.why)) return;
+         const ek = function(kk) {
+             var ek;
+             return {
+               ...kk,
+               dpr: (0, Gk.o)(),
+               displayScale: null !== (ek = (0, Hk.b)()) && void 0 !== ek ? ek : null,
+               fullscreen: ke(),
+               iframe: (0, vk.f)(),
+               pageMs: performance.now()
+             }
+           }(kk),
+           Xk = function(kk) {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L631-L640` → after: `L1190-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1190-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/290.js#L1190-L1230) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/290.js#L631-L640)

```diff
-               done: ZZ
-             } = await aZ.read();
-             if (ZZ) return !0;
-             sZ()
-           }
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
-         }
+               fromN: ek,
+               toN: Ck,
+               why: Xk,
+               fullscreen: Sk,
+               iframe: Tk
+             } = kk;
+             return [`pixel n ${Nk(ek)} to ${Nk(Ck)}`, Xk, Bk(kk), Fk(kk), "fullscreen " + (Sk ? "yes" : "no"), "iframe " + (Tk ? "yes" : "no")].join(", ")
+           }(ek),
+           Sk = function(kk) {
+             return {
+               why: kk.why,
+               fps: null === kk.fps ? "unread" : "read",
+               displayScale: null === kk.displayScale ? "none" : "measured",
+               fullscreen: String(kk.fullscreen),
+               iframe: String(kk.iframe)
+             }
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   42698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
+   40128: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       MAX_BLOCK_ID: () => Xk,
+       armourReductionOf: () => Wk,
+       clipSizeOf: () => tk,
+       creativeAltNames: () => de,
+       creativeCategoryOf: () => Se,
+       creativeItemCategories: () => Gk,
+       creativeItemCategoryIcons: () => Vk,
+       creativeItemIds: () => ee,
+       dashImpulseOf: () => Hk,
+       descriptionOf: () => Ek,
+       displayNameOf: () => Dk,
+       dropsNothing: () => Ok,
+       enchantmentPerksOf: () => Fk,
+       gunTypeOf: () => mk,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L33-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L33-L62) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     const Xk = 13186,
+       Sk = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Tk = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       wk = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       ik = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Gk = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Vk = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L12-L26` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L65-L71) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L12-L26)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const Xk = Kk(kk);
+       let Sk = null,
+         Tk = [];
+       return kk => {
+         const wk = Xk(kk);
+         if (0 !== wk) return null === Sk && (Sk = ek.split(dk.x), Tk = new Array(Sk.length)), Tk[wk - 1] ??= Ck(Sk[wk - 1])
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L38-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L74-L79) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L38-L46)

```diff
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
+     function Jk(kk) {
+       return kk
+     }
+ 
+     function Pk(kk) {
+       return kk === dk.g ? null : (0, dk.D)(kk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L50-L79` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L88-L90) · [Before (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L50-L79)

```diff
-       return {
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
-             timeline: [0, .5, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               position: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .5 === ZZ ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ZZ => ({
-               timeFraction: ZZ,
- ... (14 more removed lines; see GitHub link above)
+       Uk !== (0, Yk.h)() && (Uk = (0, Yk.h)(), Ak.clear(), yk.clear());
+       let Xk = kk.get(ek);
+       return void 0 === Xk && (Xk = Ck(), void 0 !== Xk && kk.set(ek, Xk)), Xk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L81-L94` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L92-L105) · [Before (L81-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L81-L94)

```diff
-     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
-       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
-       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
-       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
-   },
-   39902: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => NZ
-     });
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     const lk = Qk("_$E`/###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       pk = Qk("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       nk = Qk(".KM0#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       fk = Qk("&Da/#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       Zk = Qk("$Vb0#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       ak = Qk(">KM0#%#)$)%9$", "none|sniper", Jk),
+       qk = Qk("*KM0#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Jk),
+       bk = Kk("]%aF0#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       rk = Kk("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       Mk = Qk("$X`/#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (kk => "" === kk ? null : Number(kk))),
+       jk = Qk("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       Lk = Qk(",E`/####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       zk = Qk(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       hk = Qk("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L97-L101` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L108-L112) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L97-L101)

```diff
-       var fZ;
-       return {
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
-       }
+       const ek = xk(kk);
+       return null !== ek ? ek : Rk(Ak, kk, (() => {
+         const ek = (0, Yk.g)(kk);
+         return void 0 === ek ? void 0 : (0, dk.J)(ek)
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L104-L126` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L115-L117) · [Before (L104-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L104-L126)

```diff
-     function pZ(ZZ, fZ) {
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
-       }
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
-       }
-       resize(ZZ, fZ) {
- ... (7 more removed lines; see GitHub link above)
+     function Ek(kk) {
+       const ek = ck(kk);
+       return null !== ek ? ek : Rk(yk, kk, (() => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L128-L129` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L119-L136) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L128-L129)

```diff
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
-       }
+         return null !== (ek = (0, dk.G)(Dk(kk))) && void 0 !== ek ? ek : void 0
+       }))
+     }
+ 
+     function sk(kk) {
+       return lk(kk)
+     }
+ 
+     function Ik(kk) {
+       return pk(kk)
+     }
+ 
+     function tk(kk) {
+       return nk(kk)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L131-L138` → after: `L138-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L138-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L138-L196) · [Before (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L131-L138)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
+ 
+     function Hk(kk) {
+       return Zk(kk)
+     }
+ 
+     function vk(kk) {
+       return ak(kk)
+     }
+ 
+     function mk(kk) {
+       return qk(kk)
+     }
+ 
+     function Ok(kk) {
+       return 0 !== rk(kk)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L140-L145` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L198-L200) · [Before (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L140-L145)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
+           return Ce
+         }();
+       return kk.some((kk => Ck.has(ek[kk]))) ? kk.sort(((kk, Xk) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L147-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L202-L203) · [Before (L147-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L147-L218)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
-       }
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
-       }
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
-       }
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
-       }
-       setArmour(ZZ) {
-         var fZ;
- ... (56 more removed lines; see GitHub link above)
+         return (null !== (Sk = Ck.get(ek[kk])) && void 0 !== Sk ? Sk : 0) - (null !== (Tk = Ck.get(ek[Xk])) && void 0 !== Tk ? Tk : 0)
+       })) : kk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L220-L254` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L205-L207) · [Before (L220-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L220-L254)

```diff
-     const NZ = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ZZ) {
-         this.host = ZZ
-       }
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Se(kk) {
+       return zk(kk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L256-L286` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L209-L212) · [Before (L256-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L256-L286)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
-     class sZ {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function oe(kk, ek) {
+       var Ck;
+       return 0 !== ((null !== (Ck = hk(kk)) && void 0 !== Ck ? Ck : 0) & ek)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L290` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L216-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/291.js#L216-L252) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/291.js#L290)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return oe(kk, dk.c.OnlyInSearch)
+     }
+ 
+     function we(kk) {
+       return oe(kk, dk.c.OnlyInCategory)
+     }
+ 
+     function ie(kk) {
+       return oe(kk, dk.c.DevOnly)
+     }
+ 
+     function Ge(kk) {
+       return !oe(kk, dk.c.HiddenByDefault) && void 0
+     }
+ 
+     function Ve(kk, ek, Ck, Xk) {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   68814: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       MobPreview: () => IZ
+   42292: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => lk,
+       d: () => pk,
+       f: () => fk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L19` → after: `L10-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L10-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L10-L191) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L19)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42698),
-       yZ = QZ(39895),
-       rZ = QZ(42682),
-       NZ = QZ(1395);
- 
-     function gZ(ZZ) {
-       return yZ.j.openMob(ZZ)
-     }
-     const IZ = (0, aZ.memo)((function(ZZ) {
+     var Xk = Ck(42283),
+       Sk = Ck(7119),
+       Tk = Ck(42296),
+       wk = Ck(7126);
+     const ik = new(Ck(42298).d)(new URL(Ck.p + Ck.u(43), Ck.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Gk = Ck(1152),
+       Vk = Ck(116);
+     const Yk = 3e4,
+       dk = 1e4;
+     let uk = null,
+       Kk = !1,
+       Qk = 0;
+     const Jk = new Map;
+ ... (166 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L21-L24` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L193-L194) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L21-L24)

```diff
-         mobType: fZ,
-         variation: QZ = null,
-         animation: sZ = rZ.g,
-         className: yZ
+         width: ek,
+         height: Ck
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L26-L36` → after: `L196-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L196-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L196-L219) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L26-L36)

```diff
-       const IZ = (0, aZ.useRef)(null),
-         CZ = (0, aZ.useMemo)((() => ({
-           mobType: fZ,
-           variation: QZ,
-           animation: sZ
-         })), [fZ, QZ, sZ]);
-       return (0, pZ.e)(IZ, gZ, CZ), (0, NZ.jsx)("div", {
-         className: GZ()("MobPreview", yZ),
-         ref: IZ
-       })
-     }))
+       if (ek <= 0 || Ck <= 0) return null;
+       const Xk = Math.min(1, yk / Ck);
+       return {
+         width: Math.max(1, Math.round(ek * Xk)),
+         height: Math.max(1, Math.round(Ck * Xk))
+       }
+     }
+ 
+     function fk(kk) {
+       const ek = nk(kk);
+       if (null === ek) return null;
+       const {
+         canvas: Ck,
+         x: Xk,
+         width: Sk,
+         y: wk,
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L38` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L221-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L221-L226) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L38)

```diff
-   42698: (ZZ, fZ, QZ) => {
+   42296: (kk, ek, Ck) => {
+     function Xk(kk) {
+       for (let ek = 3; ek < kk.length; ek += 4)
+         if (0 !== kk[ek]) return !0;
+       return !1
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L42-L128` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L236-L237) · [Before (L42-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L42-L128)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
- ... (71 more removed lines; see GitHub link above)
+     var Xk = Ck(2116),
+       Sk = Ck(5027);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L133-L134` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L242-L243) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L133-L134)

```diff
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
+         ...Sk.d.store,
+         yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L233` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L342) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L233)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.lastShown()) && void 0 !== kk ? kk : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L239` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L348) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L239)

```diff
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+         } : null !== (kk = null === (ek = (Ck = this.opened).drawWaitState) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : {}
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L291` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L400) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L291)

```diff
-   39895: (ZZ, fZ, QZ) => {
+   40190: (kk, ek, Ck) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L293-L295` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L402-L404) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L293-L295)

```diff
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
+       e: () => Xk.b,
+       f: () => Tk,
+       h: () => Xk.e
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L297` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L406) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L297)

```diff
-     var aZ = QZ(39902);
+     var Xk = Ck(40195);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L303-L304` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L412-L413) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L303-L304)

```diff
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
+         return Ck.e(234).then((() => Ck(13898))).then((kk => kk.loadWasmPreviews())).then((() => {
+           const ek = Xk.e.hostNow();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L324-L326` → after: `L433-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L433-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/292.js#L433-L642) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/292.js#L324-L326)

```diff
-       return aZ.h.openMobLineup(ZZ)
-     }
-     aZ.h.setDefaultHost((() => new sZ))
+       return Xk.e.openMobLineup(kk)
+     }
+     Xk.e.setDefaultHost((() => new Sk))
+   },
+   42283: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       D: () => Zk,
+       H: () => Rk,
+       I: () => pk,
+       e: () => rk,
+       f: () => Ak,
+       i: () => bk,
+       m: () => nk,
+       o: () => Uk,
+       p: () => lk,
+       s: () => yk,
+ ... (194 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L17` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L9) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L17)

```diff
-   42644: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => pf
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1979);
-     const GZ = "newPlayerDeal",
-       pZ = 36e5,
-       yZ = [4, 12, 20, 20, 30];
-     const rZ = 12 * pZ;
- 
-     function NZ(ZZ) {
-       return ZZ - rZ
-     }
+   42872: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Tk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(6367);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L20-L80` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L12-L16) · [Before (L20-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L20-L80)

```diff
-       const aZ = NZ(QZ);
-       return fZ >= aZ && fZ < QZ && (null === ZZ.lastShownAt || ZZ.lastShownAt < aZ)
-     }
- 
-     function IZ(ZZ, fZ) {
-       const {
-         arrival: QZ,
-         now: aZ,
-         endsAt: sZ,
-         playedOnDevice: GZ
-       } = fZ;
-       return !(aZ >= sZ || !GZ) && (!(!gZ(ZZ, aZ, sZ) && 0 !== ZZ.shownCount && null !== ZZ.lastShownAt) || "open" === QZ && aZ - ZZ.lastShownAt >= (rZ = ZZ.shownCount, yZ[Math.min(Math.max(rZ, 1), yZ.length) - 1] * pZ));
-       var rZ
-     }
-     var CZ = QZ(481),
-       KZ = QZ(1937),
- ... (45 more removed lines; see GitHub link above)
+       const Tk = (0, Xk.useRef)(null),
+         {
+           width: wk,
+           height: ik
+         } = (0, Sk.d)(kk);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L82-L259` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L18-L20) · [Before (L82-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L82-L259)

```diff
-         IZ && QZ(!1)
-       }), [IZ, QZ]);
-       const CZ = null !== pZ && void 0 !== pZ ? pZ : fZ;
-       (0, DZ.f)(CZ, NZ), (0, aZ.useLayoutEffect)((() => {
-         sZ.current = performance.now()
-       }), [sZ]);
-       const KZ = ZZ => {
-         (0, VZ.i)(sZ.current, performance.now()) || ZZ()
-       };
-       return (0, YZ.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, YZ.jsx)(PZ.d, {
-           children: GZ("newPlayerDeal:title")
-         }), (0, YZ.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: GZ("newPlayerDeal:samePrice")
- ... (162 more removed lines; see GitHub link above)
+         const Ck = ek(kk.current);
+         return Tk.current = Ck, () => {
+           Ck.close(), Tk.current = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L261-L396` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L22-L26) · [Before (L261-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L261-L396)

```diff
-       }), [KZ, XZ]);
-       const dZ = null !== (yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.endsAt) && void 0 !== yZ ? yZ : null;
-       (0, aZ.useEffect)((() => {
-         if (!KZ || null === dZ) return;
-         const ZZ = NZ(dZ) - Date.now();
-         if (ZZ <= 0 || ZZ > oZ.c) return;
-         const fZ = setTimeout((() => {
-           XZ(!1)
-         }), ZZ);
-         return () => {
-           clearTimeout(fZ)
-         }
-       }), [KZ, dZ, XZ]);
-       const EZ = null !== ZZ && null !== GZ && null === pZ;
-       (0, aZ.useEffect)((() => {
-         if (null === JZ || !EZ || eZ.current >= JZ.seq) return;
- ... (120 more removed lines; see GitHub link above)
+       }), [kk, ek]), (0, Xk.useEffect)((() => {
+         wk <= 0 || ik <= 0 || Tk.current.resize(wk, ik)
+       }), [wk, ik]), (0, Xk.useEffect)((() => {
+         Tk.current.show(Ck)
+       }), [Ck])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L399` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L29) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L399)

```diff
-   39954: (ZZ, fZ, QZ) => {
+   42862: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L402-L406` → after: `L32-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L32-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L32-L299) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L402-L406)

```diff
-       f: () => zZ
-     });
-     QZ(39957);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+       g: () => dk,
+       j: () => Gk
+     });
+     var Xk = Ck(42867),
+       Sk = Ck(42865);
+ 
+     function Tk(kk, ek) {
+       let [Ck, Xk, Sk] = kk;
+       return [0, .5, 1].map((kk => ({
+         timeFraction: kk,
+         rotation: {
+           DX: "catmull-rom-spline",
+           point: [Ck, Xk, Sk + (.5 === kk ? ek : 0)]
+         }
+       })))
+     }
+ ... (252 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L408-L418` → after: `L301-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L301-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L301-L305) · [Before (L408-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L408-L418)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(1909),
-       NZ = QZ(4977),
-       gZ = QZ(1829),
-       IZ = QZ(4513),
-       CZ = QZ(5414),
-       KZ = QZ(3289),
-       vZ = QZ(1395);
- 
-     function uZ(ZZ) {
+       wk = Ck(40190),
+       ik = Ck(42862),
+       Gk = Ck(42872),
+       Vk = Ck(1402);
+     const Yk = (0, Xk.memo)((function(kk) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L420-L422` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L307-L308) · [Before (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L420-L422)

```diff
-         endsAt: fZ,
-         className: QZ,
-         children: aZ
+         players: ek,
+         className: Ck
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L424-L432` → after: `L310-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L310-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L310-L347) · [Before (L424-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L424-L432)

```diff
-       return (0, vZ.jsxs)(yZ.d, {
-         level: 2,
-         as: "span",
-         className: GZ()("NewPlayerDealClock", QZ),
-         children: [(0, vZ.jsx)(gZ.d, {
-           name: "hourglass"
-         }), (0, vZ.jsx)(NZ.e, {
-           toTime: fZ
-         }), aZ]
+       const Sk = (0, Xk.useRef)(null),
+         Yk = (0, Xk.useMemo)((() => ek.map((kk => {
+           let {
+             cosmetics: ek,
+             size: Ck,
+             heldGun: Xk
+           } = kk;
+           return {
+             cosmetics: ek,
+             size: Ck,
+             XM: Xk.name,
+             animation: Xk.aimed ? ik.c : ik.g
+           }
+         }))), [ek]),
+         dk = function(kk) {
+           const [ek, Ck] = (0, Xk.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L434-L700` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/293.js#L349-L350) · [Before (L434-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/293.js#L434-L700)

```diff
-     }
- 
-     function qZ(ZZ) {
-       let {
-         offered: fZ,
-         needsLogin: QZ,
-         busy: aZ,
-         highlight: sZ,
-         lit: NZ,
-         onBuy: gZ
-       } = ZZ;
-       const {
-         t: uZ
-       } = (0, pZ.J)(), {
-         pack: qZ
-       } = fZ, zZ = (0, CZ.e)(fZ.package), hZ = uZ("newPlayerDeal:split", {
- ... (251 more removed lines; see GitHub link above)
+     }))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   68947: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       MobPreview: () => dk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(42872),
+       ik = Ck(40190),
+       Gk = Ck(42862),
+       Vk = Ck(1402);
+ 
+     function Yk(kk) {
+       return ik.h.openMob(kk)
+     }
+     const dk = (0, Xk.memo)((function(kk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L8` → after: `L40-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L40-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/294.js#L40-L326) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/294.js#L6-L8)

```diff
-       b: () => aZ
-     });
-     const aZ = 10
+       c: () => Tk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(6367);
+ 
+     function Tk(kk, ek, Ck) {
+       const Tk = (0, Xk.useRef)(null),
+         {
+           width: wk,
+           height: ik
+         } = (0, Sk.d)(kk);
+       (0, Xk.useEffect)((() => {
+         const Ck = ek(kk.current);
+         return Tk.current = Ck, () => {
+           Ck.close(), Tk.current = null
+         }
+ ... (271 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [294, 295, 317];
+ export const ids = [295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L8)

```diff
-   42557: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => qZ,
-       d: () => KZ,
-       g: () => uZ
+   42815: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => ie
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L10-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L64) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L10-L18)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(4768),
-       pZ = QZ(42574),
-       yZ = QZ(42606),
-       rZ = QZ(1509),
-       NZ = QZ(42560),
-       gZ = QZ(42598),
-       IZ = QZ(1395);
+     var Xk = Ck(62),
+       Sk = Ck(2092);
+     const Tk = "newPlayerDeal",
+       wk = 36e5,
+       ik = [4, 12, 20, 20, 30];
+     const Gk = 12 * wk;
+ 
+     function Vk(kk) {
+       return kk - Gk
+     }
+ 
+     function Yk(kk, ek, Ck) {
+       const Xk = Vk(Ck);
+       return ek >= Xk && ek < Ck && (null === kk.lastShownAt || kk.lastShownAt < Xk)
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L22-L46` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L68-L70) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L22-L46)

```diff
-         achievementKey: fZ,
-         unlockedAt: QZ
-       } = ZZ;
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
-       if (!yZ || !CZ) return null;
-       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
-       return (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: KZ,
-         children: (0, IZ.jsx)(NZ.d, {
-           scope: yZ.scope,
-           id: yZ.name,
-           locked: !1
- ... (9 more removed lines; see GitHub link above)
+         shownView: ek,
+         close: Ck,
+         shownAt: Sk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L50-L59` → after: `L74-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L74-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L74-L248) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L50-L59)

```diff
-       } = (0, rZ.J)(), GZ = null === QZ.achKey ? null : pZ.e.getDefinition(QZ.achKey);
-       if (null !== QZ.achKey && !GZ) return null;
-       const yZ = null !== QZ.achKey ? (0, IZ.jsx)(CZ, {
-         achievementKey: QZ.achKey,
-         unlockedAt: QZ.achUnlockedAt
-       }) : (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: sZ("achievements:secretTitle"),
-         children: (0, IZ.jsx)(vZ, {
-           scope: QZ.achScope
+       } = (0, Lk.D)(), wk = (0, Mk.N)(), {
+         purchaseUnderWay: ik,
+         notice: Gk,
+         needsLogin: Vk,
+         buyPack: Yk
+       } = (0, tk.g)("popup", (() => {
+         Ck(!1)
+       })), dk = null === wk;
+       (0, Xk.useEffect)((() => {
+         dk && Ck(!1)
+       }), [dk, Ck]);
+       const uk = null !== wk && void 0 !== wk ? wk : ek;
+       return (0, tk.k)(uk, Vk), (0, Xk.useLayoutEffect)((() => {
+         Sk.current = performance.now()
+       }), [Sk]), (0, Wk.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+ ... (159 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L66` → after: `L250-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L250-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L250-L420) · [Before (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L61-L66)

```diff
-       });
-       return aZ ? (0, IZ.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== fZ ? fZ : sZ("achievements:secretTitle"),
-         onClick: aZ,
+       }), []);
+       (0, Xk.useEffect)((() => {
+         if (!Kk) return void Rk(null);
+         bk(!0);
+         const kk = () => {
+           "visible" === document.visibilityState && bk(!0)
+         };
+         return document.addEventListener("visibilitychange", kk), () => {
+           document.removeEventListener("visibilitychange", kk)
+         }
+       }), [Kk, bk]);
+       const rk = null !== (ik = null === kk || void 0 === kk ? void 0 : kk.endsAt) && void 0 !== ik ? ik : null;
+       (0, Xk.useEffect)((() => {
+         if (!Kk || null === rk) return;
+         const kk = Vk(rk) - Date.now();
+         if (kk <= 0 || kk > Ak.c) return;
+ ... (155 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L68` → after: `L422-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L422-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L422-L432) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L68)

```diff
-       }) : yZ
+       } = kk;
+       return (0, Qk.jsxs)(ik.e, {
+         level: 2,
+         as: "span",
+         className: Tk()("NewPlayerDealClock", Ck),
+         children: [(0, Qk.jsx)(Yk.c, {
+           name: "hourglass"
+         }), (0, Qk.jsx)(Vk.h, {
+           toTime: ek
+         }), Xk]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L73-L159` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L437-L442) · [Before (L73-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L73-L159)

```diff
-         scope: fZ
-       } = ZZ;
-       return (0, IZ.jsx)(NZ.d, {
-         scope: fZ,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
-     }
- 
-     function uZ(ZZ) {
-       return pZ.e.getKnownKeys(ZZ)
-     }
- 
-     function qZ(ZZ) {
-       let {
- ... (71 more removed lines; see GitHub link above)
+         offered: ek,
+         needsLogin: Ck,
+         busy: Xk,
+         highlight: Sk,
+         lit: Vk,
+         onBuy: Yk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L162-L178` → after: `L445-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L445-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L445-L479) · [Before (L162-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L162-L178)

```diff
-         t: rZ,
-         selectedLanguage: NZ
-       } = (0, sZ.J)();
-       if (!aZ.c && 0 === QZ.achShowcase.length) return null;
-       const IZ = (0, aZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0);
-       return (0, gZ.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [aZ.c && (0, gZ.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, yZ.R)(rZ, NZ.code, IZ),
-           style: {
-             color: (0, aZ.i)(IZ.level)
-           },
-           children: [(0, gZ.jsx)(GZ.d, {
-             name: "trophy"
-           }), rZ("achievements:accountLevel", {
- ... (1 more removed lines; see GitHub link above)
+         t: Jk
+       } = (0, wk.D)(), {
+         pack: Pk
+       } = ek, xk = (0, uk.e)(ek.package), ck = Jk("newPlayerDeal:split", {
+         usual: Pk.usualGems.toLocaleString(),
+         bonus: (Pk.gems - Pk.usualGems).toLocaleString()
+       });
+       return (0, Qk.jsxs)(ik.e, {
+         level: 2,
+         className: Tk()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Sk
+         }),
+         children: [(0, Qk.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [Vk && (0, Qk.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L180-L182` → after: `L481-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L481-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L481-L505) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L180-L182)

```diff
-         }), (0, gZ.jsx)(pZ.c, {
-           showcase: QZ.achShowcase,
-           compact: !0
+         }), (0, Qk.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, Qk.jsx)(dk.e, {
+             className: "NewPlayerDealPackAmount",
+             amount: Pk.gems
+           }), Vk && (0, Qk.jsx)(ik.e, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: ck
+           }), !Vk && (0, Qk.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: ck
+           })]
+         }), (0, Qk.jsx)(Gk.i, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L187-L192` → after: `L552-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L552-L556) · [Before (L187-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L187-L192)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
+   40277: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Zk,
+       g: () => qk,
+       k: () => fk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L194-L221` → after: `L558-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L558-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L558-L578) · [Before (L194-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L194-L221)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2174),
-       GZ = QZ.n(sZ),
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
-       CZ = QZ(1422);
-     const KZ = new(GZ())({
-         ttl: 6e4,
-         max: 100
-       }),
-       vZ = new Set;
- 
- ... (12 more removed lines; see GitHub link above)
+     Ck(40269);
+     var Xk = Ck(5316),
+       Sk = Ck(2043),
+       Tk = Ck(5310),
+       wk = Ck(5383),
+       ik = Ck(5453),
+       Gk = Ck(5433),
+       Vk = Ck(5342),
+       Yk = Ck(1510),
+       dk = Ck(1874),
+       uk = Ck(1414),
+       Kk = Ck(2007),
+       Qk = Ck(1917),
+       Jk = Ck(4702),
+       Pk = Ck(5246),
+       xk = Ck(5396),
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L224-L234` → after: `L581-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L581-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L581-L694) · [Before (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L224-L234)

```diff
-       const QZ = qZ(fZ),
-         aZ = KZ.get(QZ);
-       if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
-       const sZ = async function(ZZ, fZ) {
-         try {
-           return await ZZ()
-         } catch (aZ) {
-           var QZ;
-           if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
-           if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
-           return ZZ()
+       return (null === kk || !(0, ck.p)(kk)) && ((0, Sk.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${ek.pack.packageId}`
+       }), null !== kk && (0, ck.u)(kk), (0, xk.s)() || Zk(ek.pack.gems), !0)
+     }
+     const pk = "newPlayerDeal";
+ 
+     function nk(kk, ek) {
+       const Ck = kk.packs[ek];
+       return void 0 === Ck ? null : {
+         pkg: Ck.package,
+         hostInput: (0, Gk.d)(pk, null)
+       }
+     }
+ 
+     function fk(kk, ek) {
+ ... (98 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L327-L503` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/295.js#L699) · [Before (L327-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/295.js#L327-L503)

```diff
-   42620: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ,
-       e: () => rZ,
-       h: () => IZ,
-       l: () => NZ,
-       p: () => pZ,
-       t: () => yZ
-     });
-     var aZ = QZ(42574),
-       sZ = QZ(4775),
-       GZ = QZ(4768);
- 
-     function pZ(ZZ) {
-       return ZZ.achRecent.length > 0 || ZZ.achSets.some((ZZ => ZZ.achUnlocked > 0))
-     }
- ... (161 more removed lines; see GitHub link above)
+   40269: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [294, 296];
+ export const ids = [296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L262` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L262)

```diff
-   44922: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       GameAchievementsPanel: () => XZ,
-       default: () => MZ
-     });
-     QZ(42554);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(1331),
-       yZ = QZ(42574),
-       rZ = QZ(44944),
-       NZ = QZ(1509),
-       gZ = QZ(44931),
-       IZ = QZ(1581),
-       CZ = QZ(1909),
- ... (243 more removed lines; see GitHub link above)
+   40283: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L264` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/296.js#L6) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/296.js#L264)

```diff
-       b: () => aZ
+       c: () => Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [294, 297];
+ export const ids = [296, 297, 320];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   45096: (ZZ, fZ, QZ) => {
+   42732: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L11` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L6-L10) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L6-L11)

```diff
-       e: () => uZ,
-       g: () => KZ
-     });
-     QZ(44987);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+       c: () => Pk,
+       f: () => Kk,
+       i: () => Jk
+     });
+     var Xk = Ck(1363),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L13-L30` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L12-L18) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L13-L30)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(42560),
-       NZ = QZ(44979),
-       gZ = QZ(42598),
-       IZ = QZ(45099),
-       CZ = QZ(1395);
- 
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, pZ.J)();
-       return (0, CZ.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ZZ("achievements:unverifiedHint"),
-         children: ZZ("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       Tk = Ck(4974),
+       wk = Ck(42752),
+       ik = Ck(42773),
+       Gk = Ck(1510),
+       Vk = Ck(42737),
+       Yk = Ck(42769),
+       dk = Ck(1402);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L22-L23) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L34)

```diff
-         snapshot: fZ
+         achievementKey: ek,
+         unlockedAt: Ck
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L39-L66` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L28-L38) · [Before (L39-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L39-L66)

```diff
-       } = (0, pZ.J)(), sZ = aZ.code, yZ = (0, IZ.g)(fZ);
-       return (0, CZ.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, CZ.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === yZ.length ? QZ("achievements:creatorGamesEmpty") : QZ((0, gZ.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), yZ.map((ZZ => (0, CZ.jsxs)("section", {
-           className: GZ()("AchievementCreatorGame", {
-             Current: ZZ.current
-           }),
-           children: [(0, CZ.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, CZ.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: ZZ.name
-             }), (0, CZ.jsx)(KZ, {}), (0, CZ.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Gk.D)(), ik = (0, Tk.m)(ek), uk = wk.g.getDefinition(ek);
+       if (!ik || !uk) return null;
+       const Kk = null === Ck ? uk.title : `${uk.title}\n${Xk("achievements:unlockedOn",{date:(0,Yk.d)(Sk.code,Ck)})}`;
+       return (0, dk.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Kk,
+         children: (0, dk.jsx)(Vk.c, {
+           scope: ik.scope,
+           id: ik.name,
+           locked: !1
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L69` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L41-L43) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L69)

```diff
-     const uZ = (0, aZ.memo)((function(ZZ) {
+ 
+     function Kk(kk) {
+       var ek;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L71` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L45-L46) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L71)

```diff
-         snapshot: fZ
+         unlock: Ck,
+         onPick: Xk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L75-L83` → after: `L50-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L50-L79) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L75-L83)

```diff
-       } = (0, pZ.J)();
-       return 0 === (0, IZ.g)(fZ).length ? null : (0, CZ.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, CZ.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: QZ("achievements:creatorGames")
-         }), (0, CZ.jsx)(vZ, {
-           snapshot: fZ
-         })]
+       } = (0, Gk.D)(), Tk = null === Ck.achKey ? null : wk.g.getDefinition(Ck.achKey);
+       if (null !== Ck.achKey && !Tk) return null;
+       const ik = null !== Ck.achKey ? (0, dk.jsx)(uk, {
+         achievementKey: Ck.achKey,
+         unlockedAt: Ck.achUnlockedAt
+       }) : (0, dk.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Sk("achievements:secretTitle"),
+         children: (0, dk.jsx)(Qk, {
+           scope: Ck.achScope
+         })
+       });
+       return Xk ? (0, dk.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.title) && void 0 !== ek ? ek : Sk("achievements:secretTitle"),
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L85-L87` → after: `L81-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L81-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L81-L157) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L85-L87)

```diff
-     }));
- 
-     function qZ(ZZ) {
+     }
+ 
+     function Jk(kk) {
+       return wk.g.getKnownKeys(kk)
+     }
+ 
+     function Pk(kk) {
+       let {
+         showcase: ek,
+         compact: Ck = !1,
+         showsEmptySlots: Xk = !1,
+         onPick: Tk
+       } = kk;
+       const Gk = Jk(ek);
+       return (0, dk.jsx)("div", {
+         className: Sk()("AchievementShowcaseBanner", {
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L94-L123` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L164-L178) · [Before (L94-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L94-L123)

```diff
-       } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
-       return (0, CZ.jsxs)(yZ.d, {
-         level: 2,
-         surface: sZ ? "panel" : "card",
-         className: GZ()("AchievementRow", {
-           Locked: sZ
-         }),
-         children: [(0, CZ.jsx)(rZ.d, {
-           className: "AchievementRowIcon",
-           scope: fZ.scope,
-           id: fZ.id,
-           locked: sZ
-         }), (0, CZ.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, CZ.jsx)("span", {
-             className: "AchievementRowTitle",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Sk.D)();
+       if (!Xk.e && 0 === Ck.achShowcase.length) return null;
+       const dk = (0, Xk.o)(null !== (ek = Ck.achXp) && void 0 !== ek ? ek : 0);
+       return (0, Yk.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [Xk.e && (0, Yk.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, ik.R)(Gk, Vk.code, dk),
+           style: {
+             color: (0, Xk.k)(dk.level)
+           },
+           children: [(0, Yk.jsx)(Tk.c, {
+             name: "trophy"
+           }), Gk("achievements:accountLevel", {
+             level: dk.level.toLocaleString(Vk.code)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L129` → after: `L187-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L187-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L187-L327) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L129)

```diff
-   44994: (ZZ, fZ, QZ) => {
+   42782: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       getPlayerAchievementsRequest: () => Uk,
+       invalidatePlayerAchievements: () => Jk,
+       prefetchPlayerAchievements: () => Rk,
+       usePlayerAchievements: () => lk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(2317),
+       Tk = Ck.n(Sk),
+       wk = Ck(417),
+       ik = Ck(435),
+       Gk = Ck(2534),
+       Vk = Ck(2058),
+       Yk = Ck(2341),
+       dk = Ck(2334),
+ ... (125 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L132-L265` → after: `L330-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L330-L342) · [Before (L132-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L132-L265)

```diff
-       f: () => yZ
-     });
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       return `AchievementDifficulty-${ZZ}`
-     }
- 
-     function rZ(ZZ) {
-       let {
-         difficulty: fZ,
-         labelShown: QZ = !0
-       } = ZZ;
- ... (118 more removed lines; see GitHub link above)
+       h: () => Gk,
+       i: () => dk,
+       k: () => Vk,
+       o: () => wk,
+       r: () => ik
+     });
+     var Xk = Ck(42752),
+       Sk = Ck(4981),
+       Tk = Ck(4974);
+ 
+     function wk(kk) {
+       return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L269-L290` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L346-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L346-L356) · [Before (L269-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L269-L290)

```diff
-       const aZ = null !== (QZ = (0, qZ.e)(fZ.companions, ZZ)) && void 0 !== QZ ? QZ : null,
-         sZ = (0, MZ.d)(fZ, ZZ);
-       if (sZ) {
-         const {
-           scope: fZ,
-           id: QZ,
-           title: GZ,
-           description: pZ,
-           gameName: yZ
-         } = sZ;
-         return {
-           key: ZZ,
-           scope: fZ,
-           id: QZ,
-           title: GZ,
-           description: pZ,
- ... (6 more removed lines; see GitHub link above)
+       return ek || (null !== (Ck = kk.achXp) && void 0 !== Ck ? Ck : 0) > 0 || wk(kk)
+     }
+ 
+     function Gk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk.g;
+       const wk = [],
+         ik = [];
+       let Gk = 0;
+       for (const Xk of kk) {
+         const kk = Ck.getDefinition(Xk);
+         kk && Ck.givesClaimAt(Xk, ek) && (Ck.isClaimableIn(Xk, []) ? (wk.push(Xk), Gk += (0, Sk.bb)(kk)) : ik.push((0, Tk.m)(Xk).scope))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L292-L333` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L358-L364) · [Before (L292-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L292-L333)

```diff
-       const GZ = (0, zZ.i)(ZZ),
-         pZ = hZ.e.getDefinition(ZZ);
-       return GZ && pZ ? {
-         key: ZZ,
-         scope: GZ.scope,
-         id: GZ.name,
-         title: pZ.title,
-         description: pZ.description,
-         difficulty: (0, oZ.T)(pZ),
-         claimXp: (0, oZ.ib)(pZ),
-         reward: hZ.e.getReward(ZZ),
-         creatorGameName: null,
-         companion: aZ
-       } : (console.warn(`No achievement ${ZZ} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === wk.length && 0 === ik.length) return null;
+       const Vk = new Set(ik);
+       return {
+         keys: wk,
+         xp: Gk,
+         inGames: ik.length,
+         inGameScope: 1 === Vk.size ? [...Vk][0] : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L335-L643` → after: `L366-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L366-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L366-L378) · [Before (L335-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L335-L643)

```diff
-       const yZ = function(ZZ, fZ, QZ, aZ) {
-           const sZ = QZ.filter((ZZ => aZ.unclaimed.includes(ZZ.key)));
-           let GZ = 0;
-           for (const NZ of sZ) GZ += NZ.claimXp;
-           const pZ = ZZ => aZ.rewardScopes.includes(ZZ.scope),
-             [yZ] = sZ;
-           if (1 === sZ.length && yZ.reward && !pZ(yZ)) return (0, eZ.L)(ZZ, fZ, GZ, [yZ.reward], yZ.scope);
-           const rZ = (0, gZ.h)(sZ.map((ZZ => pZ(ZZ) ? ZZ.reward : null)));
-           return (0, eZ.L)(ZZ, fZ, GZ, rZ, null)
-         }(ZZ, fZ, aZ, sZ),
-         rZ = GZ && null !== yZ ? ZZ("achievements:toastToClaim", {
-           what: yZ
-         }) : yZ;
-       if ("backfill" === QZ.kind) return {
-         name: (0, eZ.H)(ZZ, fZ, QZ.backfill.scope, QZ.backfill.keys),
-         happened: null,
- ... (293 more removed lines; see GitHub link above)
+     }
+ 
+     function Vk(kk) {
+       return kk.achSets.filter((kk => kk.achScope !== Sk.ib && kk.achUnlocked > 0)).sort(((kk, ek) => ek.achUnlocked - kk.achUnlocked || ek.achUnlocked / ek.achTotal - kk.achUnlocked / kk.achTotal))
+     }
+     const Yk = 4;
+ 
+     function dk(kk) {
+       return kk > Yk + 1 ? Yk : kk
+     }
+ 
+     function uk(kk) {
+       return kk.achRecent.filter((ek => null === ek.achKey || !kk.achShowcase.includes(ek.achKey)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L646-L731` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L381) · [Before (L646-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L646-L731)

```diff
-   44955: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => IZ,
-       e: () => NZ,
-       g: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(44959);
- 
-     function GZ(ZZ) {
-       let {
-         achRarities: fZ
-       } = ZZ;
-       return new Map(Object.entries(fZ).map((ZZ => {
-         let [fZ, {
-           achPercent: QZ,
- ... (70 more removed lines; see GitHub link above)
+   42333: (kk, ek, Ck) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L735-L740` → after: `L385-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L385-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L385-L429) · [Before (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L735-L740)

```diff
-       k: () => GZ
-     });
-     const aZ = 5e3;
-     let sZ = null;
- 
-     function GZ(ZZ) {
+       k: () => Qk,
+       o: () => dk
+     });
+     var Xk = Ck(40283);
+     const Sk = !1,
+       Tk = 12e3,
+       wk = 101,
+       ik = Xk.c,
+       Gk = (() => {
+         const kk = (Tk / 1e3) ** (1 / (wk - 2)),
+           ek = 1e3 / ik,
+           Ck = [0, 0];
+         for (let Xk = 2; Xk <= wk; Xk++) Ck.push(Ck[Xk - 1] + Math.round(ek * kk ** (Xk - 2)) * ik);
+         return Ck
+       })();
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L742-L743` → after: `L431-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L431-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L431-L485) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L742-L743)

```diff
-         key: ZZ,
-         atMs: performance.now()
+         plain: "#959eab",
+         bronze: "#e3965a",
+         silver: "#aac6ea",
+         gold: "#f5d142",
+         diamond: "#66e6f5",
+         emerald: "#5fe08a",
+         amethyst: "#c79bff",
+         ruby: "#ff6b81"
+       };
+ 
+     function Qk(kk) {
+       return Kk[function(kk) {
+         var ek;
+         return (null !== (ek = uk.findLast((ek => {
+           let [, Ck] = ek;
+           return kk >= Ck
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L747-L752` → after: `L489-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L489-L495) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L747-L752)

```diff
-     function pZ() {
-       return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
-     }
- 
-     function yZ() {
-       sZ = null
+     function Kk(kk) {
+       const ek = new Set(kk.filter((kk => {
+           var ek;
+           return "string" === typeof kk && (null === (ek = (0, Sk.m)(kk)) || void 0 === ek ? void 0 : ek.scope) === Tk.ib
+         }))),
+         Ck = wk.g.filter((kk => ek.has(kk)));
+       return [...new Set([...Ck, ...ek])].slice(0, Yk)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L755` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L498) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L755)

```diff
-   45099: (ZZ, fZ, QZ) => {
+   40283: (kk, ek, Ck) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L757-L828` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L500) · [Before (L757-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L757-L828)

```diff
-       d: () => pZ,
-       g: () => GZ
-     });
-     var aZ = QZ(4768);
- 
-     function sZ(ZZ, fZ) {
-       let QZ = 0;
-       for (const GZ in ZZ.unlocks) {
-         var sZ;
-         (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
-       }
-       return QZ
-     }
- 
-     function GZ(ZZ) {
-       const {
- ... (56 more removed lines; see GitHub link above)
+       c: () => Xk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L831-L832` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/297.js#L503) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/297.js#L831-L832)

```diff
-   },
-   44987: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [298];
+ export const ids = [296, 298];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   40074: (ZZ, fZ, QZ) => {
+   45120: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       GameAchievementsPanel: () => bk,
+       default: () => qk
+     });
+     Ck(42730);
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(1340),
+       ik = Ck(42752),
+       Gk = Ck(45135),
+       Vk = Ck(1510),
+       Yk = Ck(45123),
+       dk = Ck(1579),
+       uk = Ck(2007),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/298.js#L264) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/298.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       c: () => Xk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/298.js#L266) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/298.js#L9-L458)

```diff
-     var aZ = QZ(6689);
- 
-     function sZ() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const fZ = new BroadcastChannel(aZ.i);
-         fZ.postMessage({
-           stored: ZZ
-         }), fZ.close()
-       } catch {
-         return null
-       }
-       return ZZ
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const Xk = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [299];
+ export const ids = [296, 299];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L212) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   40076: (ZZ, fZ, QZ) => {
+   45286: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Jk,
+       f: () => Kk
+     });
+     Ck(45176);
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(1510),
+       ik = Ck(1579),
+       Gk = Ck(42737),
+       Vk = Ck(45172),
+       Yk = Ck(42769),
+       dk = Ck(45292),
+       uk = Ck(1402);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L9` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L214) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L6-L9)

```diff
-       packDisplayName: () => uZ,
-       packModelMessage: () => qZ,
-       packModelSummary: () => hZ,
-       refusedPackModels: () => zZ
+       default: () => Hk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11-L21` → after: `L216-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L216-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L216-L762) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L11-L21)

```diff
-     var aZ = QZ(6615),
-       sZ = QZ(6619);
-     const GZ = "DRACO",
-       pZ = 0,
-       yZ = 1,
-       rZ = 0,
-       NZ = 1,
-       gZ = 32768;
- 
-     function IZ(ZZ) {
-       const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+     var Xk = Ck(62),
+       Sk = Ck(447),
+       Tk = Ck(21),
+       wk = Ck(1369),
+       ik = Ck(1386),
+       Gk = Ck(45155),
+       Vk = Ck(2278),
+       Yk = Ck(45159);
+ 
+     function dk(kk) {
+       switch (kk.kind) {
+         case "unlock":
+           return [kk.event.key];
+         case "moreUnlocks":
+           return kk.events.map((kk => kk.key));
+         case "backfill":
+ ... (531 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L23-L36` → after: `L764-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L764-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L764-L793) · [Before (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L23-L36)

```diff
-       const aZ = () => {
-           if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
-           return ZZ[QZ++]
-         },
-         sZ = () => {
-           if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
-           const aZ = fZ.getUint32(QZ, !0);
-           return QZ += 4, aZ
-         },
-         IZ = () => {
-           let ZZ = 0;
-           for (let fZ = 0; fZ < 35; fZ += 7) {
-             const QZ = aZ();
-             if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
+       for (const Tk in kk.unlocks) {
+         var Sk;
+         (null === (Sk = (0, Xk.m)(Tk)) || void 0 === Sk ? void 0 : Sk.scope) === ek && Ck++
+       }
+       return Ck
+     }
+ 
+     function Tk(kk) {
+       const {
+         creatorSet: ek
+       } = kk, Ck = [];
+       if (ek) {
+         const {
+           scope: Tk,
+           name: wk
+         } = ek.game, ik = ek.achievements.map((ek => {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L38-L152` → after: `L795-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L795-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L795-L812) · [Before (L38-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let ZZ = 0; ZZ < GZ.length; ZZ++)
-           if (aZ() !== GZ.charCodeAt(ZZ)) return null;
-         const fZ = aZ(),
-           CZ = aZ(),
-           KZ = aZ(),
-           vZ = aZ(),
-           uZ = aZ() | aZ() << 8;
-         if (2 !== fZ) return null;
-         0 !== (uZ & gZ) && function(ZZ, fZ, QZ) {
-           const aZ = () => {
-               fZ(QZ())
-             },
-             sZ = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         Ck.push({
+           scope: Tk,
+           name: wk,
+           current: !0,
+           unlocked: Sk(kk, Tk),
+           total: ik.length,
+           achievements: [...ik.filter((kk => null !== kk.unlockedAt)), ...ik.filter((kk => null === kk.unlockedAt))]
+         })
+       }
+       for (const Xk of kk.creatorGames) Xk.scope !== (null === ek || void 0 === ek ? void 0 : ek.game.scope) && Ck.push({
+         scope: Xk.scope,
+         name: Xk.name,
+         current: !1,
+         unlocked: Sk(kk, Xk.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L157-L163` → after: `L817-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L817-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/299.js#L817-L832) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/299.js#L157-L163)

```diff
-       const QZ = Object.keys(fZ);
-       if (0 === QZ.length) return null;
-       if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
-       const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
-       return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
-     }
-   }
+       const Ck = (0, Xk.m)(ek);
+       if (!Ck || !(0, Xk.k)(Ck.scope)) return null;
+       const [Sk] = Tk(kk), wk = null !== Sk && void 0 !== Sk && Sk.current && Sk.scope === Ck.scope ? Sk.achievements.find((kk => kk.key === ek)) : void 0;
+       return wk ? {
+         ...wk,
+         gameName: Sk.name
+       } : null
+     }
+   },
+   40283: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     const Xk = 10
+   },
+   45176: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L10) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L5)

```diff
-   43296: (ZZ, fZ, QZ) => {
+   40374: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Sk,
+       i: () => Tk
+     });
+     var Xk = Ck(6880);
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L12-L22) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const ek = new BroadcastChannel(Xk.j);
+         ek.postMessage({
+           stored: kk
+         }), ek.close()
+       } catch {
+         return null
+       }
+       return kk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L26-L47) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L11)

```diff
-       return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
+       const ek = "object" === typeof kk && null !== kk ? kk.stored : null;
+       return "string" === typeof ek ? ek : null
+     }
+   },
+   40371: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => wk,
+       i: () => Sk,
+       j: () => Tk
+     });
+     var Xk = Ck(6880);
+     async function Sk(kk, ek, Ck) {
+       let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const Tk = wk(await kk.getItem(Xk.f, ek));
+       if (null === Tk || Sk()) return null;
+       const ik = await kk.getItem(Xk.i, ek);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L51-L53) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L15)

```diff
-       return ZZ instanceof ArrayBuffer
+       return (0, Xk.s)() ? Promise.resolve(null) : Sk(kk, !1, (kk => {
+         console.error("Error removing temporary texture pack: ", kk)
+       }), Xk.s)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L57-L59) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L19-L37)

```diff
-       return !!aZ() && Buffer.isBuffer(ZZ)
-     }
-     var yZ = QZ(43301).d,
-       rZ = QZ(43303).c,
-       NZ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     fZ.c = function(ZZ) {
-       if (!sZ(ZZ) && !GZ(ZZ) && !pZ(ZZ)) throw new TypeError(NZ);
-       var fZ = !1,
-         QZ = !1;
-       sZ(ZZ) ? fZ = !0 : GZ(ZZ) && (QZ = !0, ZZ = new Uint8Array(ZZ));
-       var aZ, yZ, gZ, IZ = new rZ(ZZ),
-         CZ = IZ.maxCompressedLength();
-       if (fZ ? (aZ = new Uint8Array(CZ), gZ = IZ.compressToBuffer(aZ)) : QZ ? (aZ = new ArrayBuffer(CZ), yZ = new Uint8Array(aZ), gZ = IZ.compressToBuffer(yZ)) : (aZ = Buffer.alloc(CZ), gZ = IZ.compressToBuffer(aZ)), !aZ.slice) {
-         var KZ = new Uint8Array(Array.prototype.slice.call(aZ, 0, gZ));
-         if (fZ) return KZ;
-         if (QZ) return KZ.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof kk || null === kk) return null;
+       const ek = kk.metaData;
+       return "object" !== typeof ek || null === ek || "string" !== typeof ek.id ? null : kk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L62-L64) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L40-L48)

```diff
-   43303: (ZZ, fZ) => {
-     var QZ = new Array(15);
- 
-     function aZ(ZZ, fZ) {
-       return 506832829 * ZZ >>> fZ
-     }
- 
-     function sZ(ZZ, fZ) {
-       return ZZ[fZ] + (ZZ[fZ + 1] << 8) + (ZZ[fZ + 2] << 16) + (ZZ[fZ + 3] << 24)
+   56197: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return null === kk.gameSource ? "player" : "customGame"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L74-L75) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L51-L52)

```diff
-     function GZ(ZZ, fZ, QZ) {
-       return ZZ[fZ] === ZZ[QZ] && ZZ[fZ + 1] === ZZ[QZ + 1] && ZZ[fZ + 2] === ZZ[QZ + 2] && ZZ[fZ + 3] === ZZ[QZ + 3]
+     function Tk(kk) {
+       return "" === kk || "string" === typeof kk && Sk.test(kk)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L78-L89) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L55-L61)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       return QZ <= 60 ? (aZ[sZ] = QZ - 1 << 2, sZ += 1) : QZ < 256 ? (aZ[sZ] = 240, aZ[sZ + 1] = QZ - 1, sZ += 2) : (aZ[sZ] = 244, aZ[sZ + 1] = QZ - 1 & 255, aZ[sZ + 2] = QZ - 1 >>> 8, sZ += 3),
-         function(ZZ, fZ, QZ, aZ, sZ) {
-           var GZ;
-           for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
-         }(ZZ, fZ, aZ, sZ, QZ), sZ + QZ
-     }
+     function wk(kk) {
+       return "object" === typeof kk && null !== kk && ("earth" === kk.type || Object.entries(kk).every((kk => {
+         let [ek, Ck] = kk;
+         return "type" === ek || Tk(Ck)
+       })))
+     }
+     const ik = /(?:src|image|image-set|cross-fade)\(/i,
+       Gk = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       Vk = /url\(/gi,
+       Yk = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       dk = new Set([...Yk.map((kk => new URL(kk).origin)), "https://fonts.gstatic.com"]),
+       uk = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L91-L110) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L63-L64)

```diff
-     function yZ(ZZ, fZ, QZ, aZ) {
-       return aZ < 12 && QZ < 2048 ? (ZZ[fZ] = 1 + (aZ - 4 << 2) + (QZ >>> 8 << 5), ZZ[fZ + 1] = 255 & QZ, fZ + 2) : (ZZ[fZ] = 2 + (aZ - 1 << 2), ZZ[fZ + 1] = 255 & QZ, ZZ[fZ + 2] = QZ >>> 8, fZ + 3)
+     function Kk(kk) {
+       var ek, Ck;
+       if (kk.includes("\\") || ik.test(kk)) return !0;
+       const Xk = [...kk.matchAll(Gk)];
+       return Xk.length !== (null !== (ek = null === (Ck = kk.match(Vk)) || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0) || !Xk.every((kk => {
+         var ek, Ck, Xk;
+         let {
+           groups: Sk
+         } = kk;
+         return function(kk) {
+           try {
+             return Yk.every((ek => {
+               const Ck = new URL(kk, ek);
+               return "data:" === Ck.protocol || dk.has(Ck.origin) || uk.has(Ck.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L113-L117) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L67-L69)

```diff
-     function rZ(ZZ, fZ, QZ, aZ) {
-       for (; aZ >= 68;) fZ = yZ(ZZ, fZ, QZ, 64), aZ -= 64;
-       return aZ > 64 && (fZ = yZ(ZZ, fZ, QZ, 60), aZ -= 60), yZ(ZZ, fZ, QZ, aZ)
+     function Qk(kk) {
+       var ek, Ck, Xk, Sk, ik, Gk, Vk;
+       const Yk = [...Object.values(null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {}), ...Object.values(null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {})],
+         dk = [...Object.values(null !== (Xk = null === (Sk = kk.customCss) || void 0 === Sk ? void 0 : Sk.fontFaces) && void 0 !== Xk ? Xk : {}), ...Object.values(null !== (ik = null === (Gk = kk.customCss) || void 0 === Gk ? void 0 : Gk.classStyles) && void 0 !== ik ? ik : {})]. … [truncated]
+       return !Yk.every(Tk) || !Object.values(null !== (Vk = kk.skyBoxes) && void 0 !== Vk ? Vk : {}).every(wk) || dk.some((kk => "string" === typeof kk && Kk(kk)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L120-L135) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L72-L103)

```diff
-     function NZ(ZZ, fZ, yZ, NZ, gZ) {
-       for (var IZ = 1; 1 << IZ <= yZ && IZ <= 14;) IZ += 1;
-       var CZ = 32 - (IZ -= 1);
-       "undefined" === typeof QZ[IZ] && (QZ[IZ] = new Uint16Array(1 << IZ));
-       var KZ, vZ = QZ[IZ];
-       for (KZ = 0; KZ < vZ.length; KZ++) vZ[KZ] = 0;
-       var uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ = fZ + yZ,
-         SZ = fZ,
-         LZ = fZ,
-         eZ = !0;
-       if (yZ >= 15)
-         for (uZ = WZ - 15, zZ = aZ(sZ(ZZ, fZ += 1), CZ); eZ;) {
-           nZ = 32, hZ = fZ;
-           do {
-             if (qZ = zZ, JZ = nZ >>> 5, nZ += 1, hZ = (fZ = hZ) + JZ, fZ > uZ) {
-               eZ = !1;
- ... (16 more removed lines; see GitHub link above)
+     function Jk(kk, ek) {
+       if (null === kk || "player" === ek || !Qk(kk)) return kk;
+       const Ck = {
+         ...kk
+       };
+       return kk.textureOverrides && (Ck.textureOverrides = xk(kk.textureOverrides, Tk, "texture")), kk.modelOverrides && (Ck.modelOverrides = xk(kk.modelOverrides, Tk, "model")), kk.skyBoxes && (Ck.skyBoxes = xk(kk.skyBoxes, wk, "sky")), kk.customCss && (Ck.customCss = function(k … [truncated]
+         const ek = kk => xk(kk, (kk => "string" === typeof kk && !Kk(kk)), "CSS"),
+           {
+             fontFaces: Ck,
+             classStyles: Xk
+           } = Pk(kk) ? kk : {},
+           Sk = {};
+         for (const [Tk, wk] of Object.entries(Pk(Xk) ? Xk : {})) Sk[Tk] = ek(wk);
+         return {
+           fontFaces: (Array.isArray(Ck) ? Ck : []).map(ek),
+           classStyles: Sk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L137) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L105)

```diff
-       return LZ < WZ && (gZ = pZ(ZZ, LZ, WZ - LZ, NZ, gZ)), gZ
+       }(kk.customCss)), Ck
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L109-L138` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L141) · [Before (L109-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L109-L138)

```diff
-       this.array = ZZ
-     }
-     gZ.prototype.maxCompressedLength = function() {
-       var ZZ = this.array.length;
-       return 32 + ZZ + Math.floor(ZZ / 6)
-     }, gZ.prototype.compressToBuffer = function(ZZ) {
-       var fZ, QZ = this.array,
-         aZ = QZ.length,
-         sZ = 0,
-         GZ = 0;
-       for (GZ = function(ZZ, fZ, QZ) {
-           do {
-             fZ[QZ] = 127 & ZZ, (ZZ >>>= 7) > 0 && (fZ[QZ] += 128), QZ += 1
-           } while (ZZ > 0);
-           return QZ
-         }(aZ, ZZ, GZ); sZ < aZ;) GZ = NZ(QZ, sZ, fZ = Math.min(aZ - sZ, 65536), ZZ, GZ), sZ += fZ;
- ... (14 more removed lines; see GitHub link above)
+       return "object" === typeof kk && null !== kk && !Array.isArray(kk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L141-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L144-L155) · [Before (L141-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L141-L198)

```diff
-     function GZ(ZZ) {
-       this.array = ZZ, this.pos = 0
-     }
-     GZ.prototype.readUncompressedLength = function() {
-       for (var ZZ, fZ, QZ = 0, aZ = 0; aZ < 32 && this.pos < this.array.length;) {
-         if (ZZ = this.array[this.pos], this.pos += 1, (fZ = 127 & ZZ) << aZ >>> aZ !== fZ) return -1;
-         if (QZ |= fZ << aZ, ZZ < 128) return QZ;
-         aZ += 7
-       }
-       return -1
-     }, GZ.prototype.uncompressToBuffer = function(ZZ) {
-       for (var fZ, GZ, pZ, yZ, rZ = this.array, NZ = rZ.length, gZ = this.pos, IZ = 0; gZ < rZ.length;)
-         if (fZ = rZ[gZ], gZ += 1, 0 === (3 & fZ)) {
-           if ((GZ = 1 + (fZ >>> 2)) > 60) {
-             if (gZ + 3 >= NZ) return !1;
-             pZ = GZ - 60, GZ = 1 + ((GZ = rZ[gZ] + (rZ[gZ + 1] << 8) + (rZ[gZ + 2] << 16) + (rZ[gZ + 3] << 24)) & QZ[pZ]), gZ += pZ
- ... (42 more removed lines; see GitHub link above)
+     function xk(kk, ek, Ck) {
+       const Xk = Object.entries(Pk(kk) ? kk : {}),
+         Sk = Xk.filter((kk => {
+           let [, Ck] = kk;
+           return !ek(Ck)
+         }));
+       if (Sk.length > 0) {
+         const kk = Sk.map((kk => {
+           let [ek] = kk;
+           return ek
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Ck} files that name another site: ${kk.join(", ")}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L202` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L163) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L202)

```diff
-   43439: (ZZ, fZ, QZ) => {
+   56206: (kk, ek, Ck) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L206-L306` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L167) · [Before (L206-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L206-L306)

```diff
-       j: () => NZ,
-       k: () => KZ,
-       m: () => pZ,
-       p: () => vZ
-     });
-     var aZ = QZ(43445);
-     const sZ = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       GZ = [-1, 1, 2, 3, 4, 5, 6, 8],
-       pZ = ZZ => {
-         if (!ZZ || ZZ.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const fZ = new aZ.e(ZZ),
-           QZ = yZ(fZ),
-           {
-             frequencyIndex: sZ,
-             sampleRate: pZ
-           } = rZ(fZ),
- ... (85 more removed lines; see GitHub link above)
+       j: () => ck
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L185) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L310-L313)

```diff
-         this.bytes = ZZ, this.pos = 0
-       }
-       seekToByte(ZZ) {
-         this.pos = 8 * ZZ
+         this.host = kk, this.ready = void 0, this.state = Kk, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L187-L190) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L315-L320)

```diff
-       readBit() {
-         const ZZ = Math.floor(this.pos / 8),
-           fZ = this.bytes[ZZ] ?? 0,
-           QZ = 7 - (7 & this.pos),
-           aZ = (fZ & 1 << QZ) >> QZ;
-         return this.pos++, aZ
+       readyWithin(kk) {
+         return Promise.race([this.ready, new Promise((ek => {
+           setTimeout(ek, kk)
+         }))])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L192-L193) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L322-L326)

```diff
-       readBits(ZZ) {
-         if (1 === ZZ) return this.readBit();
-         let fZ = 0;
-         for (let QZ = 0; QZ < ZZ; QZ++) fZ <<= 1, fZ |= this.readBit();
-         return fZ
+       current() {
+         return this.state
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L195-L198) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L328-L334)

```diff
-       writeBits(ZZ, fZ) {
-         const QZ = this.pos + ZZ;
-         for (let aZ = this.pos; aZ < QZ; aZ++) {
-           const ZZ = Math.floor(aZ / 8);
-           let sZ = this.bytes[ZZ];
-           const GZ = 7 - (7 & aZ);
-           sZ &= ~(1 << GZ), sZ |= (fZ & 1 << QZ - aZ - 1) >> QZ - aZ - 1 << GZ, this.bytes[ZZ] = sZ
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L201-L204) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L338-L342)

```diff
-       copyBits(ZZ, fZ) {
-         let QZ = 0;
-         for (; QZ < ZZ - 7; QZ += 8) this.writeBits(8, fZ.readBits(8));
-         const aZ = ZZ - QZ;
-         aZ > 0 && this.writeBits(aZ, fZ.readBits(aZ))
+       onPlayerPackChange(kk) {
+         return this.ownListeners.add(kk), () => {
+           this.ownListeners.delete(kk)
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L206-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const ZZ = this.pos / 8,
-           fZ = this.bytes[ZZ] ?? 0;
-         return this.pos += 8, fZ
+       isUsingCustomGameTexturePack(kk) {
+         return (0, dk.f)(this.state, kk)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L209-L210) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L350-L351)

```diff
-       skipBits(ZZ) {
-         this.pos += ZZ
+       setGamePackConfirm(kk) {
+         this.confirmGamePack = kk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L212-L217) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(kk) {
+         return this.listeners.set(kk, null), this.ready.then((() => {
+           this.deliver(kk)
+         })), () => {
+           this.listeners.delete(kk)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L219-L226) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L356-L358)

```diff
-       clone() {
-         const ZZ = new aZ(this.bytes);
-         return ZZ.pos = this.pos, ZZ
+       async setPlayerPack(kk) {
+         const ek = Pk(kk) ? null : kk;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ek), this.change({
+           pack: ek,
+           gameSource: null
+         }, !1);
+         const Ck = await this.storePlayerPack(ek);
+         return Ck && this.announce(), Ck
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L360-L427` → after: `L228-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L228-L240) · [Before (L360-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L360-L427)

```diff
-     }
-   },
-   43460: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => BZ,
-       h: () => rZ,
-       j: () => Zf,
-       m: () => xZ,
-       q: () => NZ,
-       u: () => OZ,
-       x: () => vf,
-       A: () => zZ,
-       E: () => hZ,
-       I: () => wZ,
-       M: () => JZ,
-       Q: () => PZ,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(kk, ek, Ck) {
+         let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== Ck && void 0 !== Ck ? Ck : performance.now() + Yk.e) - performance.now()));
+         const Tk = ++this.picks,
+           wk = () => this.pK || this.picks !== Tk || !Sk(),
+           ik = () => {
+             this.pK || this.picks !== Tk || Sk() || this.usePlayerPack()
+           },
+           Gk = (0, Xk.k)(kk) ? (0, Xk.u)(kk) : null;
+         if (null === Gk) return void this.usePlayerPack();
+         let dk = null,
+           Kk = null;
+         const Qk = function(kk) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L429-L467` → after: `L242-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L242-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L242-L251) · [Before (L429-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L429-L467)

```diff
-           1 === fZ ? ZZ = aZ.getUint8(QZ) : 2 === fZ ? ZZ = aZ.getUint16(QZ, !1) : 3 === fZ ? ZZ = (0, sZ.Eb)(aZ, QZ, !1) : ((0, sZ.V)(4 === fZ), ZZ = aZ.getUint32(QZ, !1)), QZ += fZ, yield {
-             offset: QZ,
-             length: ZZ
-           }, QZ += ZZ
-         }
-       },
-       vZ = ZZ => 31 & ZZ,
-       uZ = ZZ => {
-         const fZ = [],
-           QZ = ZZ.length;
-         for (let aZ = 0; aZ < QZ; aZ++) aZ + 2 < QZ && 0 === ZZ[aZ] && 0 === ZZ[aZ + 1] && 3 === ZZ[aZ + 2] ? (fZ.push(0, 0), aZ += 2) : fZ.push(ZZ[aZ]);
-         return new Uint8Array(fZ)
-       },
-       qZ = new Uint8Array([0, 0, 0, 1]),
-       zZ = ZZ => {
-         const fZ = ZZ.reduce(((ZZ, fZ) => ZZ + qZ.byteLength + fZ.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const Ck = new Promise(((Ck, Xk) => {
+             ek = setTimeout((() => {
+               Xk(new Error(`no answer in ${kk} ms`))
+             }), kk)
+           }));
+           return Ck.catch((() => {})), {
+             passed: Ck,
+             clear: () => {
+               clearTimeout(ek)
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L469-L473` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L253) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L469-L473)

```diff
-           GZ += fZ, aZ.set(pZ, GZ), GZ += pZ.byteLength
-         }
-         return aZ
-       },
-       oZ = ZZ => {
+         }(2e4);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L475-L501` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L255-L258) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L475-L501)

```diff
-           const fZ = [],
-             QZ = [],
-             aZ = [];
-           for (const sZ of CZ(ZZ)) {
-             const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
-               pZ = vZ(GZ[0]);
-             pZ === rZ.SPS ? fZ.push(GZ) : pZ === rZ.PPS ? QZ.push(GZ) : pZ === rZ.SPS_EXT && aZ.push(GZ)
-           }
-           if (0 === fZ.length) return null;
-           if (0 === QZ.length) return null;
-           const GZ = fZ[0],
-             pZ = bZ(GZ);
-           (0, sZ.V)(null !== pZ);
-           const yZ = 100 === pZ.profileIdc || 110 === pZ.profileIdc || 122 === pZ.profileIdc || 144 === pZ.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const kk = await Promise.race([ek.packKey(Gk), Qk.passed]);
+           if (null !== kk && this.onGamePack && this.state.gameSource === kk) return void ik();
+           if (null !== kk && kk === this.skippedKey) return void(this.pK || this.picks !== Tk || this.usePlayerPack());
+           dk = null === kk ? null : await Promise.race([Jk(Gk, kk, ek), Qk.passed])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L503-L525` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L260-L262) · [Before (L503-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L503-L525)

```diff
-           return GZ.b._error("Error building AVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       nZ = ZZ => {
-         const fZ = [];
-         fZ.push(ZZ.configurationVersion), fZ.push(ZZ.avcProfileIndication), fZ.push(ZZ.profileCompatibility), fZ.push(ZZ.avcLevelIndication), fZ.push(252 | 3 & ZZ.lengthSizeMinusOne), fZ.push(224 | 31 & ZZ.sequenceParameterSets.length);
-         for (const QZ of ZZ.sequenceParameterSets) {
-           const ZZ = QZ.byteLength;
-           fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
-           for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
-         }
-         fZ.push(ZZ.pictureParameterSets.length);
-         for (const QZ of ZZ.pictureParameterSets) {
-           const ZZ = QZ.byteLength;
-           fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
-           for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
- ... (7 more removed lines; see GitHub link above)
+           const kk = !this.pK && this.picks === Tk && this.holdsOtherGamePack(Gk);
+           this.host.warn(`the texture pack of ${Gk} didn't load: ${kk?"the player's own shows":"the pack in play stays"}`, ck), kk && this.usePlayerPack(), ik(), Kk = {
+             error: ck
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L527-L530` → after: `L264-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L264-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L264-L285) · [Before (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L527-L530)

```diff
-         }
-         return new Uint8Array(fZ)
-       },
-       JZ = ZZ => {
+         } finally {
+           Qk.clear()
+         }
+         if (null !== Kk) return void(wk() || this.isUsingCustomGameTexturePack(Gk) || !await this.retryAfterFailure(Gk, Kk.error) || wk() || await this.packForGame(kk, ek, void 0, Sk));
+         if (wk()) return void ik();
+         null !== dk && (0, Vk.g)(dk.pack) && (this.host.warn(`the texture pack of ${Gk} names files on other sites: the player's own shows`, null), dk = null);
+         const Pk = null !== dk && null !== this.playerPack && (0, uk.c)(dk.pack, this.playerPack),
+           xk = null === dk || Pk || await this.confirmed(dk.pack, Gk) ? null : dk.key;
+         wk() ? ik() : (null !== xk && (this.skippedKey = xk, dk = null), null === dk ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: dk.pack,
+           gameSource: dk.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L532-L577` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L287) · [Before (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L532-L577)

```diff
-           const fZ = (0, sZ.xd)(ZZ);
-           let QZ = 0;
-           const aZ = fZ.getUint8(QZ++),
-             GZ = fZ.getUint8(QZ++),
-             pZ = fZ.getUint8(QZ++),
-             yZ = fZ.getUint8(QZ++),
-             rZ = 3 & fZ.getUint8(QZ++),
-             NZ = 31 & fZ.getUint8(QZ++),
-             gZ = [];
-           for (let sZ = 0; sZ < NZ; sZ++) {
-             const aZ = fZ.getUint16(QZ, !1);
-             QZ += 2, gZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
-           }
-           const IZ = fZ.getUint8(QZ++),
-             CZ = [];
-           for (let sZ = 0; sZ < IZ; sZ++) {
- ... (30 more removed lines; see GitHub link above)
+           return await Ck(kk, ek)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L579` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L289) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L579)

```diff
-           return GZ.b._error("Error deserializing AVC Decoder Configuration Record:", fZ), null
+           return this.host.warn(`the texture pack prompt of ${ek} failed: the pack is skipped`, Xk), !1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L581-L648` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L291-L295) · [Before (L581-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L581-L648)

```diff
-       },
-       cZ = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
-         4: {
-           num: 16,
- ... (52 more removed lines; see GitHub link above)
+       }
+       async retryAfterFailure(kk, ek) {
+         var Ck;
+         const Xk = null === (Ck = this.confirmGamePack) || void 0 === Ck ? void 0 : Ck.failed;
+         if (void 0 === Xk) return !1;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L650-L776` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L297) · [Before (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L650-L776)

```diff
-           const fZ = uZ(ZZ),
-             QZ = new gZ.e(fZ);
-           QZ.skipBits(1), QZ.skipBits(2);
-           if (7 !== QZ.readBits(5)) return null;
-           const GZ = QZ.readAlignedByte(),
-             pZ = QZ.readAlignedByte(),
-             yZ = QZ.readAlignedByte();
-           (0, sZ.Pc)(QZ);
-           let rZ = 1,
-             NZ = 0,
-             IZ = 0,
-             CZ = 0;
-           if (100 === GZ || 110 === GZ || 122 === GZ || 244 === GZ || 44 === GZ || 83 === GZ || 86 === GZ || 118 === GZ || 128 === GZ) {
-             rZ = (0, sZ.Pc)(QZ), 3 === rZ && (CZ = QZ.readBits(1)), NZ = (0, sZ.Pc)(QZ), IZ = (0, sZ.Pc)(QZ), QZ.skipBits(1);
-             if (QZ.readBits(1))
-               for (let ZZ = 0; ZZ < (3 !== rZ ? 8 : 12); ZZ++) {
- ... (111 more removed lines; see GitHub link above)
+           return await Xk(kk, ek)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L778` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L299) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L778)

```diff
-           return GZ.b._error("Error parsing AVC SPS:", fZ), null
+           return this.host.warn(`the texture pack failure prompt of ${kk} failed: the pack is skipped`, ek), !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L780-L795` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L301-L307) · [Before (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L780-L795)

```diff
-       },
-       AZ = ZZ => {
-         const fZ = (0, sZ.Pc)(ZZ);
-         ZZ.skipBits(4), ZZ.skipBits(4);
-         for (let QZ = 0; QZ <= fZ; QZ++)(0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), ZZ.skipBits(1);
-         ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5)
-       },
-       WZ = (ZZ, fZ) => {
-         if (fZ.description) {
-           const QZ = 3 & (0, sZ.yd)(fZ.description)[21];
-           return KZ(ZZ, QZ + 1)
-         }
-         return CZ(ZZ)
-       },
-       SZ = ZZ => ZZ >> 1 & 63,
-       LZ = ZZ => {
+       }
+       async readPlayerPack() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== kk && this.ownAnnouncements.delete(kk)) return;
+         await this.ready;
+         const ek = this.ownChanges;
+         let Ck;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L797-L937` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L309) · [Before (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L797-L937)

```diff
-           const fZ = [],
-             QZ = [],
-             aZ = [],
-             pZ = [];
-           for (const sZ of CZ(ZZ)) {
-             const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
-               yZ = SZ(GZ[0]);
-             yZ === NZ.VPS_NUT ? fZ.push(GZ) : yZ === NZ.SPS_NUT ? QZ.push(GZ) : yZ === NZ.PPS_NUT ? aZ.push(GZ) : yZ !== NZ.PREFIX_SEI_NUT && yZ !== NZ.SUFFIX_SEI_NUT || pZ.push(GZ)
-           }
-           if (0 === QZ.length || 0 === aZ.length) return null;
-           const yZ = (ZZ => {
-             try {
-               const fZ = new gZ.e(uZ(ZZ));
-               fZ.skipBits(16), fZ.readBits(4);
-               const QZ = fZ.readBits(3),
-                 aZ = fZ.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           Ck = await this.host.store.getItem(wk.b, !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L939-L1061` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L311) · [Before (L939-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L939-L1061)

```diff
-           return GZ.b._error("Error building HEVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       eZ = (ZZ, fZ) => {
-         const QZ = ZZ.readBits(2),
-           aZ = ZZ.readBits(1),
-           sZ = ZZ.readBits(5);
-         let GZ = 0;
-         for (let gZ = 0; gZ < 32; gZ++) GZ = GZ << 1 | ZZ.readBits(1);
-         const pZ = new Uint8Array(6);
-         for (let gZ = 0; gZ < 6; gZ++) pZ[gZ] = ZZ.readBits(8);
-         const yZ = ZZ.readBits(8),
-           rZ = [],
-           NZ = [];
-         for (let gZ = 0; gZ < fZ; gZ++) rZ.push(ZZ.readBits(1)), NZ.push(ZZ.readBits(1));
-         if (fZ > 0)
- ... (107 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Sk)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1063-L1065` → after: `L313-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L313-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L313-L365) · [Before (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1063-L1065)

```diff
-         return new Uint8Array(fZ)
-       },
-       PZ = ZZ => {
+         if (this.pK || this.ownChanges !== ek) return;
+         const Xk = xk(Ck);
+         (0, uk.f)(Xk, this.playerPack) || (this.ownChanges++, this.setOwn(Xk), this.onGamePack || this.change({
+           pack: Xk,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.pK = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: kk,
+ ... (37 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1067-L1129` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L367) · [Before (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1067-L1129)

```diff
-           const fZ = (0, sZ.xd)(ZZ);
-           let QZ = 0;
-           const aZ = fZ.getUint8(QZ++),
-             GZ = fZ.getUint8(QZ++),
-             pZ = GZ >> 6 & 3,
-             yZ = GZ >> 5 & 1,
-             rZ = 31 & GZ,
-             NZ = fZ.getUint32(QZ, !1);
-           QZ += 4;
-           const gZ = ZZ.subarray(QZ, QZ + 6);
-           QZ += 6;
-           const IZ = fZ.getUint8(QZ++),
-             CZ = (15 & fZ.getUint8(QZ++)) << 8 | fZ.getUint8(QZ++),
-             KZ = 3 & fZ.getUint8(QZ++),
-             vZ = 3 & fZ.getUint8(QZ++),
-             uZ = 7 & fZ.getUint8(QZ++),
- ... (47 more removed lines; see GitHub link above)
+           Xk = xk(await this.host.fetchLatest(ek))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1131-L1237` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L369) · [Before (L1131-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1131-L1237)

```diff
-           return GZ.b._error("Error deserializing HEVC Decoder Configuration Record:", fZ), null
-         }
-       };
-     var UZ;
-     ! function(ZZ) {
-       ZZ[ZZ.audAllowed = 0] = "audAllowed", ZZ[ZZ.beforeFirstVcl = 1] = "beforeFirstVcl", ZZ[ZZ.afterFirstVcl = 2] = "afterFirstVcl", ZZ[ZZ.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ZZ[ZZ.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(UZ || (UZ = {}));
-     const kZ = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (91 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${ek} didn't update to version ${Ck}`, Tk)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1239-L1359` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L371-L385) · [Before (L1239-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1239-L1359)

```diff
-       },
-       YZ = ZZ => {
-         for (const {
-             type: fZ,
-             data: QZ
-           }
-           of DZ(ZZ)) {
-           if (1 !== fZ) continue;
-           const ZZ = new gZ.e(QZ),
-             aZ = ZZ.readBits(3),
-             sZ = (ZZ.readBits(1), ZZ.readBits(1));
-           let GZ = 0,
-             pZ = 0,
-             yZ = 0;
-           if (sZ) GZ = ZZ.readBits(5);
-           else {
- ... (105 more removed lines; see GitHub link above)
+         null === Xk || this.pK || this.playerPack !== kk || (this.ownChanges++, this.setOwn(Xk), this.onGamePack || this.change({
+           pack: Xk,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Xk) && this.announce())
+       }
+       announce() {
+         const kk = (0, ik.e)();
+         null !== kk && this.ownAnnouncements.add(kk)
+       }
+       setOwn(kk) {
+         this.playerPack = kk;
+         for (const Ck of [...this.ownListeners]) try {
+           Ck()
+         } catch (ek) {
+           this.host.warn("a texture pack listener threw", ek)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1361-L1389` → after: `L387-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L387-L398) · [Before (L1361-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1361-L1389)

```diff
-       },
-       mZ = ZZ => {
-         if (ZZ.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== ZZ[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...ZZ.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const fZ = ZZ.length,
-           QZ = new Uint8Array(fZ);
-         for (let gZ = 0; gZ < fZ; gZ++) QZ[gZ] = ZZ[fZ - 1 - gZ];
-         const aZ = new gZ.e(QZ);
-         let sZ = 0;
-         for (; aZ.getBitsLeft() > 97;)
-           if (1 === aZ.readBits(1)) {
-             sZ = aZ.pos;
-             break
-           } if (0 === sZ) throw new Error("Invalid Setup header: framing bit not found.");
-         let GZ = 0,
- ... (13 more removed lines; see GitHub link above)
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(kk) {
+         try {
+           return null === kk ? (await this.host.store.removeItem(wk.b), !0) : await this.host.store.setItem(wk.b, kk)
+         } catch (ek) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ek), !1
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1391-L1398` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L400-L404) · [Before (L1391-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1391-L1398)

```diff
-         if (!pZ) throw new Error("Invalid Setup header: mode header not found.");
-         if (yZ > 63) throw new Error(`Unsupported mode count: ${yZ}.`);
-         const rZ = yZ;
-         aZ.pos = 0, aZ.skipBits(sZ);
-         const NZ = Array(rZ).fill(0);
-         for (let gZ = rZ - 1; gZ >= 0; gZ--) aZ.skipBits(40), NZ[gZ] = aZ.readBits(1);
-         return {
-           modeBlockflags: NZ
+       }
+       change(kk, ek) {
+         if (!this.pK) {
+           this.changes++, this.onGamePack = ek, this.state = kk;
+           for (const kk of [...this.listeners.keys()]) this.deliver(kk)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1400-L1477` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L406-L413) · [Before (L1400-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1400-L1477)

```diff
-       },
-       lZ = (ZZ, fZ, QZ) => {
-         switch (ZZ) {
-           case "avc":
-             for (const ZZ of ((ZZ, fZ) => {
-                 if (fZ.description) {
-                   const QZ = 3 & (0, sZ.yd)(fZ.description)[4];
-                   return KZ(ZZ, QZ + 1)
-                 }
-                 return CZ(ZZ)
-               })(QZ, fZ)) {
-               const fZ = QZ[ZZ.offset],
-                 aZ = vZ(fZ);
-               if (aZ >= rZ.NON_IDR_SLICE && aZ <= rZ.SLICE_DPC) return "delta";
-               if (aZ === rZ.IDR) return "key";
-               if (aZ === rZ.SEI && !(0, sZ.Rb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(kk) {
+         if (!this.pK && this.listeners.has(kk) && this.listeners.get(kk) !== this.state) {
+           this.listeners.set(kk, this.state);
+           try {
+             kk(this.state)
+           } catch (ek) {
+             this.host.warn("a texture pack listener threw", ek)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1485-L2897` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L424-L430) · [Before (L1485-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L1485-L2897)

```diff
-     var xZ;
-     ! function(ZZ) {
-       ZZ[ZZ.STREAMINFO = 0] = "STREAMINFO", ZZ[ZZ.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ZZ[ZZ.PICTURE = 6] = "PICTURE"
-     }(xZ || (xZ = {}));
-     const wZ = (ZZ, fZ, QZ) => {
-         const aZ = [ZZ],
-           GZ = sZ.td.encode(IZ.c);
-         let pZ = new Uint8Array(4 + GZ.length),
-           yZ = new DataView(pZ.buffer);
-         yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ);
-         const rZ = [],
-           NZ = (ZZ, fZ) => {
-             const QZ = `${ZZ}=${fZ}`,
-               GZ = sZ.td.encode(QZ);
-             pZ = new Uint8Array(4 + GZ.length), yZ = new DataView(pZ.buffer), yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ), rZ.push(ZZ)
-           };
- ... (1397 more removed lines; see GitHub link above)
+       const Sk = await Ck.packKey(kk);
+       if (null === Sk) return null;
+       const Tk = (0, Gk.e)(await Ck.fetchPack(Sk));
+       if (null === Tk) throw new Error(`no texture pack at ${Sk}`);
+       return {
+         pack: Tk,
+         key: Sk
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2900-L2952` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L433) · [Before (L2900-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L2900-L2952)

```diff
-     const pZ = ZZ => {
-         if (!ZZ || "object" !== typeof ZZ) throw new TypeError("tags must be an object.");
-         if (void 0 !== ZZ.title && "string" !== typeof ZZ.title) throw new TypeError("tags.title, when provided, must be a string.");
-         if (void 0 !== ZZ.description && "string" !== typeof ZZ.description) throw new TypeError("tags.description, when provided, must be a string.");
-         if (void 0 !== ZZ.artist && "string" !== typeof ZZ.artist) throw new TypeError("tags.artist, when provided, must be a string.");
-         if (void 0 !== ZZ.album && "string" !== typeof ZZ.album) throw new TypeError("tags.album, when provided, must be a string.");
-         if (void 0 !== ZZ.albumArtist && "string" !== typeof ZZ.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
-         if (void 0 !== ZZ.trackNumber && (!Number.isInteger(ZZ.trackNumber) || ZZ.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
-         if (void 0 !== ZZ.tracksTotal && (!Number.isInteger(ZZ.tracksTotal) || ZZ.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
-         if (void 0 !== ZZ.discNumber && (!Number.isInteger(ZZ.discNumber) || ZZ.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
-         if (void 0 !== ZZ.discsTotal && (!Number.isInteger(ZZ.discsTotal) || ZZ.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
-         if (void 0 !== ZZ.genre && "string" !== typeof ZZ.genre) throw new TypeError("tags.genre, when provided, must be a string.");
-         if (void 0 !== ZZ.date && (!(ZZ.date instanceof Date) || Number.isNaN(ZZ.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
-         if (void 0 !== ZZ.beatsPerMinute && (!Number.isInteger(ZZ.beatsPerMinute) || ZZ.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
-         if (void 0 !== ZZ.lyrics && "string" !== typeof ZZ.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
-         if (void 0 !== ZZ.images) {
- ... (37 more removed lines; see GitHub link above)
+ 
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2954-L3597` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L435) · [Before (L2954-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L2954-L3597)

```diff
-       if (!ZZ) throw new Error("Assertion failed.")
-     }
-     QZ.d(fZ, {
-       $c: () => jZ,
-       Bb: () => BZ,
-       Bc: () => vZ,
-       Bd: () => Jf,
-       C: () => XZ,
-       Eb: () => YZ,
-       Ed: () => Mf,
-       Fc: () => pZ,
-       G: () => WZ,
-       Gd: () => Df,
-       Hb: () => Zf,
-       Hd: () => JZ,
-       Ic: () => bf,
- ... (628 more removed lines; see GitHub link above)
+       return null === kk || kk.metaData.id === Sk.d
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L3599-L3632` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L437-L440) · [Before (L3599-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L3599-L3632)

```diff
-     const NZ = (ZZ, fZ) => {
-         if (ZZ.filePos < ZZ.start || ZZ.filePos + fZ > ZZ.end) throw new RangeError(`Tried reading [${ZZ.filePos}, ${ZZ.filePos+fZ}), but slice is [${ZZ.start}, ${ZZ.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       gZ = (ZZ, fZ) => {
-         NZ(ZZ, fZ);
-         const QZ = ZZ.bytes.subarray(ZZ.bufferPos, ZZ.bufferPos + fZ);
-         return ZZ.bufferPos += fZ, QZ
-       };
-     var IZ, CZ;
-     ! function(ZZ) {
-       ZZ[ZZ.Unsynchronisation = 128] = "Unsynchronisation", ZZ[ZZ.ExtendedHeader = 64] = "ExtendedHeader", ZZ[ZZ.ExperimentalIndicator = 32] = "ExperimentalIndicator", ZZ[ZZ.Footer = 16] = "Footer"
-     }(IZ || (IZ = {})),
-     function(ZZ) {
-       ZZ[ZZ.ISO_8859_1 = 0] = "ISO_8859_1", ZZ[ZZ.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ZZ[ZZ.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ZZ[ZZ.UTF_8 = 3] = "UTF_8"
-     }(CZ || (CZ = {}));
-     var KZ = QZ(43423);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function xk(kk) {
+       const ek = (0, Gk.e)(kk);
+       return Pk(ek) ? null : ek
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L3634-L3684` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L442-L448) · [Before (L3634-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L3634-L3684)

```diff
-     var uZ = QZ(43460),
-       qZ = QZ(43445);
-     var zZ = QZ(43472),
-       hZ = QZ(43469);
-     class oZ {
-       constructor(ZZ) {
-         this.writer = ZZ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(ZZ) {
-         this.helperView.setUint32(0, ZZ, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(ZZ) {
-         this.helperView.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), this.helperView.setUint32(4, ZZ, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(ZZ) {
-         for (let fZ = 0; fZ < ZZ.length; fZ++) this.helperView.setUint8(fZ % 8, ZZ.charCodeAt(fZ)), fZ % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function ck(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.c;
+       if (null === kk.pack) return null;
+       const {
+         packAssets: Xk
+       } = await Ck.e(63).then((() => Ck(67243)));
+       return Xk(kk, ek)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L3686-L8303` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/300.js#L450-L457) · [Before (L3686-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/300.js#L3686-L8303)

```diff
-     const nZ = new Uint8Array(8),
-       JZ = new DataView(nZ.buffer),
-       cZ = ZZ => [(ZZ % 256 + 256) % 256],
-       bZ = ZZ => (JZ.setUint16(0, ZZ, !1), [nZ[0], nZ[1]]),
-       AZ = ZZ => (JZ.setInt16(0, ZZ, !1), [nZ[0], nZ[1]]),
-       WZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[1], nZ[2], nZ[3]]),
-       SZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       LZ = ZZ => (JZ.setInt32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       eZ = ZZ => (JZ.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
-       MZ = ZZ => (JZ.setInt32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
-       XZ = ZZ => (JZ.setInt16(0, 256 * ZZ, !1), [nZ[0], nZ[1]]),
-       dZ = ZZ => (JZ.setInt32(0, 65536 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       EZ = ZZ => (JZ.setInt32(0, 2 ** 30 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       tZ = (ZZ, fZ) => {
-         const QZ = [];
-         let aZ = ZZ;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function Ak(kk) {
+       const ek = (0, wk.t)();
+       return null === ek ? () => {} : (ek.onmessage = ek => {
+         kk.readPlayerPack((0, ik.i)(ek.data))
+       }, () => {
+         ek.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/301.js#L4)

```diff
-   44389: (ZZ, fZ, QZ) => {
+   40378: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/301.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/301.js#L6)

```diff
-       default: () => GZ
+       packDisplayName: () => Jk,
+       packModelMessage: () => Pk,
+       packModelSummary: () => ck,
+       refusedPackModels: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/301.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L9)

```diff
-     var aZ = QZ(42033),
-       sZ = QZ.n(aZ);
+     var Xk = Ck(6821),
+       Sk = Ck(6823);
+     const Tk = "DRACO",
+       wk = 0,
+       ik = 1,
+       Gk = 0,
+       Vk = 1,
+       Yk = 32768;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/301.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/301.js#L11-L17)

```diff
-     function GZ() {
-       return sZ()('/*! For license information please see replayMoments.worker.f8f1c62d.worker.js.LICENSE.txt */\n(()=>{var ZZ={4:(ZZ,fZ,QZ)=>{var aZ=QZ(7),sZ=QZ(23);ZZ.exports={Protocol:aZ.Service,assemble:aZ.assembleProtocol},sZ.copyOwnProperties(aZ,ZZ.exports)},7:(ZZ,fZ,QZ)=>{ … [truncated]
-     }
-   },
-   42033: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       var sZ = self || window;
+     function dk(kk) {
+       const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
+       let Ck = 0;
+       const Xk = () => {
+           if (Ck >= kk.byteLength) throw new RangeError("past the stream");
+           return kk[Ck++]
+         },
+         Sk = () => {
+           if (Ck + 4 > kk.byteLength) throw new RangeError("past the stream");
+           const Xk = ek.getUint32(Ck, !0);
+           return Ck += 4, Xk
+         },
+         dk = () => {
+           let kk = 0;
+           for (let ek = 0; ek < 35; ek += 7) {
+             const Ck = Xk();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/301.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/301.js#L19-L24)

```diff
-         try {
-           var GZ;
-           try {
-             GZ = new sZ.Blob([ZZ])
-           } catch (NZ) {
-             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+         for (let kk = 0; kk < Tk.length; kk++)
+           if (Xk() !== Tk.charCodeAt(kk)) return null;
+         const ek = Xk(),
+           uk = Xk(),
+           Kk = Xk(),
+           Qk = Xk(),
+           Jk = Xk() | Xk() << 8;
+         if (2 !== ek) return null;
+         0 !== (Jk & Yk) && function(kk, ek, Ck) {
+           const Xk = () => {
+               ek(Ck())
+             },
+             Sk = () => {
+               let Ck = 1,
+                 Sk = !0;
+               for (; Ck > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/301.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/301.js#L33-L35)

```diff
-       } catch (NZ) {
-         if (!aZ) throw Error("Inline worker is not supported");
-         return new sZ[fZ](aZ, QZ)
+         if (Qk !== Vk) return null;
+         Xk(), uk < 2 && dk();
+         const xk = dk();
+         return {
+           faces: dk(),
+           vertices: xk,
+           minor: uk
+         }
+       } catch {
+         return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L12` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/302.js#L5-L8) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L12)

```diff
-   42041: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CAPPED_COUNTS_VISIT_CAP: () => GZ,
-       reportCappedWasmFailure: () => rZ,
-       reportUncappedWasmFailure: () => yZ,
-       reportWasmCrash: () => sZ,
-       reportWasmFailure: () => pZ
-     });
-     var aZ = QZ(2379);
+   43447: (kk, ek, Ck) => {
+     function Xk() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/302.js#L11-L60) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/302.js#L15)

```diff
-       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+       return kk instanceof Uint8Array && (!Xk() || !Buffer.isBuffer(kk))
+     }
+ 
+     function Tk(kk) {
+       return kk instanceof ArrayBuffer
+     }
+ 
+     function wk(kk) {
+       return !!Xk() && Buffer.isBuffer(kk)
+     }
+     var ik = Ck(43456).b,
+       Gk = Ck(43465).d,
+       Vk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     ek.d = function(kk) {
+       if (!Sk(kk) && !Tk(kk) && !wk(kk)) throw new TypeError(Vk);
+       var ek = !1,
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L20-L22` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/302.js#L64) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/302.js#L20-L22)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
-         context: sZ
-       })
+       return Xk < 12 && Ck < 2048 ? (kk[ek] = 1 + (Xk - 4 << 2) + (Ck >>> 8 << 5), kk[ek + 1] = 255 & Ck, ek + 2) : (kk[ek] = 2 + (Xk - 1 << 2), kk[ek + 1] = 255 & Ck, kk[ek + 2] = Ck >>> 8, ek + 3)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L28` → after: `L68-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L68-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/302.js#L68-L133) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/302.js#L26-L28)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
-         context: sZ
-       })
+       for (; Xk >= 68;) ek = ik(kk, ek, Ck, 64), Xk -= 64;
+       return Xk > 64 && (ek = ik(kk, ek, Ck, 60), Xk -= 60), ik(kk, ek, Ck, Xk)
+     }
+ 
+     function Vk(kk, ek, ik, Vk, Yk) {
+       for (var dk = 1; 1 << dk <= ik && dk <= 14;) dk += 1;
+       var uk = 32 - (dk -= 1);
+       "undefined" === typeof Ck[dk] && (Ck[dk] = new Uint16Array(1 << dk));
+       var Kk, Qk = Ck[dk];
+       for (Kk = 0; Kk < Qk.length; Kk++) Qk[Kk] = 0;
+       var Jk, Pk, xk, ck, Ak, yk, Uk, Rk, lk, pk, nk = ek + ik,
+         fk = ek,
+         Zk = ek,
+         ak = !0;
+       if (ik >= 15)
+         for (Jk = nk - 15, xk = Xk(Sk(kk, ek += 1), uk); ak;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L32-L34` → after: `L137-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L137-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/302.js#L137-L8303) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/302.js#L32-L34)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
-         context: sZ
-       })
+       var Sk;
+       for (Sk = 0; Sk < Xk; Sk++) kk[ek + Sk] = kk[ek - Ck + Sk]
+     }
+ 
+     function Tk(kk) {
+       this.array = kk, this.pos = 0
+     }
+     Tk.prototype.readUncompressedLength = function() {
+       for (var kk, ek, Ck = 0, Xk = 0; Xk < 32 && this.pos < this.array.length;) {
+         if (kk = this.array[this.pos], this.pos += 1, (ek = 127 & kk) << Xk >>> Xk !== ek) return -1;
+         if (Ck |= ek << Xk, kk < 128) return Ck;
+         Xk += 7
+       }
+       return -1
+     }, Tk.prototype.uncompressToBuffer = function(kk) {
+       for (var ek, Tk, wk, ik, Gk = this.array, Vk = Gk.length, Yk = this.pos, dk = 0; Yk < Gk.length;)
+ ... (8151 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L7)

```diff
-   44896: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       e: () => pZ
+   44557: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L10)

```diff
-     var aZ = QZ(2648);
-     let sZ = !1;
+     var Xk = Ck(42245),
+       Sk = Ck.n(Xk);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L13-L250` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/303.js#L12) · [Before (L13-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/303.js#L13-L250)

```diff
-       sZ = !0
-     }
- 
-     function pZ() {
-       sZ && (sZ = !1, (0, aZ.d)())
-     }
-   },
-   42760: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => pZ,
-       k: () => yZ
-     });
-     let aZ = !1;
-     const sZ = [];
- 
- ... (222 more removed lines; see GitHub link above)
+       return Sk()('/*! For license information please see replayMoments.worker.89fbe88e.worker.js.LICENSE.txt */\n(()=>{var kk={4:(kk,ek,Ck)=>{var Xk=Ck(9),Sk=Ck(27);kk.exports={Protocol:Xk.Service,assemble:Xk.assembleProtocol},Sk.copyOwnProperties(Xk,kk.exports)},9:(kk,ek,Ck)=>{ … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L290` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/303.js#L15-L19) · [Before (L253-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/303.js#L253-L290)

```diff
-   44857: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => CZ,
-       f: () => rZ,
-       g: () => gZ
-     });
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
-     const rZ = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ZZ) {
- ... (22 more removed lines; see GitHub link above)
+   42245: kk => {
+     kk.exports = function(kk, ek, Ck, Xk) {
+       var Sk = self || window;
+       try {
+         try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L292-L541` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/303.js#L21-L24) · [Before (L292-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/303.js#L292-L541)

```diff
-           if (ZZ) this.members.delete(aZ), fZ.removed.push({
-             playerId: aZ,
-             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
-           })
-         }
-         return fZ
-       }
-       has(ZZ) {
-         return this.members.has(ZZ)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
- ... (234 more removed lines; see GitHub link above)
+           try {
+             Tk = new Sk.Blob([kk])
+           } catch (Vk) {
+             (Tk = new(Sk.BlobBuilder || Sk.WebKitBlobBuilder || Sk.MozBlobBuilder || Sk.MSBlobBuilder)).append(kk), Tk = Tk.getBlob()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L543-L636` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/303.js#L26-L35) · [Before (L543-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/303.js#L543-L636)

```diff
-         }
-       },
-       tZ = {
-         localPos() {
-           const ZZ = (0, NZ.h)();
-           if (null === ZZ) return MZ;
-           const fZ = ZZ.api.apiView;
-           for (let QZ = 0; QZ < 3; QZ++) XZ[QZ] = yZ.t.localPos(fZ, 0, QZ);
-           return XZ
-         },
-         targetedBlockPos() {
-           const ZZ = (0, NZ.h)();
-           if (null === ZZ || yZ.t.targetBlockId(ZZ.api.apiView, 0) === yZ.Xc) return null;
-           for (let fZ = 0; fZ < 3; fZ++) dZ[fZ] = yZ.t.targetBlock(ZZ.api.apiView, 0, fZ);
-           return dZ
-         }
- ... (78 more removed lines; see GitHub link above)
+           var wk = Sk.URL || Sk.webkitURL,
+             ik = wk.createObjectURL(Tk),
+             Gk = new Sk[ek](ik, Ck);
+           return wk.revokeObjectURL(ik), Gk
+         } catch (Vk) {
+           return new Sk[ek]("data:application/javascript,".concat(encodeURIComponent(kk)), Ck)
+         }
+       } catch (Vk) {
+         if (!Xk) throw Error("Inline worker is not supported");
+         return new Sk[ek](Xk, Ck)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L8)

```diff
-   42420: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ,
-       f: () => gZ,
-       j: () => NZ
+   42247: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       CAPPED_COUNTS_VISIT_CAP: () => Tk,
+       reportCappedWasmFailure: () => Gk,
+       reportUncappedWasmFailure: () => ik,
+       reportWasmCrash: () => Sk,
+       reportWasmFailure: () => wk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L10-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L12) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L10-L11)

```diff
-     var aZ = QZ(1866),
-       sZ = QZ(826);
+     var Xk = Ck(2534);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L13-L14` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L14-L15) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L13-L14)

```diff
-     function GZ() {
-       return "mobileAndroid" === sZ.siteUsed
+     function Sk(kk) {
+       (0, Xk.reportClientError)("wasm_load", kk.message, kk.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L16` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L17) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L16)

```diff
-     let pZ;
+     const Tk = Xk.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L19-L22) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L18-L19)

```diff
-     function yZ() {
-       return pZ ??= new URLSearchParams(window.location.search).has("warmBeforeJoin"), pZ
+     function wk(kk, ek, Ck, Sk) {
+       (0, Xk.reportClientError)(kk, ek, Ck, !1, Xk.MAX_ERRORS_PER_VISIT, {
+         context: Sk
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L22-L23` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L25-L28) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L22-L23)

```diff
-     function rZ(ZZ) {
-       return ZZ && GZ() && !yZ()
+     function ik(kk, ek, Ck, Sk) {
+       (0, Xk.reportClientError)(kk, ek, Ck, !1, 1 / 0, {
+         context: Sk
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L26-L1039` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/304.js#L31-L34) · [Before (L26-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/304.js#L26-L1039)

```diff
-     function NZ() {
-       const ZZ = navigator.userAgent.includes("Chrome/") ? new URLSearchParams(window.location.search).get("warmBeforeJoin") : null;
-       return null !== ZZ ? "0" === ZZ ? "warm_off" : "warm_on" : GZ() ? "warm_app" : (0, aZ.g)("userAgentData" in navigator, navigator.userAgent, navigator.platform) ? "warm_on" : "warm_none"
-     }
- 
-     function gZ() {
-       return GZ() ? "Android app hold" + (yZ() ? " (?warmBeforeJoin= overrides)" : "") : null
-     }
-   },
-   42131: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
-       const aZ = document.createElement("canvas");
-       return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
-     }
- 
- ... (998 more removed lines; see GitHub link above)
+     function Gk(kk, ek, Ck, Sk) {
+       (0, Xk.reportClientError)(kk, ek, Ck, !1, Tk, {
+         context: Sk
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L10` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L8) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L10)

```diff
-   42071: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ITEM_FILES_WITHOUT_SPRITE: () => yZ,
-       ITEM_SPRITES: () => GZ,
-       ITEM_SPRITES_WITHOUT_FILE: () => pZ,
-       ITEM_SPRITE_RUNS: () => sZ,
-       MAX_SPRITE_ITEM_ID: () => aZ
+   42255: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       g: () => Sk,
+       j: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L16` → after: `L10-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L10-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/305.js#L10-L310) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/305.js#L12-L16)

```diff
-     const aZ = 14758,
-       sZ = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       GZ = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       pZ = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       yZ = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const Xk = 1024,
+       Sk = 1024 * Xk;
+ 
+     function Tk(kk) {
+       return (kk / Sk).toFixed(1)
+     }
+   },
+   42488: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => qk,
+       e: () => Ok,
+       f: () => mk,
+       i: () => vk,
+       l: () => Dk,
+       n: () => Hk,
+       o: () => tk
+ ... (285 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   42114: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       rasterNametag: () => pZ
+   42255: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       g: () => Sk,
+       j: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L33` → after: `L10-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L10-L28) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L33)

```diff
-     var aZ = QZ(42120),
-       sZ = QZ(42129),
-       GZ = QZ(42205);
-     async function pZ(ZZ) {
-       var fZ;
-       await GZ.l.load();
-       const QZ = {
-           name: ZZ.name,
-           info: null,
-           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
-           ranks: ZZ.ranks,
-           effects: [],
-           health: null,
-           lg: null,
-           hideNameSeed: null,
-           player: !ZZ.isYou && void 0 === ZZ.relation
- ... (10 more removed lines; see GitHub link above)
+     const Xk = 1024,
+       Sk = 1024 * Xk;
+ 
+     function Tk(kk) {
+       return (kk / Sk).toFixed(1)
+     }
+   },
+   42553: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       g: () => Yk,
+       i: () => wk,
+       m: () => Sk,
+       n: () => ik,
+       r: () => Vk
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L37-L43` → after: `L59-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L59-L69) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L37-L43)

```diff
-   42078: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       holdPreviewsLow: () => GZ.h,
-       openLiveFigure: () => SZ,
-       pageRenderBackend: () => nZ.C,
-       rasterNametag: () => oZ.rasterNametag,
-       yoursOnly: () => JZ
+   42602: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk,
+       e: () => xk,
+       f: () => Jk,
+       g: () => Pk,
+       k: () => uk,
+       n: () => Kk,
+       o: () => Yk,
+       q: () => dk,
+       r: () => Qk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L45-L54` → after: `L71-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L71-L81) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L45-L54)

```diff
-     var aZ = QZ(4822),
-       sZ = QZ(39895),
-       GZ = QZ(42087),
-       pZ = QZ(42092),
-       yZ = QZ(6099),
-       rZ = QZ(6883);
-     var NZ = QZ(42100),
-       gZ = QZ(42102);
-     const IZ = 16,
-       CZ = 40;
+     class Xk extends Error {
+       constructor(kk) {
+         super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
+           cause: kk
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
+       }
+     }
+     let Sk = null,
+       Tk = null,
+       wk = null;
+     const ik = [];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L58-L73` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L85-L88) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L58-L73)

```diff
-       let {
-         canvas: QZ,
-         x: aZ,
-         width: sZ
-       } = ZZ;
-       if (0 === sZ || 0 === QZ.height) return null;
-       if (KZ ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === KZ) return null;
-       const GZ = KZ.canvas;
-       GZ.height = Math.min(QZ.height, fZ), GZ.width = Math.max(1, Math.round(sZ * GZ.height / QZ.height));
-       const pZ = KZ;
-       return pZ.imageSmoothingQuality = "high", pZ.drawImage(QZ, aZ, 0, sZ, QZ.height, 0, 0, GZ.width, GZ.height), {
-         cols: GZ.width,
-         rows: GZ.height,
-         pixels: pZ.getImageData(0, 0, GZ.width, GZ.height).data
+       try {
+         kk(ek)
+       } catch (Ck) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Ck)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L96-L160` → after: `L92-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L92-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L92-L104) · [Before (L96-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L96-L160)

```diff
-     function SZ(ZZ, fZ, QZ, rZ) {
-       const KZ = sZ.j.openCharacter(ZZ, "player");
-       let oZ = !1,
-         nZ = !1,
-         JZ = null,
-         bZ = {
-           alpha: aZ.c.player.yaw,
-           beta: aZ.c.player.pitch
-         };
-       let AZ = null,
-         SZ = null,
-         LZ = !1;
-       const eZ = ZZ => fZ => {
-           const QZ = () => {
-             (0, GZ.d)((() => {
-               const aZ = KZ.lastShown();
- ... (49 more removed lines; see GitHub link above)
+     function Yk() {
+       return Gk
+     }
+ 
+     function dk(kk) {
+       null === Gk ? ik.push(kk) : Vk(kk, Gk)
+     }
+ 
+     function uk(kk) {
+       return Sk ??= Promise.all([Ck.e(102), Ck.e(139), Ck.e(227), Ck.e(106), Ck.e(265), Ck.e(308), Ck.e(166), Ck.e(291), Ck.e(136), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(113), Ck.e(290), Ck.e(170), Ck.e(269), Ck.e(60), Ck.e(127), Ck.e(349), Ck.e(335), Ck.e(322), Ck.e(3 … [truncated]
+         ek.loadAudio(kk), Gk = ek;
+         for (const kk of ik.splice(0)) Vk(kk, ek);
+         return ek
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L162-L208` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L106-L114) · [Before (L162-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L162-L208)

```diff
-         console.warn("[loading-character] a figure couldn't draw", ZZ)
-       })), {
-         resize: (ZZ, fZ) => {
-           const aZ = (0, pZ.k)(ZZ, fZ, window.devicePixelRatio, void 0, WZ),
-             sZ = null !== JZ && (JZ[0] !== aZ[0] || JZ[1] !== aZ[1]);
-           JZ = aZ, KZ.resize(ZZ, fZ, WZ), sZ && nZ && (nZ = !1, QZ(!1), MZ())
-         },
-         turn: (ZZ, fZ) => {
-           !oZ && KZ.isReady() && ((ZZ, fZ) => {
-             bZ = (0, yZ.j)(bZ, ZZ, fZ), KZ.setOrbit({
-               yaw: bZ.alpha,
-               pitch: bZ.beta
-             })
-           })(ZZ, fZ)
-         },
-         readHitMask: () => {
- ... (31 more removed lines; see GitHub link above)
+         throw Sk = null, kk
+       })), Sk
+     }
+     async function Kk(kk, ek) {
+       try {
+         const Ck = await uk(kk);
+         await Ck.loadClientGame(ek)
+       } catch (Ck) {
+         throw new Xk(Ck)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L222-L225` → after: `L118-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L118-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/306.js#L118-L141) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/306.js#L222-L225)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
-       const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
-       return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
+     function Qk(kk, ek) {
+       Tk = {
+         running: kk,
+         shell: ek
+       }
+     }
+ 
+     function Jk() {
+       return wk
+     }
+     async function Pk(kk) {
+       const ek = Tk;
+       if ((null === ek || void 0 === ek ? void 0 : ek.running) !== kk) throw new Error("the core's session has ended");
+       const Ck = await uk(ek.shell.audio).catch((kk => {
+         throw new Xk(kk)
+       }));
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   44816: (ZZ, fZ, QZ) => {
+   45098: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6-L45` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L6) · [Before (L6-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L6-L45)

```diff
-       c: () => IZ
-     });
-     var aZ = QZ(1621),
-       sZ = QZ(1247);
-     const GZ = "canvas gave no texture",
-       pZ = 8,
-       yZ = 5,
-       rZ = "canvasTextureLines",
-       NZ = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
- 
-     function gZ(ZZ) {
-       try {
-         var fZ;
-         const QZ = Number(null !== (fZ = sessionStorage.getItem(rZ)) && void 0 !== fZ ? fZ : 0);
-         return QZ < ("preview" === ZZ ? yZ : pZ) && (sessionStorage.setItem(rZ, String(QZ + 1)), !0)
-       } catch {
- ... (24 more removed lines; see GitHub link above)
+       c: () => Tk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L48-L49` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L9-L10) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L48-L49)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(164);
+     var Xk = Ck(2770);
+     let Sk = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L51-L52` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L12-L13) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L51-L52)

```diff
-     function GZ(ZZ, fZ) {
-       return null !== ZZ.gameSource && (0, aZ.o)(fZ, ZZ.gameSource)
+     function Tk() {
+       Sk = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L55-L58` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L16-L17) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L55-L58)

```diff
-     function pZ(ZZ, fZ) {
-       if (null === ZZ.gameSource || "" === ZZ.gameSource || null === fZ) return !0;
-       const QZ = (0, sZ.l)(fZ) ? (0, sZ.v)(fZ) : null;
-       return null !== QZ && GZ(ZZ, QZ)
+     function wk() {
+       Sk && (Sk = !1, (0, Xk.c)())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L61` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L20) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L61)

```diff
-   44735: (ZZ, fZ, QZ) => {
+   42937: (kk, ek, Ck) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L63` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L22-L24) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L63)

```diff
-       c: () => NZ
+       b: () => Tk,
+       d: () => wk,
+       g: () => ik
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L65` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L26-L27) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L65)

```diff
-     var aZ = QZ(461);
+     let Xk = !1;
+     const Sk = [];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L67-L88` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L29-L30) · [Before (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L67-L88)

```diff
-     function sZ(ZZ, fZ) {
-       const {
-         width: QZ,
-         height: aZ
-       } = ZZ, sZ = 32 - Math.clz32(Math.max(QZ, aZ)), pZ = Array.from({
-         length: sZ
-       }, ((ZZ, fZ) => [Math.max(QZ >> fZ, 1), Math.max(aZ >> fZ, 1)])), yZ = new Uint8Array(pZ.reduce(((ZZ, fZ) => {
-         let [QZ, aZ] = fZ;
-         return ZZ + QZ * aZ * 4
-       }), 0));
-       let rZ = ZZ.pixels,
-         NZ = pZ[0],
-         gZ = 0;
-       for (const [IZ, CZ] of pZ.entries()) {
-         const ZZ = yZ.subarray(gZ, gZ + CZ[0] * CZ[1] * 4);
-         0 !== IZ || fZ ? GZ(rZ, NZ, ZZ, CZ, fZ) : ZZ.set(rZ), rZ = ZZ, NZ = CZ, gZ += ZZ.length
- ... (6 more removed lines; see GitHub link above)
+     function Tk() {
+       return Xk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L91-L194` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L33-L37) · [Before (L91-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L91-L194)

```diff
-     function GZ(ZZ, fZ, QZ, aZ, sZ) {
-       let [GZ, pZ] = fZ, [yZ, rZ] = aZ;
-       const NZ = new Float64Array(7),
-         gZ = (fZ, QZ, aZ, sZ) => {
-           NZ.fill(0);
-           for (let pZ = QZ; pZ < sZ; pZ++)
-             for (let QZ = fZ; QZ < aZ; QZ++) {
-               const fZ = 4 * (pZ * GZ + QZ),
-                 aZ = ZZ[fZ + 3];
-               NZ[3] += aZ;
-               for (let QZ = 0; QZ < 3; QZ++) NZ[QZ] += ZZ[fZ + QZ] * aZ, NZ[4 + QZ] += ZZ[fZ + QZ]
-             }
-         },
-         IZ = (ZZ, fZ, QZ) => Math.floor(Math.max(ZZ, 0) * QZ / fZ),
-         CZ = (ZZ, fZ, QZ) => Math.min(Math.ceil((Math.min(ZZ, fZ - 1) + 1) * QZ / fZ), QZ);
-       for (let KZ = 0, vZ = 0; KZ < rZ; KZ++) {
- ... (88 more removed lines; see GitHub link above)
+     function wk(kk) {
+       if (Xk === kk) return !1;
+       Xk = kk;
+       for (const ek of Sk) ek();
+       return !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L209-L214` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L40-L41) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L209-L214)

```diff
-     function gZ(ZZ, fZ) {
-       const QZ = ZZ;
-       return {
-         lastKillAt: "number" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.lastKillAt) && Number.isFinite(QZ.lastKillAt) && QZ.lastKillAt <= fZ ? QZ.lastKillAt : null,
-         restoresAt: Array.isArray(null === QZ || void 0 === QZ ? void 0 : QZ.restoresAt) ? QZ.restoresAt.filter((ZZ => "number" === typeof ZZ && ZZ > fZ - 864e5 && ZZ <= fZ)) : []
-       }
+     function ik(kk) {
+       Sk.push(kk)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L306` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L44) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L306)

```diff
-   44733: (ZZ, fZ, QZ) => {
+   45092: (kk, ek, Ck) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L310-L311` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L47) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L310-L311)

```diff
-       e: () => qZ,
-       h: () => zZ,
+       g: () => Tk,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L314-L342` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L50-L65) · [Before (L314-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L314-L342)

```diff
-     var aZ = QZ(3420),
-       sZ = QZ(1770),
-       GZ = QZ(42451),
-       pZ = QZ(42505),
-       yZ = QZ(42499),
-       rZ = QZ(44735),
-       NZ = QZ(44739);
-     const gZ = 396,
-       IZ = 1,
-       CZ = 2,
-       KZ = 3,
-       vZ = 1,
-       uZ = 2,
-       qZ = {
-         Glb: 1,
-         LifeformAtlas: 2,
- ... (13 more removed lines; see GitHub link above)
+     var Xk = Ck(44626),
+       Sk = Ck(42602);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+       glBufferBytes: !0,
+       glTextureUploads: !0,
+       glTextureBytes: !0,
+       glPrograms: !0,
+       glTextureBinds: !0
+     }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L345-L558` → after: `L68-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L68-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L68-L96) · [Before (L345-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L345-L558)

```diff
-       (0, pZ.h)().catch((() => {}));
-       let fZ = null;
-       return {
-         glbUrl: ZZ,
-         lifeformAtlasUrl: async ZZ => (await (0, pZ.h)()).lifeformAtlasUrl(ZZ),
-         armourAtlasUrl: async () => (await QZ.e(9).then((() => QZ(40079)))).armourAtlasUrl,
-         capeUrl: async ZZ => (await (0, pZ.h)()).capeUrl(ZZ),
-         attachmentImageUrl: async ZZ => (await (0, pZ.h)()).attachmentImageUrl(ZZ),
-         blockImageUrl: async ZZ => (await (0, pZ.h)()).blockImageUrl(ZZ),
-         groupAtlasUrl: async ZZ => (await (0, pZ.h)()).groupAtlasUrl(ZZ),
-         particleTextureUrl: async ZZ => (await (0, pZ.h)()).particleTextureUrl(ZZ),
-         particleItemUrl: async ZZ => (fZ ??= QZ.e(52).then((() => QZ(55994))).catch((ZZ => {
-           throw fZ = null, ZZ
-         })), (await fZ).particleItemUrl(ZZ))
-       }
-     }
- ... (198 more removed lines; see GitHub link above)
+       if (kk.queries.drawCensus() < Xk.Cb.BYTES) return null;
+       const ek = kk.memoryData(kk.scratch(), Xk.Cb.BYTES, 4, "the draw census");
+       return null === ek ? null : {
+         terrainOpaque: Xk.Cb.terrainOpaque(ek, 0),
+         terrainTransparent: Xk.Cb.terrainTransparent(ek, 0),
+         terrainPack: Xk.Cb.terrainPack(ek, 0),
+         earthSky: Xk.Cb.earthSky(ek, 0),
+         skyMeshes: Xk.Cb.skyMeshes(ek, 0),
+         regular: Xk.Cb.regular(ek, 0),
+         thin: Xk.Cb.thin(ek, 0),
+         line: Xk.Cb.line(ek, 0),
+         text: Xk.Cb.text(ek, 0),
+         particles: Xk.Cb.particles(ek, 0),
+         terrainParts: Xk.Cb.terrainParts(ek, 0),
+         terrainCompiling: Xk.Cb.terrainCompiling(ek, 0),
+         ringCopiesMax: Xk.Cb.ringCopiesMax(ek, 0),
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L563-L566` → after: `L101-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L101-L110) · [Before (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L563-L566)

```diff
-       let {
-         kind: fZ,
-         index: QZ,
-         word: aZ
+       const {
+         terrainOpaque: ek,
+         terrainTransparent: Ck,
+         earthSky: Xk,
+         skyMeshes: Sk,
+         regular: Tk,
+         thin: wk,
+         line: ik,
+         text: Gk,
+         particles: Vk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L568` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L112) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L568)

```diff
-       return `${fZ}:${QZ}:${aZ}`
+       return ek + Ck + Xk + Sk + Tk + wk + ik + Gk + Vk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L571-L578` → after: `L115-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L115-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L115-L148) · [Before (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L571-L578)

```diff
-     function cZ(ZZ, fZ) {
-       if (null === ZZ) throw new bZ(GZ.d.NoUrl, `no URL for image ${JZ(fZ)}`);
-       return ZZ
-     }
-     class bZ extends Error {
-       constructor(ZZ, fZ) {
-         super(`${fZ} is missing`), this.status = ZZ, this.name = "MissingImageError"
-       }
+     function ik() {
+       const kk = (0, Sk.f)();
+       return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
+         const ek = Tk(kk);
+         if (null === ek) return [];
+         const {
+           terrainOpaque: Ck,
+           terrainTransparent: Xk,
+           terrainPack: Sk,
+           earthSky: ik,
+           skyMeshes: Gk,
+           regular: Vk,
+           thin: Yk,
+           line: dk,
+           text: uk,
+           particles: Kk
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L581-L587` → after: `L167-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L167-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L167-L188) · [Before (L581-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L581-L587)

```diff
-     function AZ(ZZ) {
-       if (ZZ instanceof bZ) return ZZ.status;
-       const fZ = !(ZZ instanceof NZ.c);
-       if (fZ && !(0, sZ.i)(ZZ)) return GZ.d.Other;
-       if (!fZ && "decode" === ZZ.stage) return GZ.d.Decode;
-       const QZ = fZ ? null : ZZ.cause;
-       return QZ instanceof aZ.e ? QZ.retryable ? GZ.d.HttpServer : GZ.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? GZ.d.Offline : fZ ? GZ.d.gC : QZ instanceof aZ.j ? GZ.d.Stalled : GZ.d.Fetch
+     function uk() {
+       dk || (dk = !0, (0, Vk.g)(wk.n, (kk => {
+         var ek, Ck;
+         const Xk = (0, Gk.g)(wk.n, kk);
+         if (!(0, Gk.e)(Xk)) return;
+         const Tk = Xk;
+         (0, Sk.h)(Tk.KC, ik.e) && Kk(Tk.QC, {
+           icon: Tk.PC,
+           level: Tk.cC,
+           displayName: null !== (ek = Tk.JC) && void 0 !== ek ? ek : null,
+           durationMs: null !== (Ck = Tk.xC) && void 0 !== Ck ? Ck : null
+         })
+       })), (0, Vk.g)(wk.T, (kk => {
+         const ek = (0, Gk.g)(wk.T, kk);
+         if (!(0, Gk.e)(ek)) return;
+         const Ck = ek;
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L591-L595` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L191-L194) · [Before (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L591-L595)

```diff
-     function SZ(ZZ, fZ, QZ) {
-       var aZ, sZ, GZ;
-       const pZ = new Uint8Array(16),
-         yZ = new DataView(pZ.buffer);
-       return yZ.setUint8(0, ZZ.kind), yZ.setUint8(1, ZZ.index), yZ.setUint8(2, fZ), yZ.setUint32(4, ZZ.word, !0), yZ.setUint32(8, null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== aZ ? aZ : 0, !0), yZ.setUint16(12, Math.min(null !== (sZ = null === QZ ||  … [truncated]
+     function Kk(kk, ek) {
+       Xk.e.update(kk, ek), Yk.forEach((ek => {
+         ek(kk)
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L597-L609` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L196-L198) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L597-L609)

```diff
-     const LZ = 1179937895,
-       eZ = 1313821514,
-       MZ = 5130562;
- 
-     function XZ(ZZ) {
-       var fZ;
-       const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
-       if (ZZ.byteLength < 20 || QZ.getUint32(0, !0) !== LZ || QZ.getUint32(16, !0) !== eZ) return [];
-       let aZ, sZ = 20 + QZ.getUint32(12, !0);
-       try {
-         aZ = JSON.parse((new TextDecoder).decode(ZZ.subarray(20, sZ)))
-       } catch {
-         return []
+     const Qk = {
+       localEffectUpdated: {
+         watch: kk => Yk.add(kk)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L625` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L202) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L625)

```diff
-   44660: (ZZ, fZ, QZ) => {
+   45075: (kk, ek, Ck) => {
```
