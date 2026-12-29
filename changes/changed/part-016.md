# Changed — Bundle Modifications Report (Part 016 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `16 / 93` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 38. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L549-L557` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L787) · [Before (L549-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L549-L557)

```diff
-         item: fZ,
-         coresNeeded: QZ,
-         sku: aZ,
-         upgrading: sZ,
-         heldPlan: GZ,
-         noPlan: pZ,
-         tooFewSold: yZ,
-         onPaid: rZ,
-         onLogIn: NZ
+         status: ek
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L561-L575` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L791-L794) · [Before (L561-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L561-L575)

```diff
-       } = (0, IZ.J)(), {
-         plans: CZ,
-         loadFailed: KZ,
-         retry: vZ,
-         purchaseUnderWay: uZ,
-         subscribeHeld: qZ,
-         notice: zZ,
-         subscribePlan: hZ,
-         changePlan: oZ
-       } = (0, gf.c)(NZ, {
-         inPopup: !0
-       }), JZ = (0, If.e)(Nf.m, null !== GZ), bZ = null !== JZ.subscription && JZ.subscription.info.currentPeriodEnd <= Date.now();
-       if (KZ) return (0, nZ.jsx)(kZ, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: vZ
+       } = (0, Sk.D)(), [Tk, ik] = (0, Xk.useState)(!1), Gk = (0, ke.l)(), uk = (0, Kk.u)(ek, !Gk).canAccept, Qk = (0, Zk.jsxs)(Zk.Fragment, {
+         children: [(0, Zk.jsx)(wk.c, {
+           name: Kk.r.icon
+         }), Ck(Kk.r.labelKey)]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L577-L602` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L796-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L796-L802) · [Before (L577-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L577-L602)

```diff
-       if (null === CZ || JZ.loading) return (0, nZ.jsx)(VZ, {});
-       if (null !== GZ && bZ) return GZ;
-       const AZ = null === sZ ? (0, Nf.n)(CZ, QZ) : (0, Nf.n)((0, Nf.f)(CZ, sZ.from.levels), sZ.cores);
-       if (null === AZ) return 0 === CZ.length ? pZ : yZ;
-       const WZ = (0, yf.f)(gZ, AZ.pkg, "long"),
-         LZ = 1 === QZ;
-       let eZ = "creatorPurchase:planNeedsBigger";
-       return AZ.cores === QZ && (eZ = LZ ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, nZ.jsxs)(nZ.Fragment, {
-         children: [null === sZ && (0, nZ.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: gZ(eZ, {
-             item: fZ,
-             count: QZ,
-             cores: AZ.cores,
-             price: WZ,
-             lock: (0, pf.bb)(jZ.h)
- ... (10 more removed lines; see GitHub link above)
+       return (0, Zk.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, Zk.jsx)("p", {
+           children: Ck(null !== ek.agreement ? "creatorMonetise:reacceptLine" : Kk.r.lineKey)
+         }), uk && (0, Zk.jsx)(Vk.i, {
+           onClick: () => {
+             ik(!0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L604-L611` → after: `L804-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L804-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L804-L813) · [Before (L604-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L604-L611)

```diff
-           onBuy: () => {
-             !async function() {
-               const ZZ = function(ZZ) {
-                   return `creatorMembership:${ZZ}`
-                 }(aZ),
-                 fZ = await (null === sZ ? hZ(AZ, ZZ) : oZ(sZ.from, AZ, ZZ));
-               "completed" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && rZ()
-             }()
+           children: Qk
+         }), !uk && !Gk && (0, Zk.jsx)(Vk.i, {
+           to: Yk.x.monetise,
+           children: Qk
+         }), Gk && (0, Zk.jsx)(Vk.i, {
+           disabled: !0,
+           children: Qk
+         }), Tk && (0, Zk.jsx)(dk.c, {
+           close: () => {
+             ik(!1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L613-L615` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L815-L817) · [Before (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L613-L615)

```diff
-           children: gZ(null === sZ ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, vf.d)() && (0, nZ.jsx)(vf.c, {
-           pkg: AZ.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L623-L626` → after: `L824-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L824-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L824-L830) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L623-L626)

```diff
-         cores: aZ,
-         appStorePlanChange: sZ,
-         tooFewSold: GZ,
-         ...pZ
+         schematicId: ek,
+         gameName: Ck,
+         published: Gk,
+         earnings: Vk,
+         isOwner: Yk,
+         isDeveloper: dk,
+         load: uk
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L628-L634` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L832-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L832-L852) · [Before (L628-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L628-L634)

```diff
-       const yZ = (0, If.e)(Nf.m, !0),
-         rZ = (0, gf.g)(yZ),
-         NZ = null !== (fZ = null === (QZ = yZ.subscription) || void 0 === QZ ? void 0 : QZ.storePage) && void 0 !== fZ ? fZ : null;
-       if (yZ.loading) return (0, nZ.jsx)(VZ, {});
-       if (yZ.loadFailed && !yZ.loaded) return (0, nZ.jsx)(kZ, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: yZ.reload
+       const {
+         t: Kk
+       } = (0, Sk.D)(), {
+         state: Qk,
+         onProduct: Jk,
+         onDeleted: Pk
+       } = uk, xk = (0, Bk.S)(ek), ck = (0, Xk.useMemo)((() => "loaded" === xk.status ? new Map(xk.data.bySku.map((kk => {
+         let {
+           sku: ek,
+           count: Ck
+         } = kk;
+         return [ek, Ck]
+       }))) : null), [xk]), Ak = (0, Tk.e)(), yk = "loaded" === Qk.status ? Qk.data.products : de, Uk = (0, Xk.useMemo)((() => ({
+         schematicId: ek,
+         name: Ck,
+         published: Gk,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L636-L652` → after: `L854-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L854-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L854-L898) · [Before (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L636-L652)

```diff
-       if (null === rZ) {
-         const ZZ = sZ && (0, vf.d)() && "appStore" === (null === NZ || void 0 === NZ ? void 0 : NZ.store) ? NZ.url : null;
-         return null === ZZ ? pZ.noPlan : (0, nZ.jsx)(zf, {
-           url: ZZ,
-           cores: aZ,
-           sku: pZ.sku,
-           tooFewSold: GZ
-         })
-       }
-       return (0, nZ.jsx)(uf, {
-         ...pZ,
-         upgrading: {
-           from: rZ,
-           cores: aZ
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === Qk.status) return (0, Zk.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Kk("creatorMonetise:productsFailed")
+       });
+       const Rk = yk.some((kk => "approved" === kk.status)),
+         lk = dk && !Yk && yk.some((kk => (0, Nk.n)(kk)));
+       return (0, Zk.jsxs)(Zk.Fragment, {
+         children: [lk && (0, Zk.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: Kk("creatorMonetise:devOnly")
+         }), Rk && !Gk && (0, Zk.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, Zk.jsx)(wk.c, {
+             name: "lock"
+           }), Kk("creatorMonetise:gameUnpublished")]
+         }), (0, Zk.jsx)(Ye, {
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L658-L661` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L904) · [Before (L658-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L658-L661)

```diff
-         url: fZ,
-         cores: QZ,
-         sku: aZ,
-         tooFewSold: sZ
+         ownerDbId: ek
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L665-L686` → after: `L908-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L908-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L908-L921) · [Before (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L665-L686)

```diff
-       } = (0, IZ.J)(), {
-         plans: pZ,
-         loadFailed: rZ,
-         retry: NZ
-       } = (0, gf.c)(yZ.e, {
-         inPopup: !0
-       });
-       return rZ ? (0, nZ.jsx)(kZ, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: NZ
-       }) : null === pZ ? (0, nZ.jsx)(VZ, {}) : null === (0, Nf.n)(pZ, QZ) ? sZ : (0, nZ.jsx)(zZ.U, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: aZ
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Sk.D)();
+       return (0, Zk.jsxs)(Gk.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, sk.e)(ek),
+         children: [Ck("creatorMonetise:creatorDashboard"), (0, Zk.jsx)(wk.c, {
+           name: "arrow-right"
+         })]
+       })
+     }
+ 
+     function Je(kk) {
+       return (0, Zk.jsx)(Ke, {
+         ...kk,
+         load: (0, Bk.M)(kk.schematicId)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L711-L735` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L927-L929) · [Before (L711-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L711-L735)

```diff
-         shortfall: fZ,
-         plural: QZ
-       } = ZZ;
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, IZ.J)(), GZ = of.freeFrom[QZ];
-       return (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: aZ(GZ, {
-           memberships: (0, Gf.c)(sZ.code, GZ, fZ.toEnd),
-           date: (0, Qf.b)(sZ.code, GZ, fZ.until)
-         })
-       })
-     }
- 
- ... (9 more removed lines; see GitHub link above)
+         isDeveloper: ek,
+         viewed: Ck,
+         ...Xk
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L739-L777` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L933-L934) · [Before (L739-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L739-L777)

```diff
-       } = (0, IZ.J)(), NZ = (0, gZ.useMemberCorePlansSold)(), CZ = 1 === fZ.shortBy ? "one" : "other", KZ = of ["ownTooFew" === fZ.kind ? "more" : "free"][CZ], vZ = (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: rZ(KZ, {
-           count: fZ.shortBy
-         })
-       }), uZ = (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: rZ("creatorPurchase:coresNotSoldHere")
-       }), qZ = NZ && (0, hf.d)(fZ), hZ = ZZ => (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: rZ("creatorPurchase:noPlanGivesCores", {
-           cores: String(ZZ)
-         })
-       }), oZ = (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: rZ("creatorPurchase:coresRanOutHint")
- ... (23 more removed lines; see GitHub link above)
+       } = (0, Sk.D)(), wk = (0, Kk.v)(null === Ck || void 0 === Ck ? void 0 : Ck.owner, {
+         refresh: !0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L779-L807` → after: `L936-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L936-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L936-L960) · [Before (L779-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L779-L807)

```diff
-       return (0, hf.i)(fZ, NZ) ? (0, nZ.jsx)(uf, {
-         item: aZ,
-         coresNeeded: QZ,
-         sku: sZ,
-         upgrading: null,
-         heldPlan: (0, nZ.jsxs)(nZ.Fragment, {
-           children: [vZ, oZ, cZ]
-         }),
-         noPlan: (0, nZ.jsxs)(nZ.Fragment, {
-           children: [vZ, uZ]
-         }),
-         tooFewSold: (0, nZ.jsxs)(nZ.Fragment, {
-           children: [vZ, hZ(QZ)]
-         }),
-         onPaid: pZ,
-         onLogIn: yZ
- ... (13 more removed lines; see GitHub link above)
+       if ("loading" === wk.kind) return (0, Zk.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, Zk.jsx)(ik.b, {})
+       });
+       if ("error" === wk.kind) return (0, Zk.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Tk("creatorMonetise:failedToLoad")
+       });
+       const {
+         tab: Gk
+       } = wk.status;
+       return (0, Zk.jsxs)(Zk.Fragment, {
+         children: ["monetiseManage" === Gk && void 0 === Ck && (0, Zk.jsx)(Je, {
+           ...Xk,
+           isOwner: !0,
+           isDeveloper: ek
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L844-L878` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L967) · [Before (L844-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L844-L878)

```diff
-         price: fZ,
-         item: QZ
-       } = ZZ;
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, IZ.J)(), GZ = (0, ff.b)(6e4), pZ = 1 === fZ ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
-       return (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: aZ(pZ, {
-           count: fZ,
-           item: QZ,
-           date: (0, Qf.b)(sZ.code, pZ, GZ + jZ.h)
-         })
-       })
-     }
- ... (19 more removed lines; see GitHub link above)
+         onOwnerKnown: ek,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L920-L1003` → after: `L972-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L972-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L972-L987) · [Before (L920-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L920-L1003)

```diff
-       } = (0, IZ.J)(), rZ = (0, Zf.i)(BZ.c, !1), {
-         reading: NZ,
-         read: gZ
-       } = RZ(BZ.c, {
-         skip: aZ.isTest,
-         watch: Sf
-       }), CZ = (0, vZ.useCallback)((() => {
-         gZ()
-       }), [gZ]), {
-         step: uZ,
-         purchase: qZ,
-         onPaid: zZ
-       } = TZ({
-         prompt: aZ,
-         buy: sZ,
-         store: BZ.c,
- ... (68 more removed lines; see GitHub link above)
+       } = (0, Sk.D)(), wk = (0, Bk.M)(Ck.schematicId), Gk = "loaded" === wk.state.status ? wk.state.data.ownerDbId : null;
+       return (0, Xk.useEffect)((() => {
+         null !== Gk && (null === ek || void 0 === ek || ek(Gk))
+       }), [Gk, ek]), "loading" === wk.state.status ? (0, Zk.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, Zk.jsx)(ik.b, {})
+       }) : "error" === wk.state.status ? (0, Zk.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Tk("creatorMonetise:productsFailed")
+       }) : (0, Zk.jsx)(Pe, {
+         ...Ck,
+         isDeveloper: !1,
+         viewed: {
+           owner: wk.state.data.ownerDbId,
+           load: wk
+         }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1123-L1125` → after: `L993-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L993-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L993-L996) · [Before (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1123-L1125)

```diff
-         prompt: fZ,
-         gate: QZ,
-         close: aZ
+         isOwner: ek,
+         isDeveloper: Ck,
+         onOwnerKnown: Xk,
+         ...Sk
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1127-L1131` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L998) · [Before (L1127-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1127-L1131)

```diff
-       const {
-         t: sZ
-       } = (0, IZ.J)(), {
-         wrapperProps: GZ
-       } = oZ(QZ);
+       const Tk = (0, ke.l)();
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1133-L1196` → after: `L1000-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1000-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1000-L1010) · [Before (L1133-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1133-L1196)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${df}ms`
-         },
-         children: [(0, nZ.jsx)(tZ, {
-           title: sZ("creatorPurchase:got", {
-             item: fZ.name
-           }),
-           aside: fZ.isTest && (0, nZ.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: sZ("creatorPurchase:testBadge")
-           })
-         }), (0, nZ.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, nZ.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [Tk && (0, Zk.jsx)(xe, {
+           ...Sk,
+           onOwnerKnown: Xk
+         }), !Tk && ek && (0, Zk.jsx)(Pe, {
+           ...Sk,
+           isDeveloper: Ck
+         }), !Tk && !ek && (0, Zk.jsx)(Je, {
+           ...Sk,
+           isOwner: !1,
+           isDeveloper: Ck
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1382-L1439` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1015) · [Before (L1382-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1382-L1439)

```diff
-   10530: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
-     }
- 
-     function sZ(ZZ, fZ, QZ) {
-       const sZ = fZ - ZZ.freeCores;
-       if (sZ <= 0) return null;
-       const GZ = aZ(ZZ, fZ);
-       if (ZZ.ownedCores < fZ) return {
-         shortBy: sZ,
-         kind: "ownTooFew",
-         owned: ZZ.ownedCores,
-         delegated: GZ - fZ,
-         upgradeTo: GZ
-       };
- ... (42 more removed lines; see GitHub link above)
+   10487: (kk, ek, Ck) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1444-L1449` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1019) · [Before (L1444-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1444-L1449)

```diff
-       i: () => GZ
-     })
-   },
-   39908: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => pZ
+       j: () => Vk
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1451-L1453` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1021-L1026) · [Before (L1451-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1451-L1453)

```diff
-     var aZ = QZ(74);
-     const sZ = 2e3,
-       GZ = 10;
+     var Xk = Ck(10471),
+       Sk = Ck(745),
+       Tk = Ck(1510),
+       wk = Ck(4702),
+       ik = Ck(1884),
+       Gk = Ck(1402);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1456-L1504` → after: `L1029-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1029-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1029-L1032) · [Before (L1456-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1456-L1504)

```diff
-       let {
-         waiting: fZ,
-         store: QZ,
-         data: pZ,
-         arrived: yZ,
-         onArrived: rZ,
-         onGaveUp: NZ
-       } = ZZ;
-       const gZ = (0, aZ.useRef)({
-         arrived: yZ,
-         onArrived: rZ,
-         onGaveUp: NZ
-       });
-       gZ.current = {
-         arrived: yZ,
-         onArrived: rZ,
- ... (33 more removed lines; see GitHub link above)
+       const ek = (0, Xk.d)(kk);
+       return 0 === ek ? (0, Sk.K)(Math.round(kk)) : kk.toLocaleString(void 0, {
+         minimumFractionDigits: ek,
+         maximumFractionDigits: ek
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1507-L1664` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1035-L1041) · [Before (L1507-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1507-L1664)

```diff
-   },
-   10566: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ
-     });
-     var aZ = QZ(1509);
- 
-     function sZ(ZZ, fZ, QZ) {
-       const sZ = (0, aZ.r)(ZZ, fZ),
-         GZ = QZ.map((ZZ => {
-           let {
-             membershipName: fZ,
-             game: QZ
-           } = ZZ;
-           return null === QZ ? fZ : (0, aZ.C)(sZ, "memberCores:membershipInGame", {
-             membership: fZ,
- ... (142 more removed lines; see GitHub link above)
+     const Yk = [{
+       id: "superGems",
+       icon: (0, Gk.jsx)(wk.f, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Gk.jsx)(wk.d, {})
+     }];
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1668-L1669` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1045) · [Before (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1668-L1669)

```diff
-         subscription: fZ,
-         reload: QZ
+         earnings: ek
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1781-L1801` → after: `L1048-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1048-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1048-L1075) · [Before (L1781-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1781-L1801)

```diff
-         userContext: sZ
-       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
-       JZ.current = ZZ;
-       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         if (!oZ) return;
-         let ZZ = !1;
-         const fZ = () => {
-           (async function(ZZ) {
-             var fZ, QZ;
-             const [aZ, sZ] = await Promise.all([(0, uZ.getBillingClient)().getSubscriptions(), null === ZZ ? [] : (0, vZ.g)(ZZ.placementId)]), GZ = void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.renewalPlacementIdOf) ? void 0 : qZ(aZ, ZZ.entitlementId), pZ = void 0 === GZ … [truncated]
-             return [aZ, null === pZ ? sZ : await (0, vZ.g)(pZ)]
-           })(JZ.current).then((fZ => {
-             let [QZ, aZ] = fZ;
-             ZZ || (bZ({
-               for: sZ,
- ... (5 more removed lines; see GitHub link above)
+         t: Ck
+       } = (0, Tk.D)();
+       return null === ek ? (0, Gk.jsx)("td", {
+         children: "-"
+       }) : (0, Gk.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Gk.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: Vk(ek.total)
+         }), (0, Gk.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: Yk.map((kk => {
+             let {
+               id: Xk,
+               icon: Sk
+             } = kk;
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1803-L2145` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/175.js#L1077-L1078) · [Before (L1803-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/175.js#L1803-L2145)

```diff
-         };
-         fZ();
-         const QZ = rZ.e.addRefetchListener("billing", fZ);
-         return () => {
-           ZZ = !0, QZ()
-         }
-       }), [oZ, sZ, nZ, XZ]);
-       const EZ = oZ && null !== ZZ && null !== cZ && cZ.for === sZ,
-         tZ = EZ ? function(ZZ, fZ, QZ, aZ) {
-           var sZ, yZ;
-           const rZ = (0, KZ.b)(ZZ.customerInfo, fZ, aZ),
-             gZ = null === rZ ? void 0 : qZ(ZZ, fZ);
-           if (null === rZ || void 0 === gZ) return null;
-           const [CZ, vZ] = gZ, uZ = (0, NZ.getBillingStore)(), hZ = (0, NZ.getBillingSurface)(), oZ = zZ(vZ), nZ = vZ.store === uZ && null !== (sZ = QZ.find((ZZ => ZZ.productId === oZ))) && void 0 !== sZ ? sZ : null;
-           return {
-             key: CZ,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   43787: (ZZ, fZ, QZ) => {
+   55749: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L8)

```diff
-       emptyColumnHeight: () => oZ,
-       loadHeatmapSchematic: () => nZ,
-       readSchematicBlocks: () => JZ
+       onCreatorPurchaseGameMessage: () => We
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L21) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L10)

```diff
-     var aZ = QZ(3495),
+     var Xk = Ck(2756),
+       Sk = Ck(42969),
+       Tk = Ck(1874),
+       wk = Ck(2043),
+       ik = Ck(5522),
+       Gk = Ck(3398),
+       Vk = Ck(6288);
+     Ck(5295);
+     var Yk = Ck(2856),
+       dk = Ck(1510),
+       uk = Ck(5246),
+       Kk = Ck(4702),
+       Qk = Ck(62),
+       Jk = Ck(1363),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L12-L19` → after: `L23-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L23-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L23-L1015) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L12-L19)

```diff
-       GZ = QZ(3455),
-       pZ = QZ(43789),
-       yZ = QZ(913),
-       rZ = QZ(10264),
-       NZ = QZ(43796);
-     const gZ = [{
-         name: "x",
-         type: "int"
+       xk = Ck(2007);
+     class ck {
+       constructor(kk, ek) {
+         this.delayMs = kk, this.now = ek, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const kk = this.pressStartedAt;
+ ... (977 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L21-L22` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1017-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1017-L1022) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L24-L29` → after: `L1024-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1024-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1024-L1029) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       IZ = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L31-L35` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1031-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1031-L1036) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: gZ
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L37-L41` → after: `L1038-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1038-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1038-L1099) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: gZ
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L43-L51` → after: `L1101-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1101-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1101-L1242) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...gZ, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: 125,
+         reach: .6,
+         delayMs: 40,
+         colour: 4,
+         size: 1.1,
+         spin: -360
+       }, {
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L54-L70` → after: `L1245-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1245-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1245-L1268) · [Before (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L54-L70)

```diff
-       }],
-       CZ = sZ().Type.forSchema({
-         type: "record",
-         fields: IZ
-       }),
-       KZ = sZ().Type.forSchema({
-         type: "record",
-         fields: [...IZ, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...gZ, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const Qk = Tk.NotificationProvider.showCustomPopup({
+         body: ek => {
+           Sk = ek;
+           const Ck = () => {
+             ek(), (0, ik.d)()
+           };
+           return "membership" === kk.kind ? (0, yk.jsx)(Ze, {
+             prompt: kk.prompt,
+             buy: Kk(kk.buy),
+             onOpenMemberCores: () => {
+               ek(), (0, Vk.b)(kk.prompt)
+             },
+             onLogIn: Ck,
+             onClose: ek
+           }) : (0, yk.jsx)(Bk, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L72-L89` → after: `L1270-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1270-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1270-L1276) · [Before (L72-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: gZ
-           }
-         }]
-       }),
-       vZ = 2,
-       uZ = 6,
-       qZ = 16,
-       zZ = 4096,
-       hZ = yZ.h.IC,
-       oZ = -2147483648;
-     async function nZ(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: uk,
+         onExitButton: uk,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L91-L92` → after: `L1278-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1278-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1278-L1286) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L91-L92)

```diff
-         surface: QZ.surface,
-         topDown: bZ(QZ.columnTops)
+         result: Qk.getResult().then((() => (Ck || ek.isHeld || (0, wk.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: ek.sku
+         }), Ck ? "purchased" : "declined"))),
+         showSuccess: dk,
+         close: () => {
+           var kk;
+           Qk.tearDownNotification(), null === (kk = Yk) || void 0 === kk || kk()
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L95-L106` → after: `L1289-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1289-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1289-L1330) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L95-L106)

```diff
-     async function JZ(ZZ, fZ) {
-       var QZ;
-       if (ZZ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength).getUint32(0, !0);
-       if (aZ > uZ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const sZ = (aZ >= vZ ? KZ : CZ).decode(GZ.BI.from(ZZ.subarray(4)), 0).value;
-       if (!sZ) throw new Error("The file isn't a schematic.");
-       if (0 === sZ.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const yZ = null !== (QZ = sZ.pasteOffset) && void 0 !== QZ ? QZ : {
-           x: 0,
-           y: 0,
-           z: 0
+     const Le = 24e4;
+     let ze = null;
+ 
+     function he(kk, ek) {
+       const Ck = kk.waitingBuy;
+       kk.waitingBuy = null, null === Ck || void 0 === Ck || Ck.settle(ek)
+     }
+ 
+     function De(kk, ek) {
+       Xk.gameBridge.send("answerCreatorPurchase", {
+         Ww: kk,
+         accepted: !0,
+         Hw: ek
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L108-L118` → after: `L1332-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1332-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1332-L1352) · [Before (L108-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L108-L118)

```diff
-         rZ = [yZ.x, yZ.y, yZ.z].map((ZZ => Math.floor(ZZ / hZ))),
-         NZ = sZ.chunkData.map((ZZ => ({
-           x: ZZ.x + rZ[0],
-           y: ZZ.y + rZ[1],
-           z: ZZ.z + rZ[2],
-           rle: ZZ.rle
-         }))),
-         gZ = new Map;
-       for (const [GZ, CZ] of NZ.entries()) {
-         const ZZ = new Uint16Array(hZ ** 3);
-         pZ.decode(CZ.rle, ZZ), gZ.set(`${CZ.x},${CZ.y},${CZ.z}`, ZZ), GZ % qZ === qZ - 1 && await AZ()
+         Xk = kk => Ck => function(kk, ek, Ck) {
+           return new Promise((Xk => {
+             const Sk = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${kk.Ww}`), he(kk, "failed")
+             }), Le);
+             kk.waitingBuy = {
+               Hw: ek,
+               settle: kk => {
+                 clearTimeout(Sk), Xk(Ck(kk))
+               }
+             }, De(kk.Ww, ek)
+           }))
+         }(ek, Ck, kk);
+       return "product" === kk.cpProductKind ? {
+         kind: "product",
+         prompt: Ck,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L120-L129` → after: `L1354-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1354-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1354-L1402) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L120-L129)

```diff
-       const IZ = (ZZ, fZ, QZ) => ZZ * hZ * hZ + fZ * hZ + QZ,
-         zZ = (ZZ, fZ, QZ) => {
-           var aZ, sZ;
-           const GZ = Math.floor(ZZ / hZ),
-             pZ = Math.floor(fZ / hZ),
-             yZ = Math.floor(QZ / hZ);
-           return null !== (aZ = null === (sZ = gZ.get(`${GZ},${pZ},${yZ}`)) || void 0 === sZ ? void 0 : sZ[IZ(ZZ - GZ * hZ, fZ - pZ * hZ, QZ - yZ * hZ)]) && void 0 !== aZ ? aZ : 0
-         },
-         nZ = new Map,
-         JZ = [],
+     }
+ 
+     function We(kk) {
+       const ek = kk;
+       "prompt" === ek.cpMsg ? function(kk) {
+         var ek;
+         if ((null === (ek = ze) || void 0 === ek ? void 0 : ek.Ww) === kk.cpPromptId) return void(ze.declined ? Ee(ze.Ww) : null !== ze.waitingBuy && De(ze.Ww, ze.waitingBuy.Hw));
+         const Ck = {
+             Ww: kk.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           Xk = je(te(kk, Ck));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L132-L157` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1421-L1422) · [Before (L132-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L132-L157)

```diff
-         const ZZ = gZ.get(`${pZ.x},${pZ.y},${pZ.z}`),
-           QZ = [pZ.x * hZ, pZ.y * hZ, pZ.z * hZ],
-           aZ = (fZ, aZ, sZ) => fZ < 0 || aZ < 0 || sZ < 0 || fZ >= hZ || aZ >= hZ || sZ >= hZ ? zZ(QZ[0] + fZ, QZ[1] + aZ, QZ[2] + sZ) : ZZ[IZ(fZ, aZ, sZ)],
-           sZ = `${pZ.x},${pZ.z}`;
-         let yZ = nZ.get(sZ);
-         void 0 === yZ && (yZ = {
-           chunkX: pZ.x,
-           chunkZ: pZ.z,
-           heights: new Int32Array(hZ * hZ).fill(oZ),
-           colours: new Uint8Array(hZ * hZ * 3)
-         }, nZ.set(sZ, yZ));
-         for (let GZ = 0; GZ < hZ; GZ++)
-           for (let sZ = 0; sZ < hZ; sZ++)
-             for (let pZ = 0; pZ < hZ; pZ++) {
-               const rZ = ZZ[IZ(GZ, sZ, pZ)];
-               if (0 === rZ) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (uk >= wk) break;
+         dk.push(Pk), uk += Pk.cores, Kk = Xk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L159-L167` → after: `L1424-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1424-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1424-L1431) · [Before (L159-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L159-L167)

```diff
-       if (0 === JZ.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: sZ.name,
-         surface: {
-           positions: Int32Array.from(JZ),
-           colours: Uint8Array.from(bZ),
-           count: JZ.length / 3
-         },
-         columnTops: [...nZ.values()]
+       const Qk = dk[dk.length - 1],
+         Jk = Gk.findLast(((kk, ek) => ek > Kk && uk - Qk.cores + kk.cores >= wk));
+       return void 0 !== Jk && (dk[dk.length - 1] = Jk), {
+         shortBy: Sk,
+         kind: "locked",
+         until: Yk,
+         toEnd: dk,
+         upgradeTo: Tk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L172-L174` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1440) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L172-L174)

```diff
-       if (0 === ZZ) return !0;
-       const fZ = rZ.j[ZZ];
-       return void 0 === fZ || fZ.iC || fZ.transTex || !1 === fZ.solid
+       return "ownTooFew" === kk.kind && 0 === kk.owned && kk.delegated > 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L178-L185` → after: `L1458-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1458-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1458-L1490) · [Before (L178-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L178-L185)

```diff
-       let fZ = 1 / 0,
-         QZ = -1 / 0,
-         aZ = 1 / 0,
-         sZ = -1 / 0;
-       for (const {
-           chunkX: vZ,
-           chunkZ: uZ,
-           heights: qZ
+       let {
+         waiting: ek,
+         store: Ck,
+         data: wk,
+         arrived: ik,
+         onArrived: Gk,
+         onGaveUp: Vk
+       } = kk;
+       const Yk = (0, Xk.useRef)({
+         arrived: ik,
+         onArrived: Gk,
+         onGaveUp: Vk
+       });
+       Yk.current = {
+         arrived: ik,
+         onArrived: Gk,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L187-L222` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1492) · [Before (L187-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L187-L222)

```diff
-         of ZZ) qZ.forEach(((ZZ, GZ) => {
-         if (ZZ === oZ) return;
-         const pZ = vZ * hZ + GZ % hZ,
-           yZ = uZ * hZ + Math.floor(GZ / hZ);
-         fZ = Math.min(fZ, pZ), QZ = Math.max(QZ, pZ), aZ = Math.min(aZ, yZ), sZ = Math.max(sZ, yZ)
-       }));
-       const GZ = QZ - fZ + 1,
-         pZ = sZ - aZ + 1,
-         yZ = Math.max(1, Math.ceil(GZ / zZ), Math.ceil(pZ / zZ)),
-         rZ = Math.ceil(GZ / yZ),
-         NZ = Math.ceil(pZ / yZ),
-         gZ = document.createElement("canvas");
-       gZ.width = rZ, gZ.height = NZ;
-       const IZ = gZ.getContext("2d");
-       if (!IZ) throw new Error("Couldn't draw the schematic from above.");
-       const CZ = IZ.createImageData(rZ, NZ),
- ... (20 more removed lines; see GitHub link above)
+       }), [ek, Ck])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L225-L228` → after: `L1501-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1501-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1501-L1507) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L225-L228)

```diff
-     function AZ() {
-       return new Promise((ZZ => {
-         setTimeout(ZZ, 0)
-       }))
+     function Sk(kk, ek, Ck) {
+       return (0, Xk.g)(kk, ek, function(kk) {
+         return 6e4 * Math.ceil(kk / 6e4)
+       }(Ck), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L231` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1510) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L231)

```diff
-   43796: (ZZ, fZ, QZ) => {
+   10873: (kk, ek, Ck) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L233` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1512) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L233)

```diff
-       d: () => sZ
+       c: () => Sk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L235-L240` → after: `L1514-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1514-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1514-L1530) · [Before (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L235-L240)

```diff
-     var aZ = QZ(43800);
-     async function sZ() {
-       const {
-         averageColors: ZZ
-       } = await QZ.e(9).then((() => QZ(40079)));
-       return new aZ.d(ZZ)
+     var Xk = Ck(1510);
+ 
+     function Sk(kk, ek, Ck) {
+       const Sk = (0, Xk.r)(kk, ek),
+         Tk = Ck.map((kk => {
+           let {
+             membershipName: ek,
+             game: Ck
+           } = kk;
+           return null === Ck ? ek : (0, Xk.x)(Sk, "memberCores:membershipInGame", {
+             membership: ek,
+             game: Ck.name
+           })
+         }));
+       return new Intl.ListFormat(Sk, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L243` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1533) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L243)

```diff
-   43800: (ZZ, fZ, QZ) => {
+   10804: (kk, ek, Ck) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L245` → after: `L1535-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1535-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1535-L1536) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L245)

```diff
-       d: () => yZ,
+       e: () => Yk,
+       f: () => uk,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L248-L257` → after: `L1539-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1539-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1539-L1550) · [Before (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L248-L257)

```diff
-     var aZ = QZ(10264);
-     const sZ = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       GZ = [150, 150, 150],
-       pZ = -2147483648;
-     class yZ {
-       constructor(ZZ) {
-         this.averages = ZZ, this.byId = new Map
+     var Xk = Ck(62),
+       Sk = Ck(5248),
+       Tk = Ck(2058),
+       wk = Ck(2261),
+       ik = Ck(1414),
+       Gk = Ck(1420);
+     class Vk extends Sk.e {
+       constructor() {
+         super("MemberCore delegations", ((kk, ek) => Tk.c.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
+           retries: ek ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L259-L267` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1552-L1553) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L259-L267)

```diff
-       get(ZZ) {
-         var fZ, QZ, pZ, yZ, rZ;
-         const NZ = this.byId.get(ZZ);
-         if (void 0 !== NZ) return NZ;
-         const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
-           IZ = gZ.split("|")[0],
-           CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
-           KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
-         return this.byId.set(ZZ, KZ), KZ
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(wk.e, "memberships")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L269-L272` → after: `L1555-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1555-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1555-L1566) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L269-L272)

```diff
-       getDrawnIds() {
-         const ZZ = new Uint8Array(65536);
-         for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
-         return ZZ
+       async end(kk) {
+         const ek = {
+             delegationId: kk
+           },
+           Ck = await this.send("/social/membercores/end", ek);
+         return "ended" === Ck.outcome && this.refresh(), Ck
+       }
+       async endLockNow(kk) {
+         const ek = {
+           delegationId: kk
+         };
+         await this.send("/social/membercores/end-lock-now", ek), this.refresh()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L274-L280` → after: `L1568-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1568-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1568-L1572) · [Before (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L274-L280)

```diff
-       drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         const yZ = function(ZZ, fZ, QZ) {
-             const aZ = ZZ - fZ + (ZZ - QZ);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * aZ))
-           }(aZ, sZ === pZ ? aZ : sZ, GZ === pZ ? aZ : GZ),
-           rZ = this.get(QZ);
-         ZZ[fZ] = rZ[0] * yZ, ZZ[fZ + 1] = rZ[1] * yZ, ZZ[fZ + 2] = rZ[2] * yZ, ZZ[fZ + 3] = 255
+       async send(kk, ek) {
+         return await Tk.c.makeSocialApiRequest(kk, await Gk.userContextManager.getCurrentUserContext(), ek, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L284` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1593) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L284)

```diff
-   10380: (ZZ, fZ, QZ) => {
+   10813: (kk, ek, Ck) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L286-L287` → after: `L1595-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1595-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1595-L1600) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L286-L287)

```diff
-       d: () => sZ,
-       g: () => GZ
+       c: () => Gk,
+       f: () => Vk,
+       i: () => wk,
+       l: () => Yk,
+       m: () => ik,
+       p: () => Tk
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L289-L291` → after: `L1602-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1602-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1602-L1644) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L289-L291)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var Xk = Ck(2886),
+       Sk = Ck(10815);
+ 
+     function Tk(kk, ek) {
+       var Ck;
+       return null !== (Ck = kk.find((kk => kk.cores >= ek))) && void 0 !== Ck ? Ck : null
+     }
+ 
+     function wk(kk) {
+       return kk.flatMap((kk => {
+         const ek = (0, Xk.M)(kk.productId);
+         return null === ek ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
+           cores: ek,
+           pkg: kk
+         }]
+       })).sort(((kk, ek) => kk.cores - ek.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L293-L294` → after: `L1646-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1646-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1646-L1666) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L293-L294)

```diff
-   43789: (ZZ, fZ, QZ) => {
-     var aZ = QZ(43794);
+   10820: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Jk,
+       e: () => Kk,
+       f: () => uk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(2886),
+       Tk = Ck(5701),
+       wk = Ck(2856),
+       ik = Ck(10804),
+       Gk = Ck(10813),
+       Vk = Ck(5953);
+ 
+     function Yk(kk) {
+       return null !== kk && kk.info.store === (0, wk.getBillingStore)()
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L297-L299` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1669-L1677) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L297-L299)

```diff
-       for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
-         for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
-         sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
+       let {
+         subscription: ek,
+         reload: Ck
+       } = kk;
+       const Xk = dk(Yk(ek) && (0, wk.storeChangesPlansHere)() ? ek.actions.changeTo : null);
+       return null === ek || 0 === Xk.length ? null : {
+         subscription: ek,
+         levels: Xk,
+         reload: Ck
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L303-L311` → after: `L1680-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1680-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1680-L1692) · [Before (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L303-L311)

```diff
-     fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
-       fZ || (fZ = new Uint8Array(sZ(ZZ)));
-       for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
-         for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
-         for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
-         if (GZ >= pZ) throw new Error("RLE buffer overflow");
-         for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
-         if (GZ >= pZ) throw new Error("RLE buffer overflow");
-         fZ[GZ++] = QZ
+ 
+     function Kk(kk) {
+       let {
+         subscription: ek
+       } = kk;
+       const Ck = Yk(ek),
+         Xk = dk(Ck ? ek.actions.changeAtRenewalTo : null),
+         Tk = Ck ? ek.info.pendingProductId : null,
+         wk = null === Tk ? null : (0, Sk.M)(Tk);
+       return null === ek || 0 === Xk.length && null === wk ? null : {
+         subscription: ek,
+         levels: Xk,
+         movingTo: wk
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L313-L321` → after: `L1694-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1694-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1694-L1889) · [Before (L313-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L313-L321)

```diff
-       return fZ
-     }, fZ.decode = function(ZZ, fZ) {
-       for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
-         for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
-         if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
-         if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
-         for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
-         if (NZ >= yZ) throw new Error("RLE buffer underrun");
-         for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
+     }
+     const Qk = {
+       placementId: Sk.P,
+       plan: {
+         item: Sk.P
+       },
+       loadPreview: null
+     };
+ 
+     function Jk(kk) {
+       let {
+         inPopup: ek = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Ck = (0, wk.useMemberCorePlansSold)(),
+         {
+           offer: Yk,
+ ... (180 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L326-L342` → after: `L1923-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1923-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L1923-L2126) · [Before (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L326-L342)

```diff
-   43794: (ZZ, fZ) => {
-     function QZ(ZZ) {
-       var fZ = 32;
-       return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
-     }
-     fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
-       return (ZZ > 0) - (ZZ < 0)
-     }, fZ.abs = function(ZZ) {
-       var fZ = ZZ >> 31;
-       return (ZZ ^ fZ) - fZ
-     }, fZ.min = function(ZZ, fZ) {
-       return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
-     }, fZ.max = function(ZZ, fZ) {
-       return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
-     }, fZ.isPow2 = function(ZZ) {
-       return !(ZZ & ZZ - 1) && !!ZZ
- ... (1 more removed lines; see GitHub link above)
+   10709: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     const Xk = {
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
+ ... (188 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L344-L363` → after: `L2128-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2128-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L2128-L2145) · [Before (L344-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L344-L363)

```diff
-       return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
-     }, fZ.log10 = function(ZZ) {
-       return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
-     }, fZ.popCount = function(ZZ) {
-       return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
-     }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
-       return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
-     }, fZ.prevPow2 = function(ZZ) {
-       return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
-     }, fZ.parity = function(ZZ) {
-       return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
-     };
-     var aZ = new Array(256);
-     ! function(ZZ) {
-       for (var fZ = 0; fZ < 256; ++fZ) {
-         var QZ = fZ,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.type) || Object.hasOwn(Tk.b, kk)) && null !== (Ck = (0, Tk.d)(kk)) && void 0 !== Ck ? Ck : null
+     }
+   },
+   10815: (kk, ek, Ck) => {
+     function Xk(kk, ek) {
+       let Ck = function(kk) {
+         let ek = 0;
+         for (const {
+             cores: Ck
+           }
+           of kk) ek += Ck;
+         return ek
+       }(kk);
+       const Xk = [],
+         Sk = [...kk].sort(((kk, ek) => ek.startedAt - kk.startedAt));
+       for (const Tk of Sk) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L365-L377` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/176.js#L2147) · [Before (L365-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/176.js#L365-L377)

```diff
-     }(aZ), fZ.reverse = function(ZZ) {
-       return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
-     }, fZ.interleave2 = function(ZZ, fZ) {
-       return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | … [truncated]
-     }, fZ.deinterleave2 = function(ZZ, fZ) {
-       return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
-     }, fZ.interleave3 = function(ZZ, fZ, QZ) {
-       return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | f … [truncated]
-     }, fZ.deinterleave3 = function(ZZ, fZ) {
-       return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
-     }, fZ.nextCombination = function(ZZ) {
-       var fZ = ZZ | ZZ - 1;
-       return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
+       return Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   44392: (ZZ, fZ, QZ) => {
+   43973: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => aZ,
-       textureAnimationData: () => sZ.o,
-       textureNameToIndex: () => sZ.q
+       emptyColumnHeight: () => Ak,
+       loadHeatmapSchematic: () => yk,
+       readSchematicBlocks: () => Uk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L13` → after: `L10-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L10-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L284) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L13)

```diff
-     const aZ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ZZ => [ZZ, `${ZZ}_block`])));
-     var sZ = QZ(10264)
-   },
-   10380: (ZZ, fZ, QZ) => {
+     var Xk = Ck(3646),
+       Sk = Ck.n(Xk),
+       Tk = Ck(3616),
+       wk = Ck(43976),
+       ik = Ck(900),
+       Gk = Ck(10567),
+       Vk = Ck(43980);
+     const Yk = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (259 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L16` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/177.js#L287) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/177.js#L16)

```diff
-       g: () => GZ
+       e: () => Tk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L18` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/177.js#L289) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/177.js#L18)

```diff
-     var aZ = QZ(10310);
+     var Xk = Ck(10602);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L20` → after: `L291-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L291-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/177.js#L291-L378) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/177.js#L20)

```diff
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
+   },
+   43976: (kk, ek, Ck) => {
+     var Xk = Ck(43978);
+ 
+     function Sk(kk) {
+       for (var ek, Ck, Sk = 0, Tk = kk.length, wk = 0; wk < kk.length;) {
+         for (ek = kk[wk], Ck = 0; wk < Tk && kk[wk] === ek;) ++wk, ++Ck;
+         Sk += Xk.log2(Ck) / 7 | 0, Sk += Xk.log2(ek >>> 0) / 7 | 0, Sk += 2
+       }
+       return Sk
+     }
+     ek.size = Sk, ek.encode = function(kk, ek) {
+       ek || (ek = new Uint8Array(Sk(kk)));
+       for (var Ck, Xk, Tk = 0, wk = ek.length, ik = 0; ik < kk.length;) {
+         for (Ck = kk[ik], Xk = 0; ik < kk.length && kk[ik] === Ck;) ++ik, ++Xk;
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   43537: (ZZ, fZ, QZ) => {
+   44566: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L8) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L11)

```diff
-       getBlockFaces: () => CZ,
-       getBlockTextureUrl: () => KZ,
-       getIngameIconUrl: () => qZ,
-       getItemIconUrl: () => uZ,
-       getItemTextureUrl: () => vZ,
-       getParticleTextureUrl: () => zZ
+       FORMER_BLOCK_IMAGE_NAMES: () => Xk,
+       textureAnimationData: () => Sk.r,
+       textureNameToIndex: () => Sk.s
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/178.js#L10-L11) · [Before (L13-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/178.js#L13-L81)

```diff
-     var aZ = QZ(10337),
-       sZ = QZ(10260),
-       GZ = QZ(14003),
-       pZ = QZ(6565);
-     const yZ = new Set,
-       rZ = new Set;
-     let NZ = null;
- 
-     function gZ(ZZ) {
-       yZ.has(ZZ) || (yZ.add(ZZ), rZ.add(ZZ), NZ ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${rZ.size} names`, [...rZ]), rZ.clear(), NZ = null
-       }), 1e3))
-     }
- 
-     function IZ(ZZ, fZ) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const Xk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
+     var Sk = Ck(10567)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/178.js#L13) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/178.js#L83)

```diff
-   10393: (ZZ, fZ, QZ) => {
+   10682: (kk, ek, Ck) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/178.js#L15-L16) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/178.js#L85)

```diff
-       b: () => aZ
+       d: () => Sk,
+       e: () => Tk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/178.js#L18-L20) · [Before (L87-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/178.js#L87-L245)

```diff
-     const aZ = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var Xk = Ck(10602);
+     const Sk = "Air",
+       Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   42900: (ZZ, fZ, QZ) => {
+   43715: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       getBlockFaces: () => uk,
+       getBlockTextureUrl: () => Kk,
+       getIngameIconUrl: () => Pk,
+       getItemIconUrl: () => Jk,
+       getItemTextureUrl: () => Qk,
+       getParticleTextureUrl: () => xk
+     });
+     var Xk = Ck(10643),
+       Sk = Ck(10561),
+       Tk = Ck(14342),
+       wk = Ck(6779);
+     const ik = new Set,
+       Gk = new Set;
+     let Vk = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L201` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/179.js#L85) · [Before (L6-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L201)

```diff
-       c: () => qZ,
-       e: () => hZ,
-       g: () => KZ,
-       i: () => nZ,
-       l: () => CZ,
-       o: () => oZ,
-       q: () => zZ
-     });
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
- ... (180 more removed lines; see GitHub link above)
+       c: () => Xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L204-L228` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L88-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/179.js#L88-L243) · [Before (L204-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/179.js#L204-L228)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       sZ = 12,
-       GZ = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       pZ = .45;
- 
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
-     }
- ... (9 more removed lines; see GitHub link above)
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
+ ... (140 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   10463: (ZZ, fZ, QZ) => {
+   43062: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L7` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L7-L12) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L7)

```diff
-       f: () => rZ
+       f: () => ck,
+       g: () => Kk,
+       h: () => yk,
+       k: () => uk,
+       m: () => Ak,
+       p: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L14-L29) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L9-L12)

```diff
-     var aZ = QZ(5396),
-       sZ = QZ(4066),
-       GZ = QZ(5609),
-       pZ = QZ(1395);
+     var Xk = Ck(40088),
+       Sk = Ck(4791),
+       Tk = Ck(4796),
+       wk = Ck(13606),
+       ik = Ck(1994),
+       Gk = Ck(7345),
+       Vk = Ck(62),
+       Yk = Ck(83),
+       dk = Ck(1402);
+ 
+     function uk() {
+       var kk;
+       return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
+         children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
+       })
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L34) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L16)

```diff
-         item: fZ
+         show: Ck
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L36-L44) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L18-L42)

```diff
-       if ("giftVoucher" === fZ.kind) {
-         const ZZ = (0, aZ.b)(fZ.pack);
-         return null === ZZ ? null : (0, pZ.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: ZZ,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const QZ = function(ZZ) {
-         switch (ZZ.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: ZZ.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, ik.i)(Sk.e, (0, Sk.x)());
+       const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
+       return (0, Vk.useEffect)((() => {
+         var kk;
+         Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
+       }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
+         showing: Ck,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Gk || void 0 === Gk ? void 0 : Gk.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L49-L51) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L46-L66)

```diff
-     function rZ(ZZ, fZ) {
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: fZ("metaInventory:xpBoostTitle", {
-               multiplier: ZZ.multiplier
-             }), detail: fZ("metaInventory:xpBoostDetail", {
-               minutes: ZZ.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function Jk(kk) {
+       let ek = Qk.get(kk);
+       return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L105` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L56) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L105)

```diff
-         item: fZ,
-         close: QZ
+         placement: ek = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L107-L232` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L58-L64) · [Before (L107-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L107-L232)

```diff
-       const {
-         t: aZ
-       } = (0, NZ.J)(), {
-         userContext: sZ
-       } = (0, qZ.d)(), {
-         friends: GZ
-       } = (0, oZ.k)(), yZ = (0, pZ.useMemo)((() => (0, oZ.h)(GZ).slice(0, 5)), [GZ]), [rZ, CZ] = (0, pZ.useState)(""), [KZ, uZ] = (0, pZ.useState)(null), [zZ, nZ] = (0, pZ.useState)(null), XZ = (0, pZ.useRef)(null), dZ = (0, SZ.j)(), {
-         suggestions: EZ,
-         loaded: tZ
-       } = (0, SZ.n)({
-         selfName: sZ.getPlayerName(),
-         max: dZ ? void 0 : 0
-       }), [iZ, HZ] = (0, pZ.useState)(null), {
-         showPicker: PZ,
-         showChooseFriendLink: UZ,
-         typeNameInstead: kZ,
- ... (110 more removed lines; see GitHub link above)
+       const Ck = (0, Vk.useRef)(null);
+       return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
+         ref: Ck,
+         id: `clientGameHud-${ek}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L237-L244` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L68-L91) · [Before (L237-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L237-L244)

```diff
-     function EZ(ZZ, fZ, QZ) {
-       if (null === ZZ.expiresAt) return fZ("metaInventory:noExpiry");
-       if (ZZ.expiresAt <= QZ) return fZ("metaInventory:expired");
-       const aZ = (0, dZ.b)(Math.ceil((ZZ.expiresAt - QZ) / 6e4));
-       return "blockPass" === ZZ.source ? fZ("metaInventory:expiresWithSeason", {
-         time: aZ
-       }) : fZ("metaInventory:expiresIn", {
-         time: aZ
+     function xk(kk) {
+       return (0, Gk.f)(Jk(kk))
+     }
+ 
+     function ck(kk) {
+       let {
+         children: ek,
+         placement: Ck = "bottom"
+       } = kk;
+       const Xk = xk(Ck);
+       return Xk ? (0, Yk.createPortal)(ek, Xk) : null
+     }
+     const Ak = new Gk.d;
+ 
+     function yk() {
+       const kk = (0, Gk.f)(Ak);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L247` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L94-L100) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L247)

```diff
-     var tZ = QZ(10471);
+   },
+   40088: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Tk
+     });
+     var Xk = Ck(7716),
+       Sk = Ck(7706);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L109) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L251-L253)

```diff
-         item: fZ,
-         busy: QZ,
-         onAct: aZ
+         children: ek,
+         showing: Ck,
+         globallyUniqueKey: Tk,
+         alwaysMountChildren: wk = !1,
+         doGameplayStartStopOnShow: ik = !0,
+         keepsMovement: Gk = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L111) · [Before (L255-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L255-L276)

```diff
-       const {
-         t: sZ
-       } = (0, NZ.J)(), GZ = () => {
-         aZ(fZ)
-       };
-       switch (fZ.kind) {
-         case "xpBoost":
-           return (0, MZ.jsx)(vZ.k, {
-             className: "MetaInventoryItemAction",
-             disabled: QZ,
-             onClick: GZ,
-             children: sZ("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, MZ.jsx)(vZ.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L113-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L113-L140) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L278)

```diff
-     const HZ = new Set;
+   },
+   13606: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Tk,
+       f: () => Sk
+     });
+     let Xk = null;
+     const Sk = function(kk) {
+         const ek = {
+           cycle: kk,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Xk = ek, () => {
+           Xk === ek && (Xk = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L144-L146) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L282-L285)

```diff
-         stack: fZ,
-         busy: QZ,
-         newIds: aZ,
-         onAct: sZ
+         zoom: ek,
+         zoomInLabel: Ck,
+         zoomOutLabel: wk
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L296-L315` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L149-L155) · [Before (L296-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L296-L315)

```diff
-         className: "MetaInventoryItem",
-         onClick: uZ,
-         children: [IZ && (0, MZ.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: GZ("metaInventory:new")
-         }), (0, MZ.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, MZ.jsx)(LZ.e, {
-             item: gZ
-           }), fZ.items.length > 1 && (0, MZ.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", fZ.items.length]
-           })]
-         }), (0, MZ.jsxs)("div", {
-           ...(0, vZ.db)(),
-           "data-pad-focusable": !0,
- ... (4 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Sk.jsx)("button", {
+           type: "button",
+           "aria-label": Ck,
+           disabled: ek.view.zoom >= Xk.d,
+           onClick: () => {
+             ek.zoomBy(Tk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L317-L330` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L157-L163) · [Before (L317-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L317-L330)

```diff
-           children: [(0, MZ.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: CZ
-           }), (0, MZ.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: KZ
-           }), yZ && (0, MZ.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: EZ(gZ, GZ, Date.now())
-           })]
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           onClick: ZZ => {
-             ZZ.stopPropagation()
+           children: "+"
+         }), (0, Sk.jsx)("button", {
+           type: "button",
+           "aria-label": wk,
+           disabled: ek.view.zoom <= 1,
+           onClick: () => {
+             ek.zoomBy(1 / Tk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L332-L336` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L165) · [Before (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L332-L336)

```diff
-           children: (0, MZ.jsx)(iZ, {
-             item: gZ,
-             busy: QZ,
-             onAct: sZ
-           })
+           children: "\u2212"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L343` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L278) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L343)

```diff
-         boost: fZ
+         icon: ek
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L345-L347` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L280-L282) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L345-L347)

```diff
-       const {
-         t: QZ
-       } = (0, NZ.J)();
+       const Ck = (0, Xk.useCallback)((kk => {
+         null === kk || void 0 === kk || kk.replaceChildren((0, Sk.d)(ek))
+       }), [ek]);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L349-L353` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L284-L285) · [Before (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L349-L353)

```diff
-         className: "MetaInventorySectionNote",
-         children: QZ("metaInventory:running", {
-           multiplier: fZ.multiplier,
-           minutes: Math.max(1, Math.ceil(fZ.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Ck
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L358-L380` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L406) · [Before (L358-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L358-L380)

```diff
-       let {
-         title: fZ,
-         stacks: QZ,
-         busy: aZ,
-         newIds: sZ,
-         onAct: GZ,
-         note: pZ
-       } = ZZ;
-       return 0 === QZ.length ? null : (0, MZ.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, MZ.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [fZ, pZ]
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: QZ.map((ZZ => (0, MZ.jsx)(PZ, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(yk, kk) || kk.startsWith("npc_")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L383` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L409-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L409-L426) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L383)

```diff
-     function VZ() {
+     function lk(kk) {
+       var ek;
+       const Ck = null !== (ek = yk[kk]) && void 0 !== ek ? ek : kk.startsWith("npc_") ? wk : Qk;
+       if ("portal" !== kk) return Uk(Ck, "SkyblockMapIcon");
+       const Xk = document.createElement("span");
+       Xk.className = "SkyblockMapIcon Portal";
+       const Sk = document.createElement("span");
+       return Sk.className = "SkyblockMapIconTint", Sk.style.maskImage = Sk.style.webkitMaskImage = `url("${dk}")`, Xk.append(Uk(Ck, "SkyblockMapIconLayer"), Sk, Uk(dk, "SkyblockMapIconLayer SkyblockMapIconShade")), Xk
+     }
+   },
+   66693: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Tk
+     });
+     var Xk = Ck(6355),
+       Sk = Ck(1510);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L386-L397` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L429-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L429-L460) · [Before (L386-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L386-L397)

```diff
-       } = (0, NZ.J)(), fZ = (0, KZ.useNavigatePreserveSearch)(), {
-         userContext: QZ,
-         isUserContextUpdating: aZ
-       } = (0, qZ.d)(), hZ = (0, eZ.C)(QZ), oZ = (0, eZ.m)(), [JZ, cZ] = (0, pZ.useState)(!1), bZ = (0, uZ.c)(), AZ = (0, eZ.w)();
-       (0, pZ.useEffect)((() => {
-         AZ && fZ((0, yZ.i)({
-           name: QZ.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [AZ, fZ, QZ]);
-       const [WZ, SZ] = (0, pZ.useState)(null);
+       } = (0, Sk.D)();
+       (0, Xk.c)(15e3, Ck);
+       const wk = Math.ceil((ek - Date.now()) / 6e4);
+       return wk <= 0 ? Tk(kk.rotatesSoon) : wk < 60 ? Tk(kk.rotatesMinutes, {
+         minutes: String(wk)
+       }) : Tk(kk.rotatesHours, {
+         hours: String(Math.floor(wk / 60)),
+         minutes: String(wk % 60)
+       })
+     }
+   },
+   66642: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Sk
+     });
+     var Xk = Ck(14288);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L399` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L462) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L399)

```diff
-         SZ(null)
+         Vk(Sk.f)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L401-L450` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L464-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L464-L471) · [Before (L401-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L401-L450)

```diff
-         if (null === hZ || null !== WZ) return;
-         const ZZ = hZ.items.filter((ZZ => ZZ.isNew));
-         SZ(ZZ.length < hZ.items.length ? new Set(ZZ.map((ZZ => ZZ.id))) : HZ), (0, eZ.j)(QZ, !0)
-       }), [hZ, WZ, QZ]);
-       const LZ = async ZZ => {
-         if ("giftVoucher" !== ZZ.kind) {
-           if (cZ(!0), "xpBoost" === ZZ.kind) {
-             const fZ = await (0, eZ.v)(QZ, ZZ.id);
-             gZ.k.showMessage("used" === fZ ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(ZZ.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${fZ}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Ck = kk.current;
+         if (!ek || !Ck) return;
+         const Xk = () => (0, Sk.i)(Ck.clientWidth, Ck.clientHeight, ik),
+           Gk = kk => {
+             const ek = Ck.getBoundingClientRect();
+             return {
+               x: (kk.clientX - ek.left) / ek.width,
+               y: (kk.clientY - ek.top) / ek.height
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L452-L517` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L473-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L473-L527) · [Before (L452-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L452-L517)

```diff
-           })
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, MZ.jsx)(vZ.b, {
-             onClick: bZ,
-             children: ZZ("general:back")
-           })
-         }), (0, MZ.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, MZ.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, MZ.jsx)(zZ.d, {}), ZZ("metaInventory:title")]
-           }), PZ && (0, MZ.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, MZ.jsx)(CZ.d, {})
-           }), null === hZ && !PZ && (0, MZ.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           Yk = new Map;
+         let dk = {
+             x: 0,
+             y: 0
+           },
+           uk = !1,
+           Kk = 0;
+         const Qk = kk => {
+             kk.preventDefault();
+             const ek = kk.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * kk.deltaY : kk.deltaY,
+               Ck = Gk(kk);
+             Vk((kk => (0, Sk.p)(kk, Math.exp(-ek * wk), Ck.x, Ck.y, Xk())))
+           },
+           Jk = kk => {
+             "mouse" === kk.pointerType && 0 !== kk.button || (Yk.set(kk.pointerId, Gk(kk)), 1 === Yk.size && (dk = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L520` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L530-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L530-L716) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L520)

```diff
-   10471: (ZZ, fZ, QZ) => {
+   10777: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Sk,
+       h: () => wk
+     });
+     const Xk = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+ ... (171 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L522-L528` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L718-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L718-L737) · [Before (L522-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L522-L528)

```diff
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return `voucher:${ZZ.pack}`;
-         case "xpBoost":
-           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
-         case "gameGold":
-           return `gold:${ZZ.currency}:${ZZ.amount}`
+       let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof kk) {
+         if (!Number.isFinite(kk)) return "0";
+         if (Math.abs(kk) < 100) {
+           const ek = kk < 0 ? "-" : "",
+             Ck = Math.abs(kk);
+           return Ck >= 10 ? `${ek}${Ck.toFixed(1).replace(/\.0$/,"")}` : `${ek}${Ck.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         ek = BigInt(Math.floor(kk))
+       } else ek = kk;
+       const Sk = ek < 0n ? -ek : ek,
+         Tk = ek < 0n ? "-" : "",
+         wk = Sk.toString();
+       if (wk.length <= Ck) return `${Tk}${wk}`;
+       const ik = 3 * Math.floor((wk.length - 1) / 3);
+       if (ik < 3) return `${Tk}${wk}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L533-L546` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L763-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L763-L767) · [Before (L533-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L533-L546)

```diff
-       const fZ = new Map;
-       for (const sZ of ZZ) {
-         var QZ;
-         const ZZ = aZ(sZ);
-         fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
-       }
-       return [...fZ.entries()].map((ZZ => {
-         let [fZ, QZ] = ZZ;
-         return {
-           key: fZ,
-           items: [...QZ].sort(((ZZ, fZ) => {
-             var QZ, aZ;
-             return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
-           }))
+       const ek = Math.abs(kk),
+         Ck = kk < 0 ? "-" : "";
+       for (const {
+           threshold: Xk,
+           suffix: Sk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L548` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L769-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L769-L775) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L548)

```diff
-       }))
+         of Tk)
+         if (ek >= Xk) {
+           const kk = ek / Xk;
+           if (kk >= 1e3) return `${Ck}${ek.toExponential(2).replace("e+","e")}`;
+           let Tk;
+           return Tk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Ck}${Tk}${Sk}`
+         } return `${Ck}${ek}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L554` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L778-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/180.js#L778-L807) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/180.js#L554)

```diff
-   10455: () => {}
+   23360: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25502: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   28009: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29678: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31348: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31361: kk => {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L4)

```diff
-   10463: (ZZ, fZ, QZ) => {
+   10787: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L7)

```diff
-       f: () => rZ
+       i: () => Gk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var aZ = QZ(5396),
-       sZ = QZ(4066),
-       GZ = QZ(5609),
-       pZ = QZ(1395);
+     var Xk = Ck(5607),
+       Sk = Ck(4274),
+       Tk = Ck(5803),
+       wk = Ck(1402);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L19)

```diff
-         const ZZ = (0, aZ.b)(fZ.pack);
+         const kk = (0, Xk.d)(ek.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L41)

```diff
-       return null === QZ ? null : (0, pZ.jsx)(GZ.d, {
+       return null === Ck ? null : (0, wk.jsx)(Tk.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L50)

```diff
-             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
+             title: (0, Sk.j)(kk.pack), detail: ek("metaInventory:voucherDetail")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L62)

```diff
-             title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
+             title: ek(`metaInventory:goldTitle_${kk.currency}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L64)

```diff
-             }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
+             }), detail: ek(`metaInventory:goldArrives_${kk.currency}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L71) · [Before (L69-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L105)

```diff
-   10471: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return `voucher:${ZZ.pack}`;
-         case "xpBoost":
-           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
-         case "gameGold":
-           return `gold:${ZZ.currency}:${ZZ.amount}`
-       }
-     }
- 
-     function sZ(ZZ) {
-       const fZ = new Map;
-       for (const sZ of ZZ) {
-         var QZ;
- ... (21 more removed lines; see GitHub link above)
+   10782: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => sk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L107` → after: `L73-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L73-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L73-L88) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L107)

```diff
-     var aZ = QZ(74),
+     Ck(10784);
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(7963),
+       wk = Ck(62),
+       ik = Ck(753),
+       Gk = Ck(7969),
+       Vk = Ck(1510),
+       Yk = Ck(2278),
+       dk = Ck(1917),
+       uk = Ck(2019),
+       Kk = Ck(2079),
+       Qk = Ck(2007),
+       Jk = Ck(8035),
+       Pk = Ck(1414),
+       xk = Ck(7350),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L109-L116` → after: `L90-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L90-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L90-L100) · [Before (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L109-L116)

```diff
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(39506),
-       rZ = QZ(1422),
-       NZ = QZ(1909),
-       gZ = QZ(2253),
-       IZ = QZ(1829),
-       CZ = QZ(1395);
+       Ak = Ck(2261),
+       yk = Ck(1874),
+       Uk = Ck(4274),
+       Rk = Ck(6028),
+       lk = Ck(1618),
+       pk = Ck(2391),
+       nk = Ck(5908),
+       fk = Ck(5912),
+       Zk = Ck(10787),
+       ak = Ck(5155),
+       qk = Ck(1402);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L105) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L121-L123)

```diff
-         onRenamed: QZ,
-         passEscape: KZ = !1,
-         autoFocus: vZ = !1
+         item: ek,
+         close: Ck
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L109) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L127)

```diff
-       } = (0, GZ.J)(), {
+       } = (0, Vk.D)(), {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L111-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L111-L192) · [Before (L129-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L129-L163)

```diff
-       } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
-       AZ.current = QZ;
-       const WZ = (0, aZ.useRef)(!0);
- 
-       function SZ(ZZ) {
-         ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
-       }
-       return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
-         WZ.current = !1
-       })), []), (0, aZ.useEffect)((() => {
-         var ZZ;
-         hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
-       }), [qZ]), (0, aZ.useEffect)((() => {
-         const ZZ = bZ.current;
-         vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
-       }), []), (0, CZ.jsxs)(CZ.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, Pk.b)(), {
+         friends: Tk
+       } = (0, Ak.m)(), ik = (0, wk.useMemo)((() => (0, Ak.h)(Tk).slice(0, 5)), [Tk]), [Gk, uk] = (0, wk.useState)(""), [Kk, Jk] = (0, wk.useState)(null), [xk, yk] = (0, wk.useState)(null), bk = (0, wk.useRef)(null), rk = (0, fk.f)(), {
+         suggestions: Mk,
+         loaded: jk
+       } = (0, fk.g)({
+         selfName: Sk.getPlayerName(),
+         max: rk ? void 0 : 0
+       }), [Lk, zk] = (0, wk.useState)(null), {
+         showPicker: hk,
+         showChooseFriendLink: Dk,
+         typeNameInstead: Ek,
+         chooseFriendInstead: sk
+       } = (0, fk.d)({
+         pickerOn: rk,
+         suggestions: Mk,
+ ... (66 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L194) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L165)

```diff
-                 SZ((0, sZ.i)())
+                 Ik(kk.name)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L167-L174` → after: `L196-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L196-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L196-L213) · [Before (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L167-L174)

```diff
-               children: (0, CZ.jsx)(IZ.d, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
-             })]
+               children: Xk("metaInventory:gift")
+             })
+           }, kk.name)))
+         }), !hk && (0, qk.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, qk.jsx)(pk.c, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: bk,
+             placeholderText: Xk("metaInventory:giftSearch"),
+             maxLength: ck.g,
+             ariaLabel: Xk("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: kk => {
+               uk(kk)
+             },
+             onEnter: () => {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L176-L177` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L215-L216) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L176-L177)

```diff
-             className: "ChooseNameButton",
-             disabled: JZ || zZ === qZ.getPlayerName(),
+             disabled: null !== Kk || "" === Gk.trim(),
+             loading: null !== Kk && Kk === Gk.trim(),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L218) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L179-L187)

```diff
-               zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
-                 length: sZ.m
-               })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
-                 length: sZ.k
-               })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
-                 var fZ;
-                 "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
-                 WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
-               })))
+               Ik(Gk)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L220) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L189)

```diff
-             children: uZ("general:choose")
+             children: Xk("metaInventory:gift")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L222-L231) · [Before (L191-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L191-L289)

```diff
-         }), oZ && (0, CZ.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: oZ
-         })]
-       })
-     }
-   },
-   39513: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ,
-       g: () => gZ
-     });
-     var aZ = QZ(1509),
-       sZ = QZ(116),
-       GZ = QZ(7652),
-       pZ = QZ(1422),
- ... (83 more removed lines; see GitHub link above)
+         }), Dk && (0, qk.jsx)(nk.e, {
+           disabled: null !== Kk,
+           onClick: () => {
+             uk(""), yk(null), sk()
+           }
+         }), null !== xk && (0, qk.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, qk.jsx)(dk.c, {
+             name: "triangle-exclamation"
+           }), " ", xk]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L235) · [Before (L293-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L293-L296)

```diff
-     var MZ = QZ(10713),
-       XZ = QZ(7467),
-       dZ = QZ(1957),
-       EZ = QZ(10595);
+     var rk = Ck(5780);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L238-L244) · [Before (L299-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L299-L347)

```diff
-       return dZ.c.setProfileVisibility(ZZ, fZ, QZ)
-     }
-     var iZ = QZ(10591),
-       HZ = QZ(2694),
-       PZ = QZ(6999),
-       UZ = QZ(116),
-       kZ = QZ(7483),
-       VZ = QZ(39498);
- 
-     function DZ(ZZ) {
-       let {
-         player: fZ,
-         isEditing: QZ,
-         onEdit: aZ,
-         onClose: sZ,
-         onRenamed: GZ
- ... (33 more removed lines; see GitHub link above)
+       if (null === kk.expiresAt) return ek("metaInventory:noExpiry");
+       if (kk.expiresAt <= Ck) return ek("metaInventory:expired");
+       const Xk = (0, rk.e)(Math.ceil((kk.expiresAt - Ck) / 6e4));
+       return "blockPass" === kk.source ? ek("metaInventory:expiresWithSeason", {
+         time: Xk
+       }) : ek("metaInventory:expiresIn", {
+         time: Xk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L247) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L350-L354)

```diff
-     var YZ = QZ(1364),
-       OZ = QZ(4414),
-       FZ = QZ(39508),
-       TZ = QZ(2158);
-     const RZ = 3e3;
+     var jk = Ck(10795);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L251-L253) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L358-L361)

```diff
-         previewRef: fZ,
-         isProfileLoading: QZ,
-         isPageReady: sZ,
-         onClosed: GZ
+         item: ek,
+         busy: Ck,
+         onAct: Xk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L257-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L257-L274) · [Before (L365-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L365-L373)

```diff
-       } = (0, AZ.J)(), {
-         userContext: yZ
-       } = (0, KZ.d)(), rZ = (0, YZ.j)(), NZ = (0, aZ.useRef)(null);
-       (0, aZ.useEffect)((() => {
-         var ZZ;
-         const QZ = NZ.current;
-         !rZ && QZ && (NZ.current = null, null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(yZ.getPlayerCosmetics()), QZ.whenSaved().then((ZZ => {
-           "saved" === ZZ ? GZ() : "failed" === ZZ && TZ.k.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, Vk.D)(), Tk = () => {
+         Xk(ek)
+       };
+       switch (ek.kind) {
+         case "xpBoost":
+           return (0, qk.jsx)(Qk.i, {
+             className: "MetaInventoryItemAction",
+             disabled: Ck,
+             onClick: Tk,
+             children: Sk("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, qk.jsx)(Qk.d, {
+             className: "MetaInventoryItemAction",
+             disabled: Ck,
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L276) · [Before (L375-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L375-L403)

```diff
-         })))
-       }), [rZ]);
-       const gZ = () => {
-           NZ.current = (0, FZ.i)(), (0, OZ.c)("profile")
-         },
-         IZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         rZ && (IZ.current = null)
-       }), [rZ]), (0, aZ.useEffect)((() => {
-         if (!sZ || null === IZ.current) return;
-         const ZZ = setTimeout((() => {
-           var ZZ;
-           const fZ = performance.now() - (null !== (ZZ = IZ.current) && void 0 !== ZZ ? ZZ : -1 / 0);
-           IZ.current = null, fZ <= RZ && gZ()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L278) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L405-L408)

```diff
-     var lZ = QZ(2858),
-       xZ = QZ(2994),
-       wZ = QZ(39513),
-       jZ = QZ(1581);
+     const zk = new Set;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L282-L285) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L412)

```diff
-         mode: fZ
+         stack: ek,
+         busy: Ck,
+         newIds: Xk,
+         onAct: Sk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L416-L581` → after: `L289-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L289-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L289-L308) · [Before (L416-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L416-L581)

```diff
-       } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
-       return "prominent" === fZ ? (0, LZ.jsxs)(jZ.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, LZ.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, LZ.jsx)(WZ.d, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), QZ("socialBar:logInToSaveProgress")]
-         }), (0, LZ.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: QZ("savePrompt:popupBodyNoMinutes")
-         }), (0, LZ.jsx)(xZ.c, {
- ... (150 more removed lines; see GitHub link above)
+       } = (0, Vk.D)(), [ik, Gk] = (0, wk.useState)(!1), [Yk] = ek.items, dk = ek.items.some((kk => Xk.has(kk.id))), {
+         title: uk,
+         detail: Kk
+       } = (0, Zk.i)(Yk, Tk), Jk = () => {
+         Gk((kk => !kk))
+       };
+       return (0, qk.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: Jk,
+         children: [dk && (0, qk.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Tk("metaInventory:new")
+         }), (0, qk.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, qk.jsx)(Zk.e, {
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L311-L317) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, Qk.gb)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": ik,
+           className: "MetaInventoryItemText",
+           onClick: kk => {
+             kk.stopPropagation(), Jk()
+           },
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L319) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L322) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L614-L615` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L343) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L614-L615)

```diff
-     function of(ZZ) {
-       var fZ;
+     function Dk(kk) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L345) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L617)

```diff
-         profile: QZ
+         boost: ek
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L348-L354) · [Before (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L620-L627)

```diff
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, AZ.J)();
-       let GZ = aZ("homePage:profileUnknown");
-       if (QZ.lastOnline) {
-         const ZZ = (0, AZ.r)(sZ.code, "homePage:profileTimeAgo");
-         GZ = aZ("homePage:profileTimeAgo", {
-           time: (0, pf.W)(ZZ, QZ.lastOnline, Date.now())
+         t: Ck
+       } = (0, Vk.D)();
+       return (0, qk.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Ck("metaInventory:running", {
+           multiplier: ek.multiplier,
+           minutes: Math.max(1, Math.ceil(ek.endsInMs / 6e4))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L361-L366) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L666)

```diff
-         releasedGames: fZ
+         title: ek,
+         stacks: Ck,
+         busy: Xk,
+         newIds: Sk,
+         onAct: Tk,
+         note: wk
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L368-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L368-L380) · [Before (L668-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L668-L690)

```diff
-       const {
-         t: QZ
-       } = (0, AZ.J)();
-       return (0, LZ.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, LZ.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: QZ("homePage:profileReleasedGames")
-         }), 0 === fZ.length && (0, LZ.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: QZ("homePage:profileNoReleasedGames")
-         }), fZ.length > 0 && (0, LZ.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: fZ.map((ZZ => (0, LZ.jsx)(nf.f, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Ck.length ? null : (0, qk.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, qk.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [ek, wk]
+         }), (0, qk.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Ck.map((kk => (0, qk.jsx)(hk, {
+             stack: kk,
+             busy: Xk,
+             newIds: Sk,
+             onAct: Tk
+           }, kk.key)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L385-L396) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L701-L711)

```diff
-     function Mf(ZZ, fZ, QZ) {
-       const aZ = [];
-       for (let sZ = QZ - (0, Af.q)(QZ); sZ + Af.c > fZ; sZ -= Af.c) {
-         const GZ = [];
-         for (let aZ = sZ; aZ < sZ + Af.c; aZ++) GZ.push(aZ < fZ || aZ > QZ ? null : {
-           day: aZ,
-           played: ZZ.has(aZ)
-         });
-         aZ.push({
-           start: sZ,
-           days: GZ
+     function sk() {
+       const {
+         t: kk
+       } = (0, Vk.D)(), ek = (0, Kk.useNavigatePreserveSearch)(), {
+         userContext: Ck,
+         isUserContextUpdating: Xk
+       } = (0, Pk.b)(), ck = (0, ak.E)(Ck), Ak = (0, ak.l)(), [Uk, Rk] = (0, wk.useState)(!1), lk = (0, Jk.e)(), pk = (0, ak.A)();
+       (0, wk.useEffect)((() => {
+         pk && ek((0, ik.h)({
+           name: Ck.getPlayerName()
+         }), {
+           replace: !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L398-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L398-L428) · [Before (L713-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L713-L777)

```diff
-       }
-       return aZ
-     }
-     const Xf = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function df(ZZ) {
-       return ZZ instanceof HTMLElement && void 0 !== ZZ.dataset.day ? {
-         element: ZZ,
-         day: Number(ZZ.dataset.day)
-       } : null
-     }
-     const Ef = (0, aZ.memo)((function(ZZ) {
- ... (49 more removed lines; see GitHub link above)
+       }), [pk, ek, Ck]);
+       const [nk, fk] = (0, wk.useState)(null);
+       (0, wk.useEffect)((() => {
+         fk(null)
+       }), [Ck]), (0, wk.useEffect)((() => {
+         if (null === ck || null !== nk) return;
+         const kk = ck.items.filter((kk => kk.isNew));
+         fk(kk.length < ck.items.length ? new Set(kk.map((kk => kk.id))) : zk), (0, ak.h)(Ck, !0)
+       }), [ck, nk, Ck]);
+       const Zk = async kk => {
+         if ("giftVoucher" !== kk.kind) {
+           if (Rk(!0), "xpBoost" === kk.kind) {
+             const ek = await (0, ak.w)(Ck, kk.id);
+             Yk.i.showMessage("used" === ek ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L430-L435) · [Before (L779-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L779-L783)

```diff
-         }), [VZ, PZ, uZ]);
-         const DZ = (0, aZ.useCallback)(((ZZ, fZ) => {
-             WZ(null === ZZ ? null : {
-               refusal: ZZ,
-               day: fZ
+           Rk(!1)
+         } else ! function(kk) {
+           yk.NotificationProvider.showCustomPopup({
+             body: ek => (0, qk.jsx)(bk, {
+               item: kk,
+               close: ek
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L437-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L437-L452) · [Before (L785-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L785-L803)

```diff
-           }), []),
-           [YZ, OZ] = (0, aZ.useState)(null),
-           FZ = null === cZ || null === HZ || cZ.day !== HZ && "dayChanged" !== cZ.refusal || "inGame" === cZ.refusal && null === VZ ? null : cZ.refusal,
-           TZ = (0, Af.t)(eZ),
-           {
-             weeks: RZ,
-             daysPlayed: mZ,
-             streak: lZ
-           } = (0, aZ.useMemo)((() => {
-             const {
-               first: ZZ,
-               last: fZ
-             } = (0, Af.i)(hZ, eZ);
-             let QZ = 0;
-             for (const aZ of SZ) aZ >= ZZ && aZ <= fZ && !dZ.has(aZ) && QZ++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(kk)
+       }, rk = kk => {
+         Zk(kk)
+       }, Mk = null === ck ? [] : (0, jk.c)(ck.items), Lk = function() {
+         for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+         return Mk.filter((kk => ek.includes(kk.items[0].kind)))
+       }, hk = null === ck && (!Ak || Xk), sk = null !== nk && void 0 !== nk ? nk : zk;
+       return (0, qk.jsxs)("div", {
+         className: Sk()("MetaInventoryPage", (0, Tk.o)()),
+         children: [(0, qk.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, qk.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Gk})`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L805-L846` → after: `L454-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L454-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L454-L472) · [Before (L805-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L805-L846)

```diff
-           }), [SZ, eZ, hZ, dZ]),
-           xZ = (0, aZ.useMemo)((() => {
-             const ZZ = [{
-               value: "last12Months",
-               label: qZ("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let fZ = TZ; fZ >= Af.d; fZ--) ZZ.push({
-               value: String(fZ),
-               label: String(fZ)
-             });
-             return ZZ
-           }), [TZ, qZ]),
-           wZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(zZ.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [zZ.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, qk.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, qk.jsx)(Qk.b, {
+             onClick: lk,
+             children: kk("general:back")
+           })
+         }), (0, qk.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, qk.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, qk.jsx)(xk.b, {}), kk("metaInventory:title")]
+           }), hk && (0, qk.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, qk.jsx)(uk.b, {})
+           }), null === ck && !hk && (0, qk.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L848-L849` → after: `L474-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L474-L480) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: qZ("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: kk("metaInventory:loadFailed")
+             }), (0, qk.jsx)(Qk.d, {
+               onClick: () => {
+                 (0, ak.s)(Ck)
+               },
+               children: kk("general:tryAgain")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L851-L903` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L482-L488) · [Before (L851-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L851-L903)

```diff
-           }), !yZ && (0, LZ.jsxs)(LZ.Fragment, {
-             children: [(0, LZ.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, LZ.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === mZ ? qZ("homePage:profileDaysPlayedCountOne") : qZ("homePage:profileDaysPlayedCount", {
-                   count: mZ.toLocaleString(zZ.code)
-                 })
-               }), lZ > 0 && (0, LZ.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: qZ("homePage:profileDaysPlayedStreak", {
-                   count: lZ.toLocaleString(zZ.code)
-                 })
-               }), (null !== EZ || null !== tZ) && (0, LZ.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== HZ && null !== EZ && (0, LZ.jsx)(ef.d, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== ck && 0 === Mk.length && (0, qk.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, qk.jsx)(xk.b, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, qk.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: kk("metaInventory:empty")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L905-L950` → after: `L490-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L490-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L490-L516) · [Before (L905-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L905-L950)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: Zf,
-               onPointerLeave: ff,
-               onClick: Qf,
-               children: RZ.map((ZZ => {
-                 let {
-                   start: fZ,
-                   days: QZ
-                 } = ZZ;
-                 const aZ = function(ZZ) {
-                   for (const fZ of ZZ)
-                     if (null !== fZ && 1 === new Date(fZ.day * pf.e).getUTCDate()) return fZ.day;
-                   return null
-                 }(QZ);
-                 return (0, LZ.jsxs)("div", {
-                   className: "PlayerProfilePlayGraphWeek",
- ... (30 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: kk("metaInventory:emptyDetail")
+             })]
+           }), null !== ck && (0, qk.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, qk.jsx)(Ek, {
+               title: kk("metaInventory:boosts"),
+               stacks: Lk("xpBoost"),
+               busy: Uk,
+               newIds: sk,
+               onAct: rk,
+               note: null !== ck.runningBoost && (0, qk.jsx)(Dk, {
+                 boost: ck.runningBoost
+               })
+             }), (0, qk.jsx)(Ek, {
+               title: kk("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L952-L1008` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L518-L519) · [Before (L952-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L952-L1008)

```diff
-         })
-       })),
-       tf = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (41 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1010` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L521-L522) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L1010)

```diff
- 
+   },
+   10795: (kk, ek, Ck) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1012` → after: `L524-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L524-L531) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L1012)

```diff
-       return tf[Pf(ZZ).family]
+       switch (kk.kind) {
+         case "giftVoucher":
+           return `voucher:${kk.pack}`;
+         case "xpBoost":
+           return `boost:${kk.multiplier}:${kk.minutes}`;
+         case "gameGold":
+           return `gold:${kk.currency}:${kk.amount}`
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1016-L1043` → after: `L535-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L535-L539) · [Before (L1016-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L1016-L1043)

```diff
-       const [fZ, QZ] = ZZ.split("-").map(Number);
-       return Date.UTC(fZ, QZ - 1, 1)
-     }
-     var Df = QZ(1782),
-       Yf = QZ(5378),
-       Of = QZ(1599);
-     const Ff = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function Tf() {
-       const {
-         t: ZZ,
-         selectedLanguage: fZ
- ... (12 more removed lines; see GitHub link above)
+       const ek = new Map;
+       for (const Sk of kk) {
+         var Ck;
+         const kk = Xk(Sk);
+         ek.set(kk, [...null !== (Ck = ek.get(kk)) && void 0 !== Ck ? Ck : [], Sk])
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1994-L2540` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L553-L554) · [Before (L1994-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L1994-L2540)

```diff
-       b: () => zZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7544),
-       pZ = QZ(1509),
-       yZ = QZ(1829),
-       rZ = QZ(1909),
-       NZ = QZ(1957),
-       gZ = QZ(1782),
-       IZ = QZ(4748),
-       CZ = QZ(1581),
-       KZ = QZ(1395);
-     const vZ = {
-       youtube: {
-         icon: "youtube",
- ... (531 more removed lines; see GitHub link above)
+       c: () => Sk
+     })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L2542` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/181.js#L556) · [Before (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/181.js#L2542)

```diff
-   10455: () => {}
+   10784: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L4)

```diff
-   39588: (ZZ, fZ, QZ) => {
+   10787: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => ik,
+       i: () => Gk
+     });
+     var Xk = Ck(5607),
+       Sk = Ck(4274),
+       Tk = Ck(5803),
+       wk = Ck(1402);
+ 
+     function ik(kk) {
+       let {
+         item: ek
+       } = kk;
+       if ("giftVoucher" === ek.kind) {
+         const kk = (0, Xk.d)(ek.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L6)

```diff
-       MetaInventoryTutorial: () => EZ
+       default: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L8-L24` → after: `L243-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L243-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L243-L540) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L8-L24)

```diff
-     QZ(10455);
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1979),
-       pZ = QZ(20),
-       yZ = QZ(13337),
-       rZ = QZ(1509),
-       NZ = QZ(1909),
-       gZ = QZ(1794),
-       IZ = QZ(39594),
-       CZ = QZ(1422),
-       KZ = QZ(7108),
-       vZ = QZ(481),
-       uZ = QZ(1364),
-       qZ = QZ(1381),
-       zZ = QZ(1782),
- ... (1 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(2092),
+       Tk = Ck(753),
+       wk = Ck(2204),
+       ik = Ck(5053),
+       Gk = Ck(5011),
+       Vk = Ck(1411),
+       Yk = Ck(2199),
+       dk = Ck(5067),
+       uk = Ck(8038),
+       Kk = Ck(1414),
+       Qk = Ck(2721),
+       Jk = Ck(745),
+       Pk = Ck(2019),
+       xk = Ck(5016),
+       ck = Ck(5555),
+ ... (282 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L27-L29` → after: `L543-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L543-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L543-L1752) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L27-L29)

```diff
-       const ZZ = (0, uZ.p)();
-       if (function() {
-           const [ZZ, fZ] = (0, aZ.useState)((() => zZ.NotificationProvider.hasPopup()));
+       const {
+         t: kk
+       } = (0, pk.D)(), {
+         userContext: ek
+       } = (0, Kk.b)(), Ck = (0, Qe.E)(ek);
+       if (null === Ck || 0 === Ck.items.length) return null;
+       const Xk = (0, ue.c)(Ck.items),
+         Sk = function(kk) {
+           return kk.items.filter((kk => kk.isNew)).length
+         }(Ck) > 0;
+       return (0, Zk.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, Zk.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, Zk.jsx)(Ye.b, {}), kk("metaInventory:title")]
+         }), (0, Zk.jsxs)(Ve.LinkPreserveSearch, {
+ ... (1194 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1757) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L32)

```diff
-               fZ(zZ.NotificationProvider.hasPopup())
+               Ck || Tk() || (ek = setTimeout(Xk, 100))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L34-L100` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1759-L1760) · [Before (L34-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L34-L100)

```diff
-             return ZZ(), zZ.NotificationProvider.subscribePopupChanges(ZZ)
-           }), []), ZZ
-         }()) return "other";
-       if (0 === ZZ.length) return null;
-       if ((0, qZ.p)(ZZ)) return "hub";
-       const fZ = (0, qZ.y)(ZZ);
-       return fZ === vZ.s.SETTINGS ? "settings" : fZ === vZ.s.SEASON_PASS && (0, hZ.D)() ? "blockPass" : "other"
-     }
-     var nZ = QZ(8057),
-       JZ = QZ(1395);
-     const cZ = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       bZ = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (51 more removed lines; see GitHub link above)
+             return Xk(), () => {
+               Ck = !0, clearTimeout(ek)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L102-L112` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1762-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1762-L1830) · [Before (L102-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L102-L112)

```diff
-             if ("settings" === ZZ) {
-               var fZ;
-               const ZZ = dZ(SZ, !0);
-               if (ZZ) return {
-                 element: ZZ,
-                 step: "viewProfile"
-               };
-               const QZ = null !== (fZ = dZ(LZ, !0)) && void 0 !== fZ ? fZ : dZ(eZ, !0);
-               return QZ && {
-                 element: QZ,
-                 step: "accountTab"
+           }), [kk, Tk]), Tk
+         }(Je, Nk, mk, Ee),
+         te = (0, xC.f)("matchHistory"),
+         We = (0, Xk.useMemo)((() => sk && !vk ? (0, Fe.d)(Hk, sk, Ae, te) : null), [tk, Hk, vk, Ae, te]),
+         He = oe();
+       return (0, Zk.jsxs)("div", {
+         className: lk()("PlayerProfile", Ge, {
+           PlayerProfilePortrait: pk,
+           PlayerProfileShownAtOnce: !Ke
+         }),
+         children: [Pe && (0, Zk.jsx)(wk.e, {
+           meta: Pe
+         }), (0, Zk.jsx)(yk.b, {
+           effect: ce && (0, Zk.jsx)(ce, {}),
+           children: Je && !vk && !Ae && Dk.featureFlags.useSocialFeatures && (0, Zk.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L114-L149` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1832-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1832-L1842) · [Before (L114-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L114-L149)

```diff
-             }
-             const QZ = dZ(MZ, !0);
-             if (QZ) return {
-               element: QZ,
-               step: "row"
-             };
-             const aZ = dZ(bZ);
-             return aZ && {
-               element: aZ,
-               step: "opener"
-             }
-           }(zZ);
-           tZ((ZZ => null !== ZZ && null !== fZ && ZZ.element === fZ.element && ZZ.step === fZ.step ? ZZ : fZ)), ZZ++, null === fZ && ZZ >= 6 && HZ(!0)
-         };
-         fZ();
-         const QZ = setInterval(fZ, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, Zk.jsx)(PC, {
+             profile: Je,
+             isOwnProfile: Ae,
+             userContext: Hk,
+             loginMode: ae,
+             ownPrivacy: Ze,
+             friendsFeed: pe,
+             ownAchievementsPlayer: ue,
+             refetchProfile: Re,
+             matchHistorySource: We
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L179` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1848) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L179)

```diff
-   39594: (ZZ, fZ, QZ) => {
+   11072: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L184` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1852) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L184)

```diff
-       g: () => vZ
+       i: () => Qk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L186-L207` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1854-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1854-L1864) · [Before (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L186-L207)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(92),
-       yZ = QZ(1801),
-       rZ = QZ(1909),
-       NZ = QZ(1794),
-       gZ = QZ(1590),
-       IZ = QZ(1509),
-       CZ = QZ(39598),
-       KZ = QZ(1395);
- 
-     function vZ(ZZ) {
-       const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
-       return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
-         QZ((0, CZ.p)(ZZ))
- ... (6 more removed lines; see GitHub link above)
+     Ck(10929);
+     var Xk = Ck(62),
+       Sk = Ck(11054),
+       Tk = Ck(1510),
+       wk = Ck(1874),
+       ik = Ck(2043),
+       Gk = Ck(2007),
+       Vk = Ck(1917),
+       Yk = Ck(11040),
+       dk = Ck(11033),
+       uk = Ck(1402);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L211-L213` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1868-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1868-L1871) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L211-L213)

```diff
-         tutorial: fZ,
-         step: QZ,
-         enabled: aZ = !0
+         clips: ek,
+         saver: Ck,
+         goTo: wk,
+         openFullList: Gk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L215-L222` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1873-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1873-L1898) · [Before (L215-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L215-L222)

```diff
-       const sZ = vZ(fZ);
-       return aZ && sZ === QZ
-     }
- 
-     function zZ(ZZ, fZ) {
-       const QZ = (0, CZ.s)(ZZ),
-         aZ = QZ.indexOf(fZ);
-       return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
+       const {
+         t: Vk
+       } = (0, Tk.D)(), [Yk, dk] = (0, Xk.useState)(!1), Kk = Qk(ek);
+       if (0 === Kk.length) return null;
+       const Pk = Kk.length > Sk.d && !Yk;
+       return (0, uk.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, uk.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Vk("matchHistory:savedMatches")
+         }), (0, uk.jsx)(Jk, {
+           clips: Pk ? Kk.slice(0, Sk.d) : Kk,
+           saver: Ck,
+           goTo: wk
+         }), Pk && (0, uk.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L225-L240` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1901-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1901-L1905) · [Before (L225-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L225-L240)

```diff
-     function hZ(ZZ, fZ, QZ, aZ) {
-       let {
-         tutorial: sZ,
-         step: GZ,
-         waitForClick: pZ = !1,
-         onPrevious: yZ
-       } = ZZ;
-       const rZ = fZ && (0, CZ.z)(sZ, GZ),
-         NZ = fZ && !zZ(sZ, GZ),
-         IZ = pZ ? aZ : QZ;
-       let KZ = null;
-       rZ ? KZ = () => {
-         null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
-       } : NZ && (KZ = () => {
-         (0, CZ.o)(sZ)
-       }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
+     function Qk(kk) {
+       const {
+         removed: ek
+       } = (0, Yk.o)();
+       return kk.filter((kk => !ek.has(kk.key)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L245-L249` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1910-L1912) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L245-L249)

```diff
-         tutorial: fZ,
-         step: QZ,
-         text: aZ,
-         waitForClick: sZ = !1,
-         onPrevious: GZ
+         clips: ek,
+         saver: Ck,
+         goTo: Sk
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L252-L280` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1915-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1915-L1989) · [Before (L252-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L252-L280)

```diff
-         t: pZ
-       } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
-       return (0, KZ.jsxs)(KZ.Fragment, {
-         children: [(0, KZ.jsx)("div", {
-           className: "TutorialStepText",
-           children: aZ
-         }), (0, KZ.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
-             },
-             children: pZ("tutorial:back")
-           }), !sZ && (0, KZ.jsx)(rZ.d, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Kk,
+         selectedLanguage: Qk
+       } = (0, Tk.D)(), [Jk, Pk] = (0, Xk.useState)(new Set), [xk] = (0, Xk.useState)(Date.now), ck = (0, Tk.r)(Qk.code, "homePage:profileTimeAgo");
+       return (0, uk.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: ek.map((kk => {
+           const ek = (0, dk.w)(kk.game);
+           return (0, uk.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, uk.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Sk((0, dk.D)(kk.key, kk.game))
+               },
+               ...(0, ik.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L283` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1992-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L1992-L2034) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L283)

```diff
-     const nZ = 6;
+   },
+   39826: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => xk
+     });
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(7791),
+       wk = Ck(1510),
+       ik = Ck(1917),
+       Gk = Ck(2007),
+       Vk = Ck(2058),
+       Yk = Ck(1874),
+       dk = Ck(4949),
+       uk = Ck(1579),
+       Kk = Ck(1402);
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L287-L288` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2038) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L287-L288)

```diff
-         rect: fZ,
-         margin: QZ
+         platform: ek
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L290-L326` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2040-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2040-L2049) · [Before (L290-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L290-L326)

```diff
-       const aZ = Math.max(0, fZ.top - QZ),
-         sZ = fZ.bottom + QZ,
-         GZ = Math.max(0, fZ.left - QZ),
-         pZ = fZ.right + QZ;
-       return (0, KZ.jsxs)(KZ.Fragment, {
-         children: [(0, KZ.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: aZ
-           }
-         }), (0, KZ.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Ck = "youtube" === ek;
+       return (0, Kk.jsxs)("span", {
+         className: Sk()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Ck
+         }),
+         children: [Ck && (0, Kk.jsx)(dk.b, {
+           variant: "white"
+         }), !Ck && (0, Kk.jsx)(ik.c, {
+           name: Qk[ek].icon,
+           kit: "brands"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L333-L339` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2056-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2056-L2060) · [Before (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L333-L339)

```diff
-         target: fZ,
-         placement: QZ,
-         boxRef: aZ,
-         className: rZ,
-         spotlight: gZ = !0,
-         spotlightMargin: IZ = nZ,
-         children: CZ
+         platform: ek,
+         link: Ck,
+         editable: Xk,
+         userContext: Sk,
+         onLinksUpdated: dk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L342-L369` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2063-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2063-L2090) · [Before (L342-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L342-L369)

```diff
-         getArrowProps: vZ,
-         getTooltipProps: uZ,
-         setTooltipRef: qZ,
-         setTriggerRef: zZ,
-         update: hZ
-       } = (0, yZ.b)({
-         placement: QZ,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, IZ]
-       });
-       (0, GZ.useLayoutEffect)((() => {
-         zZ(fZ)
-       }), [fZ, zZ]);
- ... (12 more removed lines; see GitHub link above)
+         t: Pk
+       } = (0, wk.D)(), xk = Qk[ek];
+       if (!Ck && !Xk) return null;
+ 
+       function ck() {
+         var kk;
+         if (!Sk || !dk) return;
+         Yk.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: xk.name
+             }
+           },
+           prefixText: Tk.x[ek],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L388-L403` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2093-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2093-L2135) · [Before (L388-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L388-L403)

```diff
-       }), [fZ, gZ]);
-       const cZ = (0, GZ.useCallback)((ZZ => {
-         qZ(ZZ), aZ && (aZ.current = ZZ)
-       }), [qZ, aZ]);
-       return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
-         children: [oZ && (0, KZ.jsx)(JZ, {
-           rect: oZ,
-           margin: IZ
-         }), (0, KZ.jsxs)("div", {
-           ref: cZ,
-           ...uZ({
-             className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
-           }),
-           children: [CZ, (0, KZ.jsx)("div", {
-             ...vZ({
-               className: "tooltip-arrow"
+       }
+       if (Ck) {
+         const kk = `@${Ck.handle}`;
+         return (0, Kk.jsxs)(uk.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": xk.color
+           },
+           href: Ck.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Kk.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L406-L430` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2138-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2138-L2169) · [Before (L406-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L406-L430)

```diff
-         })]
-       }), (0, NZ.n)())
-     }
-     const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
-       let {
-         placement: QZ = "right",
-         children: aZ,
-         ...sZ
-       } = ZZ;
-       const pZ = qZ(sZ),
-         yZ = (0, GZ.useRef)(null),
-         rZ = (0, GZ.useRef)(null);
-       hZ(sZ, pZ, yZ, rZ);
-       const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
-         rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
-       }), [fZ, IZ]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Kk.jsxs)(uk.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": xk.color
+         },
+         ...(0, Gk.gb)(),
+         onClick: () => {
+           ck()
+         },
+         children: [(0, Kk.jsx)(Jk, {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L434` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2173) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L434)

```diff
-     }));
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L437-L440` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2176-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2176-L2186) · [Before (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L437-L440)

```diff
-       const fZ = qZ(ZZ),
-         QZ = (0, GZ.useRef)(null);
-       return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: ek,
+         editable: Ck = !1,
+         userContext: Xk,
+         onLinksUpdated: Sk
+       } = kk;
+       if (!Ck && 0 === ek.length) return null;
+       const wk = new Map(ek.map((kk => [kk.platform, kk]))),
+         ik = Ck ? Tk.t : ek.map((kk => kk.platform));
+       return (0, Kk.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L442-L446` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2188-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2188-L2195) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L442-L446)

```diff
-           ref: QZ,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, KZ.jsx)(oZ, {
-             ...ZZ
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: ik.map((kk => (0, Kk.jsx)(Pk, {
+             platform: kk,
+             link: wk.get(kk),
+             editable: Ck,
+             userContext: Xk,
+             onLinksUpdated: Sk
+           }, kk)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L448` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2197) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L448)

```diff
-       }), (0, NZ.n)()) : null
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L451` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2200) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L451)

```diff
-   13337: (ZZ, fZ, QZ) => {
+   10905: (kk, ek, Ck) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L454-L538` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2204) · [Before (L454-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L454-L538)

```diff
-       i: () => CZ,
-       m: () => sZ.k,
-       n: () => sZ.m,
-       r: () => sZ.o,
-       v: () => sZ.p
-     });
-     var aZ = QZ(3227),
-       sZ = QZ(1590);
-     const GZ = ZZ => {
-         const fZ = [];
-         let QZ = ZZ;
-         for (; QZ && QZ !== document.body;) {
-           const ZZ = getComputedStyle(QZ).zIndex;
-           "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
-         }
-         return fZ.reverse()
- ... (69 more removed lines; see GitHub link above)
+       g: () => Vk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L540-L565` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2206-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2206-L2208) · [Before (L540-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L540-L565)

```diff
-     var aZ = QZ(34);
-     const sZ = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
-       rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
-       NZ = "codeEditorTutorials",
-       gZ = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       IZ = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(2058),
+       Tk = Ck(10908);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L568-L570` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2211) · [Before (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L568-L570)

```diff
-       hZ.forEach((ZZ => {
-         ZZ()
-       }))
+       return Ck.e(187).then((() => Ck(44552)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L573-L585` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2215-L2216) · [Before (L573-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L573-L585)

```diff
-     function nZ() {
-       if (!CZ) {
-         const ZZ = aZ.j.getItem(NZ);
-         CZ = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
-         }
-       }
-       return CZ
+     function Gk(kk, ek, Ck) {
+       return Sk.c.setFriendsFeedPrivacy(kk, ek, Ck)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L588-L593` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2219-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2219-L2277) · [Before (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L588-L593)

```diff
-     function JZ(ZZ) {
-       const fZ = nZ();
-       fZ[ZZ] || (CZ = {
-         ...fZ,
-         [ZZ]: !0
-       }, aZ.j.setItem(NZ, CZ))
+     function Vk(kk, ek) {
+       var Ck;
+       const [Vk, Yk] = (0, Xk.useState)(null), [dk, uk] = (0, Xk.useState)(null), Kk = (0, Xk.useRef)({
+         userContext: kk,
+         target: ek
+       });
+       Kk.current = {
+         userContext: kk,
+         target: ek
+       };
+       const Qk = (0, Xk.useRef)(0),
+         Jk = (0, Xk.useCallback)(((kk, ek) => {
+           const Ck = () => Kk.current.userContext === kk && Kk.current.target === ek;
+           if (!Ck()) return Promise.resolve(!1);
+           const Xk = ++Qk.current;
+           return uk(null), Sk.c.getFriendsFeed(kk, ek === ik ? null : ek).then((Sk => {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L596-L597` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2287-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2287-L2291) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L596-L597)

```diff
-     function cZ(ZZ) {
-       return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
+     function Tk(kk, ek, Ck) {
+       const Xk = {
+         ...kk
+       };
+       return Xk[ek] = Ck, Xk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L600-L601` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2294-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2294-L2356) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L600-L601)

```diff
-     function bZ(ZZ) {
-       return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
+     function wk(kk, ek, Ck, wk, ik) {
+       const [Gk, Vk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)(ek);
+       Yk !== ek && (dk(ek), Vk(null));
+       const uk = (0, Xk.useRef)({}),
+         Kk = (0, Xk.useRef)(0),
+         Qk = (0, Xk.useRef)(null),
+         Jk = (0, Xk.useRef)({}),
+         Pk = (0, Xk.useRef)(!0);
+       (0, Xk.useEffect)((() => (Pk.current = !0, () => {
+         Pk.current = !1
+       })), []);
+       const xk = (0, Xk.useCallback)(((kk, ek, Ck) => {
+           Vk((Xk => {
+             const Sk = (null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk ? Xk.bySection : {};
+             return {
+               userContext: kk,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L604-L606` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2428-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2428-L2435) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L604-L606)

```diff
-     function AZ(ZZ) {
-       var fZ;
-       return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
+     function wk() {
+       const kk = Tk.sendCount;
+       return {
+         whenSaved: async () => {
+           const ek = await Tk.whenSaved();
+           return Tk.failedSince(kk) ? "failed" : ek ? "saved" : "unsaved"
+         }
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L610-L620` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2439-L2445) · [Before (L610-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L610-L620)

```diff
-       if (! function(ZZ) {
-           return qZ ? qZ.name === ZZ : "welcome" === ZZ
-         }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
-       if (qZ) return !0;
-       const QZ = gZ[fZ];
-       return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
-     }
- 
-     function SZ(ZZ) {
-       var fZ;
-       return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
+       for (const [Ck, Xk] of ek) kk.setPlayerCosmetics(Ck, Xk);
+       if (null === Xk.gameBridge.latest("connectedGame").websocketUrl) Tk.save(kk, ek);
+       else
+         for (const [Ck, Sk] of ek) Xk.gameBridge.send("updateMyCosmetic", {
+           CS: Ck,
+           XS: Sk
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L624-L625` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2468) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L624-L625)

```diff
-       var fZ;
-       JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
+       return Gk[kk]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L629-L645` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2472) · [Before (L629-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L629-L645)

```diff
-       const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
-       if (!fZ) return;
-       AZ(fZ).add(ZZ);
-       const QZ = gZ[ZZ];
-       QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
-     }
- 
-     function MZ(ZZ, fZ) {
-       const QZ = cZ(ZZ),
-         aZ = AZ(ZZ);
-       for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
-         if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
-       return null
-     }
- 
-     function XZ(ZZ, fZ) {
- ... (1 more removed lines; see GitHub link above)
+       return (0, ik.d)(kk) ? "outdated" : kk instanceof Xk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L648-L650` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2475-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2475-L2481) · [Before (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L648-L650)

```diff
-     function dZ(ZZ, fZ) {
-       const QZ = MZ(ZZ, fZ);
-       QZ && (AZ(ZZ).delete(QZ), oZ())
+     function dk(kk, ek, Ck) {
+       return (0, wk.postJsonWithMetricsCookiesAndJsonResponse)(`${Tk.clientSideServerUrls.indexUrl}${ek}`, Ck, {
+         retries: 3
+       }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", ek, kk), {
+         outcome: "failed",
+         failure: Yk(kk)
+       })))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L654-L657` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2485) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L654-L657)

```diff
-       LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
-         const fZ = gZ[ZZ];
-         fZ && JZ(fZ)
-       })), oZ()
+       return "outcome" in kk && "failed" === kk.outcome
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L661-L664` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2489-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2489-L2492) · [Before (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L661-L664)

```diff
-       qZ = {
-         name: ZZ,
-         stepsDone: new Set
-       }, oZ()
+       return console.error("Error when trying to get with new name from DB", kk), {
+         outcome: "refused",
+         message: kk
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L666-L668` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2494-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2494-L2499) · [Before (L666-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L666-L668)

```diff
- 
-     function iZ() {
-       (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
+     async function Qk(kk) {
+       const ek = await dk(kk, "/index/name/random", {});
+       return uk(ek) ? ek : "err" in ek ? Kk(ek.err) : (kk.setPlayerName(ek.name), {
+         outcome: "changed",
+         name: ek.name
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L670-L673` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2501-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2501-L2510) · [Before (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L670-L673)

```diff
- 
-     function HZ(ZZ, fZ) {
-       const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
-       QZ !== KZ && (KZ = QZ, oZ())
+     async function Jk(kk, ek) {
+       const Ck = await dk(kk, "/index/name/update", {
+         name: ek
+       });
+       return uk(Ck) ? Ck : "err" in Ck ? Kk(Ck.err) : Ck.nameExists ? {
+         outcome: "taken"
+       } : (kk.setPlayerName(ek), {
+         outcome: "changed",
+         name: ek
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L677` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2514-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2514-L2517) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L677)

```diff
-       zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Xk = 1 === ek ? 1 : 10 ** (ek - 1),
+         Tk = String(Xk + Math.floor(Ck() * (10 ** ek - Xk)));
+       return `${kk.slice(0,Sk.g-ek)}${Tk}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L679-L682` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2519-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2519-L2529) · [Before (L679-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L679-L682)

```diff
- 
-     function UZ(ZZ) {
-       return hZ.add(ZZ), () => {
-         hZ.delete(ZZ)
+     const xk = [1, 2, 3, 4];
+     async function ck(kk, ek) {
+       const Ck = await Jk(kk, ek);
+       if ("taken" !== Ck.outcome) return Ck;
+       for (const Xk of xk) {
+         const Ck = Pk(ek, Xk),
+           Sk = await Jk(kk, Ck);
+         if ("taken" !== Sk.outcome) return Sk
+       }
+       return {
+         outcome: "taken"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L686` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2533-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/182.js#L2533-L2543) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/182.js#L686)

```diff
-   10455: () => {}
+   10900: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Xk,
+       f: () => Sk,
+       j: () => Tk
+     });
+     const Xk = 50,
+       Sk = ["gameAndTime", "gameOnly", "hidden"],
+       Tk = ["shown", "hidden"]
+   },
+   10784: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6)

```diff
-   10545: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ
+   39857: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       MetaInventoryTutorial: () => Mk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L72) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L22)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(2780),
-       yZ = QZ(164),
-       rZ = QZ(2003),
-       NZ = QZ(10487),
-       gZ = QZ(1509),
-       IZ = QZ(1782),
-       CZ = QZ(1970),
-       KZ = QZ(8475),
-       vZ = QZ(1909),
-       uZ = QZ(10554),
-       qZ = QZ(1395);
-     const zZ = (0, GZ.memo)((function(ZZ) {
+     Ck(10784);
+     var Xk = Ck(62),
+       Sk = Ck(83),
+       Tk = Ck(2092),
+       wk = Ck(21),
+       ik = Ck(13623),
+       Gk = Ck(1510),
+       Vk = Ck(2007),
+       Yk = Ck(1884),
+       dk = Ck(39864),
+       uk = Ck(1414),
+       Kk = Ck(7350),
+       Qk = Ck(447),
+       Jk = Ck(1369),
+       Pk = Ck(1386),
+       xk = Ck(1874),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L75-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L75-L132) · [Before (L30-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L30-L80)

```diff
-         t: hZ,
-         selectedLanguage: oZ
-       } = (0, gZ.J)(), [nZ, JZ] = (0, GZ.useState)(!1), [cZ, bZ] = (0, GZ.useState)(null), {
-         delegationId: AZ,
-         game: WZ,
-         membershipName: SZ,
-         cores: LZ,
-         lockedUntil: eZ,
-         unlocked: MZ
-       } = QZ, XZ = null !== (fZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== fZ ? fZ : hZ("memberCores:unavailableGame"), dZ = (0, pZ.G)(LZ), EZ = MZ || Date.now() >= eZ, tZ = ZZ => hZ("memberCores:lockedUntil", {
-         date: (0, uZ.b)(oZ.code, "memberCores:lockedUntil", ZZ)
-       });
-       let iZ = null;
-       null !== aZ ? iZ = hZ("memberCores:endsOn", {
-         date: (0, uZ.b)(oZ.code, "memberCores:endsOn", aZ)
-       }) : EZ || (iZ = tZ(eZ));
- ... (35 more removed lines; see GitHub link above)
+         t: ek
+       } = (0, Gk.D)(), {
+         userContext: Ck
+       } = (0, uk.b)(), Qk = (0, ck.E)(Ck), {
+         pathname: Jk
+       } = (0, Tk.x)(), {
+         gameState: Pk
+       } = (0, wk.r)(["gameState"]), xk = Ak(), [Mk, jk] = (0, Xk.useState)(null), [Lk, zk] = (0, Xk.useState)(!1), hk = (0, Xk.useRef)(null), [Dk, Ek] = (0, Xk.useState)(bk), sk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.items[Qk.items.length - 1]) && void 0 !==  … [truncated]
+       (0, Xk.useEffect)((() => {
+         if (jk(null), zk(!1), !Ik) return;
+         let kk = 0;
+         const ek = () => {
+           const ek = function(kk) {
+             var ek;
+             if ("blockPass" === kk) {
+               const kk = rk(nk, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L134-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L134-L149) · [Before (L82-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L82-L113)

```diff
-       };
-       return (0, qZ.jsxs)("div", {
-         className: sZ()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: zZ
-         }),
-         children: [!zZ && null !== WZ && (0, qZ.jsx)(CZ.LinkPreserveSearch, {
-           "aria-label": WZ.name,
-           to: (0, rZ.x)((0, yZ.A)(WZ.schematicId), null === WZ.urlId ? null : {
-             urlId: WZ.urlId,
-             name: WZ.name
-           }),
-           children: (0, qZ.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, qZ.jsx)(KZ.e, {
-               game: WZ
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [Ik, xk, Jk]);
+       const tk = Ik && null !== sk && (null !== Mk || null === Mk && Lk && null === xk),
+         Wk = null === Mk || "row" === Mk.step,
+         Hk = Wk ? () => {
+           (0, ck.h)(Ck, !0)
+         } : () => {
+           bk = !0, Ek(!0)
+         },
+         vk = null !== Mk && "blockPassExit" === Mk.step;
+       if ((0, ik.m)("popup", hk, Hk, tk && !vk), !tk) return null;
+       let mk;
+       mk = null === Mk ? `${ek(Rk[sk.kind])} ${ek("metaInventory:tutorialWhere")}` : "opener" === Mk.step ? `${ek(Rk[sk.kind])} ${ek("metaInventory:tutorialOpener")}` : "blockPassExit" === Mk.step ? `${ek(Rk.xpBoost)} ${ek("metaInventory:tutorialOpener")}` : "hubSettings" === Mk. … [truncated]
+       const Ok = (0, Uk.jsxs)(Uk.Fragment, {
+         children: [(0, Uk.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== Mk && (0, Uk.jsx)(Kk.b, {}), (0, Uk.jsx)("span", {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L152-L159) · [Before (L116-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L116-L126)

```diff
-         }), (0, qZ.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [EZ && (0, qZ.jsx)(vZ.M, {
-             className: "MemberCoreDelegationButton",
-             loading: nZ,
-             padDestructive: !0,
-             onClick: () => {
-               HZ()
-             },
-             children: hZ("memberCores:end")
-           }), !1]
+         }), (0, Uk.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, Uk.jsx)(Vk.g, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Hk,
+             children: ek(Wk ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L178) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L180) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L131)

```diff
-   10559: (ZZ, fZ, QZ) => {
+   39864: (kk, ek, Ck) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L133` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L182-L183) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L133)

```diff
-       e: () => hZ,
+       d: () => pk,
+       f: () => Rk,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L135` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L185) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L135)

```diff
-       l: () => zZ
+       j: () => Qk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L187) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L137)

```diff
-     var aZ = QZ(1360),
+     var Xk = Ck(1363),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L189-L204) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L139-L150)

```diff
-       GZ = QZ(74),
-       pZ = QZ(2780),
-       yZ = QZ(5511),
-       rZ = QZ(10492),
-       NZ = QZ(1509),
-       gZ = QZ(5414),
-       IZ = QZ(5447),
-       CZ = QZ(4513),
-       KZ = QZ(5749),
-       vZ = QZ(1909),
-       uZ = QZ(5754),
-       qZ = QZ(1395);
+       Tk = Ck(62),
+       wk = Ck(83),
+       ik = Ck(1893),
+       Gk = Ck(2007),
+       Vk = Ck(1884),
+       Yk = Ck(1596),
+       dk = Ck(1510),
+       uk = Ck(39870),
+       Kk = Ck(1402);
+ 
+     function Qk(kk) {
+       const [ek, Ck] = (0, Tk.useState)((() => (0, uk.k)(kk)));
+       return (0, Tk.useEffect)((() => (Ck((0, uk.k)(kk)), (0, uk.G)((() => {
+         Ck((0, uk.k)(kk))
+       })))), [kk]), ek
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L207) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L153-L155)

```diff
-       var QZ, aZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === ZZ ? null : null !== (QZ = null !== (aZ = null !== (sZ = ZZ.find((ZZ => ZZ.cores === fZ))) && void 0 !== sZ ? sZ : (0, rZ.n)(ZZ, GZ)) && void 0 !== aZ ? aZ : ZZ.at(-1)) && void 0 !== QZ ? QZ : null
+       "function" === typeof kk ? kk(ek) : kk && (kk.current = ek)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L212-L214) · [Before (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L161-L172)

```diff
-         plans: QZ,
-         loadingLevels: aZ = pZ.y,
-         actionLabel: sZ,
-         busy: rZ,
-         paymentPending: CZ = !1,
-         notice: hZ,
-         closed: nZ = !1,
-         analyticsClick: JZ,
-         quiet: cZ = !1,
-         startOnCores: bZ = 0,
-         cv: AZ,
-         onChoose: WZ
+         tutorial: ek,
+         step: Ck,
+         enabled: Xk = !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L216-L217) · [Before (L174-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L174-L225)

```diff
-       const {
-         t: SZ
-       } = (0, NZ.J)(), LZ = cZ ? vZ.d : vZ.k, [eZ, MZ] = (0, GZ.useState)(null), XZ = void 0 === AZ ? eZ : AZ.cores, dZ = zZ(QZ, XZ, bZ), EZ = null === dZ ? "\u2026" : (0, yZ.f)(SZ, dZ.pkg, "short"), tZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.map((ZZ => ({
-         cores: ZZ.cores,
-         pkg: ZZ.pkg
-       })))) && void 0 !== fZ ? fZ : aZ.map((ZZ => ({
-         cores: ZZ,
-         pkg: null
-       })));
-       return (0, qZ.jsxs)(qZ.Fragment, {
-         children: [(0, qZ.jsx)("div", {
-           className: "MemberCorePlans",
-           children: tZ.map((ZZ => {
-             let {
-               cores: fZ,
-               pkg: aZ
- ... (36 more removed lines; see GitHub link above)
+       const Sk = Qk(ek);
+       return Xk && Sk === Ck
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L220-L223) · [Before (L266-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L266-L279)

```diff
-     function nZ(ZZ) {
-       let {
-         retry: fZ
-       } = ZZ;
-       return (0, qZ.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, qZ.jsx)(IZ.c, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: fZ,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function xk(kk, ek) {
+       const Ck = (0, uk.l)(kk),
+         Xk = Ck.indexOf(ek);
+       return !Ck.slice(Xk + 1).some((ek => (0, uk.r)(kk, ek)))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L226) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L295)

```diff
-     function IZ(ZZ) {
+     function ck(kk, ek, Ck, Xk) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L228-L231) · [Before (L297-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L297-L301)

```diff
-         upgrading: fZ,
-         quiet: QZ = !1,
-         cv: IZ,
-         startOnCores: CZ = 0,
-         saysWhyClosed: KZ = !0
+         tutorial: Sk,
+         step: Tk,
+         waitForClick: wk = !1,
+         onPrevious: ik
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L233-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L233-L241) · [Before (L303-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L303-L351)

```diff
-       const {
-         t: vZ
-       } = (0, rZ.J)(), {
-         plans: uZ,
-         loadFailed: qZ,
-         retry: zZ,
-         purchaseUnderWay: hZ,
-         subscribeHeld: oZ,
-         notice: nZ,
-         changePlan: JZ
-       } = (0, yZ.c)(pZ.e), cZ = null === uZ ? null : (0, sZ.f)(uZ, fZ.levels), bZ = fZ.subscription.actions.planChangedToday;
-       return qZ ? (0, gZ.jsx)(NZ.h, {
-         retry: zZ
-       }) : 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) ? null : (0, gZ.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, gZ.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Gk = ek && (0, uk.q)(Sk, Tk),
+         Vk = ek && !xk(Sk, Tk),
+         dk = wk ? Xk : Ck;
+       let Kk = null;
+       Gk ? Kk = () => {
+         null === ik || void 0 === ik || ik(), (0, uk.p)(Sk, Tk)
+       } : Vk && (Kk = () => {
+         (0, uk.h)(Sk)
+       }), (0, Yk.n)("popup", null !== dk && void 0 !== dk ? dk : Ck, Kk, ek && null !== dk, null, Gk ? void 0 : "controller:menusSkipTutorial")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L246-L250) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L364-L365)

```diff
-         mine: fZ,
-         amountClassName: QZ
+         tutorial: ek,
+         step: Ck,
+         text: Xk,
+         waitForClick: Sk = !1,
+         onPrevious: Tk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L254) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L369)

```diff
-       } = (0, aZ.J)();
+       } = (0, dk.D)(), ik = xk(ek, Ck);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L256-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L256-L280) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L371-L375)

```diff
-         children: [(0, GZ.jsx)(sZ.c, {
-           amount: fZ.freeCores,
-           className: QZ
-         }), pZ(1 === fZ.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(fZ.ownedCores)
+         children: [(0, Kk.jsx)("div", {
+           className: "TutorialStepText",
+           children: Xk
+         }), (0, Kk.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, uk.q)(ek, Ck) && (0, Kk.jsx)(Gk.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === Tk || void 0 === Tk || Tk(), (0, uk.p)(ek, Ck)
+             },
+             children: wk("tutorial:back")
+           }), !Sk && (0, Kk.jsx)(Gk.d, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, uk.f)(Ck)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L379-L414` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L284) · [Before (L379-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L379-L414)

```diff
-   },
-   10517: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ
-     });
-     var aZ = QZ(2780),
-       sZ = QZ(2737),
-       GZ = QZ(1509),
-       pZ = QZ(5566),
-       yZ = QZ(1395);
-     const rZ = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       NZ = {
-         appStore: {
- ... (20 more removed lines; see GitHub link above)
+     const yk = 6;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L418-L419` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L288-L289) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L418-L419)

```diff
-         management: fZ,
-         backsMemberships: QZ
+         rect: ek,
+         margin: Ck
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L421-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L291-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L291-L328) · [Before (L421-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L421-L428)

```diff
-       const {
-         t: aZ
-       } = (0, GZ.J)();
-       return (0, yZ.jsx)(pZ.g, {
-         management: fZ,
-         name: aZ("memberCores:planName"),
-         cancelSubtitleKeys: QZ ? rZ : void 0,
-         storePageKeys: gZ(fZ)
+       const Xk = Math.max(0, ek.top - Ck),
+         Sk = ek.bottom + Ck,
+         Tk = Math.max(0, ek.left - Ck),
+         wk = ek.right + Ck;
+       return (0, Kk.jsxs)(Kk.Fragment, {
+         children: [(0, Kk.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: Xk
+           }
+         }), (0, Kk.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L460` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L332) · [Before (L438-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L438-L460)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return (0, aZ.i)(ZZ, fZ, function(ZZ) {
-         return 6e4 * Math.ceil(ZZ / 6e4)
-       }(QZ), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10523: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => KZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
- ... (7 more removed lines; see GitHub link above)
+     function Rk(kk) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L462-L467` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L334-L340) · [Before (L462-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L462-L467)

```diff
-         entry: {
-           game: fZ
-         },
-         lit: QZ,
-         analyticsValue: aZ,
-         onClick: GZ
+         target: ek,
+         placement: Ck,
+         boxRef: Xk,
+         className: Gk,
+         spotlight: Yk = !0,
+         spotlightMargin: dk = yk,
+         children: uk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L470-L484` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L343-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L343-L400) · [Before (L470-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L470-L484)

```diff
-         schematicId: CZ,
-         name: KZ
-       } = fZ;
-       return (0, IZ.jsx)("li", {
-         className: sZ()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: QZ
-         }),
-         children: (0, IZ.jsxs)(NZ.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, yZ.x)((0, pZ.A)(CZ), fZ),
-           showPress: !0,
-           title: KZ,
-           ...(0, rZ.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: aZ
+         getArrowProps: Qk,
+         getTooltipProps: Jk,
+         setTooltipRef: Pk,
+         setTriggerRef: xk,
+         update: ck
+       } = (0, ik.b)({
+         placement: Ck,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, dk]
+       });
+       (0, Tk.useLayoutEffect)((() => {
+         xk(ek)
+       }), [ek, xk]);
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L486-L490` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L402-L404) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L486-L490)

```diff
-           onClick: GZ,
-           children: [(0, IZ.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, IZ.jsx)(gZ.e, {
-               game: fZ
+           children: [uk, (0, Kk.jsx)("div", {
+             ...Qk({
+               className: "tooltip-arrow"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L496` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L407-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L407-L433) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L496)

```diff
-         })
+         })]
+       }), (0, Vk.n)())
+     }
+     const lk = (0, Tk.forwardRef)((function(kk, ek) {
+       let {
+         placement: Ck = "right",
+         children: Xk,
+         ...Sk
+       } = kk;
+       const wk = Pk(Sk),
+         ik = (0, Tk.useRef)(null),
+         Gk = (0, Tk.useRef)(null);
+       ck(Sk, wk, ik, Gk);
+       const [Vk, Yk] = (0, Tk.useState)(null), dk = Xk.ref, uk = (0, Tk.useCallback)((kk => {
+         Gk.current = kk, Yk(kk), Jk(ek, kk), Jk(dk, kk)
+       }), [ek, dk]);
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L501-L522` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L438-L449) · [Before (L501-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L501-L522)

```diff
-       let {
-         games: fZ,
-         layout: QZ,
-         joinable: aZ,
-         analyticsValue: GZ,
-         onClick: pZ
-       } = ZZ;
-       return (0, IZ.jsx)("ul", {
-         className: sZ()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === QZ,
-           MemberCoresGameTilesFew: "card" === QZ && fZ.length <= 3
-         }),
-         children: fZ.map((ZZ => {
-           var fZ;
-           return (0, IZ.jsx)(CZ, {
-             entry: ZZ,
- ... (6 more removed lines; see GitHub link above)
+       const ek = Pk(kk),
+         Ck = (0, Tk.useRef)(null);
+       return ck(kk, ek, Ck, null), ek ? (0, wk.createPortal)((0, Kk.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Kk.jsx)("div", {
+           ref: Ck,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Kk.jsx)(Ak, {
+             ...kk
+           })
+         })
+       }), (0, Vk.n)()) : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L525` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L452) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L525)

```diff
-   10536: (ZZ, fZ, QZ) => {
+   13623: (kk, ek, Ck) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L527-L529` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L454-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L454-L459) · [Before (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L527-L529)

```diff
-       c: () => vZ,
-       g: () => zZ,
-       h: () => qZ
+       e: () => Kk,
+       f: () => uk,
+       g: () => Sk.h,
+       i: () => Sk.k,
+       j: () => Sk.m,
+       m: () => Sk.n
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L531-L564` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L461-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L461-L488) · [Before (L531-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L531-L564)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(2737),
-       pZ = QZ(10487),
-       yZ = QZ(10492),
-       rZ = QZ(5137),
-       NZ = QZ(1957),
-       gZ = QZ(1428),
-       IZ = QZ(2771);
- 
-     function CZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
-       if (null === aZ) return null;
-       if (!fZ) return ZZ.gamesOnly ??= {
-         games: aZ,
- ... (18 more removed lines; see GitHub link above)
+     var Xk = Ck(3346),
+       Sk = Ck(1596);
+     const Tk = kk => {
+         const ek = [];
+         let Ck = kk;
+         for (; Ck && Ck !== document.body;) {
+           const kk = getComputedStyle(Ck).zIndex;
+           "auto" !== kk && ek.push(Number(kk) || 0), Ck = Ck.parentElement
+         }
+         return ek.reverse()
+       },
+       wk = (kk, ek) => {
+         const Ck = ((kk, ek) => {
+           const Ck = Math.max(kk.length, ek.length);
+           for (let Tk = 0; Tk < Ck; Tk++) {
+             var Xk, Sk;
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L566-L582` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L490-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L490-L521) · [Before (L566-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L566-L582)

```diff
-         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
-         return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const ZZ = {
-           staleAt: this.now() + IZ.d,
-           games: this.fetchGames().then((fZ => {
-             let {
-               games: QZ
-             } = fZ;
-             return ZZ.settledGames = QZ, QZ
-           }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Ck = wk(kk.root, ek.root)) && void 0 !== Ck ? Ck : kk.order > ek.order
+       },
+       Gk = (kk, ek) => ek.some((ek => !ek.contains(kk) && !kk.contains(ek) && !0 === wk(ek, kk)));
+     let Vk = null,
+       Yk = null,
+       dk = -1;
+     const uk = () => {
+         var kk;
+         const ek = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
+           Ck = "number" === typeof ek ? ek : null;
+         if (null !== Ck && Ck === Yk && dk === (0, Sk.b)()) return Vk;
+         let Tk = null;
+         const wk = [],
+           uk = [...document.querySelectorAll("[data-pad-covers]")].filter(Xk.r);
+         for (const Vk of (0, Sk.c)()) {
+           const kk = Vk.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L584-L587` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L523-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L523-L566) · [Before (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L584-L587)

```diff
-     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
+   },
+   39870: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       B: () => hk,
+       D: () => jk,
+       G: () => Dk,
+       b: () => Gk,
+       f: () => ak,
+       g: () => ik,
+       h: () => Mk,
+       k: () => fk,
+       l: () => Rk,
+       p: () => rk,
+       q: () => bk,
+       r: () => nk,
+       u: () => Lk,
+ ... (28 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L590-L596` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L569-L571) · [Before (L590-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L590-L596)

```diff
-       if (!(0, GZ.memberCorePlansSold)()) return;
-       KZ.load(!0);
-       const {
-         data: ZZ,
-         failed: fZ
-       } = pZ.c.getState();
-       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
+       ck.forEach((kk => {
+         kk()
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L599-L607` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L574-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L574-L583) · [Before (L599-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L599-L607)

```diff
-     function uZ(ZZ, fZ) {
-       const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
-       return (0, aZ.useEffect)((() => {
-         if (!ZZ) return;
-         let QZ = !1;
-         return KZ.load(fZ).then((ZZ => {
-           QZ || sZ(ZZ)
-         })), () => {
-           QZ = !0
+     function yk() {
+       if (!uk) {
+         const kk = Xk.f.getItem(Vk);
+         uk = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof kk && null !== kk ? kk : {}
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L609` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L585-L586) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L609)

```diff
-       }), [ZZ, fZ]), ZZ ? QZ : null
+       }
+       return uk
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L612-L628` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L589-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L589-L594) · [Before (L612-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L612-L628)

```diff
-     function qZ() {
-       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const fZ = (0, GZ.useMemberCorePlansSold)(),
-         QZ = uZ(ZZ && fZ, !0);
-       return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
-         const [QZ] = fZ;
-         return void 0 === QZ ? null : {
-           games: ZZ,
-           levels: fZ.map((ZZ => {
-             let {
-               cores: fZ
-             } = ZZ;
-             return fZ
-           })),
-           smallestPlan: QZ.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Uk(kk) {
+       const ek = yk();
+       ek[kk] || (uk = {
+         ...ek,
+         [kk]: !0
+       }, Xk.f.setItem(Vk, uk))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L631-L633` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L597-L598) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L631-L633)

```diff
-     function zZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
+     function Rk(kk) {
+       return "docsOverview" === kk ? Tk : "aiHelperOverview" === kk ? wk : Kk ? Sk[Kk] : []
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L635-L676` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L600-L602) · [Before (L635-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L635-L676)

```diff
-   },
-   10487: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => gZ,
-       d: () => CZ,
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4997),
-       GZ = QZ(1957),
-       pZ = QZ(2143),
-       yZ = QZ(1422),
-       rZ = QZ(1428);
-     class NZ extends sZ.e {
-       constructor() {
-         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function lk(kk) {
+       return ("worldCodeButton" !== kk || !yk().worldCodeIntroShown) && !xk.has(kk)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L689` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L605-L607) · [Before (L680-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L680-L689)

```diff
-     function IZ() {
-       const {
-         userContext: ZZ
-       } = (0, yZ.d)();
-       (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
-       const fZ = (0, sZ.i)(gZ, !0);
-       return fZ.accountId === ZZ.whamm ? fZ : {
-         ...fZ,
-         data: null
-       }
+     function pk(kk) {
+       var ek;
+       return (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk ? Pk.stepsDone : Qk
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L693` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L611-L616) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L693)

```diff
-       return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
+       if (! function(kk) {
+           return Pk ? Pk.name === kk : "welcome" === kk
+         }(kk) || !lk(ek) || pk(kk).has(ek)) return !1;
+       if (Pk) return !0;
+       const Ck = Yk[ek];
+       return Ck ? !yk()[Ck] || Jk.has(ek) : !yk()[dk[kk]]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L708` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L619) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L708)

```diff
-     function GZ(ZZ, fZ) {
+     function fk(kk) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L710` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L621) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L710)

```diff
-       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
+       return null !== (ek = Rk(kk).find((ek => nk(kk, ek)))) && void 0 !== ek ? ek : null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L714-L720` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L625-L626) · [Before (L714-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L714-L720)

```diff
-       return ZZ.flatMap((ZZ => {
-         const fZ = (0, aZ.K)(ZZ.productId);
-         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
-           cores: fZ,
-           pkg: ZZ
-         }]
-       })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
+       var ek;
+       Uk(dk[kk]), (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk && (Pk = null)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L728-L731` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L630-L634) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L728-L731)

```diff
-       return ZZ.flatMap((ZZ => {
-         const fZ = (0, aZ.K)(ZZ);
-         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
-       }))
+       const ek = (Pk ? [Pk.name] : ["welcome", "docsOverview"]).find((ek => fk(ek) === kk));
+       if (!ek) return;
+       pk(ek).add(kk);
+       const Ck = Yk[kk];
+       Ck && (Uk(Ck), Pk || Jk.add(kk)), null === fk(ek) && Zk(ek), Ak()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L735` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L638-L642) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L735)

```diff
-       return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
+       const Ck = Rk(kk),
+         Xk = pk(kk);
+       for (let Sk = Ck.indexOf(ek) - 1; Sk >= 0; Sk--)
+         if (Xk.has(Ck[Sk]) && lk(Ck[Sk])) return Ck[Sk];
+       return null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L738-L746` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L645-L646) · [Before (L738-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L738-L746)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       if (null === ZZ) return new Map;
-       let aZ = [];
-       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
-         let {
-           delegationId: QZ
-         } = fZ;
-         return [QZ, ZZ.date.at]
-       })))
+     function bk(kk, ek) {
+       return null !== qk(kk, ek)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L763-L764` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L649-L651) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L763-L764)

```diff
-     function gZ(ZZ) {
-       return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
+     function rk(kk, ek) {
+       const Ck = qk(kk, ek);
+       Ck && (pk(kk).delete(Ck), Ak())
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L768` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L655-L658) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L768)

```diff
-       return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
+       Zk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
+         const ek = Yk[kk];
+         ek && Uk(ek)
+       })), Ak()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L772-L781` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L662-L665) · [Before (L772-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L772-L781)

```diff
-       let {
-         subscription: fZ,
-         reload: QZ
-       } = ZZ;
-       const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
-       return null === fZ || 0 === aZ.length ? null : {
-         subscription: fZ,
-         levels: aZ,
-         reload: QZ
-       }
+       Pk = {
+         name: kk,
+         stepsDone: new Set
+       }, Ak()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L784-L796` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L668-L669) · [Before (L784-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L784-L796)

```diff
-     function KZ(ZZ) {
-       let {
-         subscription: fZ
-       } = ZZ;
-       const QZ = gZ(fZ),
-         aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
-         GZ = QZ ? fZ.info.pendingProductId : null,
-         pZ = null === GZ ? null : (0, sZ.K)(GZ);
-       return null === fZ || 0 === aZ.length && null === pZ ? null : {
-         subscription: fZ,
-         levels: aZ,
-         movingTo: pZ
-       }
+     function Lk() {
+       (Pk || 0 !== Qk.size || 0 !== Jk.size) && (Pk = null, Qk.clear(), Jk.clear(), Ak())
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L806-L845` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L672-L674) · [Before (L806-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L806-L845)

```diff
-     function uZ(ZZ) {
-       let {
-         inPopup: fZ = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const QZ = (0, pZ.useMemberCorePlansSold)(),
-         {
-           offer: gZ,
-           purchaseUnderWay: IZ,
-           notice: CZ,
-           subscribeHeld: KZ,
-           mountedRef: uZ,
-           checkOut: qZ,
-           retry: zZ
-         } = (0, NZ.g)(vZ, ZZ),
-         [hZ, oZ] = (0, aZ.useState)(!1);
-       let nZ = null;
- ... (24 more removed lines; see GitHub link above)
+     function zk(kk, ek) {
+       const Ck = ek ? kk : Kk === kk ? null : Kk;
+       Ck !== Kk && (Kk = Ck, Ak())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L868-L875` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L678) · [Before (L868-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L868-L875)

```diff
-       let {
-         customerInfo: QZ
-       } = ZZ;
-       const aZ = (0, pZ.e)(QZ.entitlements, fZ);
-       if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
-         let [, fZ] = ZZ;
-         return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
-       }))
+       xk.has(kk) === ek && (ek ? xk.delete(kk) : xk.add(kk), Ak())
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L879-L981` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L682-L683) · [Before (L879-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L879-L981)

```diff
-       var fZ;
-       return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
-     }
- 
-     function hZ(ZZ, fZ) {
-       var QZ;
-       const {
-         userContext: sZ
-       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
-       JZ.current = ZZ;
-       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         if (!oZ) return;
-         let ZZ = !1;
-         const fZ = () => {
-           (async function(ZZ) {
- ... (87 more removed lines; see GitHub link above)
+       return ck.add(kk), () => {
+         ck.delete(kk)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L985-L1006` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/183.js#L687) · [Before (L985-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/183.js#L985-L1006)

```diff
-   10501: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       let QZ = function(ZZ) {
-         let fZ = 0;
-         for (const {
-             cores: QZ
-           }
-           of ZZ) fZ += QZ;
-         return fZ
-       }(ZZ);
-       const aZ = [],
-         sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
-       for (const GZ of sZ) {
-         if (QZ <= fZ) break;
-         aZ.push(GZ), QZ -= GZ.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10784: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L23` → after: `L4-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L133) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L23)

```diff
-   39471: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       prefetchStoreOffers: () => yZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(5137),
-       GZ = QZ(2346),
-       pZ = QZ(10536);
- 
-     function yZ(ZZ) {
-       let fZ = !1;
-       (0, GZ.f)((() => {
-         (0, sZ.i)();
-         (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
-       })), fZ = !0
-     }
- ... (4 more removed lines; see GitHub link above)
+   10852: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => xk
+     });
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(62),
+       wk = Ck(2886),
+       ik = Ck(149),
+       Gk = Ck(2106),
+       Vk = Ck(10804),
+       Yk = Ck(1510),
+       dk = Ck(1874),
+       uk = Ck(2079),
+       Kk = Ck(8708),
+       Qk = Ck(2007),
+ ... (114 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L27-L35` → after: `L137-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L137-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L137-L542) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L27-L35)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(2737),
-       pZ = QZ(10487),
-       yZ = QZ(10492),
-       rZ = QZ(5137),
-       NZ = QZ(1957),
-       gZ = QZ(1428),
-       IZ = QZ(2771);
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(62),
+       wk = Ck(2886),
+       ik = Ck(5707),
+       Gk = Ck(10813),
+       Vk = Ck(1510),
+       Yk = Ck(5624),
+       dk = Ck(5652),
+       uk = Ck(4702),
+       Kk = Ck(5959),
+       Qk = Ck(2007),
+       Jk = Ck(5965),
+       Pk = Ck(1402);
+ 
+     function xk(kk, ek) {
+ ... (390 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L546) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L39)

```diff
-       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
+       const Xk = null !== (Ck = kk.settledGames) && void 0 !== Ck ? Ck : null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L569) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L62)

```diff
-         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
+         const Ck = null !== (ek = this.fresh()) && void 0 !== ek ? ek : this.start();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L70` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L577) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L70)

```diff
-           staleAt: this.now() + IZ.d,
+           staleAt: this.now() + dk.e,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L83` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L590) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L83)

```diff
-     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
+     })), (async () => (0, ik.i)(await (0, Gk.k)(Sk.P))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L91-L92` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L598-L599) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L91-L92)

```diff
-       } = pZ.c.getState();
-       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
+       } = wk.e.getState();
+       null !== kk || ek || wk.e.refreshUnlessFetching()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L105` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L612) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L105)

```diff
-       }), [ZZ, fZ]), ZZ ? QZ : null
+       }), [kk, ek]), kk ? Ck : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L129-L143` → after: `L636-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L636-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L636-L650) · [Before (L129-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L129-L143)

```diff
-       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
-     }
-   },
-   10487: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => gZ,
-       d: () => CZ,
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4997),
-       GZ = QZ(1957),
-       pZ = QZ(2143),
-       yZ = QZ(1422),
-       rZ = QZ(1428);
+       return null !== (kk = null === (ek = Jk(!0, !1)) || void 0 === ek ? void 0 : ek.games) && void 0 !== kk ? kk : null
+     }
+   },
+   10804: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Yk,
+       f: () => uk,
+       g: () => dk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(5248),
+       Tk = Ck(2058),
+       wk = Ck(2261),
+       ik = Ck(1414),
+       Gk = Ck(1420);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L179` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L686) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L179)

```diff
-       } = (0, yZ.d)();
+       } = (0, ik.b)();
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L181-L182` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L688-L689) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L181-L182)

```diff
-       const fZ = (0, sZ.i)(gZ, !0);
-       return fZ.accountId === ZZ.whamm ? fZ : {
+       const ek = (0, Sk.j)(Yk, !0);
+       return ek.accountId === kk.whamm ? ek : {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L192-L194` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L699-L701) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L192-L194)

```diff
-   10492: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
+   10813: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Gk,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L196-L197` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L703-L704) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L196-L197)

```diff
-       h: () => pZ,
-       j: () => gZ,
+       i: () => wk,
+       l: () => Yk,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L199-L202` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L706-L709) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L199-L202)

```diff
-       n: () => GZ
-     });
-     var aZ = QZ(2780),
-       sZ = QZ(10501);
+       p: () => Tk
+     });
+     var Xk = Ck(2886),
+       Sk = Ck(10815);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L206` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L713) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L206)

```diff
-       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
+       return null !== (Ck = kk.find((kk => kk.cores >= ek))) && void 0 !== Ck ? Ck : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L211-L212` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L718-L719) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L211-L212)

```diff
-         const fZ = (0, aZ.K)(ZZ.productId);
-         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
+         const ek = (0, Xk.M)(kk.productId);
+         return null === ek ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L219-L220` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L726-L727) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L219-L220)

```diff
-       entitlementId: aZ.E,
-       placementId: aZ.O
+       entitlementId: Xk.G,
+       placementId: Xk.P
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L225-L226` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L732-L733) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L225-L226)

```diff
-         const fZ = (0, aZ.K)(ZZ);
-         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
+         const ek = (0, Xk.M)(kk);
+         return null === ek ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [ek]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L237` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L744) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L237)

```diff
-       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
+       return kk.date.renews ? null !== ek && (Xk = (0, Sk.e)(Ck, ek)) : Xk = Ck, new Map(Xk.map((ek => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L245` → after: `L752-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L752-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L752-L988) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L245)

```diff
-   10501: (ZZ, fZ, QZ) => {
+   10820: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Jk,
+       e: () => Kk,
+       f: () => uk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(2886),
+       Tk = Ck(5701),
+       wk = Ck(2856),
+       ik = Ck(10804),
+       Gk = Ck(10813),
+       Vk = Ck(5953);
+ 
+     function Yk(kk) {
+       return null !== kk && kk.info.store === (0, wk.getBillingStore)()
+ ... (221 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L264` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/184.js#L1007) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/184.js#L264)

```diff
-       b: () => aZ
+       e: () => Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   10577: (ZZ, fZ, QZ) => {
+   39745: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L28` → after: `L6-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L6-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L217) · [Before (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L28)

```diff
-       default: () => XZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7695),
-       pZ = QZ(74),
-       yZ = QZ(1979),
-       rZ = QZ(2637),
-       NZ = QZ(1364),
-       gZ = QZ(7703),
-       IZ = QZ(1509),
-       CZ = QZ(1829),
-       KZ = QZ(1923),
-       vZ = QZ(1970),
-       uZ = QZ(1909),
-       qZ = QZ(7483),
- ... (7 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => ik
+     });
+     var Xk = Ck(21),
+       Sk = Ck(5333),
+       Tk = Ck(2507),
+       wk = Ck(10847);
+ 
+     function ik(kk) {
+       let ek = !1;
+       (0, Tk.h)((() => {
+         (0, Sk.m)();
+         (ek || void 0 === kk ? "landingPage" === Xk.b.get("gameState") : kk) && (0, wk.b)()
+       })), ek = !0
+     }
+   },
+   10847: (kk, ek, Ck) => {
+ ... (196 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L30-L36` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/185.js#L219-L221) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/185.js#L30-L36)

```diff
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       WZ = Object.keys(AZ);
+       entitlementId: Xk.G,
+       placementId: Xk.P
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L39-L257` → after: `L224-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L224-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/185.js#L224-L250) · [Before (L39-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/185.js#L39-L257)

```diff
-       let {
-         hidden: fZ,
-         setHidden: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, IZ.J)(), [GZ, yZ] = (0, pZ.useState)(!1), rZ = (0, pZ.useRef)(null), NZ = (0, pZ.useRef)(null), gZ = (0, pZ.useCallback)((() => {
-         yZ(!1)
-       }), []);
-       (0, JZ.e)(rZ, gZ), (0, oZ.p)("popup", NZ, gZ, GZ), (0, pZ.useEffect)((() => {
-         if (!GZ) return;
-         const ZZ = ZZ => {
-           "Escape" === ZZ.key && (ZZ.stopPropagation(), gZ())
-         };
-         return window.addEventListener("keydown", ZZ, !0), () => {
-           window.removeEventListener("keydown", ZZ, !0)
- ... (203 more removed lines; see GitHub link above)
+       return kk.flatMap((kk => {
+         const ek = (0, Xk.M)(kk);
+         return null === ek ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [ek]
+       }))
+     }
+ 
+     function Vk(kk, ek) {
+       return kk.filter((kk => ek.includes(kk.cores)))
+     }
+ 
+     function Yk(kk, ek, Ck) {
+       if (null === kk) return new Map;
+       let Xk = [];
+       return kk.date.renews ? null !== ek && (Xk = (0, Sk.e)(Ck, ek)) : Xk = Ck, new Map(Xk.map((ek => {
+         let {
+           delegationId: Ck
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L259-L478` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/185.js#L252-L259) · [Before (L259-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/185.js#L259-L478)

```diff
-         }
-         case "achievements": {
-           const ZZ = fZ.ffKeys.map(aZ.achievementTitle).find((ZZ => null !== ZZ));
-           if (ZZ) {
-             const QZ = fZ.ffCount - 1;
-             return QZ > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: ZZ,
-                 count: QZ
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: ZZ
- ... (204 more removed lines; see GitHub link above)
+           of kk) ek += Ck;
+         return ek
+       }(kk);
+       const Xk = [],
+         Sk = [...kk].sort(((kk, ek) => ek.startedAt - kk.startedAt));
+       for (const Tk of Sk) {
+         if (Ck <= ek) break;
+         Xk.push(Tk), Ck -= Tk.cores
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L482-L695` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/185.js#L263-L265) · [Before (L482-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/185.js#L482-L695)

```diff
- 
-     function hZ(ZZ) {
-       const fZ = [],
-         QZ = new Map;
-       for (const aZ of function(ZZ) {
-           return ZZ.map((ZZ => {
-             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
-             const fZ = new Date(ZZ.ffAt),
-               QZ = new Date(fZ.getUTCFullYear(), fZ.getUTCMonth(), fZ.getUTCDate(), 12).getTime();
-             return {
-               ...ZZ,
-               ffAt: Math.min(ZZ.ffAt, QZ)
-             }
-           })).sort(((ZZ, fZ) => fZ.ffAt - ZZ.ffAt))
-         }(ZZ)) {
-         const ZZ = uZ(aZ),
- ... (198 more removed lines; see GitHub link above)
+     Ck.d(ek, {
+       e: () => Xk
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   44387: (ZZ, fZ, QZ) => {
+   10886: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L8) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L10-L11)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var Xk = Ck(1363),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L13-L35` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L10-L37) · [Before (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L13-L35)

```diff
-       pZ = QZ(167),
-       yZ = QZ(757),
-       rZ = QZ(4783),
-       NZ = QZ(2003),
-       gZ = QZ(1509),
-       IZ = QZ(5594),
-       CZ = QZ(1581),
-       KZ = QZ(4500),
-       vZ = QZ(3012),
-       uZ = QZ(1970),
-       qZ = QZ(1829),
-       zZ = QZ(1415),
-       hZ = QZ(10581),
-       oZ = QZ(3146);
-     var nZ = QZ(8062),
-       JZ = QZ(1395);
- ... (7 more removed lines; see GitHub link above)
+       Tk = Ck(7963),
+       wk = Ck(62),
+       ik = Ck(2092),
+       Gk = Ck(2756),
+       Vk = Ck(1369),
+       Yk = Ck(7969),
+       dk = Ck(1510),
+       uk = Ck(1917),
+       Kk = Ck(2019),
+       Qk = Ck(2079),
+       Jk = Ck(2007),
+       Pk = Ck(7735),
+       xk = Ck(8035),
+       ck = Ck(1414),
+       Ak = Ck(1596),
+       yk = Ck(1579),
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L39-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L41-L42) · [Before (L39-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L39-L64)

```diff
-         entry: fZ,
-         achievements: QZ,
-         listed: aZ
-       } = ZZ;
-       const sZ = aZ ? void 0 : WZ(fZ, QZ)[0],
-         GZ = void 0 !== sZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.hasFriendsFeedAchievementIcon(sZ)) ? sZ : void 0;
-       if (void 0 !== GZ && QZ) return (0, JZ.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, JZ.jsx)(QZ.FriendsFeedAchievementIcon, {
-           achievementKey: GZ
-         })
-       });
-       const pZ = "played" === fZ.ffKind && null !== fZ.ffMinutes ? "stopwatch" : hZ.g[fZ.ffKind];
-       return (0, JZ.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${fZ.ffKind}`,
-         children: (0, JZ.jsx)(qZ.d, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: ek,
+         setHidden: Ck
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L68-L98` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L46-L100) · [Before (L68-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L68-L98)

```diff
-       } = (0, gZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)(null), NZ = WZ(fZ, QZ);
-       if ((0, aZ.useEffect)((() => {
-           var ZZ;
-           pZ && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.focus())
-         }), [pZ]), "achievements" !== fZ.ffKind || !QZ || 0 === NZ.length) return null;
-       if (1 === NZ.length) return (0, JZ.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: QZ.getFriendsFeedAchievementDescription(NZ[0])
-       });
-       const IZ = sZ ? NZ.slice(1) : NZ,
-         CZ = NZ.length - IZ.length,
-         KZ = sZ ? 1 / 0 : hZ.e,
-         {
-           listed: vZ,
-           more: uZ,
-           canOpen: zZ
- ... (15 more removed lines; see GitHub link above)
+       } = (0, dk.D)(), [Tk, ik] = (0, wk.useState)(!1), Gk = (0, wk.useRef)(null), Vk = (0, wk.useRef)(null), Yk = (0, wk.useCallback)((() => {
+         ik(!1)
+       }), []);
+       (0, Uk.e)(Gk, Yk), (0, Ak.n)("popup", Vk, Yk, Tk), (0, wk.useEffect)((() => {
+         if (!Tk) return;
+         const kk = kk => {
+           "Escape" === kk.key && (kk.stopPropagation(), Yk())
+         };
+         return window.addEventListener("keydown", kk, !0), () => {
+           window.removeEventListener("keydown", kk, !0)
+         }
+       }), [Tk, Yk]);
+       return (0, pk.jsxs)("div", {
+         ref: Gk,
+         className: "FriendsFeedFilter",
+         onClick: kk => {
+ ... (39 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L100-L108` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L102-L104) · [Before (L100-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L100-L108)

```diff
-             }), (0, JZ.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, JZ.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: QZ.getFriendsFeedAchievementTitle(ZZ)
-               }), (0, JZ.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: QZ.getFriendsFeedAchievementDescription(ZZ)
-               })]
+             }), (0, pk.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: Xk(nk[kk])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L110-L124` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L106) · [Before (L110-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L110-L124)

```diff
-           }, ZZ)
-         })), uZ > 0 && (0, JZ.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: zZ ? (0, JZ.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               yZ(!0)
-             },
-             children: GZ("friendsFeed:andMore", {
-               count: uZ
-             })
-           }) : GZ("friendsFeed:andMore", {
-             count: uZ
-           })
+           }, kk)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L128-L137` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L110-L116) · [Before (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L128-L137)

```diff
-     const eZ = (0, aZ.memo)((function(ZZ) {
-       let {
-         entry: fZ,
-         player: QZ,
-         isYou: sZ,
-         names: GZ,
-         nowMs: yZ,
-         achievements: rZ,
-         expanded: NZ
-       } = ZZ;
+     var ak = Ck(10905);
+     const qk = new Set,
+       bk = (0, wk.lazy)((() => (0, ak.d)().then((kk => ({
+         default: kk.FriendsFeedList
+       })))));
+ 
+     function rk() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L139-L181` → after: `L118-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L118-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L118-L149) · [Before (L139-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L139-L181)

```diff
-         t: IZ,
-         selectedLanguage: CZ
-       } = (0, gZ.J)(), KZ = WZ(fZ, rZ).length, vZ = NZ && KZ >= 2, [uZ, qZ] = (0, aZ.useState)(!1), zZ = !vZ && KZ >= 2, oZ = (0, hZ.l)(IZ, fZ, sZ, vZ ? function(ZZ) {
-         return {
-           ...ZZ,
-           achievementTitle: () => null
-         }
-       }(GZ) : GZ), nZ = "homePage:profileTimeAgo", cZ = "streakMilestone" === fZ.ffKind || "streakLost" === fZ.ffKind ? null : IZ(nZ, {
-         time: (0, pZ.W)((0, gZ.r)(CZ.code, nZ), fZ.ffAt, yZ)
-       });
-       return (0, JZ.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, JZ.jsx)(MZ, {
-           player: QZ,
-           isYou: sZ
-         }), (0, JZ.jsx)(SZ, {
- ... (27 more removed lines; see GitHub link above)
+         t: kk
+       } = (0, dk.D)(), ek = (0, Qk.useNavigatePreserveSearch)(), Ck = (0, ik.x)(), {
+         userContext: Xk,
+         isUserContextUpdating: Ak
+       } = (0, ck.b)(), {
+         feed: yk,
+         answer: Uk,
+         refetch: Rk
+       } = (0, ak.g)(Xk, Ak ? null : ak.e), [lk, nk] = (0, wk.useState)(qk);
+       (0, wk.useEffect)((() => {
+         Gk.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Vk.g.close({
+           gameState: "landingPage"
+         })
+       }), [Ck.key]);
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L183-L196` → after: `L151-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L151-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L151-L187) · [Before (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L183-L196)

```diff
-             return "player" === ZZ.ffSlot ? (0, JZ.jsx)(XZ, {
-               player: QZ,
-               isYou: sZ
-             }, fZ) : (0, JZ.jsx)(dZ, {
-               game: oZ.game
-             }, fZ)
-           }))
-         }), null !== cZ && (0, JZ.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: cZ
-         }), (NZ || zZ && uZ) && (0, JZ.jsx)(LZ, {
-           entry: fZ,
-           achievements: rZ,
-           beyondNamed: !NZ
+           })
+         }), (0, pk.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, pk.jsx)(Jk.b, {
+             onClick: bk,
+             children: kk("general:back")
+           })
+         }), (0, pk.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, pk.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, pk.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: kk("friendsFeed:title")
+             }), yk && yk.entries.length > 0 && (0, pk.jsx)(Zk, {
+               hidden: lk,
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L227-L228` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L194-L195) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L227-L228)

```diff
-         player: fZ,
-         isYou: QZ
+         feed: ek,
+         hiddenKinds: Ck
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L232-L242` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L199-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L199-L209) · [Before (L232-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L232-L242)

```diff
-       } = (0, gZ.J)();
-       return QZ || !fZ ? (0, JZ.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: QZ ? aZ("friendsFeed:you") : "?"
-       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, yZ.i)({
-           urlId: fZ.ffUrlId,
-           name: fZ.ffName
-         }),
-         children: fZ.ffName
+       } = (0, dk.D)(), Sk = (0, wk.useMemo)((() => (0, Rk.s)(ek.entries)), [ek]), Tk = (0, wk.useMemo)((() => Sk.filter((kk => !Ck.has(kk.ffKind)))), [Sk, Ck]);
+       return 0 === Tk.length ? (0, pk.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: Xk("friendsFeed:filteredEmpty")
+       }) : (0, pk.jsx)(wk.Suspense, {
+         fallback: (0, pk.jsx)(Kk.b, {}),
+         children: (0, pk.jsx)(bk, {
+           feed: ek,
+           entries: Tk,
+           expanded: !0
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L366` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L213) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L366)

```diff
-   10581: (ZZ, fZ, QZ) => {
+   10891: (kk, ek, Ck) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L368-L371` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L215-L218) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L368-L371)

```diff
-       e: () => pZ,
-       g: () => GZ,
-       k: () => nZ,
-       l: () => rZ,
+       b: () => wk,
+       f: () => Tk,
+       j: () => yk,
+       m: () => Gk,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L373-L375` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L220-L222) · [Before (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L373-L375)

```diff
-       t: () => oZ,
-       w: () => hZ,
-       y: () => CZ
+       r: () => Ak,
+       s: () => ck,
+       w: () => uk
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L377-L378` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L224-L225) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L377-L378)

```diff
-     var aZ = QZ(10586),
-       sZ = QZ(167);
+     var Xk = Ck(10900),
+       Sk = Ck(156);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L389` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L236) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L389)

```diff
-       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
+       const Sk = Ck ? kk : kk.slice(0, Xk);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L457` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L304) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L457)

```diff
-               return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
+               return (null !== (Ck = ek.minutes) && void 0 !== Ck ? Ck : -1) - (null !== (Xk = kk.minutes) && void 0 !== Xk ? Xk : -1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L459` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L306) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L459)

```diff
-           }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
+           }((null !== (Sk = ek.ffPlays) && void 0 !== Sk ? Sk : [ek]).map((ek => ({
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L515` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L362) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L515)

```diff
-       return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
+       return "ffGame" in Xk ? null !== (Sk = Ck.bloxdGame(Xk.ffGame)) && void 0 !== Sk ? Sk : {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L543-L546` → after: `L390-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L390-L393) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L543-L546)

```diff
-         player: `${gZ}player${gZ}`,
-         game: `${gZ}game${gZ}`,
-         games: `${gZ}games${gZ}`,
-         more: `${gZ}more${gZ}`
+         player: `${Yk}player${Yk}`,
+         game: `${Yk}game${Yk}`,
+         games: `${Yk}games${Yk}`,
+         more: `${Yk}more${Yk}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L557` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L404) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L557)

```diff
-               game: `${gZ}game${gZ}`,
+               game: `${Yk}game${Yk}`,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L559` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/186.js#L406) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/186.js#L559)

```diff
-             })).map((ZZ => "ffText" in ZZ ? ZZ : {
+             })).map((kk => "ffText" in kk ? kk : {
```
