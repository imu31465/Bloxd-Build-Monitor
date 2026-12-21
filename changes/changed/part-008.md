# Changed — Bundle Modifications Report (Part 008 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `8 / 77` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L374-L379` → after: `L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1379) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L374-L379)

```diff
-         const ke = (null !== (Le = Qe.calls) && void 0 !== Le ? Le : []).filter((ee => "giveItem" === ee.name && (0, qe.f)(ee.where) === Se && void 0 !== ee.strings[0]));
-         return Te.test(null !== Ne && void 0 !== Ne ? Ne : "") && ee.split("\n").some((ee => /\bapi\.giveItem\s*\(/.test(ee) && null !== Re(ee, Pe, Qe, !0))) && ke.length > 0 ? {
-           kind: "gives",
-           where: Se,
-           items: [...new Set(ke.map((ee => ee.strings[0])))]
-         } : null
+         await this.send("/social/membercores/end-lock-now", mE), this.refresh()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L381-L393` → after: `L1381-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1381-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1381-L1385) · [Before (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L381-L393)

```diff
- 
-       function ge(ee) {
-         return new Map(ee.flatMap((ee => {
-           var Pe;
-           let {
-             name: Ne,
-             value: Me
-           } = ee;
-           const qe = null === (Pe = /^(["'`])(.*)\1$/.exec(Me)) || void 0 === Pe ? void 0 : Pe[2];
-           return void 0 === qe ? [] : [
-             [Ne, qe]
-           ]
-         })))
+       async send(EE, mE) {
+         return await pE.b.makeSocialApiRequest(EE, await DE.userContextManager.getCurrentUserContext(), mE, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L395-L408` → after: `L1387-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1387-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1387-L1398) · [Before (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L395-L408)

```diff
-     },
-     9574: (ee, Pe, Ne) => {
-       Ne.d(Pe, {
-         c: () => qe,
-         d: () => Me,
-         f: () => ye,
-         g: () => Ye,
-         h: () => te
-       });
-       const Me = /\b(?:on[A-Z]\w*|tick)\b/g,
-         qe = /tick|loop|update/i;
- 
-       function ye(ee) {
-         return ee.split(" > ")[0].trim()
+     }
+     const CE = new qE;
+ 
+     function IE() {
+       const {
+         userContext: EE
+       } = (0, UE.d)();
+       (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
+       const mE = (0, OE.h)(CE, !0);
+       return mE.accountId === EE.whamm ? mE : {
+         ...mE,
+         data: null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L410-L412` → after: `L1400-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1400-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1400-L1475) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L410-L412)

```diff
- 
-       function Ye(ee) {
-         return ee.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ee => ee.split(">").map((ee => ee.trim()))))
+     }
+ 
+     function cE(EE, mE) {
+       return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
+     }
+   },
+   9950: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE,
+       h: () => DE,
+       j: () => pE,
+       m: () => lE,
+       p: () => OE
+     });
+     var uE = XE(2742);
+ 
+ ... (60 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L414-L423` → after: `L1477-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1477-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1477-L1491) · [Before (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L414-L423)

```diff
- 
-       function te(ee) {
-         var Pe;
-         const Ne = ee.trim(),
-           Me = null === (Pe = /^\((.*)\)$/.exec(Ne)) || void 0 === Pe ? void 0 : Pe[1];
-         if (void 0 === Me) return Ne;
-         let qe = 0;
-         for (const ye of Me)
-           if (qe += "(" === ye ? 1 : ")" === ye ? -1 : 0, qe < 0) return Ne;
-         return Me.trim()
+     }
+ 
+     function IE(EE) {
+       var mE;
+       let {
+         subscription: XE
+       } = EE;
+       const uE = DE(XE),
+         pE = qE(uE ? XE.actions.changeAtRenewalTo : null),
+         lE = uE ? XE.info.pendingProductId : null,
+         UE = null === lE ? null : null !== (mE = (0, OE.K)(lE)) && void 0 !== mE ? mE : null;
+       return null === XE || 0 === pE.length && null === UE ? null : {
+         subscription: XE,
+         levels: pE,
+         movingTo: UE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L425-L467` → after: `L1493-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1493-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1493-L1521) · [Before (L425-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L425-L467)

```diff
-     },
-     9570: (ee, Pe, Ne) => {
-       Ne.d(Pe, {
-         c: () => Ke,
-         e: () => ze
-       });
-       var Me = Ne(9540),
-         qe = Ne(7932);
-       const ye = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
-         Ye = /(<=|>=|<|>)\s*$/,
-         te = /^\s*(<=|>=|<|>)(?![<>=])/,
-         le = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
-         se = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
-         Qe = 50,
-         xe = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
- 
- ... (27 more removed lines; see GitHub link above)
+     }
+     const cE = {
+       placementId: OE.N,
+       plan: {
+         item: OE.N
+       },
+       loadPreview: null
+     };
+ 
+     function LE(EE) {
+       const mE = (0, pE.useMemberCorePlansSold)(),
+         {
+           offer: XE,
+           purchaseUnderWay: uE,
+           notice: OE,
+           subscribeHeld: DE,
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L469-L534` → after: `L1523-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1523-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1523-L1525) · [Before (L469-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L469-L534)

```diff
-         he = {
-           bigger: "bigger = waits longer",
-           smaller: "smaller = waits less"
-         },
-         ue = {
-           bigger: "bigger = happens more often",
-           smaller: "smaller = happens less often"
-         },
-         He = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
- 
-       function Xe(ee) {
-         return ee.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
- 
-       function de(ee) {
-         const Pe = Xe(ee);
- ... (50 more removed lines; see GitHub link above)
+         changePlan: async function(EE, mE, XE) {
+           const uE = await CE(mE.pkg, XE, EE.subscription.key);
+           return qE.current && "completed" === (null === uE || void 0 === uE ? void 0 : uE.kind) && EE.reload(), uE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L537-L563` → after: `L1528-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1528-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1528-L1589) · [Before (L537-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L537-L563)

```diff
- 
-       function je(ee, Pe) {
-         const Ne = (0, Me.f)(ee);
-         if (function(ee, Pe) {
-             const Ne = new RegExp(`^\\s*${(0,Me.f)(ee)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...Pe.matchAll(/\bsetTimeout\s*\(/g)].some((ee => {
-               const Me = function(ee, Pe) {
-                 let Ne = 0,
-                   Me = null,
-                   qe = -1;
-                 for (let ye = Pe; ye < ee.length; ye++) {
-                   const Pe = ee[ye];
-                   if (null !== Me) "\\" === Pe ? ye++ : Pe === Me && (Me = null);
-                   else if ('"' === Pe || "'" === Pe || "`" === Pe) Me = Pe;
-                   else if ("([{".includes(Pe)) Ne++;
-                   else if (")]}".includes(Pe)) {
- ... (11 more removed lines; see GitHub link above)
+     }
+   },
+   9958: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => PE,
+       f: () => oE
+     });
+     var uE = XE(86),
+       OE = XE(4753),
+       pE = XE(4745),
+       lE = XE(170),
+       UE = XE(1441),
+       DE = XE(2210),
+       qE = XE(2714),
+       CE = XE(4803),
+       IE = XE(5088),
+ ... (46 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L565-L586` → after: `L1591-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1591-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1591-L1635) · [Before (L565-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L565-L586)

```diff
-         const qe = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Ne}(?![\\w$])(?!\\s*[/-])`);
-         return Re(ee) && qe.test(Pe) ? {
-           hint: `a bigger ${ee} makes it last longer`,
-           ...me
-         } : null
-       }
- 
-       function Ke(ee, Pe) {
-         var Ne;
-         return null !== (Ne = function(ee, Pe, Ne) {
-           const ye = `${(0,Me.f)(ee)}(?![\\w$])`,
-             Qe = ee => (0, qe.h)(ee, new RegExp(ye), qe.n).length > 0;
-           for (const Me of (0, qe.h)(Pe, new RegExp(ye, "g"), qe.n)) {
-             const ye = Pe.slice(0, Me.index),
-               me = Pe.slice(Me.index + ee.length),
-               he = (0, qe.h)(ye, Ye, (0, qe.m)("<>=!"))[0];
- ... (6 more removed lines; see GitHub link above)
+         mE();
+         const XE = DE.e.addRefetchListener("billing", mE);
+         return () => {
+           EE = !0, XE()
+         }
+       }), [JE, OE, TE, sE]);
+       const BE = JE && null !== EE && null !== bE && bE.for === OE,
+         fE = BE ? function(EE, mE, XE, uE) {
+           var OE, UE;
+           const DE = (0, LE.e)(EE.customerInfo, mE, uE),
+             CE = null === DE ? void 0 : AE(EE, mE);
+           if (null === DE || void 0 === CE) return null;
+           const [cE, ME] = CE, eE = (0, qE.getBillingStore)(), oE = PE(ME), JE = ME.store === eE && null !== (OE = XE.find((EE => EE.productId === oE))) && void 0 !== OE ? OE : null;
+           return {
+             key: cE,
+             info: ME,
+ ... (29 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L588-L593` → after: `L1637-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1637-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1637-L1657) · [Before (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L588-L593)

```diff
-             }
-             const ue = te.exec(me);
-             if (null !== ue && se.test(ye)) {
-               const qe = ue[1],
-                 ye = Le(Pe, Me.index + ee.length + ue[0].length, 1);
-               if (null !== ye && !Qe(ye)) return Ze(ee, `${ee} ${qe} ${ye}`, qe.startsWith(">"), !1, ye, Ne, Ve.test(me))
+             }(fE.key, EE);
+             return HE((EE => null === EE ? null : {
+               ...EE,
+               for: OE,
+               answer: mE
+             })), (0, CE.h)(), !1
+           } catch (XE) {
+             return (0, cE.j)(XE, iE), !0
+           } finally {
+             QE(!1)
+           }
+         },
+         openManagePage: async function() {
+           if (null !== fE && !zE && !(0, cE.e)(OE)) {
+             QE(!0), iE(null);
+             try {
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L596-L597` → after: `L1660-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1660-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1660-L1663) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L596-L597)

```diff
-           return null
-         }(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Ne ? Ne : je(ee, Pe)
+         },
+         reload: function() {
+           jE(!1), RE((EE => EE + 1))
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L599-L602` → after: `L1665-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1665-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1665-L1674) · [Before (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L599-L602)

```diff
- 
-       function ze(ee, Pe) {
-         var Ne, Me;
-         return null !== (Ne = null === (Me = Ke(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Me ? void 0 : Me.hint) && void 0 !== Ne ? Ne : null
+     }
+   },
+   9696: (EE, mE, XE) => {
+     function uE(EE) {
+       let mE = pE[EE];
+       const XE = EE.split(" ");
+       if (XE.splice(XE.length - 2, 2), XE.length > 0) {
+         const EE = XE.join(" "),
+           uE = OE[EE];
+         uE && (mE = uE)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L604-L655` → after: `L1676-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1676-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1676-L1811) · [Before (L604-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L604-L655)

```diff
-     },
-     9566: (ee, Pe, Ne) => {
-         Ne.d(Pe, {
-           B: () => ce,
-           D: () => ne,
-           F: () => he,
-           G: () => ue,
-           H: () => re,
-           L: () => Xe,
-           c: () => me,
-           e: () => Qe,
-           g: () => ge,
-           h: () => we,
-           l: () => le,
-           p: () => De,
-           t: () => ve,
- ... (36 more removed lines; see GitHub link above)
+       return mE
+     }
+     XE.d(mE, {
+       d: () => pE,
+       f: () => uE
+     });
+     const OE = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+ ... (120 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L657-L661` → after: `L1813-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1813-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1813-L1828) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L657-L661)

```diff
- 
-         function ue() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L663-L668` → after: `L1830-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1830-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1830-L1839) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L663-L668)

```diff
-         const He = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function Xe(ee, Pe) {
-           let Ne = Pe;
-           for (let Me = ""; Ne !== Me;) Me = Ne, Ne = Ne.replace(He, "");
-           return `<${ee}>\n${Ne}\n</${ee}>`
+       },
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L670-L1193` → after: `L1841-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1841-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1841-L1926) · [Before (L670-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L670-L1193)

```diff
-         const de = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           Ve = .15,
-           Fe = 100,
-           Se = "Messages my game sends";
- 
-         function Ze(ee) {
-           return ee.map((ee => {
-                 let {
- ... (508 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   9564: (ee, Pe, Ne) => {
+   38503: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       FORMER_BLOCK_IMAGE_NAMES: () => uE,
+       textureAnimationData: () => OE.p,
+       textureNameToIndex: () => OE.t
+     });
+     const uE = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((EE => [EE, `${EE}_block`])));
+     var OE = XE(9704)
+   },
+   9813: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/168.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/168.js#L6)

```diff
-       d: () => Me
+       d: () => OE,
+       g: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L213` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/168.js#L18-L20) · [Before (L8-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L213)

```diff
-     const Me = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (190 more removed lines; see GitHub link above)
+     var uE = XE(9741);
+     const OE = "Air",
+       pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169, 278];
+ export const ids = [169];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L7` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L95) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L7)

```diff
-   42018: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       d: () => je
+   42844: (EE, mE, XE) => {
+     var uE = XE(42849);
+ 
+     function OE(EE) {
+       for (var mE, XE, OE = 0, pE = EE.length, lE = 0; lE < EE.length;) {
+         for (mE = EE[lE], XE = 0; lE < pE && EE[lE] === mE;) ++lE, ++XE;
+         OE += uE.log2(XE) / 7 | 0, OE += uE.log2(mE >>> 0) / 7 | 0, OE += 2
+       }
+       return OE
+     }
+     mE.size = OE, mE.encode = function(EE, mE) {
+       mE || (mE = new Uint8Array(OE(EE)));
+       for (var XE, uE, pE = 0, lE = mE.length, UE = 0; UE < EE.length;) {
+         for (XE = EE[UE], uE = 0; UE < EE.length && EE[UE] === XE;) ++UE, ++uE;
+         for (; pE < lE && uE >= 128;) mE[pE++] = 128 + (127 & uE), uE >>>= 7;
+         if (pE >= lE) throw new Error("RLE buffer overflow");
+ ... (76 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L23` → after: `L97-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L97-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L97-L182) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L23)

```diff
-     Ne(38858);
-     var Me = Ne(64),
-       qe = Ne(1966),
-       ye = Ne(2640),
-       Ye = Ne(2705),
-       te = Ne(23),
-       le = Ne(4262),
-       se = Ne(42023),
-       Qe = Ne(42028),
-       xe = Ne(38843),
-       Re = Ne(38853),
-       Le = Ne(38871),
-       me = Ne(38867);
-     var he = Ne(1411);
-     const ue = (0, Me.memo)((function() {
+     var uE = XE(3453),
+       OE = XE.n(uE),
+       pE = XE(3414),
+       lE = XE(42844),
+       UE = XE(939),
+       DE = XE(9704),
+       qE = XE(42851);
+     const CE = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L25-L68` → after: `L184-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L184-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L184-L278) · [Before (L25-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L25-L68)

```diff
-       const {
-         isTouchScreen: Pe,
-         clientEscMenuOptions: Ne,
-         scriptedCameraFacing: ye,
-         crosshairShownOverride: ue,
-         crosshairGameView: Xe
-       } = (0, te.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), de = (0, le.j)("gunshotOrigin"), Ve = (0, Me.useRef)(null), Fe = (0, Me.useRef)(!1), [Se, Ze] = (0, Me.useState)(He);
-       (0, qe.i)("cameraZoomSet", Ze), (0, Me.useEffect)((() => {
-         Ze(He())
-       }), []);
-       const Ke = (0, Ye.m)("heldItemAim"),
-         ze = (0, Le.l)(),
-         We = (0, le.j)("_spectatorHud"),
-         De = null !== (ee = null === We || void 0 === We ? void 0 : We.watchingId) && void 0 !== ee ? ee : null,
-         Je = !0 === (null === We || void 0 === We ? void 0 : We.close),
-         ve = null === We || void 0 === We ? void 0 : We.viewedCrosshair,
- ... (28 more removed lines; see GitHub link above)
+       if (EE.byteLength < 4) throw new Error("The file is too short to be a schematic.");
+       const uE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength).getUint32(0, !0);
+       if (uE > eE) throw new Error("The file isn't a schematic this version of Bloxd can read.");
+       const OE = (uE >= ME ? LE : cE).decode(pE.qI.from(EE.subarray(4)), 0).value;
+       if (!OE) throw new Error("The file isn't a schematic.");
+       if (0 === OE.chunkData.length) throw new Error("The schematic has no blocks in it.");
+       const UE = null !== (XE = OE.pasteOffset) && void 0 !== XE ? XE : {
+           x: 0,
+           y: 0,
+           z: 0
+         },
+         DE = [UE.x, UE.y, UE.z].map((EE => Math.floor(EE / oE))),
+         qE = OE.chunkData.map((EE => ({
+           x: EE.x + DE[0],
+           y: EE.y + DE[1],
+           z: EE.z + DE[2],
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L70-L90` → after: `L280-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L280-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L280-L310) · [Before (L70-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L70-L90)

```diff
-       const ge = (0, xe.g)(Pe, Ne.touchActionButtons),
-         Ge = (0, se.e)(Xe, ue);
-       if (null !== Ae) {
-         if (!1 === Ge) return null
-       } else {
-         if (!(null !== Ge && void 0 !== Ge ? Ge : (0, se.j)(Ke, Se > 1, ge, de))) return null;
-         if ("movement" === ye || "cursor" === ye) return null
-       }
-       return (0, he.jsxs)(he.Fragment, {
-         children: [ne && (0, he.jsx)(ke, {
-           custom: Ue.forGuns && "shapes" === Ue.style ? Ue : null,
-           touch: Pe,
-           watched: null !== Ae
-         }), !ne && (0, he.jsx)(Re.c, {
-           settings: Ue,
-           touch: Pe,
- ... (5 more removed lines; see GitHub link above)
+       const pE = XE - mE + 1,
+         lE = OE - uE + 1,
+         UE = Math.max(1, Math.ceil(pE / PE), Math.ceil(lE / PE)),
+         DE = Math.ceil(pE / UE),
+         qE = Math.ceil(lE / UE),
+         CE = document.createElement("canvas");
+       CE.width = DE, CE.height = qE;
+       const IE = CE.getContext("2d");
+       if (!IE) throw new Error("Couldn't draw the schematic from above.");
+       const cE = IE.createImageData(DE, qE),
+         LE = new Int32Array(DE * qE).fill(JE);
+       for (const {
+           chunkX: ME,
+           chunkZ: eE,
+           heights: AE,
+           colours: PE
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L93-L295` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L313-L318) · [Before (L93-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L93-L295)

```diff
-       return ye.gameBridge.lookup("cameraZoom", null)
-     }
-     const Xe = [{
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }],
-       de = {
-         current: null
-       },
-       Ve = {
-         current: null
- ... (187 more removed lines; see GitHub link above)
+       return new Promise((EE => {
+         setTimeout(EE, 0)
+       }))
+     }
+   },
+   42851: (EE, mE, XE) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L299-L308` → after: `L322-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L322-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L322-L333) · [Before (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L299-L308)

```diff
-     var Me = Ne(3377);
- 
-     function qe(ee) {
-       return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
-     }
-   },
-   38478: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       soundManager: () => ke,
-       soundVolumes: () => Ke
+     var uE = XE(42857);
+     async function OE() {
+       const {
+         averageColors: EE
+       } = await XE.e(9).then((() => XE(39106)));
+       return new uE.b(EE)
+     }
+   },
+   42857: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
+       f: () => lE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L310-L338` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L335) · [Before (L310-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L310-L338)

```diff
-     var Me = Ne(13351),
-       qe = Ne(923),
-       ye = Ne(7918),
-       Ye = Ne(13347),
-       te = Ne(38486),
-       le = Ne(38541),
-       se = Ne(38488),
-       Qe = Ne(468),
-       xe = Ne.n(Qe),
-       Re = Ne(3377),
-       Le = Ne(38536),
-       me = Ne(29),
-       he = Ne(23),
-       ue = Ne(38493),
-       He = Ne(38495),
-       Xe = Ne(38500),
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(9704);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L340-L352` → after: `L337-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L337-L341) · [Before (L340-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L340-L352)

```diff
-       stop: () => ze,
-       fade: () => ze,
-       rate: () => ze,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ze,
-       setPannerAttr: () => ze,
-       setPosition: () => ze,
-       setMuffle: () => ze
-     };
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       pE = [150, 150, 150],
+       lE = -2147483648;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L354-L426` → after: `L343-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L343-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L343-L358) · [Before (L354-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L354-L426)

```diff
-       constructor(ee, Pe) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
-           src: [...(0, Me.q)(ee).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
-       }
-       play() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Pe = this._howl.play(Ye.d);
-         ee && this._howl.loop(!0, Pe);
-         let Ne = 1;
-         (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
-         const Me = {
-           stop: () => {
- ... (57 more removed lines; see GitHub link above)
+       constructor(EE) {
+         this.averages = EE, this.byId = new Map
+       }
+       get(EE) {
+         var mE, XE, lE, UE, DE;
+         const qE = this.byId.get(EE);
+         if (void 0 !== qE) return qE;
+         const CE = null !== (mE = null === (XE = uE.f[EE]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : "",
+           IE = CE.split("|")[0],
+           cE = null !== (lE = this.averages[CE]) && void 0 !== lE ? lE : this.averages[IE],
+           LE = null !== (UE = null !== (DE = null === cE || void 0 === cE ? void 0 : cE[0]) && void 0 !== DE ? DE : OE[IE]) && void 0 !== UE ? UE : 0 === (null === cE || void 0 === cE ? void 0 : cE.length) ? null : pE;
+         return this.byId.set(EE, LE), LE
+       }
+       getDrawnIds() {
+         const EE = new Uint8Array(65536);
+         for (let mE = 1; mE < 65536; mE++) void 0 !== uE.f[mE] && null !== this.get(mE) && (EE[mE] = 1);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L429-L577` → after: `L361-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L361-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L361-L371) · [Before (L429-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L429-L577)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, Ye.i)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(ee) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
-       }
-       _setPannerAttr(ee) {
-         let {
- ... (133 more removed lines; see GitHub link above)
+       drawPixel(EE, mE, XE, uE, OE, pE) {
+         const UE = function(EE, mE, XE) {
+             const uE = EE - mE + (EE - XE);
+             return Math.max(.65, Math.min(1.2, .97 + .055 * uE))
+           }(uE, OE === lE ? uE : OE, pE === lE ? uE : pE),
+           DE = this.get(XE);
+         EE[mE] = DE[0] * UE, EE[mE + 1] = DE[1] * UE, EE[mE + 2] = DE[2] * UE, EE[mE + 3] = 255
+       }
+     }
+   },
+   9813: (EE, mE, XE) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L579-L607` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L373-L374) · [Before (L579-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L579-L607)

```diff
-       c: () => Me
-     })
-   },
-   42311: (ee, Pe, Ne) => {
-     function Me(ee) {
-       return ee.includes("Leaf Bed")
-     }
- 
-     function qe(ee) {
-       return / Bed(?: Head)?(?:\||$)/.test(ee) && !Me(ee)
-     }
- 
-     function ye(ee) {
-       return ee.includes(" Strongbed")
-     }
- 
- ... (13 more removed lines; see GitHub link above)
+       d: () => OE,
+       g: () => pE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L609-L678` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/169.js#L376-L378) · [Before (L609-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/169.js#L609-L678)

```diff
-     var Me = Ne(42311),
-       qe = Ne(9736);
-     let ye = null;
- 
-     function Ye() {
-       if (null !== ye) return ye;
-       const ee = [],
-         Pe = [],
-         Ne = [],
-         Ye = [];
-       for (const ye of Object.keys(qe.j))(0, Me.f)(ye) ? ee.push(ye) : (0, Me.h)(ye) && Pe.push(ye), (0, Me.g)(ye) && Ne.push(ye), (ye.includes(" Bed Head") || ye.includes(" Strongbed Head")) && Ye.push(ye);
-       return ye = {
-         leafBeds: ee,
-         woolBeds: Pe,
-         strongBeds: Ne,
-         beds: [...ee, ...Pe, ...Ne],
- ... (54 more removed lines; see GitHub link above)
+     var uE = XE(9741);
+     const OE = "Air",
+       pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L161` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L161)

```diff
-   42301: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Fe,
-       g: () => Ve
-     });
-     var Me = Ne(3993),
-       qe = Ne(1966),
-       ye = Ne(64),
-       Ye = Ne(9560),
-       te = Ne(3963),
-       le = Ne(1663),
-       se = Ne(2640),
-       Qe = Ne(2610),
-       xe = Ne(1974),
-       Re = Ne(1535),
-       Le = Ne(42305),
- ... (142 more removed lines; see GitHub link above)
+   42588: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L163-L919` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L11) · [Before (L163-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L163-L919)

```diff
-       startWasmPadGameplay: () => CP
-     });
-     var Me = Ne(12857);
-     var qe = Ne(29),
-       ye = Ne(12781),
-       Ye = Ne(12792),
-       te = Ne(12141),
-       le = Ne(12174),
-       se = Ne(12157),
-       Qe = Ne(12110);
-     class xe {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(ee, Pe, Ne) {
-         const Me = (0, Qe.h)(ee, Pe.lookDeadzone);
- ... (741 more removed lines; see GitHub link above)
+       getBlockFaces: () => cE,
+       getBlockTextureUrl: () => LE,
+       getIngameIconUrl: () => AE,
+       getItemIconUrl: () => eE,
+       getItemTextureUrl: () => ME,
+       getParticleTextureUrl: () => PE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L924-L928` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L22-L24) · [Before (L924-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L924-L928)

```diff
-       Me = ee
-     }
- 
-     function ye(ee) {
-       Me === ee && (Me = null)
+       UE.has(EE) || (UE.add(EE), DE.add(EE), qE ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${DE.size} names`, [...DE]), DE.clear(), qE = null
+       }), 1e3))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L998-L1005` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L28-L31) · [Before (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L998-L1005)

```diff
-       return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Pe(ee))) : ee : Array.from(ee, (ee => Pe(ee)))
-     }
- 
-     function Ye(ee) {
-       if ("string" !== typeof ee) return ee;
-       for (let Pe = 0; Pe < ee.length; Pe++) {
-         const Ne = ee.charCodeAt(Pe);
-         if (Ne >= 55296 && Ne <= 57343) return le.decode(te.encode(ee))
+       try {
+         return (0, pE.getDefaultTexture)(EE, mE).url
+       } catch {
+         return CE(EE), null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1105-L1115` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L36-L43) · [Before (L1105-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1105-L1115)

```diff
-       return Re(ee)
-     }
- 
-     function ve(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.TQ)];
-       var Pe
-     }
- 
-     function pe(ee) {
-       return (Qe ??= (0, Me.g)().map((ee => ee.name)), Qe).map((Pe => {
-         return "string" === typeof(Ne = ee[Pe]) ? Ye(Ne) : ye(Ne, se);
+       var mE, XE;
+       const pE = OE.f[EE];
+       if (!pE || pE.itemTexture || !pE.textureInfo) return null;
+       const {
+         textureInfo: UE,
+         texturePerSide: DE
+       } = pE, qE = EE => {
+         return "string" === typeof(mE = DE && Array.isArray(UE) ? UE[DE[EE]] : UE) ? IE(mE, lE.f.BLOCK) : mE && "object" === typeof mE && "animTextures" in mE ? IE((0, uE.f)(mE), lE.f.BLOCK) : null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1117-L1121` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L45-L50) · [Before (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1117-L1121)

```diff
-       }))
-     }
- 
-     function Ae(ee) {
-       return Ye(ee)
+       }, CE = qE(2);
+       return CE ? {
+         top: CE,
+         left: null !== (mE = qE(4)) && void 0 !== mE ? mE : CE,
+         right: null !== (XE = qE(0)) && void 0 !== XE ? XE : CE
+       } : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1125-L1126` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L54) · [Before (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1125-L1126)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xl), Ye(Pe.Rl)];
-       var Pe
+       return IE(EE.replace(/\.png$/, ""), lE.f.BLOCK)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1130-L1141` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L58-L60) · [Before (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1130-L1141)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.pQ), Pe.accepted, Pe.AQ];
-       var Pe
-     }
- 
-     function we(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Qx, Pe.Rx, Pe.Lx];
-       var Pe
-     }
-   },
-   42311: (ee, Pe, Ne) => {
-     function Me(ee) {
-       return ee.includes("Leaf Bed")
+       var mE;
+       const XE = OE.f[EE];
+       return IE(null !== (mE = null === XE || void 0 === XE ? void 0 : XE.itemTexture) && void 0 !== mE ? mE : "string" === typeof(null === XE || void 0 === XE ? void 0 : XE.textureInfo) ? XE.textureInfo : EE, lE.f.ITEM)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1145` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L64-L65) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1145)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(ee) && !Me(ee)
+       var mE, XE;
+       return OE.f[EE] ? null !== (mE = null === (XE = cE(EE)) || void 0 === XE ? void 0 : XE.top) && void 0 !== mE ? mE : ME(EE) : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1149` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L69) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1149)

```diff
-       return ee.includes(" Strongbed")
+       return IE(EE, lE.f.ICON)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1153` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L73-L80) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1153)

```diff
-       return Me(ee) || qe(ee) || ye(ee)
+       try {
+         return Object(function() {
+           var EE = new Error("Cannot find module 'undefined'");
+           throw EE.code = "MODULE_NOT_FOUND", EE
+         }())
+       } catch {
+         return CE(EE), null
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1162` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L83) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1162)

```diff
-   42305: (ee, Pe, Ne) => {
+   9835: (EE, mE, XE) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1186-L1193` → after: `L88-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L88-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L88-L187) · [Before (L1186-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1186-L1193)

```diff
-       get leafBeds() {
-         return Ye().leafBeds
-       },
-       get woolBeds() {
-         return Ye().woolBeds
-       },
-       get strongBeds() {
-         return Ye().strongBeds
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
+ ... (84 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1195-L1196` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L189-L204) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1195-L1196)

```diff
-       get beds() {
-         return Ye().beds
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+         }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1198-L1199` → after: `L206-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L206-L215) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1198-L1199)

```diff
-       get bedHeads() {
-         return Ye().bedHeads
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1201` → after: `L217-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L217-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/170.js#L217-L244) · [Before (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/170.js#L1201)

```diff
-       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+         name: "Quarryman's Cleaver",
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   10365: (ee, Pe, Ne) => {
+   9924: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L9-L87` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L12) · [Before (L9-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L87)

```diff
-     var Me = Ne(99);
-     const qe = "AW-16469618203",
-       ye = !(0, Me.isMobileApp)();
- 
-     function Ye() {
-       ye && window.gtag("config", qe)
-     }
- 
-     function te() {
-       ye && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${qe}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   41778: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
- ... (63 more removed lines; see GitHub link above)
+     var uE = XE(4976),
+       OE = XE(4016),
+       pE = XE(5193),
+       lE = XE(1412);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L90-L95` → after: `L15-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L15-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L15-L43) · [Before (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L90-L95)

```diff
-       var Pe;
-       return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Pe ? Pe : "")
-     }
- 
-     function ye() {
-       return qe(navigator.connection)
+       let {
+         item: mE
+       } = EE;
+       if ("giftVoucher" === mE.kind) {
+         const EE = (0, uE.c)(mE.pack);
+         return null === EE ? null : (0, lE.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: EE,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const XE = function(EE) {
+         switch (EE.kind) {
+           case "xpBoost":
+             return {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L98-L101` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L46-L66) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L98-L101)

```diff
-     function Ye(ee) {
-       return function(ee, Pe, Ne) {
-         return void 0 !== ee && qe(ee) && "cellular" !== ee.type && (Ne || void 0 !== Pe && Pe > 0 && Pe <= Me)
-       }(navigator.connection, navigator.hardwareConcurrency, ee)
+     function DE(EE, mE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: mE("metaInventory:xpBoostTitle", {
+               multiplier: EE.multiplier
+             }), detail: mE("metaInventory:xpBoostDetail", {
+               minutes: EE.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L104` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L69) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L104)

```diff
-   41750: (ee, Pe, Ne) => {
+   9896: (EE, mE, XE) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L106-L111` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L71) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L106-L111)

```diff
-       loadCharacterCustomisationUI: () => nP,
-       loadCharacterPreview: () => UP,
-       loadGameAheadOfCode: () => AP,
-       matchmakeAndPlay: () => oP,
-       matchmakeForAhead: () => YP,
-       setUpGame: () => wP
+       default: () => fE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L113-L180` → after: `L73-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L73-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L73-L94) · [Before (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L113-L180)

```diff
-     var Me = Ne(1583),
-       qe = Ne(742),
-       ye = Ne(23),
-       Ye = Ne(7310),
-       te = Ne(38466),
-       le = Ne(1014),
-       se = Ne(2194),
-       Qe = Ne(5800),
-       xe = Ne(5818),
-       Re = Ne(5762),
-       Le = Ne(5829),
-       me = Ne(5839);
-     var he = Ne(99),
-       ue = Ne(37),
-       He = Ne(5822);
-     const Xe = "shaderPackListingCheckedAt",
- ... (52 more removed lines; see GitHub link above)
+     XE(9902);
+     var uE = XE(86),
+       OE = XE(780),
+       pE = XE(7593),
+       lE = XE(1530),
+       UE = XE(2219),
+       DE = XE(1897),
+       qE = XE(2001),
+       CE = XE(2050),
+       IE = XE(1991),
+       cE = XE(9908),
+       LE = XE(1441),
+       ME = XE(6682),
+       eE = XE(1595),
+       AE = XE(2210),
+       PE = XE(1850),
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L182-L193` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L96-L99) · [Before (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L182-L193)

```diff
-     function ae(ee, Pe) {
-       if (!ee.isError() || Pe.direct || Pe.review) return null;
-       const {
-         code: Ne,
-         debugResult: Me
-       } = ee.asError(), {
-         fN: ye,
-         gameRefused: Ye,
-         rematch: te,
-         gameServerUnreachable: le,
-         joinFailure: se,
-         error: Qe
+     function hE(EE) {
+       let {
+         item: mE,
+         close: XE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L226` → after: `L101-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L101-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L101-L115) · [Before (L195-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L195-L226)

```diff
-       return !0 === ye || !0 === Ye || !0 === te ? null : Ne === qe.m.REQUEST_TO_MATCHMAKING ? (0, ie.h)(Qe) && !Pe.updateRejoin && !0 !== Me.serverWaitEnded ? "matchmake" : null : Ne !== qe.m.CONNECT_TO_GAME_SERVER || void 0 === se ? null : "refused" === se.at ? se.code === Be.c … [truncated]
-     }
-     const be = {
-       readFlag: () => (0, Ie.m)(Ce.c, {
-         timeoutMs: 2e3,
-         maxAgeMs: 3e4
-       }),
-       pageHidden: () => "hidden" === document.visibilityState,
-       route: we.e,
-       reportFailure: fe.i,
-       reportOutcome: We.q,
-       now: () => performance.now()
-     };
-     async function eP(ee, Pe, Ne) {
-       var Me;
-       let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : be;
- ... (16 more removed lines; see GitHub link above)
+       const {
+         t: OE
+       } = (0, lE.F)(), {
+         userContext: pE
+       } = (0, LE.d)(), {
+         friends: qE
+       } = (0, AE.n)(), CE = (0, uE.useMemo)((() => (0, AE.g)(qE).slice(0, 5)), [qE]), [cE, ME] = (0, uE.useState)(""), [PE, hE] = (0, uE.useState)(null), [jE, zE] = (0, uE.useState)(null), QE = (0, uE.useRef)(null), SE = async EE => {
+         const uE = EE.trim();
+         if ("" === uE || null !== PE) return;
+         hE(uE), zE(null);
+         const lE = await (0, bE.i)(pE, mE.id, uE);
+         if (hE(null), "gifted" === lE) return UE.g.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: uE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L228-L247` → after: `L117-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L117-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L117-L181) · [Before (L228-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L228-L247)

```diff
-           return !0 === ye && !Ne.pageHidden() && qe.takeAutoRetry()
-         }(Ye, Ne, qe, te)) return ye;
-       console.log(`Joining again after a ${Ye} failure`);
-       const le = await ee(!0);
-       return Ne.aborted ? le.isError() ? ye : le : le.isError() && !(0, fe.e)(le.asError().debugResult) ? le : (qe.reportOutcome(le.isError() ? Oe[Ye].failed : Oe[Ye].ok, qe.now() - te), le.isError() && function(ee, Pe) {
-         return null !== ae(ee, {
-           ...Pe,
-           updateRejoin: !1
-         }) || !0 === ee.asError().debugResult.rematch
-       }(le, Pe) ? ye : le)
-     }
- 
-     function PP(ee) {
-       null !== ee && we.e.afterAliasJoinLeft(performance.now() - ee)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+         }), void XE();
+         zE(OE(`metaInventory:giftError_${lE}`))
+       };
+       return (0, HE.jsxs)("div", {
+         className: "PromptGenericPopup MetaInventoryGiftPopup",
+         children: [(0, HE.jsxs)("div", {
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, HE.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, HE.jsx)(yE.b, {
+               item: mE
+             })
+           }), (0, HE.jsxs)("div", {
+             children: [(0, HE.jsx)("div", {
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: OE("metaInventory:giftTitle", {
+ ... (49 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L251-L257` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L186-L194) · [Before (L251-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L251-L257)

```diff
-     function MP(ee, Pe, Ne, Me, qe) {
-       const ye = qP(ee);
-       !(0, Ve.B)(ye) && (0, oe.j)() && Ae.c.getLobbyKnownPlayers(Ne, Pe, ye).then((ee => {
-         !0 !== (null === Me || void 0 === Me ? void 0 : Me.aborted) && (0, oe.k)(ee.knownPlayers, qe)
-       })).catch((ee => {
-         console.warn("Couldn't read the lobby's friends and network players", ee), !0 !== (null === Me || void 0 === Me ? void 0 : Me.aborted) && (0, oe.k)([], qe)
-       }))
+     function zE(EE, mE, XE) {
+       if (null === EE.expiresAt) return mE("metaInventory:noExpiry");
+       if (EE.expiresAt <= XE) return mE("metaInventory:expired");
+       const uE = (0, jE.e)(Math.ceil((EE.expiresAt - XE) / 6e4));
+       return "blockPass" === EE.source ? mE("metaInventory:expiresWithSeason", {
+         time: uE
+       }) : mE("metaInventory:expiresIn", {
+         time: uE
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L261-L305` → after: `L199-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L199-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L199-L223) · [Before (L261-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L261-L305)

```diff
-       return ee instanceof Fe.h ? ee.getLobbyName() : ee
-     }
-     setTimeout((() => {
-       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
-     }), 3e3);
-     const yP = 1e4;
- 
-     function YP(ee, Pe, Ne, ye) {
-       let Ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         te = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ye,
-         le = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         se = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, ke.m)();
-       const Qe = performance.now();
-       return (0, Ge.d)(async function(ee, Pe, Ne, ye) {
-         let Ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (29 more removed lines; see GitHub link above)
+       let {
+         item: mE,
+         busy: XE,
+         onAct: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, lE.F)(), pE = () => {
+         uE(mE)
+       };
+       switch (mE.kind) {
+         case "xpBoost":
+           return (0, HE.jsx)(IE.o, {
+             className: "MetaInventoryItemAction",
+             disabled: XE,
+             onClick: pE,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L349-L360` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L227) · [Before (L349-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L349-L360)

```diff
- 
-     function jP() {
-       return new Promise((ee => {
-         (0, uP.m)(ee)
-       }))
-     }
- 
-     function KP() {
-       (0, Ye.e)() || (0, FP.loadWasmPlayAhead)().catch((ee => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ee)
-       }))
-     }
+     const iE = new Set;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L363-L365` → after: `L230-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L230-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L230-L286) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L363-L365)

```diff
-       SP || (0, dP.d)({
-         step: "skip",
-         reason: ee
+       let {
+         stack: mE,
+         busy: XE,
+         newIds: OE,
+         onAct: pE
+       } = EE;
+       const {
+         t: UE
+       } = (0, lE.F)(), [DE, qE] = (0, uE.useState)(!1), [CE] = mE.items, cE = mE.items.some((EE => OE.has(EE.id))), {
+         title: LE,
+         detail: ME
+       } = (0, yE.e)(CE, UE), eE = () => {
+         qE((EE => !EE))
+       };
+       return (0, HE.jsxs)("div", {
+         className: "MetaInventoryItem",
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L369-L397` → after: `L290-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L290-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L290-L303) · [Before (L369-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L369-L397)

```diff
-     function WP() {
-       (0, Ye.e)() ? zP("join_first"): (0, FP.importClientLoad)().then((async ee => {
-         if ((0, Ye.e)()) return void zP("join_first");
-         SP = !0, (0, VP.p)("prefetch");
-         const Pe = ee.startLoadAheadOfJoin(ZP());
-         (0, XP.d)((() => {
-           (0, Ye.e)() || ee.probeWebgl2AheadOfJoin()
-         })), await Pe, (0, XP.d)(KP)
-       }), (ee => {
-         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ee), zP("chunk_failed")
-       }))
-     }
-     var kP = Ne(2187),
-       DP = Ne(1258),
-       JP = Ne(1464);
- 
- ... (13 more removed lines; see GitHub link above)
+     function RE(EE) {
+       let {
+         boost: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, lE.F)();
+       return (0, HE.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: XE("metaInventory:running", {
+           multiplier: mE.multiplier,
+           minutes: Math.max(1, Math.ceil(mE.endsInMs / 6e4))
+         })
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L400-L401` → after: `L306-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L306-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L306-L329) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L400-L401)

```diff
-     function nP() {
-       return Promise.all([Ne.e(270), Ne.e(298)]).then((() => Ne(55007)))
+     function BE(EE) {
+       let {
+         title: mE,
+         stacks: XE,
+         busy: uE,
+         newIds: OE,
+         onAct: pE,
+         note: lE
+       } = EE;
+       return 0 === XE.length ? null : (0, HE.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, HE.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [mE, lE]
+         }), (0, HE.jsx)("div", {
+           className: "MetaInventoryGrid",
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L405-L432` → after: `L333-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L333-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L333-L343) · [Before (L405-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L405-L432)

```diff
-       return Ne.e(270).then((() => Ne(55012)))
-     }
-     async function wP() {
-       return await async function() {
-         if ((0, uP.e)()) {
-           if ((0, te.d)()) try {
-             await (0, uP.l)("wasm loads ahead");
-             const ee = await (0, FP.importClientLoad)();
-             SP = !0, (0, VP.p)("prefetch"), await Promise.race([ee.startLoadAheadOfJoin(ZP()), jP()]), await (0, uP.l)("wasm previews");
-             const {
-               pagePreviews: Pe
-             } = await Promise.all([Ne.e(219), Ne.e(110), Ne.e(125), Ne.e(296), Ne.e(315), Ne.e(200), Ne.e(295), Ne.e(132), Ne.e(294), Ne.e(116), Ne.e(61), Ne.e(199), Ne.e(354), Ne.e(353), Ne.e(87)]).then((() => Ne(55020)));
-             Pe().prefetch((0, uP.e)() ? uP.l : void 0)
-           } catch (ee) {
-             console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ee)
-           }
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: EE
+       } = (0, lE.F)(), mE = (0, CE.useNavigatePreserveSearch)(), {
+         userContext: XE,
+         isUserContextUpdating: eE
+       } = (0, LE.d)(), AE = (0, bE.I)(XE), oE = (0, bE.s)(), [JE, TE] = (0, uE.useState)(!1), yE = (0, cE.b)(), jE = (0, bE.F)();
+       (0, uE.useEffect)((() => {
+         jE && mE((0, OE.i)({
+           name: XE.getPlayerName()
+         }), {
+           replace: !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L434-L543` → after: `L345-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L345-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L345-L361) · [Before (L434-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L434-L543)

```diff
-       }(ee, mP)
-     }))), (0, te.d)() ? (0, VP.g)((() => {
-       (0, se.e)(WP)
-     })) : zP("save_data");
-     const EP = ye.d.get("router");
-     null === EP ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ee(Pe) {
-         if ((0, DP.h)(Pe.state.location.pathname)) return vP(), void(0, FP.loadWasmPlay)().catch((() => {}));
-         const Ne = Pe.subscribe((Me => {
-           (0, DP.h)(Me.location.pathname) && (Ne(), vP(), (0, kP.f)().then((() => {
-             ee(Pe)
-           })))
-         }))
-       }(EP),
-       function() {
-         const {
-           canUseShaderPacks: ee
- ... (94 more removed lines; see GitHub link above)
+       }), [jE, mE, XE]);
+       const [zE, SE] = (0, uE.useState)(null);
+       (0, uE.useEffect)((() => {
+         SE(null)
+       }), [XE]), (0, uE.useEffect)((() => {
+         if (null === AE || null !== zE) return;
+         const EE = AE.items.filter((EE => EE.isNew));
+         SE(EE.length < AE.items.length ? new Set(EE.map((EE => EE.id))) : iE), (0, bE.o)(XE, !0)
+       }), [AE, zE, XE]);
+       const sE = async EE => {
+         if ("giftVoucher" !== EE.kind) {
+           if (TE(!0), "xpBoost" === EE.kind) {
+             const mE = await (0, bE.B)(XE, EE.id);
+             UE.g.showMessage("used" === mE ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L545-L572` → after: `L363-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L363-L371) · [Before (L545-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L545-L572)

```diff
-               return qe
-             }(((ee, Pe) => ue(!1, !0, ee, Pe)), le, he);
-             return ee.isError() || (Le = ee.getValue(), me = performance.now()), ee
-           }, Xe = !(0, Ve.B)(Ye), de = Pe => ee({
-             place: Le,
-             userContext: te,
-             direct: Xe,
-             matchedAt: me,
-             rematch: He
-           }, Pe), Ze = () => (0, Se.i)(new URL(Le.endpoint).hostname), je = Ze() ? performance.now() : null, ke = Xe ? {
-             result: await de(le),
-             blockedAt: null,
-             failureChecked: !1
-           } : await async function(ee, Pe, Ne) {
-             const Me = new ze.b(Ne),
-               qe = new AbortController;
- ... (12 more removed lines; see GitHub link above)
+             } : {
+               translationKey: `metaInventory:useError_${mE}`
+             })
+           } else {
+             const mE = await (0, bE.e)(XE, EE.id);
+             UE.g.showMessage("claimed" === mE ? {
+               translationKey: `metaInventory:goldClaimed_${EE.currency}`,
+               params: {
+                 amount: String(EE.amount)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L574-L604` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L373-L375) · [Before (L574-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L574-L604)

```diff
-             } finally {
-               qe.abort(), Me.unfollow()
-             }
-           }(Le.endpoint, de, le);
-           let Ae = null !== je && void 0 !== je ? je : ke.blockedAt,
-             ne = ke.result;
-           const Ue = () => null === Ae ? null : performance.now() - Ae,
-             Ge = ne.isError() && !0 === ne.asError().debugResult.rematch,
-             Be = Ge && !Qe;
-           let Ce = null;
-           if (!ne.isError() || Xe || le.aborted || Ge || null !== ke.blockedAt || ke.failureChecked || (Ce = await we.e.afterJoinFailed(Le.endpoint, ne.asError().debugResult, Ue())), ne.isError() && !Xe && ("reroute" === Ce || !le.aborted && (Be || null !== ke.blockedAt))) {
-             if (Ge || (Ae ??= performance.now(), Ke.l.Dx("gameServerRouteSwitched")), le.aborted) return PP(Ae), NP();
-             console.log("Matchmaking again"), xe.matchmadeAgain = !0;
-             const ee = await He();
-             if (ee.isError()) return ee.asError().forward();
-             if (le.aborted) return PP(Ae), NP();
- ... (15 more removed lines; see GitHub link above)
+             } : {
+               translationKey: `metaInventory:claimError_${mE}`
+             })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L606-L615` → after: `L377-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L377-L388) · [Before (L606-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L606-L615)

```diff
-           return ne.isError() ? (!0 === ne.asError().debugResult.fN && le.aborted && PP(Ae), ne.asError().forward()) : (we.e.afterJoined(Le.endpoint), Ke.l.Dx("joinedGame", {
-             gameNameWithVariation: Le.gameNameWithVariation,
-             lobbyName: Le.lobbyName
-           }), (0, ve.fb)(), (0, Te.e)(), Me.e.value({
-             gameNameWithVariation: Le.gameNameWithVariation,
-             lobbyName: Le.lobbyName
-           }))
-         }
-       }(ee);
-       return function() {
+           TE(!1)
+         } else ! function(EE) {
+           PE.NotificationProvider.showCustomPopup({
+             body: mE => (0, HE.jsx)(hE, {
+               item: EE,
+               close: mE
+             })
+           })
+         }(EE)
+       }, fE = EE => {
+         sE(EE)
+       }, KE = null === AE ? [] : (0, QE.d)(AE.items), gE = function() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L617-L665` → after: `L390-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L390-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L390-L466) · [Before (L617-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L617-L665)

```diff
-         const [qe, , ye, , Ye, te] = Ne, le = {
-           loadStartMarked: !1,
-           matchmadeAgain: !1,
-           serverWait: new re.e(Ye, (ee => {
-             Ke.l.Dx("waitingForServer", ee)
-           }))
-         };
-         return eP((ee => Pe({
-           retrying: ee,
-           state: le
-         }, ...Ne)), {
-           direct: !(0, Ve.B)(ye),
-           quickPlay: (0, Ve.B)(qe),
-           updateRejoin: te,
-           review: (0, pe.i)(),
-           matchmadeAgain: () => le.matchmadeAgain
- ... (33 more removed lines; see GitHub link above)
+         return KE.filter((EE => mE.includes(EE.items[0].kind)))
+       }, WE = null === AE && (!oE || eE), xE = null !== zE && void 0 !== zE ? zE : iE;
+       return (0, HE.jsxs)("div", {
+         className: "MetaInventoryPage",
+         children: [(0, HE.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, HE.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${pE})`
+             }
+           })
+         }), (0, HE.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, HE.jsx)(IE.d, {
+             onClick: yE,
+ ... (61 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L668-L685` → after: `L469-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L469-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L469-L477) · [Before (L668-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L668-L685)

```diff
-   9597: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Qe,
-       e: () => Le
-     });
-     var Me = Ne(9608),
-       qe = Ne(37),
-       ye = Ne(846),
-       Ye = Ne(1565),
-       te = Ne(2527),
-       le = Ne(9605),
-       se = Ne(2459);
-     const Qe = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
-       xe = "gameServerRoute";
-     async function Re(ee) {
-       if (!ee.ok) {
- ... (2 more removed lines; see GitHub link above)
+   9931: (EE, mE, XE) => {
+     function uE(EE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return `voucher:${EE.pack}`;
+         case "xpBoost":
+           return `boost:${EE.multiplier}:${EE.minutes}`;
+         case "gameGold":
+           return `gold:${EE.currency}:${EE.amount}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L690-L757` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L480-L483) · [Before (L690-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L690-L757)

```diff
-     const Le = new class {
-       constructor(ee) {
-         this.deps = ee, this.autoRetriesLeft = 1, this.aliasFailedAt = null
-       }
-       hostFor(ee) {
-         return (0, Me.k)(ee) && this.holdsAlias() ? (0, Me.f)(ee) : ee
-       }
-       async afterJoinFailed(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const qe = new URL(ee).hostname;
-         return (0, Me.i)(qe) ? await this.afterAliasJoinFailed(qe, Pe, Ne) : void 0 !== Pe.gameServerUnreachable && this.checksJoinsTo(qe) && this.settle(await this.check(qe)) ? "reroute" : null
-       }
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
-       }
- ... (52 more removed lines; see GitHub link above)
+ 
+     function OE(EE) {
+       const mE = new Map;
+       for (const OE of EE) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L759-L824` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L485-L486) · [Before (L759-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L759-L824)

```diff
-         let {
-           gameServerUnreachable: qe,
-           joinFailure: ye
-         } = Pe;
-         return void 0 === ye ? null : "refused" === ye.at ? (this.deps.Tx("game_server_route", "cf_join_refused", ye.code), null) : (this.deps.Tx("game_server_route", `cf_join_failed:${ye.at}`, ye.code), null !== Ne && this.deps.Tx("game_server_route", "cf_failed_since_route", Ne … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
-       }
-       checksJoinsTo(ee) {
-         return (0, Me.k)(ee) && "direct" !== this.heldRoute()
-       }
-       settle(ee) {
-         let {
-           outcome: Pe,
-           cfMs: Ne
- ... (50 more removed lines; see GitHub link above)
+         const EE = uE(OE);
+         mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L826-L844` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L488-L495) · [Before (L826-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L826-L844)

```diff
-       store(ee) {
-         this.deps.storage.setItem(xe, ee)
-       }
-     }({
-       storage: qe.k,
-       probe: async function(ee, Pe) {
-         const Ne = performance.now(),
-           Me = await (0, Ye.r)(ee, {
-             cache: "no-store"
-           }, Pe, (async ee => {
-             const Pe = Math.round(performance.now() - Ne);
-             return {
-               answer: await Re(ee),
-               ms: Pe
-             }
-           }));
- ... (3 more removed lines; see GitHub link above)
+       return [...mE.entries()].map((EE => {
+         let [mE, XE] = EE;
+         return {
+           key: mE,
+           items: [...XE].sort(((EE, mE) => {
+             var XE, uE;
+             return (null !== (XE = EE.expiresAt) && void 0 !== XE ? XE : 1 / 0) - (null !== (uE = mE.expiresAt) && void 0 !== uE ? uE : 1 / 0) || EE.createdAt - mE.createdAt
+           }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L846-L855` → after: `L497-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L497-L500) · [Before (L846-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L846-L855)

```diff
-       },
-       Tx: se.D,
-       enabled: !(0, ye.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: ee => new Promise((Pe => {
-         setTimeout(Pe, ee)
-       })),
-       sleep: te.b,
-       seatLegs: le.e
+       }))
+     }
+     XE.d(mE, {
+       d: () => OE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L858` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L503) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L858)

```diff
-   41760: (ee, Pe, Ne) => {
+   9916: (EE, mE, XE) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L860-L863` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L505) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L860-L863)

```diff
-       e: () => Re,
-       h: () => Qe,
-       j: () => Le,
-       n: () => xe
+       d: () => UE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L865-L875` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L507-L510) · [Before (L865-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L865-L875)

```diff
-     var Me = Ne(459),
-       qe = Ne(1133),
-       ye = Ne(1238),
-       Ye = Ne(37);
-     const te = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       le = "playSessionGameNameWithVariation",
-       se = "wasMatchmakePlayer";
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(2630),
+       lE = XE(1394);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L878-L911` → after: `L513-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L513-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L513-L520) · [Before (L878-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L878-L911)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
-       (0, ye.g)(ee, te)
-     }
- 
-     function xe() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).setItem(se, !0)
-     }
- 
-     function Re() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
-       return (0, ye.b)(ee, te)
-     }
- 
-     function Le(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.n;
-       const Ne = (0, ye.b)(Pe, te),
- ... (18 more removed lines; see GitHub link above)
+       const EE = (0, OE.w)();
+       (0, uE.useEffect)((() => {
+         pE.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), lE.f.close({
+           gameState: "landingPage"
+         })
+       }), [EE.key])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L914` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L523) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L914)

```diff
-   41756: (ee, Pe, Ne) => {
+   9908: (EE, mE, XE) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L916-L917` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L525) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L916-L917)

```diff
-       c: () => je,
-       e: () => Ke
+       b: () => DE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L919-L939` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L527-L531) · [Before (L919-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L919-L939)

```diff
-     var Me = Ne(767),
-       qe = Ne(141),
-       ye = Ne(1035),
-       Ye = Ne(760),
-       te = Ne(3941),
-       le = Ne(459),
-       se = Ne(775),
-       Qe = Ne(2488),
-       xe = Ne(1673),
-       Re = Ne(7013),
-       Le = Ne(99),
-       me = Ne(846),
-       he = Ne(2398),
-       ue = Ne(804),
-       He = Ne(41760),
-       Xe = Ne(37),
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(780),
+       OE = XE(2050),
+       pE = XE(7050),
+       lE = XE(9916),
+       UE = XE(1441);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L942-L948` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L534-L535) · [Before (L942-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L942-L948)

```diff
-       var ee, Pe;
-       return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Pe = navigator.language) && void 0 !== Pe ? Pe : "none"], "en-Gb"]
-     }
- 
-     function Ke(ee, Pe, Ne, Ke, ze) {
-       const We = (0, Me.h)(Pe) ? (0, Me.w)(Pe) : null,
-         ke = ee.isLoggedIn() && void 0 !== (0, qe.e)(ye.q, me.siteUsed) ? (0, Fe.h)() : null,
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const mE = (0, OE.useNavigatePreserveSearch)(),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L950-L1038` → after: `L537-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L537-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L537-L546) · [Before (L950-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L950-L1038)

```diff
-           review: De
-         } = (0, Ze.e)(),
-         Je = {
-           cookies: (0, he.getAllCookiesForGameNameWithVariation)(Pe),
-           isMobile: (0, Le.isMobile)(),
-           isUsingCustomGameTexturePack: null !== We && ze(We),
-           generalCookies: {
-             joinDiscord: !!Xe.k.getItem("DiscordPressed"),
-             newGo: Re.d,
-             ...(0, Ve.f)(ee.getMetricsCookies()),
-             trafficCode: Ke,
-             compliance: Le.compliance
-           },
-           browserInfo: {
-             ua: window.navigator.userAgent,
-             name: (0, Le.getBrowserName)(),
- ... (73 more removed lines; see GitHub link above)
+           userContext: XE
+         } = (0, UE.d)();
+       (0, lE.d)();
+       const DE = () => {
+         const pE = (0, OE.getPreviousLocation)();
+         null !== EE ? mE(pE === EE ? -1 : EE) : null === pE || pE.startsWith("/play") ? mE((0, uE.i)({
+           name: XE.getPlayerName()
+         })) : mE(-1)
+       };
+       return (0, pE.d)(DE), DE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L1050-L1060` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/171.js#L549) · [Before (L1050-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/171.js#L1050-L1060)

```diff
-   41772: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => qe
-     });
-     var Me = Ne(124);
- 
-     function qe(ee) {
-       var Pe, Ne;
-       return null !== (Pe = null === (Ne = (0, Me.r)(ee)) || void 0 === Ne ? void 0 : Ne.defaultListedVariation) && void 0 !== Pe ? Pe : ee
-     }
-   }
+   9902: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   9605: (ee, Pe, Ne) => {
+   9924: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L13` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L25) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L10-L13)

```diff
-     var Me = Ne(1136);
-     class qe extends Error {
-       constructor(ee) {
-         super("The game server didn't answer in time"), this.leg = ee, this.name = "SeatRequestTimedOut"
+     var uE = XE(4976),
+       OE = XE(4016),
+       pE = XE(5193),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       let {
+         item: mE
+       } = EE;
+       if ("giftVoucher" === mE.kind) {
+         const EE = (0, uE.c)(mE.pack);
+         return null === EE ? null : (0, lE.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: EE,
+           alt: "",
+           draggable: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L16-L36` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L45-L50) · [Before (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L16-L36)

```diff
-     const ye = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const ee of this.waiting) ee()
-       }
-       remove() {
-         this.count--
- ... (5 more removed lines; see GitHub link above)
+ 
+     function DE(EE, mE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L38-L57` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L52-L65) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L38-L57)

```diff
-           this.waiting.add(Ne), ee.addEventListener("abort", Ne, {
-             once: !0
-           })
-         }))
-       }
-     };
-     class Ye {
-       constructor(ee) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Me.d(45e3, ee), this.slow = new Me.d(8e3, (() => {
-           this.countedSlow = !0, ye.add()
-         }))
-       }
-       restart() {
-         ye.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
-       }
-       stop() {
- ... (4 more removed lines; see GitHub link above)
+         case "xpBoost":
+           return {
+             title: mE("metaInventory:xpBoostTitle", {
+               multiplier: EE.multiplier
+             }), detail: mE("metaInventory:xpBoostDetail", {
+               minutes: EE.minutes
+             })
+           };
+         case "gameGold":
+           return {
+             title: mE(`metaInventory:goldTitle_${EE.currency}`, {
+               amount: EE.amount
+             }), detail: mE(`metaInventory:goldArrives_${EE.currency}`)
+           }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L59-L60` → after: `L67-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L67-L77) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), ye.answer()
+     }
+   },
+   9931: (EE, mE, XE) => {
+     function uE(EE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return `voucher:${EE.pack}`;
+         case "xpBoost":
+           return `boost:${EE.multiplier}:${EE.minutes}`;
+         case "gameGold":
+           return `gold:${EE.currency}:${EE.amount}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L62-L63` → after: `L79-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L79-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L79-L86) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, ye.remove())
+     }
+ 
+     function OE(EE) {
+       const mE = new Map;
+       for (const OE of EE) {
+         var XE;
+         const EE = uE(OE);
+         mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L67` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L103) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L67)

```diff
-   41098: (ee, Pe, Ne) => {
+   38364: (EE, mE, XE) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L69-L71` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L105) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L69-L71)

```diff
-       b: () => Me,
-       d: () => qe,
-       f: () => ye
+       d: () => LE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L73-L74` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L107-L116) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L73-L74)

```diff
-     const Me = 1024,
-       qe = 1024 * Me;
+     var uE = XE(86),
+       OE = XE(1595),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(38366),
+       DE = XE(1441),
+       qE = XE(1991),
+       CE = XE(2306),
+       IE = XE(1897),
+       cE = XE(1412);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L77` → after: `L119-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L119-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L119-L195) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L77)

```diff
-       return (ee / qe).toFixed(1)
+       var mE;
+       let {
+         onRenamed: XE,
+         passEscape: LE = !1,
+         autoFocus: ME = !1
+       } = EE;
+       const {
+         t: eE
+       } = (0, pE.F)(), {
+         userContext: AE
+       } = (0, DE.d)(), [PE, oE] = (0, uE.useState)(null !== (mE = AE.getPlayerName()) && void 0 !== mE ? mE : ""), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(!1), HE = (0, uE.useRef)(null), hE = (0, uE.useRef)(XE);
+       hE.current = XE;
+       const jE = (0, uE.useRef)(!0);
+ 
+       function zE(EE) {
+         EE !== PE && ((0, OE.l)(EE) ? (EE = (0, OE.p)(EE), TE(eE("homePage:nameCharacters"))) : TE(null), HE.current && (HE.current.value = EE), oE(EE))
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L80` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L198) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L80)

```diff
-   41382: (ee, Pe, Ne) => {
+   38382: (EE, mE, XE) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L82-L87` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L200-L201) · [Before (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L82-L87)

```diff
-       e: () => ye,
-       h: () => le,
-       l: () => te,
-       m: () => Ye,
-       q: () => se,
-       t: () => Qe
+       b: () => IE,
+       e: () => CE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L89-L99` → after: `L203-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L203-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L203-L209) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L89-L99)

```diff
-     var Me = Ne(923);
-     const qe = 32 * Ne(41098).d,
-       ye = 6144,
-       Ye = 4608,
-       te = 512,
-       le = function() {
-         const ee = Re(Me.d.maxChunkHorizAddDistance + 1, Me.d.maxChunkVertAddDistance + 1);
-         let Pe = ee;
-         for (; xe(Pe) < ee;) Pe++;
-         return Pe
-       }();
+     var uE = XE(1530),
+       OE = XE(129),
+       pE = XE(7252),
+       lE = XE(1441),
+       UE = XE(1991),
+       DE = XE(1897),
+       qE = XE(1412);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L102` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L212) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L102)

```diff
-       return Math.floor(qe * ee / ye)
+       return OE.featureFlags.useLogin && (null !== EE.loggedInInfo || EE.isLoggedIn())
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L106-L114` → after: `L216-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L216-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L216-L236) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L106-L114)

```diff
-       const Pe = xe(ee);
-       let Ne = Me.d.maxChunkHorizAddDistance,
-         qe = Me.d.maxChunkVertAddDistance;
-       if (Re(Ne + 1, qe + 1) <= Pe) return null;
-       for (; Re(Ne + 1, qe + 1) > Pe && (Ne > 0 || qe > 0);) Ne > qe ? Ne-- : qe--;
-       return {
-         horizontal: Ne,
-         vertical: qe
-       }
+       let {
+         className: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, uE.F)(), {
+         userContext: OE
+       } = (0, lE.d)();
+       return CE(OE) ? (0, qE.jsxs)(UE.P, {
+         onClick: () => {
+           (0, pE.d)(OE.whamm)
+         },
+         analyticsClick: {
+           id: "auth.sign_out",
+           value: OE.type
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L118` → after: `L269-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L269-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L269-L290) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L118)

```diff
-       return ee - Math.floor(ee / 6)
+       let {
+         status: mE,
+         shownName: XE,
+         onRetry: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, HE.F)();
+       return (0, zE.jsxs)("div", {
+         className: "PlayerProfileCentredMessage PlayerProfileError",
+         children: [(0, zE.jsx)(hE.d, {
+           name: "face-dizzy"
+         }), (0, zE.jsx)("div", {
+           className: "PlayerProfileErrorText",
+           children: "notFound" === mE ? OE("socialBar:playerNotFound", {
+             playerName: XE
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L121-L128` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L296-L297) · [Before (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L121-L128)

```diff
-     function Re(ee, Pe) {
-       const Ne = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Pe >= 2 && ee >= 2.5,
-         Me = Math.max(ee, Pe);
-       let qe = 0;
-       for (let ye = -Me; ye <= Me; ye++)
-         for (let Ye = -Me; Ye <= Me; Ye++)
-           for (let te = -Me; te <= Me; te++) Le(ee, Pe, ye, Ne && 1 === Math.abs(Ye) ? 0 : Ye, te) && qe++;
-       return qe
+     function RE(EE, mE, XE) {
+       return iE.b.setProfileVisibility(EE, mE, XE)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L133` → after: `L306-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L306-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L306-L344) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L133)

```diff
-     function Le(ee, Pe, Ne, Me, qe) {
-       const ye = Ne * Ne + qe * qe;
-       return ee === Pe ? ye + Me * Me <= ee * ee : ee > Pe ? Math.abs(Me) <= Pe && ye + Me * Me <= ee * ee : ye <= ee * ee && ye + Me * Me <= Pe * Pe
+     function NE(EE) {
+       let {
+         player: mE,
+         isEditing: XE,
+         onEdit: uE,
+         onClose: OE,
+         onRenamed: pE
+       } = EE;
+       const {
+         t: lE
+       } = (0, HE.F)();
+       if (XE) return (0, zE.jsxs)("div", {
+         className: "PlayerProfileNameEditor",
+         children: [(0, zE.jsx)(xE.d, {
+           onRenamed: pE,
+           passEscape: !0,
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L135-L152` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L346-L349) · [Before (L135-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L135-L152)

```diff
-   },
-   41396: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => ze,
-       k: () => Se,
-       m: () => de,
-       q: () => je,
-       v: () => Le
-     });
-     var Me = Ne(41098),
-       qe = Ne(41382);
-     const ye = 64 * Me.b,
-       Ye = 40 * Me.d,
-       te = 36 * Me.d,
-       le = 20 * Me.d,
-       se = 2 * Me.d,
- ... (2 more removed lines; see GitHub link above)
+     var FE = XE(1394),
+       wE = XE(4124),
+       GE = XE(38375),
+       vE = XE(2219);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L155` → after: `L352-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L352-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L352-L377) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L155)

```diff
-       return "footprint" !== ee && "gcPressure" !== ee
+       let {
+         previewRef: mE,
+         onClosed: XE
+       } = EE;
+       const {
+         t: OE
+       } = (0, HE.F)(), {
+         userContext: pE
+       } = (0, LE.d)(), lE = (0, FE.i)(), UE = (0, uE.useRef)(null);
+       return (0, uE.useEffect)((() => {
+         var EE;
+         const uE = UE.current;
+         !lE && uE && (UE.current = null, null !== (EE = mE.current) && void 0 !== EE && EE.isReady() && mE.current.setAllCosmetics(pE.getPlayerCosmetics()), uE.whenSaved().then((EE => {
+           "saved" === EE ? XE() : "failed" === EE && vE.g.showMessage({
+             translationKey: "homePage:saveOutfitFailed"
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L159` → after: `L385-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L385-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L385-L514) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L159)

```diff
-       return Re(ee) ? "wasm memory was refused" : "gcPressure" === ee ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       let {
+         mode: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, HE.F)(), [OE, pE] = (0, uE.useState)(!1);
+       return "prominent" === mE ? (0, zE.jsxs)(rE.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "PlayerProfileLogin PlayerProfileLoginProminent",
+         children: [(0, zE.jsxs)("div", {
+           className: "PlayerProfileLoginHeadline",
+           children: [(0, zE.jsx)(hE.d, {
+             name: "triangle-exclamation",
+             className: "PlayerProfileLoginHeadlineIcon"
+ ... (114 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L168-L169` → after: `L518-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L518-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L518-L540) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L168-L169)

```diff
-       const Pe = He + (0, qe.q)(ee) + ee * Xe;
-       return Math.ceil((2 * ue + Pe) / ye) * ye
+       let {
+         icon: mE,
+         label: XE,
+         value: uE,
+         tone: OE
+       } = EE;
+       return (0, zE.jsxs)(rE.e, {
+         level: 3,
+         className: `PlayerProfileStat PlayerProfileStat--${OE}`,
+         children: [(0, zE.jsx)(hE.d, {
+           name: mE,
+           className: "PlayerProfileStatIcon"
+         }), (0, zE.jsxs)("div", {
+           className: "PlayerProfileStatText",
+           children: [(0, zE.jsx)("div", {
+             className: "PlayerProfileStatLabel SmallTextLight",
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L171-L179` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L542) · [Before (L171-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L171-L179)

```diff
-     de(qe.e), Me.d, Me.d, Me.d;
-     const Ve = {
-         targetBytes: Ye,
-         leastBytes: le
-       },
-       Fe = {
-         targetBytes: te,
-         leastBytes: le
-       };
+     var Cm = XE(5145);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L182` → after: `L545-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L545-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L545-L622) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L182)

```diff
-       return ee >= qe.e ? Ve : Fe
+       var mE;
+       let {
+         profile: XE
+       } = EE;
+       const {
+         t: uE,
+         selectedLanguage: OE
+       } = (0, HE.F)();
+       let pE = uE("homePage:profileUnknown");
+       if (XE.lastOnline) {
+         const EE = (0, HE.q)(OE.code, "homePage:profileTimeAgo");
+         pE = uE("homePage:profileTimeAgo", {
+           time: (0, aE.O)(EE, XE.lastOnline, Date.now())
+         })
+       }
+       let lE = uE("homePage:profileUnknown");
+ ... (62 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L184` → after: `L624-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L624-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L624-L629) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L184)

```diff
-     const Ze = 2 * ye;
+     var Mm = XE(38386),
+       em = XE(6944);
+     var Am = XE(5262),
+       Pm = XE(1865),
+       om = XE(7039),
+       Jm = XE(7044);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L187` → after: `L632-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L632-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L632-L644) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L187)

```diff
-       return ee + Pe + Ze > Ne
+       const uE = [];
+       for (let OE = XE - (0, em.q)(XE); OE + em.d > mE; OE -= em.d) {
+         const pE = [];
+         for (let uE = OE; uE < OE + em.d; uE++) pE.push(uE < mE || uE > XE ? null : {
+           day: uE,
+           played: EE.has(uE)
+         });
+         uE.push({
+           start: OE,
+           days: pE
+         })
+       }
+       return uE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L190-L193` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L647-L649) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L190-L193)

```diff
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? ee => {
-         requestIdleCallback(ee)
-       } : null
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L195-L207` → after: `L651-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L651-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L651-L917) · [Before (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L195-L207)

```diff
-     class ze {
-       constructor(ee, Pe, Ne) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ke;
-         this.memory = ee, this.readPeakStoredChunks = Pe, this.onError = Ne, this.clock = Me, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(ee, Pe, Ne) {
-         this.shedding = {
-           shed: ee,
-           Tx: Pe,
-           readDistanceInUse: Ne
+ 
+     function bm(EE) {
+       return EE instanceof HTMLElement && void 0 !== EE.dataset.day ? {
+         element: EE,
+         day: Number(EE.dataset.day)
+       } : null
+     }
+     const Hm = (0, uE.memo)((function(EE) {
+         var mE, XE, OE, pE;
+         let {
+           playDays: lE,
+           hidden: UE,
+           extraPlayedDay: DE,
+           visibility: qE,
+           onVisibilityChange: CE,
+           userContext: IE,
+ ... (251 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L210-L217` → after: `L935-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L935-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L935-L972) · [Before (L210-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L210-L217)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
-       }
-       get shedCount() {
-         return this.sheds
-       }
-       shedDistanceInUse() {
-         return this.distanceInUse
+     }
+ 
+     function Qm(EE) {
+       return null !== zm(EE)
+     }
+ 
+     function Sm(EE) {
+       return hm[zm(EE).family]
+     }
+ 
+     function im(EE) {
+       const [mE, XE] = EE.split("-").map(Number);
+       return Date.UTC(mE, XE - 1, 1)
+     }
+     var sm = XE(1850),
+       Rm = XE(4960);
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L219-L220` → after: `L974-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L974-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L974-L1022) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L219-L220)

```diff
-       setFootprint(ee) {
-         this.footprint = ee
+     }
+ 
+     function Km(EE) {
+       var mE;
+       let {
+         profileTags: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, HE.F)(), OE = fm(), pE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.tags.filter(Qm)) && void 0 !== mE ? mE : [];
+       return XE && 0 !== pE.length ? (0, zE.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, zE.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: uE("homePage:profileTagsTitle")
+         }), (0, zE.jsx)("div", {
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L222-L226` → after: `L1024-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1024-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1024-L1360) · [Before (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L222-L226)

```diff
-       setGcPressure(ee) {
-         this.gcPressure = {
-           highEpisode: ee,
-           shedEpisode: null,
-           nextAt: null
+     };
+ 
+     function Wm(EE) {
+       let {
+         tag: mE,
+         holders: XE,
+         detail: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, HE.F)(), pE = fm(), {
+         rarity: lE,
+         descriptionKey: UE
+       } = Sm(mE), DE = function(EE) {
+         const {
+           t: mE
+ ... (321 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L228-L234` → after: `L1362-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1362-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1362-L1368) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L228-L234)

```diff
-       }
-       setCeiling(ee) {
-         this.ceilingBytes = ee, this.call((() => {
-           this.memory.setCeiling(ee)
-         }), void 0)
-       }
-       ceilingMayRefuse(ee, Pe) {
+       })), [Om, pm] = (0, uE.useState)(0);
+       (0, uE.useEffect)(PE.f, []), (0, cE.d)();
+       const [lm] = (0, uE.useState)(JE.j), {
+         isOwnPath: Um,
+         ownNamePlayer: Dm,
+         ownAchievementsPlayer: qm
+       } = function(EE, mE, XE) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L236-L250` → after: `L1370-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1370-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1370-L1390) · [Before (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L236-L250)

```diff
-         return je(this.memory.memoryBytes(), ee, null !== (Ne = this.ceilingBytes) && void 0 !== Ne ? Ne : Pe)
-       }
-       reserveAtJoin(ee) {
-         let {
-           targetBytes: Pe,
-           leastBytes: Ne
-         } = ee;
-         const Me = this.memory.memoryBytes(),
-           qe = Me + Ne,
-           ye = Math.max(Pe + (this.ballastOn() ? Qe : 0), qe),
-           Ye = this.call((() => this.memory.reserveUpFront(ye) ? "target" : ye > qe && this.memory.reserveUpFront(qe) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== Ye) {
-           const ee = "least" === Ye ? `took ${qe} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${ye} bytes was refused at ${Me} bytes; ${ee}`)
+         const pE = mE.getPlayerName(),
+           lE = !XE && null !== EE && "lowerCaseName" in EE && "" !== pE && EE.lowerCaseName === pE.toLowerCase(),
+           UE = (0, uE.useMemo)((() => ({
+             name: pE
+           })), [pE]);
+         (0, uE.useEffect)((() => {
+           lE && (null === tE || void 0 === tE || tE.prefetch(mE, UE))
+         }), [lE, mE]);
+         const DE = null !== (OE = mE.getPlayerCosmetics().nameColour) && void 0 !== OE ? OE : dE.e,
+           qE = (0, uE.useMemo)((() => {
+             const EE = mE.getPlayerRanks();
+             return {
+               name: pE,
+               ranks: EE,
+               nameColour: (0, aE.Sb)(EE, DE)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L252-L262` → after: `L1392-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1392-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1392-L1418) · [Before (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L252-L262)

```diff
-         return this.joinReserveTaken = Ye, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ye && this.shedFor("joinReserve"), "none" !== Ye
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const ee = this.clock.now(),
-           Pe = null !== this.stepsHeldUntil && ee >= this.stepsHeldUntil;
-         if (Pe && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
-         if (null === this.stepsHeldUntil && ee >= this.ballastCheckAt) {
-           const Pe = this.takeBallast(ee);
-           if (this.stopped) return;
-           if (0 === Pe && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ee), this.stopped)) return
+       }(xE, GE, vE);
+       (0, uE.useEffect)((() => {
+         var EE, mE;
+         if (vE) return;
+         if (!xE) return void um({
+           status: "notFound",
+           playerKey: FE
+         });
+         const XE = "urlId" in xE && (null === (EE = kE.current) || void 0 === EE ? void 0 : EE.urlId) === xE.urlId && rE.current === GE;
+         if (XE && ZE.current) return;
+         const uE = XE ? null : oE.d.peek(GE, xE);
+         let OE = !1;
+         const pE = EE => "loaded" === EE.status && (EE.playerKey === FE || "urlId" in xE && EE.profile.urlId === xE.urlId);
+         uE ? (rE.current = GE, ZE.current = !1, um({
+           status: "loaded",
+           profile: uE,
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L264-L281` → after: `L1420-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1420-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1420-L1692) · [Before (L264-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L264-L281)

```diff
-         const Ne = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
-           Me = Pe && "now" === Ne ? "none" : Ne,
-           {
-             requestIdle: qe
-           } = this.clock;
-         "now" === Me || null !== this.pendingSince && ee - this.pendingSince >= 500 ? this.step() : "idle" === Me && null === this.pendingSince && (null === qe ? this.step() : (this.pendingSince = ee, qe((() => {
-           null !== this.pendingSince && this.step()
-         })))), ee - this.statsAt >= 1e3 && (this.statsAt = ee, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ee))
-       }
-       refreshStats() {
-         this.call((() => {
-           var ee, Pe;
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Pe = this.shedding.readDistanceInUse()) && void 0 !== Pe ? Pe : this.distanceInUse);
-           null === (ee = this.footprint) || void 0 === ee || ee.read(this.memory.memoryBytes() + this.workersMemoryBytes())
-         }), void 0)
-       }
- ... (2 more removed lines; see GitHub link above)
+       }), [vE, FE, GE, Om]);
+       const Cm = "loading" === Xm.status || Xm.playerKey === FE || "loaded" === Xm.status && !!xE && "urlId" in xE && Xm.profile.urlId === xE.urlId ? Xm : {
+           status: "loading"
+         },
+         Im = "loaded" === Cm.status ? Cm.profile : null,
+         cm = "loading" === Cm.status ? null : (0, UE.e)(Cm),
+         Lm = null !== Im && void 0 !== Im && Im.urlId ? (0, pE.i)({
+           urlId: Im.urlId,
+           name: Im.player.name
+         }) : null;
+       (0, CE.j)(Lm);
+       const Mm = null !== Im && void 0 !== Im && Im.player.cosmetics.profileEffect ? TE.h[Im.player.cosmetics.profileEffect] : void 0,
+         em = null !== Im && !vE && GE.getPlayerName().toLowerCase() === Im.player.name.toLowerCase(),
+         Am = (0, fE.b)(null === Im || void 0 === Im ? void 0 : Im.player.name),
+         Pm = em || Um;
+       kE.current = Im;
+ ... (257 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L283-L284` → after: `L1694-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1694-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1694-L1752) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L283-L284)

```diff
-       noteMeshWorker(ee, Pe) {
-         this.noteWorker(`Mesh${ee}`, Pe)
+     };
+ 
+     function eE(EE) {
+       let {
+         platform: mE
+       } = EE;
+       const XE = "youtube" === mE;
+       return (0, LE.jsxs)("span", {
+         className: OE()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: XE
+         }),
+         children: [XE && (0, LE.jsx)(IE.d, {
+           variant: "white"
+         }), !XE && (0, LE.jsx)(UE.d, {
+           name: ME[mE].icon,
+           kit: "brands"
+ ... (43 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L286-L287` → after: `L1754-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1754-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1754-L1798) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L286-L287)

```diff
-       meshWorkerGone(ee) {
-         this.workerGone(`Mesh${ee}`)
+       if (XE) {
+         const EE = `@${XE.handle}`;
+         return (0, LE.jsxs)(cE.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": PE.color
+           },
+           href: XE.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, LE.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+             children: [(0, LE.jsx)(eE, {
+ ... (29 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L289-L290` → after: `L1800-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1800-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1800-L1949) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L289-L290)

```diff
-       noteWorldgen(ee) {
-         this.noteWorker("Worldgen", ee)
+       return (0, LE.jsxs)(cE.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": PE.color
+         },
+         ...(0, DE.db)(),
+         onClick: () => {
+           oE()
+         },
+         children: [(0, LE.jsx)(eE, {
+           platform: mE
+         }), (0, LE.jsxs)("span", {
+ ... (134 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L292-L293` → after: `L1951-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1951-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L1951-L2028) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L292-L293)

```diff
-       worldgenGone() {
-         this.workerGone("Worldgen")
+     }
+   },
+   10015: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(86),
+       OE = XE(1850);
+ 
+     function pE(EE, mE, XE) {
+       const uE = {
+         ...EE
+       };
+       return uE[mE] = XE, uE
+     }
+ 
+ ... (62 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L295-L299` → after: `L2030-L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2030-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2030-L2047) · [Before (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L295-L299)

```diff
-       noteWorker(ee, Pe) {
-         const Ne = this.workers.get(ee);
-         null !== Ne && void 0 !== Ne && Ne.gone && (this.replacedRefusals.reserves += Ne.stats.reservesRefused, this.replacedRefusals.allocations += Ne.stats.allocationsRefused), this.workers.set(ee, {
-           stats: Pe,
-           gone: !1
+     }
+   },
+   9916: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE
+     });
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(2630),
+       lE = XE(1394);
+ 
+     function UE() {
+       const EE = (0, OE.w)();
+       (0, uE.useEffect)((() => {
+         pE.gameBridge.send("leaveGame", {
+           reloadPath: null
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L302-L304` → after: `L2063-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2063-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2063-L2072) · [Before (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L302-L304)

```diff
-       workerGone(ee) {
-         const Pe = this.workers.get(ee);
-         Pe && (Pe.gone = !0)
+       save(EE, mE) {
+         EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
+         for (const [uE, OE] of mE) this.pending.set(uE, OE);
+         if (null !== this.timer) return;
+         const XE = this.lastSentAt + 1100 - Date.now();
+         XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L306-L326` → after: `L2074-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2074-L2075) · [Before (L306-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L306-L326)

```diff
-       details() {
-         var ee, Pe;
-         const Ne = this.memory.memoryBytes(),
-           qe = {
-             wasmMemoryNow: `${(0,Me.f)(Ne)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Ne / Me.d))
-           };
-         null !== this.joinReserveTaken && (qe.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (qe.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const ye = this.main;
-         if (ye) {
-           qe.wasmMemoryMain = We(ye);
-           const ee = Math.max(0, ye.peakLiveBytes - this.ballastPeakBytes),
-             Pe = 0 === this.peakStoredChunks ? "-" : (ee / this.peakStoredChunks / Me.b).toFixed(1);
-           qe.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Pe} KiB`
-         }
-         for (const [Me, {
- ... (5 more removed lines; see GitHub link above)
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L328-L333` → after: `L2077-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2077-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2077-L2082) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L328-L333)

```diff
-       pageKillSnapshot() {
-         var ee, Pe, Ne, qe, ye;
-         let Ye = (null !== (ee = null === (Pe = this.main) || void 0 === Pe ? void 0 : Pe.reservesRefused) && void 0 !== ee ? ee : 0) + this.replacedRefusals.reserves,
-           te = (null !== (Ne = null === (qe = this.main) || void 0 === qe ? void 0 : qe.allocationsRefused) && void 0 !== Ne ? Ne : 0) + this.replacedRefusals.allocations;
-         for (const {
-             stats: Me
+       send(EE) {
+         const mE = Array.from(this.pending, (EE => {
+           let [mE, XE] = EE;
+           return {
+             Vm: mE,
+             Ym: XE
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L335-L347` → after: `L2084-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2084-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2084-L2086) · [Before (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L335-L347)

```diff
-           of this.workers.values()) Ye += Me.reservesRefused, te += Me.allocationsRefused;
-         return {
-           wasmMainMiB: Number((0, Me.f)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, Me.f)(this.workersMemoryBytes())),
-           peakStoredChunks: this.peakStoredChunks,
-           refusedReserves: Ye,
-           refusedAllocations: te,
-           sheds: this.sheds,
-           ...null === (ye = this.footprint) || void 0 === ye ? void 0 : ye.snapshot()
-         }
-       }
-       workersMemoryBytes() {
-         let ee = 0;
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const XE = ++this.sends;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L350` → after: `L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2088) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L349-L350)

```diff
-             stats: Pe,
-             gone: Ne
+             Vm: OE
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L352-L383` → after: `L2090-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2090-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2090-L2106) · [Before (L352-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L352-L383)

```diff
-           of this.workers.values()) ee += Ne ? 0 : Pe.memoryBytes;
-         return ee
-       }
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
-       }
-       checkGcPressure(ee) {
-         const Pe = this.gcPressure;
-         if (null === Pe) return;
-         if (null !== Pe.nextAt || "undefined" !== typeof document && document.hidden || (Pe.nextAt = ee + 6e4), null === Pe.nextAt || ee < Pe.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const Ne = Pe.highEpisode();
-         null !== Ne && Ne !== Pe.shedEpisode && (Pe.shedEpisode = Ne, Pe.nextAt = ee + 3e4, this.shedFor("gcPressure"))
-       }
-       step() {
-         this.reserveStep(se, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
- ... (16 more removed lines; see GitHub link above)
+           of mE) this.latestSend.set(OE, XE);
+         const uE = EE => {
+             for (const {
+                 Vm: uE
+               }
+               of mE) this.latestSend.get(uE) === XE && (EE ? this.unsaved.delete(uE) : this.unsaved.set(uE, XE))
+           },
+           pE = this.heldWaiters;
+         this.heldWaiters = [];
+         const lE = OE.b.updateCosmetics(EE, mE).then((() => (uE(!0), !0)), (EE => (console.error("Failed to update cosmetics", EE), uE(!1), !1))),
+           UE = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([UE, lE]).then((EE => {
+           let [mE, XE] = EE;
+           return this.sendsInFlight--, mE && XE
+         })), this.inFlight.then((EE => {
+           for (const mE of pE) mE(EE)
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L385-L386` → after: `L2108-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2108-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2108-L2109) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L385-L386)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       get sendCount() {
+         return this.sends
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L388-L389` → after: `L2111-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2111-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2111-L2112) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L388-L389)

```diff
-       stopSteps(ee) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ee}: frames grow on demand from here`)
+       failedSince(EE) {
+         return [...this.unsaved.values()].some((mE => mE > EE))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L391-L402` → after: `L2114-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2114-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2114-L2117) · [Before (L391-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L391-L402)

```diff
-       shedFor(ee) {
-         const {
-           shedding: Pe
-         } = this;
-         if (null === Pe) return;
-         this.pendingSince = null;
-         const Ne = this.call((() => Pe.shed(ee)), null);
-         if (this.stopped) return;
-         if (null === Ne) return void(Re(ee) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = Ne, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const Me = "gcPressure" === ee ? ++this.gcSheds : this.sheds - this.gcSheds;
-         Pe.Tx(ee, Me, this.details())
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((EE => {
+           this.heldWaiters.push(EE)
+         }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L404-L409` → after: `L2119-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2119-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2119-L2126) · [Before (L404-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L404-L409)

```diff
-       call(ee, Pe) {
-         if (this.stopped) return Pe;
-         try {
-           return ee()
-         } catch (Ne) {
-           return this.stop(), this.onError(Ne), Pe
+     };
+ 
+     function lE() {
+       const EE = pE.sendCount;
+       return {
+         whenSaved: async () => {
+           const mE = await pE.whenSaved();
+           return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L415-L416` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2161) · [Before (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L415-L416)

```diff
-       const Pe = (ee, Pe) => `${ee}/${(0,Me.f)(Pe)}`;
-       return `memory ${(0,Me.f)(ee.memoryBytes)} live ${(0,Me.f)(ee.liveBytes)} peak ${(0,Me.f)(ee.peakLiveBytes)} unused ${(0,Me.f)(ee.unusedBytes)} ceiling ${(0,Me.f)(ee.ceilingBytes)} MiB; grows upFront ${Pe(ee.grows.upFront,ee.grownBytes.upFront)} ahead ${Pe(ee.grows.ahead,ee … [truncated]
+       return DE[EE]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L418` → after: `L2163-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2163-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/172.js#L2163-L2236) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/172.js#L418)

```diff
-   }
+ 
+     function CE(EE) {
+       return (0, UE.b)(EE) ? "outdated" : EE instanceof uE.d ? 429 === EE.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function IE(EE, mE, XE) {
+       return (0, lE.postJsonWithMetricsCookiesAndJsonResponse)(`${pE.clientSideServerUrls.indexUrl}${mE}`, XE, {
+         retries: 3
+       }, EE.getMetricsCookies()).catch((EE => (console.error("Bad response from the server when trying to change name:", mE, EE), {
+         outcome: "failed",
+         failure: CE(EE)
+       })))
+     }
+ 
+     function cE(EE) {
+       return "outcome" in EE && "failed" === EE.outcome
+ ... (58 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   42637: (ee, Pe, Ne) => {
+   38557: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L6)

```diff
-       getShaderKitDownloads: () => Qe
+       MetaInventoryTutorial: () => BE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L9` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L24) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L9)

```diff
-     var Me = Ne(9611);
-     const qe = "low high ultra".split(" ");
+     XE(9902);
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(2059),
+       lE = XE(25),
+       UE = XE(12544),
+       DE = XE(1530),
+       qE = XE(1991),
+       CE = XE(1865),
+       IE = XE(38560),
+       cE = XE(1441),
+       LE = XE(6682),
+       ME = XE(452),
+       eE = XE(1394),
+       AE = XE(1401),
+       PE = XE(1850),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L11-L20` → after: `L26-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L26-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L26-L67) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L20)

```diff
-     function ye(ee, Pe) {
-       var Ne, Me;
-       const qe = null !== (Ne = null === (Me = /^\/\/ ?(.*)$/m.exec(Pe)) || void 0 === Me ? void 0 : Me[1]) && void 0 !== Ne ? Ne : "";
-       return {
-         name: ee,
-         fileName: ee,
-         detail: /^[^.]*\.?/.exec(qe)[0],
-         blob: () => new Blob([Pe], {
-           type: "text/plain"
-         })
+     function JE() {
+       const EE = (0, eE.j)();
+       if (function() {
+           const [EE, mE] = (0, uE.useState)((() => PE.NotificationProvider.hasPopup()));
+           return (0, uE.useEffect)((() => {
+             const EE = () => {
+               mE(PE.NotificationProvider.hasPopup())
+             };
+             return EE(), PE.NotificationProvider.subscribePopupChanges(EE)
+           }), []), EE
+         }()) return "other";
+       if (0 === EE.length) return null;
+       if ((0, AE.p)(EE)) return "hub";
+       const mE = (0, AE.x)(EE);
+       return mE === ME.o.SETTINGS ? "settings" : mE === ME.o.SEASON_PASS && (0, oE.L)() ? "blockPass" : "other"
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L25-L26` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L199-L202) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L25-L26)

```diff
-       const Pe = qe.indexOf(ee.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === Pe ? qe.length : Pe
+       const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
+       return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
+         XE((0, cE.p)(EE))
+       })))), [EE]), mE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L30` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L206) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L30)

```diff
-       return ee.name.localeCompare(Pe.name)
+       "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L41` → after: `L210-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L210-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L210-L381) · [Before (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L41)

```diff
-       const Pe = new Map,
-         Ne = [];
-       for (const [Me, Ye] of ee) {
-         var qe;
-         const ee = Me.indexOf("/");
-         if (-1 === ee) {
-           Me.endsWith(".wgsl") && Ne.push(ye(Me, Ye));
-           continue
+       let {
+         tutorial: mE,
+         step: XE,
+         enabled: uE = !0
+       } = EE;
+       const OE = ME(mE);
+       return uE && OE === XE
+     }
+ 
+     function PE(EE, mE) {
+       const XE = (0, cE.s)(EE),
+         uE = XE.indexOf(mE);
+       return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
+     }
+ 
+     function oE(EE, mE, XE, uE) {
+ ... (156 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L43-L77` → after: `L383-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L383-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L383-L407) · [Before (L43-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L43-L77)

```diff
-         const te = Me.slice(0, ee),
-           le = null !== (qe = Pe.get(te)) && void 0 !== qe ? qe : new Map;
-         le.set(Me.slice(ee + 1), Ye), Pe.set(te, le)
-       }
-       const le = [...Pe].map((ee => {
-           let [Pe, Ne] = ee;
-           return function(ee, Pe) {
-             var Ne;
-             const qe = Pe.get("pack.json");
-             return {
-               name: qe && null !== (Ne = JSON.parse(qe).name) && void 0 !== Ne ? Ne : ee,
-               fileName: `${ee}.zip`,
-               detail: [...Pe.keys()].join(", "),
-               blob: () => {
-                 const Ne = (0, Me.b)([...Pe].map((Pe => {
-                   let [Ne, Me] = Pe;
- ... (19 more removed lines; see GitHub link above)
+       }), [mE, CE, oE]), (0, pE.useEffect)((() => {
+         CE && (null === mE || void 0 === mE || mE.scrollIntoView({
+           block: "nearest",
+           inline: "nearest"
+         }))
+       }), [mE, CE]);
+       const bE = (0, pE.useCallback)((EE => {
+         AE(EE), uE && (uE.current = EE)
+       }), [AE, uE]);
+       return (0, lE.createPortal)((0, LE.jsxs)(LE.Fragment, {
+         children: [JE && (0, LE.jsx)(yE, {
+           rect: JE,
+           margin: IE
+         }), (0, LE.jsxs)("div", {
+           ref: bE,
+           ...eE({
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L79` → after: `L409-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L409-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L409-L434) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L79)

```diff
-     const se = Ne(42641);
+     const HE = (0, pE.forwardRef)((function(EE, mE) {
+       let {
+         placement: XE = "right",
+         children: uE,
+         ...OE
+       } = EE;
+       const lE = AE(OE),
+         UE = (0, pE.useRef)(null),
+         DE = (0, pE.useRef)(null);
+       oE(OE, lE, UE, DE);
+       const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
+         DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
+       }), [mE, IE]);
+       return (0, LE.jsxs)(LE.Fragment, {
+         children: [(0, pE.cloneElement)(uE, {
+           ref: cE
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L82` → after: `L436-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L436-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L436-L448) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L81-L82)

```diff
-     function Qe() {
-       return le(new Map(se.keys().filter((ee => ee.startsWith("./"))).sort().map((ee => [ee.slice(2), se(ee)]))))
+     function hE(EE) {
+       const mE = AE(EE),
+         XE = (0, pE.useRef)(null);
+       return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, LE.jsx)("div", {
+           ref: XE,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, LE.jsx)(JE, {
+             ...EE
+           })
+         })
+       }), (0, qE.k)()) : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L451) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L85)

```diff
-   9611: (ee, Pe, Ne) => {
+   12544: (EE, mE, XE) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L453-L458) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L87)

```diff
-       b: () => ye
+       c: () => LE,
+       d: () => cE,
+       g: () => OE.k,
+       i: () => OE.m,
+       j: () => OE.n,
+       m: () => OE.q
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L460-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L460-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L460-L565) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const Me = Array.from({
-       length: 256
-     }, ((ee, Pe) => {
-       let Ne = Pe;
-       for (let Me = 0; Me < 8; Me++) Ne = 1 & Ne ? 3988292384 ^ Ne >>> 1 : Ne >>> 1;
-       return Ne >>> 0
-     }));
+     var uE = XE(3152),
+       OE = XE(1623);
+     const pE = EE => {
+         const mE = [];
+         let XE = EE;
+         for (; XE && XE !== document.body;) {
+           const EE = getComputedStyle(XE).zIndex;
+           "auto" !== EE && mE.push(Number(EE) || 0), XE = XE.parentElement
+         }
+         return mE.reverse()
+       },
+       lE = (EE, mE) => {
+         const XE = ((EE, mE) => {
+           const XE = Math.max(EE.length, mE.length);
+           for (let pE = 0; pE < XE; pE++) {
+             var uE, OE;
+ ... (90 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L97-L100` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L567-L570) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L97-L100)

```diff
-     function qe(ee) {
-       let Pe = 4294967295;
-       for (const Ne of ee) Pe = Me[255 & (Pe ^ Ne)] ^ Pe >>> 8;
-       return (4294967295 ^ Pe) >>> 0
+     function JE() {
+       oE.forEach((EE => {
+         EE()
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L103-L105` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L573-L575) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L103-L105)

```diff
-     function ye(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Ne = new TextEncoder,
+     function TE() {
+       if (!cE) {
+         const EE = uE.f.getItem(qE);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L107-L121` → after: `L577-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L577-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L577-L583) · [Before (L107-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L107-L121)

```diff
-           time: (ye = Pe).getHours() << 11 | ye.getMinutes() << 5 | Math.floor(ye.getSeconds() / 2),
-           date: Math.max(1980, ye.getFullYear()) - 1980 << 9 | ye.getMonth() + 1 << 5 | ye.getDate()
-         };
-       var ye;
-       const Ye = [],
-         te = [];
-       let le = 0;
-       for (const Le of ee) {
-         const ee = Ne.encode(Le.name),
-           Pe = Ne.encode(Le.text),
-           ye = qe(Pe),
-           se = new DataView(new ArrayBuffer(30));
-         se.setUint32(0, 67324752, !0), se.setUint16(4, 20, !0), se.setUint16(6, 2048, !0), se.setUint16(8, 0, !0), se.setUint16(10, Me.time, !0), se.setUint16(12, Me.date, !0), se.setUint32(14, ye, !0), se.setUint32(18, Pe.length, !0), se.setUint32(22, Pe.length, !0), se.setUint1 … [truncated]
-         const Qe = new DataView(new ArrayBuffer(46));
-         Qe.setUint32(0, 33639248, !0), Qe.setUint16(4, 20, !0), Qe.setUint16(6, 20, !0), Qe.setUint16(8, 2048, !0), Qe.setUint16(10, 0, !0), Qe.setUint16(12, Me.time, !0), Qe.setUint16(14, Me.date, !0), Qe.setUint32(16, ye, !0), Qe.setUint32(20, Pe.length, !0), Qe.setUint32(24, P … [truncated]
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof EE && null !== EE ? EE : {}
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L589-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L589-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L589-L650) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var Pe = ye(ee);
-       return Ne(Pe)
+       const mE = TE();
+       mE[EE] || (cE = {
+         ...mE,
+         [EE]: !0
+       }, uE.f.setItem(qE, cE))
+     }
+ 
+     function bE(EE) {
+       return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
+     }
+ 
+     function HE(EE) {
+       return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
+     }
+ 
+     function hE(EE) {
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L654-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L654-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L654-L682) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!Ne.o(Me, ee)) {
-         var Pe = new Error("Cannot find module '" + ee + "'");
-         throw Pe.code = "MODULE_NOT_FOUND", Pe
+       QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
+         const mE = CE[EE];
+         mE && yE(mE)
+       })), JE()
+     }
+ 
+     function fE(EE) {
+       AE = {
+         name: EE,
+         stepsDone: new Set
+       }, JE()
+     }
+ 
+     function KE() {
+       (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L328-L330` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/173.js#L686) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/173.js#L328-L330)

```diff
-   42892: ee => {
-     ee.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
-   }
+   9902: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   13193: (ee, Pe, Ne) => {
+   9977: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L6)

```diff
-       d: () => Ve
+       c: () => PE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L8) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L10)

```diff
-     var Me = Ne(1623),
-       qe = Ne(1368),
-       ye = Ne(1373),
+     var uE = XE(1392),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L26` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L10-L22) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L12-L26)

```diff
-       te = Ne(64),
-       le = Ne(2006),
-       se = Ne(4996),
-       Qe = Ne(1535),
-       xe = Ne(4045),
-       Re = Ne(1982),
-       Le = Ne(4928),
-       me = Ne(4609),
-       he = Ne(5060),
-       ue = Ne(1458),
-       He = Ne(1411);
-     const Xe = 15e3,
-       de = 2500;
- 
-     function Ve(ee) {
+       pE = XE(86),
+       lE = XE(2742),
+       UE = XE(769),
+       DE = XE(2078),
+       qE = XE(9945),
+       CE = XE(1530),
+       IE = XE(1850),
+       cE = XE(2050),
+       LE = XE(7961),
+       ME = XE(1991),
+       eE = XE(9980),
+       AE = XE(1412);
+     const PE = (0, pE.memo)((function(EE) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L29-L31` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L25-L26) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L29-L31)

```diff
-         eventName: Ne,
-         inPlace: ye = !1,
-         children: Ve
+         delegation: XE,
+         compact: uE = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L34-L65` → after: `L29-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L29-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L29-L55) · [Before (L34-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L34-L65)

```diff
-         t: Se
-       } = (0, Qe.D)(), Ze = qe.g[Ne], [je, Ke] = (0, te.useState)((() => Date.now() >= Ze.endsAt.getTime())), [ze, We] = (0, te.useState)("overall"), ke = function(ee, Pe) {
-         const {
-           userContext: Ne,
-           isUserContextUpdating: Me
-         } = (0, ue.d)(), qe = `${ee}:${Pe}`, [ye, Ye] = (0, te.useState)({
-           requestKey: qe,
-           leaderboard: {
-             status: "loading"
-           }
-         });
-         return (0, te.useEffect)((() => {
-           if (Me) return;
-           let ye, te = !1;
-           const se = async () => {
-             if ("visible" === document.visibilityState) try {
- ... (16 more removed lines; see GitHub link above)
+         t: PE,
+         selectedLanguage: oE
+       } = (0, CE.F)(), [JE, TE] = (0, pE.useState)(!1), [yE, bE] = (0, pE.useState)(null), {
+         delegationId: HE,
+         game: hE,
+         membershipName: jE,
+         cores: zE,
+         lockedUntil: QE,
+         unlocked: SE
+       } = XE, iE = null !== (mE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== mE ? mE : PE("memberCores:unavailableGame"), sE = (0, lE.I)(zE), RE = SE || Date.now() >= QE, BE = EE => PE("memberCores:lockedUntil", {
+         date: (0, eE.d)(oE.code, "memberCores:lockedUntil", EE)
+       }), fE = async () => {
+         var EE;
+         if (await async function(EE, mE, XE) {
+             return !0 === await IE.NotificationProvider.showPromptPopup({
+               title: null === mE ? "memberCores:endTitle" : "memberCores:endTitleInGame",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L67-L72` → after: `L57-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L57-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L57-L73) · [Before (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L67-L72)

```diff
-               }))
-             }
-             te || (ye = setTimeout(se, Xe))
-           };
-           return se(), () => {
-             te = !0, clearTimeout(ye)
+               },
+               confirmText: "memberCores:end",
+               confirmTooltip: "",
+               cancelText: "memberCores:keep",
+               cancelTooltip: "",
+               tone: "destructive",
+               unlockPointerKey: "memberCoreEnd"
+             }).getResult()
+           }(jE, null !== (EE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== EE ? EE : null, sE)) {
+           TE(!0), bE(null);
+           try {
+             const EE = await qE.e.end(HE);
+             "locked" === EE.outcome && bE(BE(EE.lockedUntil))
+           } catch (mE) {
+             console.error("MemberCores: ending a delegation failed:", mE), bE(PE("memberCores:endFailed"))
+           } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L77-L114` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L76-L79) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L77-L114)

```diff
-       }(Ne, ze), De = function(ee) {
-         const Pe = (0, te.useRef)(null),
-           Ne = (0, te.useRef)(0),
-           Me = (0, te.useRef)(),
-           [qe, ye] = (0, te.useState)({});
-         return (0, te.useEffect)((() => {
-           const qe = null === ee || void 0 === ee ? void 0 : ee.entries;
-           if (!qe) return;
-           const Ye = new Map(qe.map((ee => [ee.player.name, ee.value]))),
-             te = Pe.current;
-           if (Pe.current = Ye, null === te) return;
-           const le = {};
-           for (const [ee, Pe] of Ye) {
-             const Me = te.get(ee);
-             void 0 !== Me && Pe > Me && (le[ee] = {
-               amount: Pe - Me,
- ... (22 more removed lines; see GitHub link above)
+       };
+       return (0, AE.jsxs)("div", {
+         className: OE()("MemberCoreDelegation", {
+           MemberCoreDelegationCompact: uE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L116-L241` → after: `L81-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L81-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L81-L121) · [Before (L116-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L116-L241)

```diff
-         children: (0, He.jsxs)(Me.e, {
-           level: 3,
-           size: "medium",
-           className: "GameEventPanelCard",
-           children: [(0, He.jsxs)("div", {
-             className: "GameEventPanelInfo",
-             children: [(0, He.jsxs)("div", {
-               className: "GameEventPanelStatus",
-               children: [(0, He.jsxs)("span", {
-                 className: "GameEventPanelLive",
-                 children: [(0, He.jsx)("span", {
-                   className: "GameEventPanelLiveDot"
-                 }), Se("gameEvents:live")]
-               }), (0, He.jsxs)("span", {
-                 className: "GameEventPanelEndsIn",
-                 children: [Se("gameEvents:endsIn"), (0, He.jsx)(me.b, {
- ... (110 more removed lines; see GitHub link above)
+         children: [!uE && null !== hE && (0, AE.jsx)(cE.LinkPreserveSearch, {
+           "aria-label": hE.name,
+           to: (0, DE.A)((0, UE.z)(hE.schematicId), null === hE.urlId ? null : {
+             urlId: hE.urlId,
+             name: hE.name
+           }),
+           children: (0, AE.jsx)("div", {
+             className: "MemberCoreDelegationImage",
+             children: (0, AE.jsx)(LE.c, {
+               game: hE
+             })
+           })
+         }), !uE && null === hE && (0, AE.jsx)("div", {
+           className: "MemberCoreDelegationImage"
+         }), (0, AE.jsxs)("div", {
+           className: "MemberCoreDelegationText",
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L243` → after: `L123-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L123-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L123-L135) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L243)

```diff
-     }
+     }))
+   },
+   9963: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+     });
+     var uE = XE(1530),
+       OE = XE(5105),
+       pE = XE(1412);
+     const lE = {
+       keepsUntil: "memberCores:cancelKeepsUntil",
+       endsNow: "memberCores:cancelEndsNow"
+     };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L247-L248` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L139-L140) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L247-L248)

```diff
-         event: Pe,
-         progress: Ne
+         management: mE,
+         backsMemberships: XE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L252-L289` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L144-L148) · [Before (L252-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L252-L289)

```diff
-       } = (0, Qe.D)(), qe = null !== Ne && Pe.prizeGoals.some(((ee, Pe) => Ne[Pe] >= ee.target));
-       let ye = 1 === Pe.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return qe && (ye = "gameEvents:prizeEarned"), (0, He.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, He.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: Me(ye)
-         }), (0, He.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: Pe.prizeGoals.map(((ee, Pe) => {
-             const qe = null === Ne ? null : Math.min(Ne[Pe], ee.target);
-             return (0, He.jsxs)(te.Fragment, {
-               children: [Pe > 0 && (0, He.jsx)("div", {
-                 className: "GameEventPanelGoalsOr",
-                 children: Me("gameEvents:goalsOr")
-               }), (0, He.jsxs)("div", {
- ... (22 more removed lines; see GitHub link above)
+       } = (0, uE.F)();
+       return (0, pE.jsx)(OE.e, {
+         management: mE,
+         name: UE("memberCores:planName"),
+         cancelSubtitleKeys: XE ? lE : void 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L293-L295` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L152-L154) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L293-L295)

```diff
-   13186: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => wP
+   9980: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => OE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L297-L324` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L156) · [Before (L297-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L297-L324)

```diff
-     var Me = Ne(1623),
-       qe = Ne(449),
-       ye = Ne(5186),
-       Ye = Ne(5119),
-       te = Ne(5202),
-       le = Ne(6578),
-       se = Ne(1535),
-       Qe = Ne(37),
-       xe = Ne(2398),
-       Re = Ne(1847),
-       Le = Ne(1974),
-       me = Ne(1373),
-       he = Ne.n(me),
-       ue = Ne(2327),
-       He = Ne(64),
-       Xe = Ne(80),
- ... (12 more removed lines; see GitHub link above)
+     var uE = XE(1530);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L326-L337` → after: `L158-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L158-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L158-L163) · [Before (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L326-L337)

```diff
-     function ve(ee) {
-       var Pe;
-       let {
-         leaderboard: Ne,
-         children: Me
-       } = ee;
-       const qe = null === (Pe = (0, De.p)()) || void 0 === Pe ? void 0 : Pe.gameSide;
-       return void 0 === qe ? (0, Je.jsx)(Je.Fragment, {
-         children: Me
-       }) : (0, Je.jsx)(qe, {
-         leaderboard: Ne,
-         children: Me
+     function OE(EE, mE, XE) {
+       return (0, uE.e)(EE, mE, function(EE) {
+         return 6e4 * Math.ceil(EE / 6e4)
+       }(XE), {
+         month: "short",
+         day: "numeric"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L340-L347` → after: `L166-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L166-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L166-L180) · [Before (L340-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L340-L347)

```diff
-     var pe = Ne(2066),
-       Ae = Ne(2135),
-       ne = Ne(1354),
-       Ue = Ne(2187),
-       we = Ne(1247),
-       Ee = Ne(6541);
- 
-     function Te(ee) {
+   },
+   9966: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => LE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(769),
+       UE = XE(2078),
+       DE = XE(2018),
+       qE = XE(2050),
+       CE = XE(7961),
+       IE = XE(1412);
+     const cE = (0, pE.memo)((function(EE) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L349` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L182-L184) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L349)

```diff
-         gameNameWithVariation: Pe
+         game: mE,
+         analyticsValue: XE,
+         onClick: uE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L351-L439` → after: `L186-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L186-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L186-L209) · [Before (L351-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L351-L439)

```diff
-       const Ne = (0, pe.D)(Pe),
-         [Me, qe] = (0, He.useState)(null);
-       if ((0, He.useEffect)((() => {
-           if (!Ne) return;
-           let ee = !0;
-           return Promise.all([(0, Ae.l)(Ne), (0, Ue.f)()]).then((Pe => {
-             let [Ne] = Pe;
-             ee && qe(Ne)
-           })).catch((ee => {
-             console.error(`Failed to load the page copy for ${Ne.name}`, ee)
-           })), () => {
-             ee = !1
-           }
-         }), [Ne]), !Ne || !Me || Me.name !== Ne.name) return null;
-       const ye = (0, Ae.i)(Me),
-         Ye = new Set((0, ne.b)((0, we.k)()).map((ee => (0, pe.x)(ee)))),
- ... (73 more removed lines; see GitHub link above)
+       const {
+         schematicId: OE,
+         name: pE
+       } = mE;
+       return (0, IE.jsx)("li", {
+         className: "MemberCoresGameTile",
+         children: (0, IE.jsxs)(qE.LinkPreserveSearch, {
+           className: "MemberCoresGameTileLink",
+           to: (0, UE.A)((0, lE.z)(OE), mE),
+           showPress: !0,
+           title: pE,
+           ...(0, DE.getAnalyticsClickAttributes)({
+             id: "store.member_cores",
+             value: XE
+           }),
+           onClick: uE,
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L443-L473` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L213) · [Before (L443-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L443-L473)

```diff
-     }
-     var oe = Ne(1982),
-       ge = Ne(1874),
-       Ge = Ne(99),
-       re = Ne(2006),
-       Be = Ne(1464),
-       Ce = Ne(7266),
-       fe = Ne(2270),
-       Ie = Ne(2034),
-       ie = Ne(2028),
-       Oe = Ne(2156),
-       ce = Ne(1387),
-       ae = Ne(1834),
-       be = Ne(3101),
-       eP = Ne(4928),
-       PP = Ne(783),
- ... (15 more removed lines; see GitHub link above)
+     }));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L477-L478` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L217-L220) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L477-L478)

```diff
-         preview: Pe,
-         isBroken: Ne
+         games: mE,
+         layout: XE,
+         analyticsValue: uE,
+         onClick: pE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L480-L484` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L222-L224) · [Before (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L480-L484)

```diff
-       const Me = null === Pe ? null : (0, Ye.g)(Pe, "small"),
-         qe = (0, ye.f)(null !== Me && void 0 !== Me ? Me : Ye.r);
-       return null === Pe ? (0, Je.jsx)("div", {
-         className: he()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: Ne
+       return (0, IE.jsx)("ul", {
+         className: OE()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === XE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L486-L496` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L226-L230) · [Before (L486-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L486-L496)

```diff
-         children: (0, Je.jsx)(ge.b, {
-           name: Ne ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Je.jsx)("div", {
-         className: he()("FeaturedGamesPopupSlotThumbnail", le.e),
-         style: (0, le.c)(qe),
-         role: "img",
-         "aria-label": Pe.name,
-         children: (0, Je.jsx)(le.b, {
-           image: qe
-         })
+         children: mE.map((EE => (0, IE.jsx)(cE, {
+           game: EE,
+           analyticsValue: uE,
+           onClick: pE
+         }, EE.schematicId)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L500-L650` → after: `L250-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L250-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L250-L296) · [Before (L500-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L500-L650)

```diff
-     function XP(ee) {
-       let {
-         schematicId: Pe,
-         gameName: Ne
-       } = ee;
-       const {
-         userContext: Me
-       } = (0, Se.d)(), ye = (0, hP.d)(), [Ye, te] = (0, He.useState)(null), [le, se] = (0, He.useState)(null), [Qe, xe] = (0, He.useState)(!1), Re = (0, He.useCallback)((() => {
-         se(null), re.c.getFeaturedGames(Me).then((ee => {
-           ye.current && te(ee.slots)
-         })).catch((ee => {
-           console.error("Failed to get featured games", ee), ye.current && se("Failed to load featured games")
-         }))
-       }), [Me, ye]);
-       (0, He.useEffect)((() => {
-         Re()
- ... (135 more removed lines; see GitHub link above)
+     function cE(EE, mE) {
+       var XE;
+       const uE = null !== (XE = EE.settledGames) && void 0 !== XE ? XE : null;
+       if (null === uE) return null;
+       if (!mE) return EE.gamesOnly ??= {
+         games: uE,
+         plans: []
+       }, EE.gamesOnly;
+       const OE = EE.settledPlans;
+       return void 0 === OE ? null : (EE.withPlans ??= {
+         games: uE,
+         plans: OE
+       }, EE.withPlans)
+     }
+     const LE = new class {
+       constructor(EE, mE) {
+ ... (31 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L654-L700` → after: `L302-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L302-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L302-L305) · [Before (L654-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L654-L700)

```diff
-         gameNameWithVariation: ee
-       } = (0, Ie.C)();
-       if ((0, He.useEffect)(kP.s, []), ee && (0, PP.r)(ee)) return (0, Je.jsx)(EP, {
-         urlId: ee
-       }, ee);
-       const Pe = ee && (0, NP.h)(ee) ? ee : "firstParty";
-       return (0, Je.jsx)(oP, {}, Pe)
-     }
- 
-     function EP(ee) {
-       let {
-         urlId: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, se.D)(), {
- ... (31 more removed lines; see GitHub link above)
+         data: EE,
+         failed: mE
+       } = lE.e.getState();
+       null !== EE || mE || lE.e.refreshUnlessFetching()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L704-L852` → after: `L309-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L309-L314) · [Before (L704-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L704-L852)

```diff
-       (0, ie.navigateToHomePage)(), (0, AP.f)(ee, Pe)
-     }
- 
-     function oP(ee) {
-       var Pe, Ne, Ye, te, Qe, me, de, Ae;
-       let {
-         gameNameWithVariation: ne,
-         knownCustomGame: Ue = null
-       } = ee;
-       const {
-         t: we
-       } = (0, se.D)();
-       (0, sP.j)();
-       const Ee = (0, sP.m)(),
-         {
-           userContext: oe,
- ... (133 more removed lines; see GitHub link above)
+       const [XE, OE] = (0, uE.useState)((() => EE ? LE.peek(mE) : null));
+       return (0, uE.useEffect)((() => {
+         if (!EE) return;
+         let XE = !1;
+         return LE.load(mE).then((EE => {
+           XE || OE(EE)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L854` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L316) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L854)

```diff
-           ee = !1
+           XE = !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L856-L859` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L318-L319) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L856-L859)

```diff
-       }), [EP, Be, hP.gameNameWithVariation, sN, oe]), (0, He.useEffect)((() => {
-         null !== BP && TP(we, BP.ownGame)
-       }), [BP, we]);
-       const FN = !EP && null === oP;
+       }), [EE, mE]), EE ? XE : null
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L861-L885` → after: `L321-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L321-L329) · [Before (L861-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L861-L885)

```diff
-       function SN(ee) {
-         (0, JP.l)(hP.gameNameWithVariation, null !== ee && void 0 !== ee ? ee : null, "game_page", void 0 !== ee) || function(ee) {
-           (0, DP.g)();
-           const Pe = void 0 === ee ? (0, tP.l)() : null;
-           fe(null !== Pe && void 0 !== Pe ? Pe : (0, Ve.c)(hP.gameNameWithVariation, ee))
-         }(ee)
-       }(0, He.useEffect)((() => {
-         FN && (0, ie.navigateToHomePage)()
-       }), [FN]), (0, He.useEffect)((() => {
-         if (!1 === iP.canCreateCustomLobbies) return;
-         let ee = !0;
-         return null !== iP.showWorldsInsteadOfCustomLobbies && !1 === Be && (PN(!0), re.c.getFavouriteLobbies(oe).then((ee => {
-           yN(ee)
-         })), re.c.getOpenCustomLobbies(oe, {
-           gameNameWithVariation: iP.showWorldsInsteadOfCustomLobbies ? "classic" : hP.gameNameWithVariation,
-           onlyOwnedLobbies: "owned" === YN,
- ... (9 more removed lines; see GitHub link above)
+     function AE() {
+       let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const mE = (0, pE.useMemberCorePlansSold)(),
+         XE = eE(EE && mE, !0);
+       return (0, uE.useMemo)((() => null === XE ? null : function(EE, mE) {
+         const [XE] = mE;
+         return 0 === EE.length || void 0 === XE ? null : {
+           games: EE,
+           smallestPlan: XE.pkg
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L887-L1316` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L331) · [Before (L887-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L887-L1316)

```diff
-       }), [Be, hP, YN, iP.showWorldsInsteadOfCustomLobbies, iP.canCreateCustomLobbies, oe]);
-       const ZN = (0, He.useCallback)((async ee => {
-           try {
-             if (!qN) return;
-             qN.includes(ee) ? (re.c.unfavouriteLobby(oe, ee), yN(qN.filter((Pe => Pe !== ee)))) : (re.c.favouriteLobby(oe, ee).catch((ee => {
-               console.error("Failed to favourite lobby", ee)
-             })), yN([...qN, ee]))
-           } catch (Pe) {
-             console.error("Failed to like lobby", Pe)
-           }
-         }), [oe, qN]),
-         jN = (null === AP || void 0 === AP ? void 0 : AP.schematicId) === (0, NP.w)(RP.gameNameWithVariation) ? AP : null,
-         KN = jN && (0, pe.H)(RP.gameNameWithVariation, (ee => we(ee)), jN);
-       (0, Oe.h)(jN && (0, pe.y)(RP.gameNameWithVariation, jN));
-       const zN = Ge.featureFlags.canUseCustomLobbies && !0 === iP.canCreateCustomLobbies;
-       (0, He.useEffect)((() => {
- ... (414 more removed lines; see GitHub link above)
+       }(XE.games, XE.plans)), [XE])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1319-L1353` → after: `L334-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L334-L336) · [Before (L1319-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1319-L1353)

```diff
-     function gP(ee) {
-       let {
-         variation: Pe,
-         isSelected: Ne,
-         children: qe
-       } = ee;
-       const se = xP.d[Pe],
-         xe = (0, Ye.l)(Pe, (0, Ye.p)(se)),
-         Re = (0, ye.f)(xe),
-         Le = (0, te.g)([(0, Ye.h)(Pe, (0, Ye.c)(se))]);
-       return (0, Je.jsxs)(Me.e, {
-         as: ie.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, pe.y)(Pe),
-         replace: !0,
- ... (19 more removed lines; see GitHub link above)
+     function PE() {
+       var EE, mE;
+       return null !== (EE = null === (mE = eE(!0, !1)) || void 0 === mE ? void 0 : mE.games) && void 0 !== EE ? EE : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1356` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L339) · [Before (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1356)

```diff
-   9626: (ee, Pe, Ne) => {
+   9945: (EE, mE, XE) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1358` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L341-L343) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1358)

```diff
-       d: () => de
+       e: () => CE,
+       i: () => cE,
+       j: () => IE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1360-L1458` → after: `L345-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L345-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L345-L355) · [Before (L1360-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1360-L1458)

```diff
-     var Me = Ne(64),
-       qe = Ne(1974),
-       ye = Ne(2006),
-       Ye = Ne(3036),
-       te = Ne(1458),
-       le = Ne(1982),
-       se = Ne(1847),
-       Qe = Ne(1874),
-       xe = Ne(1373),
-       Re = Ne.n(xe),
-       Le = Ne(9619),
-       me = Ne(1411);
- 
-     function he(ee) {
-       let {
-         info: Pe,
- ... (83 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(4642),
+       pE = XE(2032),
+       lE = XE(2210),
+       UE = XE(1441),
+       DE = XE(1448);
+     class qE extends OE.e {
+       constructor() {
+         super("MemberCore delegations", ((EE, mE) => pE.b.makeSocialApiRequest("/social/membercores/mine", EE, {}, {
+           retries: mE ? 0 : 1,
+           minTimeout: 3e3
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1460-L1523` → after: `L357-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L357-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L357-L379) · [Before (L1460-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1460-L1523)

```diff
-       };
-       return (0, me.jsxs)("div", {
-         className: "ApprovalInfoPopupBody",
-         children: [(0, me.jsx)(Xe.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: Re("studio:approvalTitle")
-         }), !de && !Fe && (0, me.jsx)("div", {
-           className: "ApprovalInfoPopupLoader",
-           children: (0, me.jsx)(le.b, {})
-         }), Fe && (0, me.jsx)("div", {
-           className: "ApprovalInfoPopupError",
-           children: Fe
-         }), de && (0, me.jsxs)(me.Fragment, {
-           children: [(0, me.jsx)(he, {
-             info: de
- ... (48 more removed lines; see GitHub link above)
+       }
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
+       }
+       async end(EE) {
+         const mE = {
+             delegationId: EE
+           },
+           XE = await this.send("/social/membercores/end", mE);
+         return "ended" === XE.outcome && this.refresh(), XE
+       }
+       async endLockNow(EE) {
+         const mE = {
+           delegationId: EE
+         };
+         await this.send("/social/membercores/end-lock-now", mE), this.refresh()
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1525-L1540` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L381) · [Before (L1525-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1525-L1540)

```diff
-   },
-   9619: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => te,
-       g: () => Ye
-     });
-     var Me = Ne(459),
-       qe = Ne(1535);
-     const ye = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     const CE = new qE;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1544-L1600` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L385-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L385-L391) · [Before (L1544-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1544-L1600)

```diff
-         t: ee,
-         selectedLanguage: Pe
-       } = (0, qe.D)();
-       return {
-         statusText: Pe => ee(ye[Pe]),
-         rowText: Ne => {
-           const ye = (ee, Ne) => (0, Me.db)((0, qe.s)(Pe.code, ee), 0, Ne),
-             Ye = (Pe, Ne) => null === Ne ? Pe : ee("studio:approvalWithMinDays", {
-               value: Pe,
-               days: Ne
-             });
-           switch (Ne.kind) {
-             case "ownerAccountAge": {
-               const Pe = Ne.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: ee("studio:approvalAccountAgeLabel"),
- ... (41 more removed lines; see GitHub link above)
+         userContext: EE
+       } = (0, UE.d)();
+       (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
+       const mE = (0, OE.h)(CE, !0);
+       return mE.accountId === EE.whamm ? mE : {
+         ...mE,
+         data: null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1604-L1605` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L395-L396) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1604-L1605)

```diff
-     function te(ee) {
-       return null === ee.manualOverride && ee.rows.some((ee => "reportHold" === ee.kind && !ee.passed))
+     function cE(EE, mE) {
+       return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1608` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L399) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1608)

```diff
-   13201: (ee, Pe, Ne) => {
+   9950: (EE, mE, XE) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1613-L1615` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L403-L405) · [Before (L1613-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1613-L1615)

```diff
-       l: () => de,
-       n: () => Xe,
-       q: () => Ve
+       j: () => pE,
+       m: () => lE,
+       p: () => OE
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1617-L1669` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L407) · [Before (L1617-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1617-L1669)

```diff
-     var Me = Ne(767),
-       qe = Ne(437),
-       ye = Ne(127),
-       Ye = Ne(13210),
-       te = Ne(459);
-     const le = {
-       skyblock: [Ye.e]
-     };
-     var se = Ne(755),
-       Qe = Ne(124),
-       xe = Ne(5119),
-       Re = Ne(37),
-       Le = Ne(2398),
-       me = Ne(3123);
-     const he = {
-       listedVariations: null,
- ... (37 more removed lines; see GitHub link above)
+     var uE = XE(2742);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1694-L1716` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L411) · [Before (L1694-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1694-L1716)

```diff
-       const te = ee => {
-           const Ne = (0, Me.w)(ee),
-             qe = Pe.find((Pe => "custom" === Pe.type ? Pe.schematicId === Ne : Pe.gameNameWithVariation === ee));
-           return qe ? [...qe.recentLobbies] : []
-         },
-         le = (0, Le.getRecentGameNameWithVariationLobbiesKey)(ee),
-         se = null !== (Ye = Re.k.getItem(le)) && void 0 !== Ye ? Ye : [],
-         Qe = [...te(ee), ...se],
-         xe = [];
-       for (const Me of Qe)(0, qe.z)(Me) && !xe.includes(Me) && xe.push(Me);
-       let me = Qe;
-       if (Ne) {
-         const ee = te("classic_worlds"),
-           Pe = Qe.filter((Pe => !ee.includes(Pe)));
-         me = [...ee, ...Pe]
-       }
- ... (7 more removed lines; see GitHub link above)
+       return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1720-L1727` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L415-L421) · [Before (L1720-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1720-L1727)

```diff
-       var Pe, Ne, Me;
-       return null !== (Pe = null !== (Ne = (0, ye.j)() ? function(ee) {
-         for (const [Pe, Ne] of Object.entries(le)) {
-           const Me = [Pe, ...Ne.map((ee => (0, te.Nb)(Pe, ee)))];
-           if (Me.includes(ee)) return Me
-         }
-         return null
-       }(ee) : null) && void 0 !== Ne ? Ne : null === (Me = Qe.d[ee]) || void 0 === Me ? void 0 : Me.listedVariations) && void 0 !== Pe ? Pe : null
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE.productId);
+         return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
+           cores: mE,
+           pkg: EE
+         }]
+       })).sort(((EE, mE) => EE.cores - mE.cores))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1731-L1735` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L429-L432) · [Before (L1731-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1731-L1735)

```diff
-       var Pe, Ne;
-       const Me = de(ee);
-       if (!Me || 0 === Me.length || Me.includes(ee)) return ee;
-       const qe = Re.k.getItem((0, me.l)(ee));
-       return qe && Me.includes(qe) ? qe : null !== (Pe = null === (Ne = Qe.d[ee]) || void 0 === Ne ? void 0 : Ne.defaultListedVariation) && void 0 !== Pe ? Pe : Me[0]
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE);
+         return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
+       }))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1758-L1823` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L436) · [Before (L1758-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1758-L1823)

```diff
-       const Ne = !0 === Pe.debugResult.gameRefused,
-         ye = Ne || Pe.code === Me.m.REQUEST_TO_MATCHMAKING ? (0, Le.h)(Pe.message) : null;
-       if (null !== ye) return Fe(ee, ee((0, Le.j)(ye)), ee(Le.i[ye])), !0;
-       if (Ne) return async function(ee) {
-         const {
-           gameNameWithVariation: Pe,
-           lobbyName: Ne,
-           shownLobbyName: Me
-         } = le.gameBridge.latest("connectedGame"), qe = "classic" === Pe && (0, te.t)(Ne) ? Me : await (0, se.g)(ee, Pe, Ne);
-         return "" !== qe ? ee("general:cantJoinGame", {
-           game: qe
-         }) : ee("general:cantJoinThisGame")
-       }(ee).then((Ne => {
-         Fe(ee, Ne, Pe.message)
-       })), !0;
-       const {
- ... (50 more removed lines; see GitHub link above)
+       return EE.filter((EE => mE.includes(EE.cores)))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1826` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L439) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1826)

```diff
-   12978: (ee, Pe, Ne) => {
+   9958: (EE, mE, XE) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1828-L1834` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L441-L442) · [Before (L1828-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1828-L1834)

```diff
-       b: () => ye,
-       c: () => le,
-       d: () => Ye,
-       g: () => Qe,
-       h: () => xe,
-       i: () => Le,
-       j: () => Re
+       e: () => PE,
+       f: () => oE
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1836-L1841` → after: `L444-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L444-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L444-L456) · [Before (L1836-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1836-L1841)

```diff
-     var Me = Ne(923),
-       qe = Ne(7145);
- 
-     function ye(ee) {
-       return Ye(ee) === Me.c.gameOrPluginOnPlayerAuthRejected.code
-     }
+     var uE = XE(86),
+       OE = XE(4753),
+       pE = XE(4745),
+       lE = XE(170),
+       UE = XE(1441),
+       DE = XE(2210),
+       qE = XE(2714),
+       CE = XE(4803),
+       IE = XE(5088),
+       cE = XE(5096),
+       LE = XE(5080),
+       ME = XE(4731),
+       eE = XE(4735);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1843-L1854` → after: `L458-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L458-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L458-L466) · [Before (L1843-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1843-L1854)

```diff
-     function Ye(ee) {
-       return "object" === typeof ee && null !== ee ? ee.code : void 0
-     }
-     const te = new Set([Me.c.failedConnectionArgs.code, Me.c.failedConnectionArgs2.code, Me.c.failedConnectionArgs4.code, Me.c.failedConnectionArgs5.code]);
- 
-     function le(ee) {
-       return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && te.has(ee.code)
-     }
-     let se = 0;
- 
-     function Qe() {
-       return se++, 1 === se ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function AE(EE, mE) {
+       let {
+         customerInfo: XE
+       } = EE;
+       const uE = (0, lE.e)(XE.entitlements, mE);
+       if (void 0 !== uE) return Object.entries(XE.subscriptions).find((EE => {
+         let [, mE] = EE;
+         return mE.productId === uE.productId && mE.store === uE.store && !(0, OE.p)(mE.status)
+       }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1859` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L471) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1859)

```diff
-       return null !== (Pe = Object.keys(qe.c).find((Pe => qe.c[Pe] === ee))) && void 0 !== Pe ? Pe : null
+       return null !== (mE = EE.pendingProductId) && void 0 !== mE ? mE : EE.productId
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1862-L1869` → after: `L474-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L474-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/174.js#L474-L573) · [Before (L1862-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/174.js#L1862-L1869)

```diff
-     function Re(ee) {
-       return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Le = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function oE(EE, mE) {
+       var XE;
+       const {
+         userContext: OE
+       } = (0, UE.d)(), oE = (0, qE.usePurchasesAllowed)(), JE = mE && oE, TE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.placementId) && void 0 !== XE ? XE : null, yE = (0, uE.useRef)(EE);
+       yE.current = EE;
+       const [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(!1), [SE, iE] = (0, uE.useState)(null), [sE, RE] = (0, uE.useState)(0);
+       (0, uE.useEffect)((() => {
+         if (!JE) return;
+         let EE = !1;
+         const mE = () => {
+           (async function(EE) {
+             var mE, XE;
+             const [uE, OE] = await Promise.all([(0, eE.getBillingClient)().getSubscriptions(), null === EE ? [] : (0, ME.h)(EE.placementId)]), pE = void 0 === (null === EE || void 0 === EE ? void 0 : EE.renewalPlacementIdOf) ? void 0 : AE(uE, EE.entitlementId), lE = void 0 === pE … [truncated]
+             return [uE, null === lE ? OE : await (0, ME.h)(lE)]
+           })(yE.current).then((mE => {
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L21) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   38618: (ee, Pe, Ne) => {
+   38322: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       prefetchStoreOffers: () => UE
+     });
+     var uE = XE(25),
+       OE = XE(4731),
+       pE = XE(2407),
+       lE = XE(9968);
+ 
+     function UE(EE) {
+       let mE = !1;
+       (0, pE.d)((() => {
+         (0, OE.k)();
+         (mE || void 0 === EE ? "landingPage" === uE.e.get("gameState") : EE) && (0, lE.c)()
+       })), mE = !0
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L7` → after: `L24-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L24-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/175.js#L24-L128) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/175.js#L7)

```diff
-       g: () => Re,
+       f: () => PE,
+       h: () => AE
+     });
+     var uE = XE(86),
+       OE = XE(2742),
+       pE = XE(2714),
+       lE = XE(9945),
+       UE = XE(9950),
+       DE = XE(4731),
+       qE = XE(2032),
+       CE = XE(1448),
+       IE = XE(2739);
+ 
+     function cE(EE, mE) {
+       var XE;
+       const uE = null !== (XE = EE.settledGames) && void 0 !== XE ? XE : null;
+ ... (89 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L13-L15` → after: `L194-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/175.js#L194-L199) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/175.js#L13-L15)

```diff
-     var Me = Ne(2398);
-     let qe = !1;
-     const ye = [];
+     var uE = XE(2742);
+ 
+     function OE(EE, mE) {
+       var XE;
+       return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L18-L22` → after: `L202-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/175.js#L202-L213) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/175.js#L18-L22)

```diff
-       if (ee !== qe) {
-         qe = ee;
-         for (const ee of ye) ee()
-       }
-     }
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE.productId);
+         return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
+           cores: mE,
+           pkg: EE
+         }]
+       })).sort(((EE, mE) => EE.cores - mE.cores))
+     }
+     const lE = {
+       entitlementId: uE.F,
+       placementId: uE.N
+     };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L25-L702` → after: `L216-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L216-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/175.js#L216-L223) · [Before (L25-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/175.js#L25-L702)

```diff
-       ye.push(ee)
-     }
- 
-     function le() {
-       return qe
-     }
-     const se = [];
- 
-     function Qe() {
-       for (const ee of se) ee()
-     }
- 
-     function xe(ee) {
-       se.push(ee)
-     }
- 
- ... (662 more removed lines; see GitHub link above)
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE);
+         return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
+       }))
+     }
+ 
+     function DE(EE, mE) {
+       return EE.filter((EE => mE.includes(EE.cores)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   55419: (ee, Pe, Ne) => {
+   9985: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => pP
+       default: () => TE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L1388` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L26) · [Before (L8-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L1388)

```diff
-     var Me = Ne(2640),
-       qe = Ne(3437),
-       ye = Ne(1834),
-       Ye = Ne(1993),
-       te = Ne(4866),
-       le = Ne(3235),
-       se = Ne(5648),
-       Qe = (Ne(4672), Ne(1535)),
-       xe = Ne(4620),
-       Re = Ne(4217),
-       Le = Ne(64),
-       me = Ne(1373),
-       he = Ne.n(me),
-       ue = Ne(1974);
-     class He {
-       constructor(ee, Pe) {
- ... (1365 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(780),
+       lE = XE(2630),
+       UE = XE(1394),
+       DE = XE(7593),
+       qE = XE(1530),
+       CE = XE(1897),
+       IE = XE(2001),
+       cE = XE(2050),
+       LE = XE(1991),
+       ME = XE(7050),
+       eE = XE(1441),
+       AE = XE(9992),
+       PE = XE(10007),
+       oE = XE(1412);
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1392-L1428` → after: `L30-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L30-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L30-L99) · [Before (L1392-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1392-L1428)

```diff
-         userContext: ee
-       } = (0, te.d)();
-       (0, Me.useEffect)((() => Qe.refetchWhileShown()), []);
-       const Pe = (0, qe.i)(Qe, !0);
-       return Pe.accountId === ee.whamm ? Pe : {
-         ...Pe,
-         data: null
-       }
-     }
- 
-     function Re(ee, Pe) {
-       return null !== ee && 0 === ee.ownedCores && Pe.loaded && null === Pe.subscription
-     }
-   },
-   10047: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
- ... (21 more removed lines; see GitHub link above)
+         t: EE
+       } = (0, qE.F)(), mE = (0, cE.useNavigatePreserveSearch)(), XE = (0, OE.w)(), {
+         userContext: AE,
+         isUserContextUpdating: JE
+       } = (0, eE.d)(), {
+         feed: TE,
+         answer: bE,
+         refetch: HE
+       } = (0, PE.m)(AE, JE ? null : PE.i);
+       (0, uE.useEffect)((() => {
+         lE.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), UE.f.close({
+           gameState: "landingPage"
+         })
+       }), [XE.key]);
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1436-L1443` → after: `L103-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L103-L114) · [Before (L1436-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1436-L1443)

```diff
-       return ee.flatMap((ee => {
-         const Pe = (0, Me.t)(ee);
-         return null === Pe ? (console.warn(`Billing: a MemberCore subscription can change to ${ee}, which is no MemberCore plan`), []) : [Pe]
-       }))
-     }
- 
-     function le(ee, Pe) {
-       return ee.filter((ee => Pe.includes(ee.cores)))
+       let {
+         feed: mE
+       } = EE;
+       const XE = (0, uE.useMemo)((() => (0, AE.o)(mE.entries)), [mE]);
+       return (0, oE.jsx)(uE.Suspense, {
+         fallback: (0, oE.jsx)(IE.b, {}),
+         children: (0, oE.jsx)(JE, {
+           feed: mE,
+           entries: XE,
+           expanded: !0
+         })
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1446` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L117) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1446)

```diff
-   10064: (ee, Pe, Ne) => {
+   9992: (EE, mE, XE) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1451` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L124-L126) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1451)

```diff
-       k: () => te
+       k: () => eE,
+       o: () => ME,
+       r: () => CE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1453-L1456` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L128-L129) · [Before (L1453-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1453-L1456)

```diff
-     var Me = Ne(4728),
-       qe = Ne(2763),
-       ye = Ne(1136),
-       Ye = Ne(4724);
+     var uE = XE(9999),
+       OE = XE(460);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1458-L1470` → after: `L131-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L131-L137) · [Before (L1458-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1458-L1470)

```diff
-       appStore: "App Store",
-       googlePlay: "Google Play",
-       discord: "Discord"
-     };
- 
-     function le(ee, Pe) {
-       return null !== Pe && void 0 !== Pe ? Pe : Me.i[ee]
-     }
- 
-     function se(ee, Pe) {
-       const Ne = Object.values(ee.subscriptions).find((ee => ee.store === Pe && !(0, Me.h)(ee.status)));
-       return void 0 === Ne ? null : le(Pe, Ne.managementUrl)
-     }
+         published: "hammer",
+         achievements: "trophy",
+         played: "gamepad",
+         streakMilestone: "fire",
+         streakLost: "heart-crack"
+       },
+       lE = 3;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1472-L1477` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L139-L140) · [Before (L1472-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1472-L1477)

```diff
-     function Qe(ee, Pe) {
-       let {
-         store: Ne,
-         managementUrl: ye
-       } = ee;
-       if (!(0, Me.g)(Ne)) return null;
+     function UE(EE, mE, XE, uE) {
+       const OE = XE ? EE : EE.slice(0, uE);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1479-L1480` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L142-L144) · [Before (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1479-L1480)

```diff
-         store: Ne,
-         url: Ne === Pe || !(0, qe.e)(Pe) ? le(Ne, ye) : null
+         listed: OE,
+         more: Math.max(0, mE - OE.length),
+         canOpen: OE.length < EE.length
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1483-L1491` → after: `L147-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L147-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L147-L161) · [Before (L1483-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1483-L1491)

```diff
-     async function xe() {
-       try {
-         return function(ee) {
-           const Pe = new Map;
-           for (const {
-               store: Ne,
-               status: qe,
-               autoRenewStatus: ye,
-               managementUrl: Ye
+ 
+     function DE(EE, mE, XE, uE) {
+       switch (mE.ffKind) {
+         case "published": {
+           const EE = uE.customGamePath({
+             schematicId: mE.ffSchematicId,
+             urlId: mE.ffGameUrlId,
+             name: mE.ffGameName
+           });
+           return {
+             key: "friendsFeed:published",
+             values: {},
+             game: {
+               name: mE.ffGameName,
+               path: EE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1493-L1498` → after: `L163-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L163-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L163-L181) · [Before (L1493-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1493-L1498)

```diff
-             of Object.values(ee.subscriptions)) !(0, Me.g)(Ne) || (0, Me.h)(qe) || "willNotRenew" === ye || Pe.has(Ne) || Pe.set(Ne, le(Ne, Ye));
-           return Array.from(Pe, (ee => {
-             let [Pe, Ne] = ee;
-             return {
-               store: Pe,
-               managementUrl: Ne
+           }
+         }
+         case "achievements": {
+           const EE = mE.ffKeys.map(uE.achievementTitle).find((EE => null !== EE));
+           if (EE) {
+             const XE = mE.ffCount - 1;
+             return XE > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: EE,
+                 count: XE
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1500-L1503` → after: `L183-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L183-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L183-L238) · [Before (L1500-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1500-L1503)

```diff
-           }))
-         }(await (0, ye.m)((0, Ye.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
-       } catch (ee) {
-         return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ee), null
+           }
+           return 1 === mE.ffCount ? {
+             key: "friendsFeed:achievementsOne",
+             values: {},
+             game: null
+           } : {
+             key: "friendsFeed:achievementsMany",
+             values: {
+               count: mE.ffCount
+             },
+             game: null
+           }
+         }
+         case "played": {
+           const XE = mE.ffPlayed;
+           let pE;
+ ... (40 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1506-L1512` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L241) · [Before (L1506-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1506-L1512)

```diff
-   },
-   10070: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => ye
-     });
-     var Me = Ne(4728),
-       qe = Ne(141);
+     const qE = "\0";
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1514-L1518` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L243-L250) · [Before (L1514-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1514-L1518)

```diff
-     function ye(ee, Pe, Ne) {
-       const ye = (0, qe.e)(ee.entitlements, Pe);
-       return void 0 === ye || null === ye.expiresAt || (0, Me.f)(ye) <= Ne ? null : ye.willRenew && null === ye.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(ye.expiresAt, Ne)
+     function CE(EE, mE) {
+       return EE(mE.key, {
+         ...mE.values,
+         player: `${qE}player${qE}`,
+         game: `${qE}game${qE}`,
+         more: `${qE}more${qE}`
+       }).split(qE).map(((EE, mE) => mE % 2 === 1 ? {
+         ffSlot: EE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1520-L1522` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L252-L253) · [Before (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1520-L1522)

```diff
-         renews: !1,
-         at: (0, Me.f)(ye)
-       }
+         ffText: EE
+       })).filter((EE => !("ffText" in EE) || "" !== EE.ffText))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1538` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L257-L258) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1538)

```diff
-       return null !== ee && ee.info.store === (0, ye.getBillingStore)()
+       const mE = new Date(EE);
+       return mE.setHours(0, 0, 0, 0), mE.getTime()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1542` → after: `L262-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L262-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L262-L273) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1542)

```diff
-       return (0, Me.useMemo)((() => null === ee ? [] : (0, Ye.c)(ee)), [ee])
+       switch (EE.ffKind) {
+         case "played": {
+           const mE = EE.ffPlayed;
+           if (!("ffGame" in mE) && null === mE.ffSchematicId) return null;
+           const XE = "ffGame" in mE ? `g${mE.ffGame}` : `c${mE.ffSchematicId}`;
+           return `${EE.ffPlayer}|played|${XE}|${IE(EE.ffAt)}`
+         }
+         case "achievements":
+           return `${EE.ffPlayer}|achievements|${IE(EE.ffAt)}`;
+         default:
+           return null
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1545-L1554` → after: `L276-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L276-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L276-L292) · [Before (L1545-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1545-L1554)

```diff
-     function Qe(ee) {
-       let {
-         subscription: Pe,
-         reload: Ne
-       } = ee;
-       const Me = se(le(Pe) ? Pe.actions.changeTo : null);
-       return null === Pe || 0 === Me.length ? null : {
-         subscription: Pe,
-         levels: Me,
-         reload: Ne
+     function LE(EE, mE) {
+       if ("played" === EE.ffKind && "played" === mE.ffKind) {
+         const XE = null === EE.ffMinutes || null === mE.ffMinutes ? null : EE.ffMinutes + mE.ffMinutes;
+         return {
+           ...EE,
+           ffAt: Math.max(EE.ffAt, mE.ffAt),
+           ffMinutes: XE
+         }
+       }
+       if ("achievements" === EE.ffKind && "achievements" === mE.ffKind) {
+         const XE = Array.from(new Set([...EE.ffKeys, ...mE.ffKeys])).slice(0, uE.b);
+         return {
+           ...EE,
+           ffAt: Math.max(EE.ffAt, mE.ffAt),
+           ffKeys: XE,
+           ffCount: EE.ffCount + mE.ffCount
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1559-L1570` → after: `L298-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L298-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L298-L313) · [Before (L1559-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1559-L1570)

```diff
-       var Pe;
-       let {
-         subscription: Ne
-       } = ee;
-       const Me = le(Ne),
-         ye = se(Me ? Ne.actions.changeAtRenewalTo : null),
-         Ye = Me ? Ne.info.pendingProductId : null,
-         te = null === Ye ? null : null !== (Pe = (0, qe.t)(Ye)) && void 0 !== Pe ? Pe : null;
-       return null === Ne || 0 === ye.length && null === te ? null : {
-         subscription: Ne,
-         levels: ye,
-         movingTo: te
+       const mE = [],
+         XE = new Map;
+       for (const uE of function(EE) {
+           return EE.map((EE => {
+             if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
+             const mE = new Date(EE.ffAt),
+               XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
+             return {
+               ...EE,
+               ffAt: Math.min(EE.ffAt, XE)
+             }
+           })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
+         }(EE)) {
+         const EE = cE(uE),
+           OE = null === EE ? void 0 : XE.get(EE);
+         void 0 === OE ? (null !== EE && XE.set(EE, mE.length), mE.push(uE)) : mE[OE] = LE(mE[OE], uE)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1582-L1605` → after: `L319-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L319-L326) · [Before (L1582-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1582-L1605)

```diff
-       const Pe = (0, ye.useMemberCorePlansSold)(),
-         {
-           offer: Ne,
-           purchaseUnderWay: Me,
-           notice: qe,
-           subscribeHeld: le,
-           mountedRef: se,
-           checkOut: Qe,
-           retry: xe
-         } = (0, te.j)(Re, ee);
-       let Le = null;
-       return Pe && "unavailable" !== (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? "loaded" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && (Le = (0, Ye.g)(Ne.packages)) : Le = [], {
-         plans: Le,
-         loadFailed: Pe && "loadFailed" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind),
-         retry: xe,
-         purchaseUnderWay: Me || le,
- ... (8 more removed lines; see GitHub link above)
+       const mE = [];
+       for (const XE of EE) {
+         const EE = IE(XE.ffAt),
+           uE = mE[mE.length - 1];
+         (null === uE || void 0 === uE ? void 0 : uE.dayStart) === EE ? uE.entries.push(XE) : mE.push({
+           dayStart: EE,
+           entries: [XE]
+         })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1609` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L342) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1609)

```diff
-   10058: (ee, Pe, Ne) => {
+   10007: (EE, mE, XE) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1611` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L344-L346) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1611)

```diff
-       e: () => Se
+       e: () => lE,
+       i: () => UE,
+       m: () => qE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1613-L1637` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L348-L350) · [Before (L1613-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1613-L1637)

```diff
-     var Me = Ne(64),
-       qe = Ne(4736),
-       ye = Ne(4728),
-       Ye = Ne(141),
-       te = Ne(2991),
-       le = Ne(1458),
-       se = Ne(2212),
-       Qe = Ne(846),
-       xe = Ne(1590),
-       Re = Ne(4169),
-       Le = Ne(2742),
-       me = Ne(4765),
-       he = Ne(4772),
-       ue = Ne(10064),
-       He = Ne(10070),
-       Xe = Ne(4720),
- ... (9 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(2032),
+       pE = XE(10015);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1640-L1642` → after: `L353-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L353-L358) · [Before (L1640-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1640-L1642)

```diff
-       (0, te.h)({
-         titleKey: "payments:logInToManageSubscription"
-       })
+       return XE.e(177).then((() => XE(43475)))
+     }
+     const UE = "own";
+ 
+     function DE(EE, mE, XE) {
+       return OE.b.setFriendsFeedPrivacy(EE, mE, XE)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1647-L1649` → after: `L363-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L363-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L363-L403) · [Before (L1647-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1647-L1649)

```diff
-       const {
-         userContext: te
-       } = (0, le.d)(), Se = (0, Le.usePurchasesAllowed)(), Ze = Pe && Se, je = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.placementId) && void 0 !== Ne ? Ne : null, [Ke, ze] = (0, Me.useState)(null), [We, ke] = (0, Me.useState)(!1), [De, Je] = (0, Me.useState)(!1), … [truncated]
+       const [qE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), LE = (0, uE.useRef)({
+         userContext: EE,
+         target: mE
+       });
+       LE.current = {
+         userContext: EE,
+         target: mE
+       };
+       const ME = (0, uE.useRef)(0),
+         eE = (0, uE.useCallback)(((EE, mE) => {
+           const XE = () => LE.current.userContext === EE && LE.current.target === mE;
+           if (!XE()) return Promise.resolve(!1);
+           const uE = ++ME.current;
+           return cE(null), OE.b.getFriendsFeed(EE, mE === UE ? null : mE).then((OE => {
+             if (uE !== ME.current || !XE()) return !1;
+             const pE = null === OE.ffEntries ? null : {
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1651-L1669` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L405) · [Before (L1651-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1651-L1669)

```diff
-         if (!Ze) return;
-         let ee = !1;
-         const Pe = () => {
-           Promise.all([(0, de.getBillingClient)().getSubscriptions(), null === je ? [] : (0, Xe.k)(je)]).then((Pe => {
-             let [Ne, Me] = Pe;
-             ee || (ze({
-               for: te,
-               answer: Ne,
-               packages: Me
-             }), ke(!1))
-           }), (Pe => {
-             console.error("Billing: loading the player's subscriptions failed:", Pe), ee || ke(!0)
-           }))
-         };
-         Pe();
-         const Ne = se.d.addRefetchListener("billing", Pe);
- ... (3 more removed lines; see GitHub link above)
+         if (null !== mE) return lE(), eE(EE, mE), AE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1671-L1776` → after: `L407-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L407-L418) · [Before (L1671-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1671-L1776)

```diff
-       const Ue = Ze && null !== ee && null !== Ke && Ke.for === te,
-         we = Ue ? function(ee, Pe, Ne, Me) {
-           var qe, te, le;
-           const {
-             customerInfo: se,
-             actions: Qe
-           } = ee, xe = (0, Ye.e)(se.entitlements, Pe), Re = (0, He.b)(se, Pe, Me);
-           if (void 0 === xe || null === Re) return null;
-           const me = Object.entries(se.subscriptions).find((ee => {
-             let [, Pe] = ee;
-             return Pe.productId === xe.productId && Pe.store === xe.store && !(0, ye.h)(Pe.status)
-           }));
-           if (void 0 === me) return null;
-           const [he, Xe] = me, de = (0, Le.getBillingStore)(), Fe = null !== (qe = Xe.pendingProductId) && void 0 !== qe ? qe : Xe.productId, Se = Xe.store === de && null !== (te = Ne.find((ee => ee.productId === Fe))) && void 0 !== te ? te : null;
-           return {
-             key: he,
- ... (90 more removed lines; see GitHub link above)
+       const TE = (null === qE || void 0 === qE ? void 0 : qE.target) === mE && qE.userContext === EE ? qE : null,
+         yE = (0, uE.useMemo)((() => null !== TE && void 0 !== TE && TE.privacy ? {
+           ...TE.privacy,
+           ...oE
+         } : null), [TE, oE]);
+       let bE = "waiting";
+       return TE ? bE = "answered" : (null === IE || void 0 === IE ? void 0 : IE.target) === mE && IE.userContext === EE && (bE = "failed"), {
+         feed: null !== (XE = null === TE || void 0 === TE ? void 0 : TE.feed) && void 0 !== XE ? XE : null,
+         privacy: yE,
+         answer: bE,
+         setPrivacy: JE,
+         refetch: PE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1810` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L422) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1810)

```diff
-   9924: (ee, Pe, Ne) => {
+   10015: (EE, mE, XE) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1814-L1992` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L426-L427) · [Before (L1814-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1814-L1992)

```diff
-     const Me = {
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
- ... (163 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1850);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1994-L2009` → after: `L429-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L429-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L429-L498) · [Before (L1994-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L1994-L2009)

```diff
-     function xe(ee) {
-       return se.has(ee)
-     }
- 
-     function Re(ee) {
-       return Qe(ee) || xe(ee)
-     }
-     let Le = null;
- 
-     function me() {
-       return Le ??= Object.keys(qe.t).filter(Qe).sort(((ee, Pe) => Number(void 0 === qe.t[ee].type) - Number(void 0 === qe.t[Pe].type))), Le
-     }
- 
-     function he(ee) {
-       var Pe, Ne;
-       return ("GrayscaleArmour" === (null === (Pe = (0, Ye.e)(qe.t, ee)) || void 0 === Pe ? void 0 : Pe.type) || Object.hasOwn(ye.c, ee)) && null !== (Ne = (0, ye.g)(ee)) && void 0 !== Ne ? Ne : null
+     function pE(EE, mE, XE) {
+       const uE = {
+         ...EE
+       };
+       return uE[mE] = XE, uE
+     }
+ 
+     function lE(EE, mE, XE, lE, UE) {
+       const [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(mE);
+       CE !== mE && (IE(mE), qE(null));
+       const cE = (0, uE.useRef)({}),
+         LE = (0, uE.useRef)(0),
+         ME = (0, uE.useRef)(null),
+         eE = (0, uE.useRef)({}),
+         AE = (0, uE.useRef)(!0);
+       (0, uE.useEffect)((() => (AE.current = !0, () => {
+ ... (54 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2012-L2020` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L501) · [Before (L2012-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L2012-L2020)

```diff
-   9714: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Me,
-       h: () => qe
-     });
-     const Me = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       qe = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   9878: (ee, Pe, Ne) => {
+   9999: (EE, mE, XE) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2022-L2023` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L503-L505) · [Before (L2022-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L2022-L2023)

```diff
-       c: () => qe,
-       g: () => ye
+       b: () => uE,
+       d: () => OE,
+       e: () => pE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2025-L2027` → after: `L507-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/176.js#L507-L509) · [Before (L2025-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/176.js#L2025-L2027)

```diff
-     var Me = Ne(9787);
-     const qe = "Air",
-       ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     const uE = 50,
+       OE = ["gameAndTime", "gameOnly", "hidden"],
+       pE = ["shown", "hidden"]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   44603: (ee, Pe, Ne) => {
+   43475: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       openMobLineupPreview: () => Be,
-       openMobPreview: () => re,
-       openPetPreview: () => Ce
+       FeedRowAchievements: () => QE,
+       FriendsFeedList: () => KE,
+       default: () => BE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L29` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L31) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L29)

```diff
-     var Me = Ne(42924),
-       qe = Ne(43232),
-       ye = Ne(44610),
-       Ye = Ne(43520),
-       te = Ne(43529),
-       le = Ne(43409),
-       se = Ne(44614),
-       Qe = Ne(45424),
-       xe = Ne(45428),
-       Re = Ne(41730),
-       Le = Ne(44619),
-       me = Ne(44629),
-       he = Ne(44649),
-       ue = Ne(44652),
-       He = Ne(44806),
-       Xe = Ne(44666),
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(460),
+       UE = XE(780),
+       DE = XE(4449),
+       qE = XE(2078),
+       CE = XE(1530),
+       IE = XE(5145),
+       cE = XE(1607),
+       LE = XE(4206),
+       ME = XE(2936),
+       eE = XE(2050),
+       AE = XE(1897),
+       PE = XE(1433),
+       oE = XE(9992),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L32-L33` → after: `L34-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L34-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L34-L69) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L32-L33)

```diff
-       const Ne = function(ee) {
-         return ee.flatMap((ee => {
+       return "achievements" === EE.ffKind && mE ? EE.ffKeys.filter((EE => null !== mE.getFriendsFeedAchievementTitle(EE))) : []
+     }
+ 
+     function zE(EE) {
+       let {
+         entry: mE,
+         achievements: XE,
+         listed: uE
+       } = EE;
+       const OE = uE ? void 0 : jE(mE, XE)[0],
+         pE = void 0 !== OE && !0 === (null === XE || void 0 === XE ? void 0 : XE.hasFriendsFeedAchievementIcon(OE)) ? OE : void 0;
+       if (void 0 !== pE && XE) return (0, yE.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
+         children: (0, yE.jsx)(XE.FriendsFeedAchievementIcon, {
+           achievementKey: pE
+         })
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L35-L72` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L71-L75) · [Before (L35-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L35-L72)

```diff
-           let [Ne, Me] = ee;
-           const qe = void 0 === Me || null === (Pe = (0, Fe.j)(Ne, Me)) || void 0 === Pe ? void 0 : Pe.attachments;
-           return null !== qe && void 0 !== qe ? qe : []
-         }))
-       }(Pe).map((Pe => function(ee, Pe) {
-         const {
-           modelGlb: Ne,
-           texture: Me
-         } = Pe, qe = (0, He.g)(Pe), ye = `${(0,Xe.j)(Ne,Me)}|${qe.keepTransforms}`;
-         let Ye = Se.get(ye);
-         return Ye || (Ye = (0, Ve.h)(ee, Ne, Me, qe).then(Ve.l, (ee => {
-           throw Se.delete(ye), ee
-         })), Se.set(ye, Ye)), Ye
-       }(ee, Pe).then((ee => ({
-         attachment: Pe,
-         nodes: ee
- ... (22 more removed lines; see GitHub link above)
+           lE && (null === (EE = DE.current) || void 0 === EE || EE.focus())
+         }), [lE]), "achievements" !== mE.ffKind || !XE || 0 === qE.length) return null;
+       if (1 === qE.length) return (0, yE.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: XE.getFriendsFeedAchievementDescription(qE[0])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L74-L115` → after: `L77-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L77-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L77-L137) · [Before (L74-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L74-L115)

```diff
-       Pe.mC = (0, de.g)().yR.engine.mC;
-       const Ne = new qe.c(Pe);
-       Ne.clearColor = new Ye.g(0, 0, 0, 0), Ne.ambientColor = new Ye.d(1, 1, 1);
-       const se = new ye.d("uL", Math.PI / 2, Math.PI / 2, 1, te.k.Zero(), Ne),
-         Qe = new le.c("light", new te.k(-.1, 1, -.3), Ne);
-       return Qe.diffuse = new Ye.d(1, 1, 1), Qe.specular = new Ye.d(1, 1, 1), Qe.groundColor = new Ye.d(.5, .5, .5), Ne.onBeforeCameraRenderObservable.add((() => {
-         const ee = (0, de.g)();
-         ee.YR && ee.yR.YC.flushWithoutCulling()
-       })), pe = {
-         engine: Pe,
-         AN: Ne,
-         canvas: ee,
-         camera: se
-       }, pe
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       const IE = OE ? qE.slice(1) : qE,
+         cE = qE.length - IE.length,
+         LE = OE ? 1 / 0 : oE.b,
+         {
+           listed: ME,
+           more: eE,
+           canOpen: PE
+         } = (0, oE.h)(IE, mE.ffCount - cE, lE, LE);
+       return (0, yE.jsxs)("ul", {
+         className: "PlayerProfileFriendsFeedRowAchievements",
+         children: [ME.map(((EE, mE) => {
+           const uE = lE && mE === LE;
+           return (0, yE.jsxs)("li", {
+             ref: uE ? DE : void 0,
+             tabIndex: uE ? -1 : void 0,
+             className: "PlayerProfileFriendsFeedRowAchievementItem",
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L117-L152` → after: `L139-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L139-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L139-L178) · [Before (L117-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L117-L152)

```diff
-         engine: Te,
-         AN: oe
-       } = Ue(), ge = oe.onBeforeRenderObservable.add((() => {
-         var ee;
-         null === (ee = ne) || void 0 === ee || ee.render(Te.getDeltaTime())
-       })), Ge = null === ve ? null : Ee(ve).catch((ee => (console.error(`Mob preview: could not load ${ve}`, ee), null)));
-       return Promise.all([we(qe), Ge, Ze(Ue().AN, Je)]).then((ee => {
-         var Pe, Ne, Me, Ze;
-         let [we, Ee, Te] = ee;
-         if (pe) return;
-         const oe = (0, de.g)().yR.YC,
-           {
-             hitBoxDimensions: ge
-           } = (0, Qe.d)(qe),
-           Ge = je.d / Math.max(ge.height, ge.width);
-         if (Ae = (0, ue.g)(qe, Ge * Se, !0, !0), oe.setPosition(Ae, He, -ge.height * Ge / 2 + (null !== (Pe = null === le || void 0 === le ? void 0 : le.lift) && void 0 !== Pe ? Pe : 0) * je.f, 0), oe.setRotationEulerY(Ae, De), we.meshApi instanceof ze.e && Je.length > 0) {
- ... (20 more removed lines; see GitHub link above)
+         t: IE,
+         selectedLanguage: cE
+       } = (0, CE.F)(), LE = jE(mE, DE).length, ME = qE && LE >= 2, [eE, AE] = (0, uE.useState)(!1), PE = !ME && LE >= 2, JE = (0, oE.f)(IE, mE, OE, ME ? function(EE) {
+         return {
+           ...EE,
+           achievementTitle: () => null
+         }
+       }(pE) : pE), TE = "homePage:profileTimeAgo", bE = "streakMilestone" === mE.ffKind || "streakLost" === mE.ffKind ? null : IE(TE, {
+         time: (0, lE.O)((0, CE.q)(cE.code, TE), mE.ffAt, UE)
+       });
+       return (0, yE.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, yE.jsx)(iE, {
+           player: XE,
+           isYou: OE
+         }), (0, yE.jsx)(zE, {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L154-L156` → after: `L180-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L180-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L180-L327) · [Before (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L154-L156)

```diff
-           }(Te, Ae)
-         } else we.meshApi.updateVariation(Ae, qe, null !== ye && void 0 !== ye ? ye : "default");
-         null !== ve && null !== Ee && function(ee, Pe, Ne, Me) {
+             return "player" === EE.ffSlot ? (0, yE.jsx)(sE, {
+               player: XE,
+               isYou: OE
+             }, mE) : (0, yE.jsx)(RE, {
+               game: JE.game
+             }, mE)
+           }))
+         }), null !== bE && (0, yE.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowTime",
+           children: bE
+         }), (qE || PE && eE) && (0, yE.jsx)(QE, {
+           entry: mE,
+           achievements: DE,
+           beyondNamed: !qE
+         })]
+       })
+ ... (132 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L158-L267` → after: `L329-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L329-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L329-L444) · [Before (L158-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L158-L267)

```diff
-           const ye = We.u[ee],
-             Ye = (0, me.i)();
-           (0, me.g)(ye, null === (qe = (0, Ke.c)(Ne).meshMetadata.heldItemPositionParams) || void 0 === qe ? void 0 : qe.itemOffset, Ye);
-           const le = ke.c * Ye.MR.y,
-             Qe = Ye.usesQuaternion ? Ye.quaternion : te.g.FromEulerVector(Ye.rotation),
-             xe = new se.b(`${Pe.name}Hand`, Ue().AN);
-           xe.position.hC((0, he.b)(Ye.position, Qe, le, ye.heldModelOffsetY())), xe.rotationQuaternion = Qe, xe.MR.set(Ye.MR.x, le, Ye.MR.z), Pe.clone(`${Pe.name}Held`, xe).bZ(!0);
-           const Re = (0, de.g)().yR.YC;
-           Re.attachTransformNode(xe, Me, Re.getNamedNode(Me, "ArmRightMesh"))
-         }(ve, Ee, qe, Ae), oe.set(Ae, "aOpacity", 1);
-         const re = null !== (Ne = (0, Ke.c)(qe).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Ne ? Ne : qe;
-         ne = new Le.b, ne.thinInstMgr = oe, ne.eC = Ae, ne.uC = oe.WU(Ae, 0), ne.modelLifeformType = re, ne.nodeNameAliases = null !== (Me = null === (Ze = (0, xe.e)(re)) || void 0 === Ze ? void 0 : Ze.nodeNameAliases) && void 0 !== Me ? Me : null, ne.startAnimation(Ye, Re.e.Move … [truncated]
-       })).catch((ee => {
-         console.error(`Mob preview: could not load ${qe}`, ee)
-       })), () => {
-         pe = !0, oe.onBeforeRenderObservable.remove(ge), null !== Ae && (0, de.g)().yR.YC.delete(Ae)
- ... (94 more removed lines; see GitHub link above)
+           return null !== (mE = null === DE || void 0 === DE ? void 0 : DE.getFriendsFeedAchievementTitle(EE)) && void 0 !== mE ? mE : null
+         },
+         formatMinutes: IE.e
+       })), [UE.code, DE]), eE = mE.viewerName.toLowerCase(), AE = (0, oE.k)(XE), TE = (0, CE.q)(UE.code, "friendsFeed:today"), bE = (0, PE.s)();
+       return (0, yE.jsx)(cE.e, {
+         level: 2,
+         surface: "panel",
+         className: pE()("PlayerProfileFriendsFeedList", {
+           PlayerProfileFriendsFeedListPortrait: bE
+         }),
+         children: AE.map((EE => (0, yE.jsxs)("div", {
+           className: "PlayerProfileFriendsFeedDay",
+           children: [(0, yE.jsx)("div", {
+             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
+             children: (0, oE.e)(lE, TE, EE.dayStart, LE)
+           }), (0, yE.jsx)("ul", {
+ ... (100 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L269-L279` → after: `L446-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L446-L448) · [Before (L269-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L269-L279)

```diff
-           const ye = null !== (qe = this.placed[Me]) && void 0 !== qe ? qe : null;
-           if (!Pe[Me]) return null === ye || void 0 === ye || ye.remove(), null;
-           const Ye = (te = (Me + .5) / ee.length, le = this.aspect, (.5 - te) * je.f * le);
-           var te, le;
-           if (null !== ye && ye.figure === Ne && ye.x === Ye) return ye;
-           null === ye || void 0 === ye || ye.remove();
-           const se = {
-             figure: Ne,
-             x: Ye,
-             placed: !1,
-             remove: () => {}
+           if ("ffGame" in XE) pE = null !== (OE = uE.bloxdGame(XE.ffGame)) && void 0 !== OE ? OE : {
+             name: EE("friendsFeed:aGame"),
+             path: null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L281-L324` → after: `L450-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L450-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L450-L538) · [Before (L281-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L281-L324)

```diff
-           return se.remove = function(ee, Pe, Ne) {
-             return Te({
-               mobType: "NPC",
-               variation: null,
-               animation: ee.animation
-             }, ee, Pe, Ne)
-           }(Ne, Ye, (() => {
-             se.placed = !0, this.checkDrawn()
-           })), se
-         }));
-         for (const Me of this.placed.slice(ee.length)) null === Me || void 0 === Me || Me.remove();
-         this.placed = Ne, this.checkDrawn()
-       }
-       checkDrawn() {
-         const {
-           view: ee
- ... (28 more removed lines; see GitHub link above)
+           else pE = null === XE.ffGameName || null === XE.ffSchematicId ? {
+             name: EE("friendsFeed:aWorld"),
+             path: null
+           } : {
+             name: XE.ffGameName,
+             path: uE.customGamePath({
+               schematicId: XE.ffSchematicId,
+               urlId: XE.ffGameUrlId,
+               name: XE.ffGameName
+             })
+           };
+           return null === mE.ffMinutes ? {
+             key: "friendsFeed:played",
+             values: {},
+             game: pE
+           } : {
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L328-L356` → after: `L542-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L542-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/177.js#L542-L586) · [Before (L328-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/177.js#L328-L356)

```diff
-     Ne.d(Pe, {
-       c: () => ye,
-       g: () => Me
-     });
-     const qe = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (13 more removed lines; see GitHub link above)
+ 
+     function ME(EE) {
+       const mE = [],
+         XE = new Map;
+       for (const uE of function(EE) {
+           return EE.map((EE => {
+             if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
+             const mE = new Date(EE.ffAt),
+               XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
+             return {
+               ...EE,
+               ffAt: Math.min(EE.ffAt, XE)
+             }
+           })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
+         }(EE)) {
+         const EE = cE(uE),
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/178.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/178.js#L2)

```diff
- export const ids = [178];
+ export const ids = [178, 179];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   9878: (ee, Pe, Ne) => {
+   10031: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/178.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L7)

```diff
-       c: () => qe,
-       g: () => ye
+       e: () => OE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L1538` → after: `L8-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L8-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L2066) · [Before (L9-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L1538)

```diff
-     var Me = Ne(9787);
-     const qe = "Air",
-       ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   31045: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   37430: ee => {
-     ee.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   37437: ee => {
-     ee.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   31048: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1514 more removed lines; see GitHub link above)
+     var uE = XE(1412);
+ 
+     function OE(EE) {
+       let {
+         href: mE,
+         children: XE
+       } = EE;
+       return (0, uE.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: mE,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [XE, " ", (0, uE.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (2043 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L8` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L13) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L8)

```diff
-   38575: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       FORMER_BLOCK_IMAGE_NAMES: () => Me,
-       textureAnimationData: () => qe.p,
-       textureNameToIndex: () => qe.s
+   10022: (EE, mE, XE) => {
+     XE.d(mE, {
+       WorldCodeAiChatGptNotice: () => LE,
+       WorldCodeAiDeepSeekNotice: () => cE,
+       WorldCodeAiMistralNotice: () => IE,
+       e: () => lE,
+       h: () => CE,
+       j: () => qE,
+       k: () => DE,
+       l: () => UE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L10-L20` → after: `L15-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L15-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/179.js#L15-L64) · [Before (L10-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/179.js#L10-L20)

```diff
-     const Me = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ee => [ee, `${ee}_block`])));
-     var qe = Ne(9736)
-   },
-   9878: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => qe,
-       g: () => ye
-     });
-     var Me = Ne(9787);
-     const qe = "Air",
-       ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var uE = XE(1530),
+       OE = XE(10031),
+       pE = XE(1412);
+     const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       UE = "https://openai.com/policies/terms-of-use/",
+       DE = "https://openai.com/policies/privacy-policy/",
+       qE = "https://openai.com/enterprise-privacy/",
+       CE = "https://legal.mistral.ai/terms/privacy-policy";
+ 
+     function IE() {
+       const {
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
+           href: qE,
+ ... (34 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L2)

```diff
- export const ids = [180];
+ export const ids = [179, 180, 700];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L5` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L8) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L5)

```diff
-   42898: (ee, Pe, Ne) => {
-     var Me = Ne(42906);
+   10031: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(1412);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L34` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L11-L24) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L34)

```diff
-       for (var Pe, Ne, qe = 0, ye = ee.length, Ye = 0; Ye < ee.length;) {
-         for (Pe = ee[Ye], Ne = 0; Ye < ye && ee[Ye] === Pe;) ++Ye, ++Ne;
-         qe += Me.log2(Ne) / 7 | 0, qe += Me.log2(Pe >>> 0) / 7 | 0, qe += 2
-       }
-       return qe
-     }
-     Pe.size = qe, Pe.encode = function(ee, Pe) {
-       Pe || (Pe = new Uint8Array(qe(ee)));
-       for (var Ne, Me, ye = 0, Ye = Pe.length, te = 0; te < ee.length;) {
-         for (Ne = ee[te], Me = 0; te < ee.length && ee[te] === Ne;) ++te, ++Me;
-         for (; ye < Ye && Me >= 128;) Pe[ye++] = 128 + (127 & Me), Me >>>= 7;
-         if (ye >= Ye) throw new Error("RLE buffer overflow");
-         for (Pe[ye++] = Me, Ne >>>= 0; ye < Ye && Ne >= 128;) Pe[ye++] = 128 + (127 & Ne), Ne >>>= 7;
-         if (ye >= Ye) throw new Error("RLE buffer overflow");
-         Pe[ye++] = Ne
-       }
- ... (11 more removed lines; see GitHub link above)
+       let {
+         href: mE,
+         children: XE
+       } = EE;
+       return (0, uE.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: mE,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [XE, " ", (0, uE.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L37-L95` → after: `L27-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L27-L36) · [Before (L37-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L37-L95)

```diff
-   42906: (ee, Pe) => {
-     function Ne(ee) {
-       var Pe = 32;
-       return (ee &= -ee) && Pe--, 65535 & ee && (Pe -= 16), 16711935 & ee && (Pe -= 8), 252645135 & ee && (Pe -= 4), 858993459 & ee && (Pe -= 2), 1431655765 & ee && (Pe -= 1), Pe
-     }
-     Pe.INT_BITS = 32, Pe.INT_MAX = 2147483647, Pe.INT_MIN = -1 << 31, Pe.sign = function(ee) {
-       return (ee > 0) - (ee < 0)
-     }, Pe.abs = function(ee) {
-       var Pe = ee >> 31;
-       return (ee ^ Pe) - Pe
-     }, Pe.min = function(ee, Pe) {
-       return Pe ^ (ee ^ Pe) & -(ee < Pe)
-     }, Pe.max = function(ee, Pe) {
-       return ee ^ (ee ^ Pe) & -(ee < Pe)
-     }, Pe.isPow2 = function(ee) {
-       return !(ee & ee - 1) && !!ee
- ... (43 more removed lines; see GitHub link above)
+   10022: (EE, mE, XE) => {
+     XE.d(mE, {
+       WorldCodeAiChatGptNotice: () => LE,
+       WorldCodeAiDeepSeekNotice: () => cE,
+       WorldCodeAiMistralNotice: () => IE,
+       e: () => lE,
+       h: () => CE,
+       j: () => qE,
+       k: () => DE,
+       l: () => UE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L97-L256` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L38-L45) · [Before (L97-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L97-L256)

```diff
-     var Me = Ne(3474),
-       qe = Ne.n(Me),
-       ye = Ne(3443),
-       Ye = Ne(42898),
-       te = Ne(923),
-       le = Ne(9736),
-       se = Ne(42908);
-     const Qe = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
- ... (144 more removed lines; see GitHub link above)
+     var uE = XE(1530),
+       OE = XE(10031),
+       pE = XE(1412);
+     const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       UE = "https://openai.com/policies/terms-of-use/",
+       DE = "https://openai.com/policies/privacy-policy/",
+       qE = "https://openai.com/enterprise-privacy/",
+       CE = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L258-L309` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L47-L59) · [Before (L258-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L258-L309)

```diff
-     function Se(ee) {
-       if (0 === ee) return !0;
-       const Pe = le.e[ee];
-       return void 0 === Pe || Pe.dR || Pe.transTex || !1 === Pe.solid
-     }
- 
-     function Ze(ee) {
-       let Pe = 1 / 0,
-         Ne = -1 / 0,
-         Me = 1 / 0,
-         qe = -1 / 0;
-       for (const {
-           chunkX: me,
-           chunkZ: he,
-           heights: ue
-         }
- ... (36 more removed lines; see GitHub link above)
+     function IE() {
+       const {
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
+           href: qE,
+           children: EE("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, pE.jsx)(OE.e, {
+           href: CE,
+           children: EE("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L313-L315` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L63-L71) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L313-L315)

```diff
-       return new Promise((ee => {
-         setTimeout(ee, 0)
-       }))
+       const {
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("superBotXd:deepSeekNotice"), " ", (0, pE.jsx)(OE.e, {
+           href: lE,
+           children: EE("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L317-L323` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L73-L74) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L317-L323)

```diff
-   },
-   42908: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => qe
-     });
-     var Me = Ne(42916);
-     async function qe() {
+ 
+     function LE() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L325-L327` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/180.js#L76-L86) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/180.js#L325-L327)

```diff
-         averageColors: ee
-       } = await Ne.e(10).then((() => Ne(39170)));
-       return new Me.d(ee)
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("aiHelperChatGpt:notice"), " ", (0, pE.jsx)(OE.e, {
+           href: UE,
+           children: EE("aiHelperChatGpt:terms")
+         }), " ", (0, pE.jsx)(OE.e, {
+           href: DE,
+           children: EE("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/181.js#L4)

```diff
-   42633: (ee, Pe, Ne) => {
+   10036: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/181.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/181.js#L6-L11)

```diff
-       getBlockFaces: () => Re,
-       getBlockTextureUrl: () => Le,
-       getIngameIconUrl: () => ue,
-       getItemIconUrl: () => he,
-       getItemTextureUrl: () => me,
-       getParticleTextureUrl: () => He
+       default: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L13-L19` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/181.js#L8-L9) · [Before (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/181.js#L13-L19)

```diff
-     var Me = Ne(9818),
-       qe = Ne(9731),
-       ye = Ne(13373),
-       Ye = Ne(6199);
-     const te = new Set,
-       le = new Set;
-     let se = null;
+     var uE = XE(1530),
+       OE = XE(1412);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L21-L38` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/181.js#L11) · [Before (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/181.js#L21-L38)

```diff
-     function Qe(ee) {
-       te.has(ee) || (te.add(ee), le.add(ee), se ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${le.size} names`, [...le]), le.clear(), se = null
-       }), 1e3))
-     }
- 
-     function xe(ee, Pe) {
-       try {
-         return (0, ye.getDefaultTexture)(ee, Pe).url
-       } catch {
-         return Qe(ee), null
-       }
-     }
- 
-     function Re(ee) {
-       var Pe, Ne;
- ... (2 more removed lines; see GitHub link above)
+     function pE() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L40-L244` → after: `L13-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L13-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/181.js#L13-L244) · [Before (L40-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/181.js#L40-L244)

```diff
-         textureInfo: te,
-         texturePerSide: le
-       } = ye, se = ee => {
-         return "string" === typeof(Pe = le && Array.isArray(te) ? te[le[ee]] : te) ? xe(Pe, Ye.f.BLOCK) : Pe && "object" === typeof Pe && "animTextures" in Pe ? xe((0, Me.k)(Pe), Ye.f.BLOCK) : null;
-         var Pe
-       }, Qe = se(2);
-       return Qe ? {
-         top: Qe,
-         left: null !== (Pe = se(4)) && void 0 !== Pe ? Pe : Qe,
-         right: null !== (Ne = se(0)) && void 0 !== Ne ? Ne : Qe
-       } : null
-     }
- 
-     function Le(ee) {
-       return xe(ee.replace(/\.png$/, ""), Ye.f.BLOCK)
-     }
- ... (189 more removed lines; see GitHub link above)
+         t: EE
+       } = (0, uE.F)();
+       return (0, OE.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, OE.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: EE("homePage:termsOfService")
+         }), (0, OE.jsx)("p", {
+           children: (0, OE.jsx)("em", {
+             children: "Last updated: December 14, 2026"
+           })
+         }), (0, OE.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, OE.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, OE.jsx)("p", {
+ ... (216 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/182.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L69)

```diff
-   10018: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => te,
-       f: () => le
-     });
-     var Me = Ne(4996),
-       qe = Ne(4036),
-       ye = Ne(5174),
-       Ye = Ne(1411);
- 
-     function te(ee) {
-       let {
-         item: Pe
-       } = ee;
-       if ("giftVoucher" === Pe.kind) {
-         const ee = (0, Me.c)(Pe.pack);
- ... (50 more removed lines; see GitHub link above)
+   10040: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L73-L95` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/182.js#L8-L18) · [Before (L73-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/182.js#L73-L95)

```diff
-     Ne(9994);
-     var Me = Ne(64),
-       qe = Ne(783),
-       ye = Ne(9998),
-       Ye = Ne(1535),
-       te = Ne(2225),
-       le = Ne(1874),
-       se = Ne(1982),
-       Qe = Ne(2028),
-       xe = Ne(1974),
-       Re = Ne(6617),
-       Le = Ne(10005),
-       me = Ne(1458),
-       he = Ne(6709),
-       ue = Ne(1609),
-       He = Ne(2212),
- ... (7 more removed lines; see GitHub link above)
+     var uE = XE(2001),
+       OE = XE(86),
+       pE = XE(140),
+       lE = XE(2059),
+       UE = XE(449),
+       DE = XE(452),
+       qE = XE(2501);
+     const CE = new URL(UE.m[DE.d.PRODUCTION]),
+       IE = CE.origin,
+       cE = [qE.d, ...[CE.hostname, ...DE.G].flatMap((EE => "bloxd.dev" === EE ? [EE] : [EE, `www.${EE}`]))].map((EE => `https://${EE}`));
+     var LE = XE(1412);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L97-L302` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/182.js#L20-L41) · [Before (L97-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/182.js#L97-L302)

```diff
-     function Ke(ee) {
-       let {
-         item: Pe,
-         close: Ne
-       } = ee;
-       const {
-         t: qe
-       } = (0, Ye.D)(), {
-         userContext: ye
-       } = (0, me.d)(), {
-         friends: se
-       } = (0, He.q)(), Qe = (0, Me.useMemo)((() => (0, He.g)(se).slice(0, 5)), [se]), [Re, Le] = (0, Me.useState)(""), [he, Xe] = (0, Me.useState)(null), [Ke, ze] = (0, Me.useState)(null), We = (0, Me.useRef)(null), ke = async ee => {
-         const Me = ee.trim();
-         if ("" === Me || null !== he) return;
-         Xe(Me), ze(null);
-         const Ye = await (0, Ze.e)(ye, Pe.id, Me);
- ... (190 more removed lines; see GitHub link above)
+     function ME() {
+       const EE = (0, lE.E)();
+       return (0, OE.useEffect)((() => {
+         const mE = pE.currentUrl.getSearchParam("code");
+         pE.currentUrl.removeSearchParam("code"), null === mE && (console.error("No authorization code found in the URL"), window.close());
+         const XE = {
+           type: `oauth_authentication_${EE.providerName}`,
+           code: mE
+         };
+         for (const EE of (OE = window.location.origin) === IE ? cE : [OE]) {
+           var uE;
+           null === (uE = window.opener) || void 0 === uE || uE.postMessage(XE, EE)
+         }
+         var OE;
+         setTimeout((() => {
+           window.close()
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L239` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L4) · [Before (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L239)

```diff
-   10018: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => te,
-       f: () => le
-     });
-     var Me = Ne(4996),
-       qe = Ne(4036),
-       ye = Ne(5174),
-       Ye = Ne(1411);
- 
-     function te(ee) {
-       let {
-         item: Pe
-       } = ee;
-       if ("giftVoucher" === Pe.kind) {
-         const ee = (0, Me.c)(Pe.pack);
- ... (220 more removed lines; see GitHub link above)
+   10049: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L243-L271` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L10) · [Before (L243-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L243-L271)

```diff
-     var Me = Ne(64),
-       qe = Ne(2034),
-       ye = Ne(783),
-       Ye = Ne(459),
-       te = Ne(2162),
-       le = Ne(1609),
-       se = Ne(2066),
-       Qe = Ne(2006),
-       xe = Ne(5510);
-     const Re = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var Le = Ne(1449),
-       me = Ne(2156),
-       he = Ne(10010),
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(1392),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L273-L275` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L12-L33) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L273-L275)

```diff
-       Je = Ne(1874),
-       ve = Ne(1974),
-       pe = Ne(1411);
+       UE = XE(452),
+       DE = XE(7934),
+       qE = XE(1897),
+       CE = XE(2050),
+       IE = XE(7054),
+       cE = XE(1991),
+       LE = XE(5262),
+       ME = XE(7062),
+       eE = XE(2306),
+       AE = XE(7050),
+       PE = XE(1441),
+       oE = XE(1394),
+       JE = XE(2032),
+       TE = XE(1547),
+       yE = XE(129),
+       bE = XE(1530),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L279-L281` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L37-L40) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L279-L281)

```diff
-         status: Pe,
-         shownName: Ne,
-         onRetry: Me
+         pack: mE,
+         view: XE,
+         favourite: uE,
+         notice: OE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L284-L382` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L43-L46) · [Before (L284-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L284-L382)

```diff
-         t: qe
-       } = (0, Xe.D)();
-       return (0, pe.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, pe.jsx)(Je.b, {
-           name: "face-dizzy"
-         }), (0, pe.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === Pe ? qe("socialBar:playerNotFound", {
-             playerName: Ne
-           }) : qe("playerProfile:loadFailed")
-         }), "failed" === Pe && (0, pe.jsx)(ve.e, {
-           onClick: Me,
-           children: qe("general:tryAgain")
-         })]
-       })
- ... (83 more removed lines; see GitHub link above)
+         width: pE,
+         height: UE
+       } = DE.r.thumb, {
+         live: IE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L384-L557` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L48-L50) · [Before (L384-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L384-L557)

```diff
-       const {
-         t: Ne
-       } = (0, Xe.D)();
-       return (0, pe.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, pe.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Ne("homePage:profileReleasedGames")
-         }), 0 === Pe.length && (0, pe.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Ne("homePage:profileNoReleasedGames")
-         }), Pe.length > 0 && (0, pe.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: Pe.map((ee => (0, pe.jsx)(Te.h, {
-             source: {
-               type: "preview",
- ... (158 more removed lines; see GitHub link above)
+       return (0, SE.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, SE.jsx)(QE.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L559-L579` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L52-L74) · [Before (L559-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L559-L579)

```diff
-           className: "PlayerProfilePlayGraph",
-           children: [le && (0, pe.jsxs)(pe.Fragment, {
-             children: [(0, pe.jsx)("div", {
-               className: "PlayerProfilePlayGraphTitle SmallTextBold",
-               children: He("homePage:profileDaysPlayed")
-             }), (0, pe.jsx)("div", {
-               className: "PlayerProfilePlayGraphHidden",
-               children: He("homePage:profileDaysPlayedHidden")
-             })]
-           }), !le && (0, pe.jsxs)(pe.Fragment, {
-             children: [(0, pe.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, pe.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === qP ? He("homePage:profileDaysPlayedCountOne") : He("homePage:profileDaysPlayedCount", {
-                   count: qP.toLocaleString(de.code)
- ... (5 more removed lines; see GitHub link above)
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: (0, SE.jsxs)("div", {
+             className: "ShaderPackCardClip",
+             children: [(0, SE.jsxs)(CE.LinkPreserveSearch, {
+               to: (0, jE.ab)(mE.packId),
+               className: "ShaderPackCardLink",
+               children: [IE && (0, SE.jsx)("img", {
+                 className: "ShaderPackCardImage",
+                 src: (0, DE.u)(TE.clientSideServerUrls.s3Url, IE, XE, "thumb"),
+                 width: pE,
+                 height: UE,
+                 loading: "lazy",
+                 alt: "",
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L601-L618` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L77-L85) · [Before (L601-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L601-L618)

```diff
-                 className: "PlayerProfilePlayGraphControls",
-                 children: [(0, pe.jsx)(re.d, {
-                   options: YP,
-                   value: null !== (ye = YP.find((ee => ee.value === String(Ve)))) && void 0 !== ye ? ye : YP[0],
-                   onChange: ee => {
-                     Ze(null), Fe("last12Months" === ee.value ? "last12Months" : Number(ee.value))
-                   },
-                   compact: !0,
-                   keyboard: !0
-                 }), null !== Qe && (0, pe.jsx)(re.d, {
-                   options: lP,
-                   value: Qe,
-                   label: He("homePage:profileVisibility"),
-                   onChange: ee => {
-                     ee.value !== Qe && xe(ee.value)
-                   },
- ... (2 more removed lines; see GitHub link above)
+                 className: "ShaderPackCardText",
+                 children: [OE && (0, SE.jsx)("div", {
+                   className: lE()("ShaderPackCardNotice", {
+                     Warning: "warning" === OE.tone
+                   }),
+                   children: OE.text
+                 }), (0, SE.jsx)("div", {
+                   className: "ShaderPackCardName SmallTextBold",
+                   children: mE.name
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L621-L758` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L88-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L88-L101) · [Before (L621-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L621-L758)

```diff
-             }), (0, pe.jsx)("div", {
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: sP,
-               onPointerLeave: QP,
-               onClick: xP,
-               children: MP.map((ee => {
-                 let {
-                   start: Pe,
-                   days: Ne
-                 } = ee;
-                 const Me = function(ee) {
-                   for (const Pe of ee)
-                     if (null !== Pe && 1 === new Date(Pe.day * Ye.i).getUTCDate()) return Pe.day;
-                   return null
-                 }(Ne);
-                 return (0, pe.jsxs)("div", {
- ... (122 more removed lines; see GitHub link above)
+             }), IE && (0, SE.jsxs)("div", {
+               className: "ShaderPackCardStats",
+               children: [(0, SE.jsxs)("div", {
+                 className: "ShaderPackCardUses SmallTextBold",
+                 children: [(0, SE.jsx)(qE.d, {
+                   name: "download"
+                 }), (0, hE.F)(IE.downloads)]
+               }), uE && (0, SE.jsx)(cE.A, {
+                 onClick: uE.onToggle,
+                 isLiked: !0 === uE.isFavourite,
+                 isLoading: null === uE.isFavourite
+               })]
+             })]
+           })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L859-L878` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L105) · [Before (L859-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L859-L878)

```diff
-     var RP = Ne(10120);
-     const LP = ["playDays", "timePlayed", "matchesPlayed"],
-       mP = Ge.w;
-     var hP = Ne(6700),
-       uP = Ne(5060),
-       HP = Ne(1658);
-     const XP = {
-         playDays: "homePage:profileDaysPlayed",
-         timePlayed: "homePage:profileTimePlayed",
-         matchesPlayed: "homePage:profileMatchesPlayed"
-       },
-       dP = {
-         gameAndTime: "friendsFeed:playsGameAndTime",
-         gameOnly: "friendsFeed:playsGameOnly",
-         hidden: "friendsFeed:hidden"
-       },
- ... (4 more removed lines; see GitHub link above)
+     var sE = XE(10056);
```
