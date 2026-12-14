# Changed — Bundle Modifications Report (Part 038 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `38 / 106` (**263** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (543 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 356. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6969-L6978` → after: `L6035-L7532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6035-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6035-L7532) · [Before (L6969-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6969-L6978)

```diff
-     }
- 
-     function rx(TT, wT, NT, dT) {
-       let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const rT = yT.Object.getOwnPropertyDescriptor(TT, wT);
-       return yT.Object.defineProperty(TT, wT, dT ? NT : {
-         set(TT) {
-           setTimeout((() => {
-             NT.set.call(this, TT)
-           }), 0), rT && rT.set && rT.set.call(this, TT)
+       startIfEnabledOrStop() {
+         var pp;
+         for (const [Tp, zp] of Object.entries(null !== (pp = this._instance.config.integrations) && void 0 !== pp ? pp : {})) {
+           var op, gp, Zp;
+           zp && !(null === (op = Ig.__PosthogExtensions__) || void 0 === op || null === (op = op.integrations) || void 0 === op ? void 0 : op[Tp]) && this._loadScript(Ul[Tp], (() => {
+             var pp;
+             null === (pp = Ig.__PosthogExtensions__) || void 0 === pp || null === (pp = pp.integrations) || void 0 === pp || null === (pp = pp[Tp]) || void 0 === pp || pp.start(this._instance)
+           })), !zp && (null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (gp = gp.integrations) || void 0 === gp ? void 0 : gp[Tp]) && (null === (Zp = Ig.__PosthogExtensions__) || void 0 === Zp || null === (Zp = Zp.integrations) || void 0 === Zp || null === (Z … [truncated]
+         }
+       }
+     };
+     const dl = "autocapture",
+       Vl = "featureFlags",
+       vl = "logs",
+       Sl = "surveys";
+     var Rl = class {
+ ... (1482 more added lines; see GitHub link above)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6980-L7017` → after: `L7534-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7534-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L7534-L7828) · [Before (L6980-L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6980-L7017)

```diff
-       }), () => rx(TT, wT, rT || {}, !0)
-     }
- 
-     function xx(TT) {
-       var wT, NT, dT, yT;
-       const rT = TT.document;
-       return {
-         left: rT.scrollingElement ? rT.scrollingElement.scrollLeft : void 0 !== TT.pageXOffset ? TT.pageXOffset : rT.documentElement.scrollLeft || (null == rT ? void 0 : rT.body) && (null == (wT = Tx.parentElement(rT.body)) ? void 0 : wT.scrollLeft) || (null == (NT = null == rT ? … [truncated]
-         top: rT.scrollingElement ? rT.scrollingElement.scrollTop : void 0 !== TT.pageYOffset ? TT.pageYOffset : (null == rT ? void 0 : rT.documentElement.scrollTop) || (null == rT ? void 0 : rT.body) && (null == (dT = Tx.parentElement(rT.body)) ? void 0 : dT.scrollTop) || (null = … [truncated]
-       }
-     }
- 
-     function Yx() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
- ... (22 more removed lines; see GitHub link above)
+         alias(pp, op) {
+           return pp === this.get_property("$people_distinct_id") ? (wO.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (yg(op) && (op = this.get_distinct_id()), pp !== op ? (this._register_single( … [truncated]
+             alias: pp,
+             distinct_id: op
+           })) : (wO.warn("alias matches current distinct_id - skipping api call."), this.identify(pp), -1)) : void 0
+         }
+         set_config(pp) {
+           const op = vT({}, this.config);
+           if (Fg(pp)) {
+             var gp, Zp, Tp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip;
+             YO(this.config, xl(pp));
+             const vp = this._is_persistence_disabled();
+             if (this.persistence) {
+               const pp = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
+               var Up, rp;
+               if (pp && this.sessionPersistence !== this.persistence && (null === (Up = this.sessionPersistence) || void 0 === Up || Up.remove(), null === (rp = this.sessionPersistence) || void 0 === rp || rp.destroy()), this.persistence.update_config(this.config, op, vp), pp) th … [truncated]
+ ... (279 more added lines; see GitHub link above)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7019-L7028` → after: `L7830-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7830-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L7830-L7832) · [Before (L7019-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7019-L7028)

```diff
-       return !1
-     }
- 
-     function hx(TT, wT) {
-       return -1 !== wT.getId(TT)
-     }
- 
-     function mx(TT, wT, NT) {
-       return !("TITLE" !== TT.tagName || !NT.headTitleMutations) || -2 === wT.getId(TT)
-     }
+     };
+     const tl = "$copy_autocapture",
+       el = PO("[AutoCapture]");
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7031-L7035` → after: `L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L7835) · [Before (L7031-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7031-L7035)

```diff
-       if (uT(TT)) return !1;
-       const NT = wT.getId(TT);
-       if (!wT.has(NT)) return !0;
-       const dT = Tx.parentNode(TT);
-       return (!dT || dT.nodeType !== TT.DOCUMENT_NODE) && (!dT || Wx(dT, wT))
+       return op.length > pp ? op.slice(0, pp) + "..." : op
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7039-L7076` → after: `L7839-L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7839-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L7839-L7843) · [Before (L7039-L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7039-L7076)

```diff
-       return Boolean(TT.changedTouches)
-     }
- 
-     function Fx() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in TT && !TT.NodeList.prototype.forEach && (TT.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in TT && !TT.DOMTokenList.prototype.forEach && (TT.DOMTokenList.prototype.forEach = Array.prototype.forEach)
-     }
- 
-     function Rx(TT) {
-       const wT = {},
-         NT = (TT, NT) => {
-           const dT = {
-             value: TT,
-             parent: NT,
-             children: []
-           };
- ... (22 more removed lines; see GitHub link above)
+       if (pp.previousElementSibling) return pp.previousElementSibling;
+       let op = pp;
+       do {
+         op = op.previousSibling
+       } while (op && !kD(op));
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7079-L7100` → after: `L7846-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7846-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L7846-L8269) · [Before (L7079-L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7079-L7100)

```diff
- 
-     function Sx(TT, wT) {
-       wT(TT.value);
-       for (let NT = TT.children.length - 1; NT >= 0; NT--) Sx(TT.children[NT], wT)
-     }
- 
-     function Ax(TT, wT) {
-       return Boolean("IFRAME" === TT.nodeName && wT.getMeta(TT))
-     }
- 
-     function Dx(TT, wT) {
-       return Boolean("LINK" === TT.nodeName && TT.nodeType === TT.ELEMENT_NODE && TT.getAttribute && "stylesheet" === TT.getAttribute("rel") && wT.getMeta(TT))
-     }
- 
-     function Mx(TT, wT) {
-       var NT, dT;
- ... (6 more removed lines; see GitHub link above)
+     var Nl = class {
+         _clearPointer() {
+           this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
+         }
+         _isExcludedPointerTarget(pp) {
+           var op;
+           if (!Oa(pp)) return !0;
+           const gp = null !== (op = this._refreshConfig().css_selector_ignorelist) && void 0 !== op ? op : QD,
+             Zp = new Set;
+           let Tp = pp;
+           for (; Tp;) {
+             if (Zp.size >= 1e3 || Zp.has(Tp)) return !0;
+             Zp.add(Tp);
+             const pp = Tp,
+               op = cD(pp);
+             if (Cg(op, "ph-no-capture") || Cg(op, "ph-sensitive") || Da(pp) || gp.some((op => uD(pp, op)))) return !0;
+ ... (408 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7102-L7109` → after: `L8271-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8271-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8271-L8307) · [Before (L7102-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7102-L7109)

```diff
-       const rT = yT.getBoundingClientRect(),
-         xT = Mx(yT, wT),
-         YT = rT.height / yT.clientHeight;
-       return {
-         x: rT.x * xT.relativeScale + xT.x,
-         y: rT.y * xT.relativeScale + xT.y,
-         relativeScale: YT,
-         absoluteScale: xT.absoluteScale * YT
+     const ob = PO("[ExceptionAutocapture]"),
+       gb = () => {},
+       Zb = pp => {
+         var op;
+         if (Rg(pp)) return null !== (op = pp.__posthog_layer__) && void 0 !== op ? op : pp.__rrweb_layer__
+       };
+ 
+     function Tb(pp, op, gp) {
+       try {
+         if (!(op in pp)) return gb;
+         const Zp = {
+             next: pp[op]
+           },
+           Tp = gp((function() {
+             for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
+             return Zp.next.apply(this, op)
+ ... (21 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7114` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8323) · [Before (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7114)

```diff
-       return !!TT && (TT instanceof dr && "shadowRoot" in TT ? Boolean(TT.shadowRoot) : Boolean(Tx.shadowRoot(TT)))
+       return Fg(pp) && "clientX" in pp && "clientY" in pp && Mg(pp.clientX) && Mg(pp.clientY)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7116-L7136` → after: `L8325-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8325-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8325-L8358) · [Before (L7116-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7116-L7136)

```diff
- 
-     function fx(TT, wT) {
-       const NT = null == TT ? void 0 : TT[wT[0]];
-       return NT ? 1 === wT.length ? NT : fx(NT.cssRules, wT.slice(1)) : null
-     }
- 
-     function kx(TT) {
-       const wT = [...TT],
-         NT = wT.pop();
-       return {
-         positions: wT,
-         index: NT
-       }
-     }
- 
-     function Xx(TT) {
- ... (5 more removed lines; see GitHub link above)
+     const Ub = PO("[Product Tours]"),
+       rb = pp => {
+         var op;
+         return !pp.config.disable_product_tours && !!(null === (op = pp.persistence) || void 0 === op ? void 0 : op.get_property(Hp))
+       },
+       db = ["$set_once", "$set"],
+       Vb = PO("[SiteApps]"),
+       vb = "Error while initializing PostHog app with config id ",
+       Sb = (pp, op) => (null == pp ? void 0 : pp.then) ? pp.then(op) : op(pp),
+       Rb = "SDK is not enabled or survey functionality is not yet loaded",
+       Fb = "Disabled. Not loading surveys.";
+     var Ab = class {
+       constructor(pp, op) {
+         this._configSource = pp, this._initialClientState = op, this.name = Sl, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = … [truncated]
+           if (this._disposed) return;
+           if (this._config.disableSurveys) return;
+ ... (18 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7138-L7145` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8360-L8364) · [Before (L7138-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7138-L7145)

```diff
-       return NT
-     }
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (dx = new Proxy(dx, {
-       get: (TT, wT, NT) => ("map" === wT && console.error(Nx), Reflect.get(TT, wT, NT))
-     }));
-     class Ux {
-       constructor() {
-         rT(this, "id", 1), rT(this, "styleIDMap", new WeakMap), rT(this, "idStyleMap", new Map)
+       dispose() {
+         var pp, op, gp, Zp, Tp;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (pp = this._remoteConfigSubscription) || void 0 === pp || pp.dispose(), this._remoteConfigSubscription = void 0, null === (op = this._surveyEventReceiver) || void 0  … [truncated]
+           pp.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (Tp = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Tp || Tp.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7147-L7148` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8366-L8367) · [Before (L7147-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7147-L7148)

```diff
-       getId(TT) {
-         return this.styleIDMap.get(TT) ?? -1
+       get _config() {
+         return this._configSource.get()
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7150-L7151` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8369-L8370) · [Before (L7150-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7150-L7151)

```diff
-       has(TT) {
-         return this.styleIDMap.has(TT)
+       initialize() {
+         this.loadIfEnabled()
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7153-L7156` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8372-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8372-L8415) · [Before (L7153-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7153-L7156)

```diff
-       add(TT, wT) {
-         if (this.has(TT)) return this.getId(TT);
-         let NT;
-         return NT = void 0 === wT ? this.id++ : wT, this.styleIDMap.set(TT, NT), this.idStyleMap.set(NT, TT), NT
+       reset() {
+         var pp, op;
+         null === (pp = this._surveyManager) || void 0 === pp || null === (op = pp.clearInMemoryInProgressSurveyState) || void 0 === op || op.call(pp);
+         try {
+           var gp;
+           null === (gp = this._surveyEventReceiver) || void 0 === gp || gp.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const pp = [];
+           for (let op = 0; op < localStorage.length; op++) {
+             const gp = localStorage.key(op);
+             ((null == gp ? void 0 : gp.startsWith("seenSurvey_")) || (null == gp ? void 0 : gp.startsWith("inProgressSurvey_"))) && pp.push(gp)
+           }
+           pp.forEach((pp => localStorage.removeItem(pp)))
+         } catch (pp) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7158-L7159` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8417-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8417-L8424) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7158-L7159)

```diff
-       getStyle(TT) {
-         return this.idStyleMap.get(TT) || null
+       _completeSurveyInitialization(pp, op) {
+         var gp, Zp;
+         if (this._disposed) return;
+         this._surveyManager = pp(op), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const Tp = null === (gp = null !== (Zp = this._client) && void 0 !== Zp ? Zp : this._initialClientState) || void 0 === gp ? void 0 : gp.kv.get(Do);
+         Tp && this._registerEventOrActionBasedSurveys(Tp), bl.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7161-L7162` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8426-L8433) · [Before (L7161-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+       _handleSurveyLoadError(pp, op) {
+         this._surveyInitializationFailed = !0, bl.error(pp, op), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: pp
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: pp
+         })
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7164-L7165` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8435-L8440) · [Before (L7164-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       onSurveysLoaded(pp) {
+         return this._surveyCallbacks.push(pp), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((op => op !== pp))
+         }
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7167-L7290` → after: `L8442-L8473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8442-L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8442-L8473) · [Before (L7167-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7167-L7290)

```diff
-     }
- 
-     function lx(TT) {
-       var wT;
-       let NT = null;
-       return "getRootNode" in TT && (null == (wT = Tx.getRootNode(TT)) ? void 0 : wT.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Tx.host(Tx.getRootNode(TT)) && (NT = Tx.host(Tx.getRootNode(TT))), NT
-     }
- 
-     function bx(TT) {
-       let wT, NT = TT;
-       for (; wT = lx(NT);) NT = wT;
-       return NT
-     }
- 
-     function gx(TT) {
-       const wT = Tx.ownerDocument(TT);
- ... (108 more removed lines; see GitHub link above)
+       getSurveys(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var gp;
+         const Zp = null !== (gp = this._client) && void 0 !== gp ? gp : this._initialClientState;
+         if (!Zp || this._disposed) return;
+         if (this._config.disableSurveys) return bl.info(Fb), pp([]);
+         const Tp = Zp.kv.get(Do);
+         if (Tp && !op) return pp(Tp, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((op => {
+           let {
+             surveys: gp,
+             context: Zp
+           } = op;
+           this._disposed || pp(gp, Zp)
+ ... (16 more added lines; see GitHub link above)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7292-L7408` → after: `L8475-L8499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8475-L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8475-L8499) · [Before (L7292-L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7292-L7408)

```diff
-           const VT = {
-             texts: this.texts.map((TT => {
-               const wT = TT.node,
-                 NT = Tx.parentNode(wT);
-               return NT && "TEXTAREA" === NT.tagName && this.genTextAreaValueMutation(NT), {
-                 id: this.mirror.getId(wT),
-                 value: TT.value
-               }
-             })).filter((TT => !wT.has(TT.id))).filter((TT => this.mirror.has(TT.id))),
-             attributes: this.attributes.map((TT => {
-               const {
-                 attributes: wT
-               } = TT;
-               if ("string" === typeof wT.style) {
-                 const NT = JSON.stringify(TT.styleDiff),
-                   dT = JSON.stringify(TT._unchangedStyles);
- ... (101 more removed lines; see GitHub link above)
+         }), (pp => this._handleSurveyResponse(Zp, {
+           statusCode: 0,
+           error: pp
+         })));
+         this._getSurveysInFlightPromise = zp;
+         const Op = () => {
+           this._getSurveysInFlightPromise === zp && (this._getSurveysInFlightPromise = null)
+         };
+         zp.then((op => {
+           Op(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(op.context), pp(op.surveys, op.context))
+         }), Op).catch((pp => bl.error("Error in survey callback", pp)))
+       }
+       _sendSurveysRequest(pp, op) {
+         const gp = this._client;
+         return gp ? gp.sendRequest(pp, op) : new Promise((pp => pp({
+           statusCode: 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7410-L7420` → after: `L8501-L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8501-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8501-L8521) · [Before (L7410-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7410-L7420)

```diff
-         })), rT(this, "genAdds", ((TT, wT) => {
-           if (!this.processedNodeManager.inOtherBuffer(TT, this) && !this.addedSet.has(TT) && !this.movedSet.has(TT)) {
-             if (this.mirror.hasNode(TT)) {
-               if (mx(TT, this.mirror, this.slimDOMOptions)) return;
-               this.movedSet.add(TT);
-               let NT = null;
-               wT && this.mirror.hasNode(wT) && (NT = this.mirror.getId(wT)), NT && -1 !== NT && (this.movedMap[zx(this.mirror.getId(TT), NT)] = !0)
-             } else this.addedSet.add(TT), this.droppedSet.delete(TT);
-             Vx(TT, this.blockClass, this.blockSelector, !1) || (Tx.childNodes(TT).forEach((TT => this.genAdds(TT))), ux(TT) && Tx.childNodes(Tx.shadowRoot(TT)).forEach((wT => {
-               this.processedNodeManager.add(wT, this), this.genAdds(wT, TT)
-             })))
+         };
+         const gp = op.statusCode;
+         if (200 !== gp || !op.json) {
+           const pp = `Surveys API could not be loaded, status: ${gp}`;
+           return 0 !== gp ? bl.error(pp) : op.error || bl.warn(pp), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: pp
+             }
+           }
+         }
+         this._lastSurveyRefreshFailedAt = null;
+         const Zp = op.json.surveys || [];
+         return pp.kv.set({
+           [Do]: Zp,
+ ... (5 more added lines; see GitHub link above)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7422` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8523) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7422)

```diff
-         }))
+         }
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7424-L7427` → after: `L8525-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8525-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8525-L8556) · [Before (L7424-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7424-L7427)

```diff
-       init(TT) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
-           this[wT] = TT[wT]
-         }))
+       _registerEventOrActionBasedSurveys(pp) {
+         var op;
+         const gp = pp.filter((pp => function(pp) {
+           return !(!pp.start_date || pp.end_date)
+         }(pp) && (ol(pp) || function(pp) {
+           var op;
+           return !!(null === (op = pp.conditions) || void 0 === op || null === (op = op.actions) || void 0 === op || null === (op = op.values) || void 0 === op ? void 0 : op.length)
+         }(pp))));
+         null === (op = this._surveyEventReceiver) || void 0 === op || op.replace(gp)
+       }
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
+       }
+       _isSurveyCacheStale() {
+         var pp, op;
+         const gp = null === (pp = null !== (op = this._client) && void 0 !== op ? op : this._initialClientState) || void 0 === pp ? void 0 : pp.kv.get(ao);
+ ... (16 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7429-L7430` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8558-L8564) · [Before (L7429-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7429-L7430)

```diff
-       freeze() {
-         this.frozen = !0, this.canvasManager.freeze()
+       _notifySurveyCallbacks(pp) {
+         for (const op of this._surveyCallbacks) try {
+           if (!pp.isLoaded) return op([], pp);
+           this.getSurveys(op)
+         } catch (pp) {
+           bl.error("Error in survey callback", pp)
+         }
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7432-L7433` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8566-L8569) · [Before (L7432-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7432-L7433)

```diff
-       unfreeze() {
-         this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
+       getActiveMatchingSurveys(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!kg(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(pp, op);
+         bl.warn("init was not called")
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7435-L7436` → after: `L8571-L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8571-L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8571-L8586) · [Before (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7435-L7436)

```diff
-       isFrozen() {
-         return this.frozen
+       onActiveMatchingSurveysChanged(pp) {
+         var op, gp;
+         if (this._disposed) return () => {};
+         const Zp = {
+           callback: pp,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(Zp), this._startActiveMatchingSurveyConditions();
+         const Tp = null === (op = null !== (gp = this._client) && void 0 !== gp ? gp : this._initialClientState) || void 0 === op ? void 0 : op.kv.get(Do);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Tp && !kg(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Zp, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Zp), () => {
+           var pp;
+           Zp.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((pp => pp !== Zp)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (pp = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === pp || pp.call(this), t … [truncated]
+         }
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7438-L7439` → after: `L8588-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8588-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8588-L8590) · [Before (L7438-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7438-L7439)

```diff
-       lock() {
-         this.locked = !0, this.canvasManager.lock()
+       _startActiveMatchingSurveyConditions() {
+         var pp, op, gp;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (pp = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== pp || (this._activeMatchingSurveyConditionsUnsubscribe = null === (op = (gp = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7441-L7442` → after: `L8592-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8592-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8592-L8611) · [Before (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7441-L7442)

```diff
-       unlock() {
-         this.locked = !1, this.canvasManager.unlock(), this.emit()
+       _notifyActiveMatchingSurveyCallback(pp, op) {
+         if (this._disposed || !pp.active) return;
+         const gp = ++pp.revision,
+           Zp = Zp => {
+             if (!this._disposed && pp.active && gp === pp.revision) try {
+               const gp = null != op ? op : {
+                   isLoaded: !0
+                 },
+                 Tp = JSON.stringify([Zp, gp]);
+               if (Tp === pp.lastResult) return;
+               pp.lastResult = Tp, pp.callback(Zp, gp)
+             } catch (pp) {
+               bl.error("Error in active matching surveys callback", pp)
+             }
+           };
+         try {
+ ... (4 more added lines; see GitHub link above)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7444-L7445` → after: `L8613-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8613-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8613-L8618) · [Before (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       _getSurveyById(pp) {
+         let op = null;
+         return this.getSurveys((gp => {
+           var Zp;
+           op = null !== (Zp = gp.find((op => op.id === pp))) && void 0 !== Zp ? Zp : null
+         })), op
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7447-L7455` → after: `L8620-L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8620-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8620-L8722) · [Before (L7447-L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7447-L7455)

```diff
-     }
- 
-     function ax(TT, wT) {
-       TT.delete(wT), Tx.childNodes(wT).forEach((wT => ax(TT, wT)))
-     }
- 
-     function px(TT, wT) {
-       return 0 !== TT.size && nx(TT, wT)
-     }
+       _checkSurveyEligibility(pp) {
+         if (kg(this._surveyManager)) return {
+           eligible: !1,
+           reason: Rb
+         };
+         const op = "string" == typeof pp ? this._getSurveyById(pp) : pp;
+         return op ? this._surveyManager.checkSurveyEligibility(op) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
+       }
+       _checkSurveyRenderability(pp) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+ ... (87 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7457-L7460` → after: `L8724-L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8724-L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8724-L8741) · [Before (L7457-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7457-L7460)

```diff
-     function nx(TT, wT) {
-       if (TT.has(wT)) return !0;
-       const NT = Tx.parentNode(wT);
-       return !!NT && nx(TT, NT)
+     function yb(pp, op, gp) {
+       if (kg(pp)) return !1;
+       switch (gp) {
+         case "exact":
+           return pp === op;
+         case "contains": {
+           const gp = op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(gp, "i").test(pp)
+         }
+         case "regex":
+           try {
+             return new RegExp(op).test(pp)
+           } catch (pp) {
+             return !1
+           }
+         default:
+ ... (2 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7462-L7465` → after: `L8743-L9012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8743-L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L8743-L9012) · [Before (L7462-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7462-L7465)

```diff
-     let vx;
-     const Jx = TT => {
-         if (!vx) return TT;
-         return function() {
+     var sb = class {
+         constructor(pp) {
+           this._instance = pp, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new hI, this._checkStep = (pp, op) => this._checkStepEvent(pp, op) && this._checkStepUrl(pp, op) && this._checkStepElement(pp, op) && this._checkStepProperties(p … [truncated]
+         }
+         init() {
+           var pp, op;
+           yg(null === (pp = this._instance) || void 0 === pp ? void 0 : pp._addCaptureHook) || (this._captureHookUnsubscribe = null === (op = this._instance) || void 0 === op ? void 0 : op._addCaptureHook(((pp, op) => {
+             this.on(pp, op)
+           })))
+         }
+         dispose() {
+           var pp, op;
+           null === (pp = this._captureHookUnsubscribe) || void 0 === pp || pp.call(this), this._captureHookUnsubscribe = void 0, null === (op = this._instance) || void 0 === op || null === (op = op.autocapture) || void 0 === op || op.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(pp) {
+           var op, gp;
+ ... (254 more added lines; see GitHub link above)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7467` → after: `L9014-L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9014-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9014-L9015) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7467)

```diff
-             return TT(...arguments)
+             var pp;
+             null === (pp = this._onActivationChanged) || void 0 === pp || pp.call(this)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7469-L7470` → after: `L9017-L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9017-L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9017-L9077) · [Before (L7469-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7469-L7470)

```diff
-             if (vx && !0 === vx(wT)) return;
-             throw wT
+             this._getLogger().error("Error while handling activated items change", pp)
+           }
+         }
+         _getRawActivationTimestamps() {
+           var pp;
+           const op = this._getActivationTimestampsKey();
+           if (!op) return {};
+           const gp = null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp ? void 0 : pp.props[op];
+           return gp && "object" == typeof gp ? gp : {}
+         }
+         _recordActivationTimestamp(pp) {
+           if (!this._getActivationTimestampsKey()) return;
+           const op = this._getRawActivationTimestamps();
+           this._writeActivationTimestamps(vT(vT({}, op), {}, {
+             [pp]: Date.now()
+           }))
+ ... (45 more added lines; see GitHub link above)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7474-L7558` → after: `L9097-L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9097-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9097-L9099) · [Before (L7474-L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7474-L7558)

```diff
-       Ox = [];
- 
-     function Cx(TT) {
-       try {
-         if ("composedPath" in TT) {
-           const wT = TT.composedPath();
-           if (wT.length) return wT[0]
-         } else if ("path" in TT && TT.path.length) return TT.path[0]
-       } catch {}
-       return TT && TT.target
-     }
- 
-     function Zx(TT, wT) {
-       const NT = new sx;
-       Ox.push(NT), NT.init(TT);
-       const [dT, yT] = tr(), rT = new dT(Jx(NT.processMutations.bind(NT)));
- ... (69 more removed lines; see GitHub link above)
+       Lb = class extends Jb {
+         constructor(pp, op) {
+           super(pp, op)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7560-L7584` → after: `L9101-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9101-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9101-L9113) · [Before (L7560-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7560-L7584)

```diff
-         GT.push(wx(xT, YT, NT))
-       })), Jx((() => {
-         GT.forEach((TT => TT()))
-       }))
-     }
- 
-     function tx(TT) {
-       let {
-         scrollCb: wT,
-         doc: NT,
-         mirror: dT,
-         blockClass: yT,
-         blockSelector: rT,
-         sampling: xT
-       } = TT;
-       const YT = Jx(yx(Jx((TT => {
- ... (9 more removed lines; see GitHub link above)
+         _getActivatedKey() {
+           return Bo
+         }
+         _getActivatedSessionKey() {
+           return Io
+         }
+         _getActivationTimestampsKey() {
+           return bo
+         }
+         _writeActivationTimestamps(pp) {
+           var op;
+           null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op || op.register({
+             $surveys_activated_timestamps: pp
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7603-L7605` → after: `L9116-L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9116-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9116-L9118) · [Before (L7603-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7603-L7605)

```diff
-         if (wT.parentStyleSheet) {
-           const TT = Array.from(wT.parentStyleSheet.cssRules).indexOf(wT);
-           NT.unshift(TT)
+         _clearActivationTimestampsStore() {
+           var pp;
+           null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp || pp.unregister("$surveys_activated_timestamps")
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7607-L7632` → after: `L9120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9120) · [Before (L7607-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7607-L7632)

```diff
-         return NT
-       }(TT, [])
-     }
- 
-     function wY(TT, wT, NT) {
-       let dT, yT;
-       return TT ? (TT.ownerNode ? dT = wT.getId(TT.ownerNode) : yT = NT.getId(TT), {
-         styleId: yT,
-         id: dT
-       }) : {}
-     }
- 
-     function NY(TT, wT) {
-       let {
-         mirror: NT,
-         stylesheetManager: dT
- ... (10 more removed lines; see GitHub link above)
+         _shouldPersistArmedActivation(pp) {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7634-L7636` → after: `L9122-L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9122-L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9122-L9132) · [Before (L7634-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7634-L7636)

```diff
-           return null == (TT = oT.get) ? void 0 : TT.call(this)
-         },
-         set(TT) {
+           let gp;
+           this._getItems((op => {
+             gp = op.find((op => op.id === pp))
+           }));
+           const Zp = null == gp || null === (op = gp.appearance) || void 0 === op ? void 0 : op.surveyPopupDelaySeconds;
+           return Mg(Zp) && Zp > 0
+         }
+         _getShownEventName() {
+           return FB
+         }
+         _getItems(pp) {
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7638-L7641` → after: `L9134-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9134-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9134-L9140) · [Before (L7638-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7638-L7641)

```diff
-           const NT = null == (wT = oT.set) ? void 0 : wT.call(this, TT);
-           if (null !== YT && -1 !== YT) try {
-             dT.adoptStyleSheets(TT, YT)
-           } catch (yT) {}
+           null === (op = this._instance) || void 0 === op || op.getSurveys(pp)
+         }
+         _cancelPendingItem(pp) {
+           var op;
+           null === (op = this._instance) || void 0 === op || op.cancelPendingSurvey(pp)
+         }
+         _getLogger() {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7644-L7700` → after: `L9143-L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9143-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9143-L9147) · [Before (L7644-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7644-L7700)

```diff
-       }), Jx((() => {
-         Object.defineProperty(wT, "adoptedStyleSheets", {
-           configurable: oT.configurable,
-           enumerable: oT.enumerable,
-           get: oT.get,
-           set: oT.set
-         })
-       }))) : () => {}
-     }
- 
-     function dY(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const NT = TT.doc.defaultView;
-       if (!NT) return () => {};
-       let dT;
-       ! function(TT, wT) {
- ... (41 more removed lines; see GitHub link above)
+         _setActivatedItems(pp) {
+           var op;
+           null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op || op.register({
+             $surveys_activated: pp
+           })
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7702-L7997` → after: `L9149-L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9149-L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9149-L9152) · [Before (L7702-L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7702-L7997)

```diff
-       }(TT, wT);
-       let yT = () => {};
-       TT.recordDOM && ([dT, yT] = Zx(TT, TT.doc));
-       const rT = function(TT) {
-           let {
-             mousemoveCb: wT,
-             sampling: NT,
-             doc: dT,
-             mirror: yT
-           } = TT;
-           if (!1 === NT.mousemove) return () => {};
-           const rT = "number" === typeof NT.mousemove ? NT.mousemove : 50,
-             xT = "number" === typeof NT.mousemoveCallback ? NT.mousemoveCallback : 500;
-           let YT, GT = [];
-           const oT = yx(Jx((TT => {
-               const NT = Date.now() - YT;
- ... (280 more removed lines; see GitHub link above)
+         _setActivatedSession(pp) {
+           var op;
+           null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op || op.register({
+             $surveys_activated_session: pp
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7999-L8040` → after: `L9154-L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9154-L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9154-L9168) · [Before (L7999-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7999-L8040)

```diff
-         })), Jx((() => {
-           rT.CSSStyleSheet.prototype.insertRule = xT, rT.CSSStyleSheet.prototype.deleteRule = YT, GT && (rT.CSSStyleSheet.prototype.replace = GT), oT && (rT.CSSStyleSheet.prototype.replaceSync = oT), Object.entries(VT).forEach((TT => {
-             let [wT, NT] = TT;
-             NT.prototype.insertRule = hT[wT].insertRule, NT.prototype.deleteRule = hT[wT].deleteRule
-           }))
-         }))
-       }(TT, {
-         win: NT
-       }), mT = NY(TT, TT.doc), WT = function(TT, wT) {
-         let {
-           styleDeclarationCb: NT,
-           mirror: dT,
-           ignoreCSSAttributes: yT,
-           stylesheetManager: rT
-         } = TT, {
-           win: xT
- ... (26 more removed lines; see GitHub link above)
+         }
+         _clearActivatedSession() {
+           var pp;
+           null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp || pp.unregister("$surveys_activated_session")
+         }
+         _isItemPermanentlyIneligible() {
+           return !1
+         }
+         _activationOutcome(pp, op, gp) {
+           var Zp;
+           if (pp === yB && !1 === (null == gp || null === (Zp = gp.properties) || void 0 === Zp ? void 0 : Zp.$survey_completed)) return "ignore";
+           let Tp;
+           return this._getItems((pp => {
+             Tp = pp.find((pp => pp.id === op))
+           })), !Tp || function(pp) {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8042-L8086` → after: `L9170-L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9170-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9170-L9190) · [Before (L8042-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8042-L8086)

```diff
-             const [oT] = xT;
-             if (yT.has(oT)) return GT.apply(wT, [oT]);
-             const {
-               id: VT,
-               styleId: hT
-             } = wY(null == (YT = wT.parentRule) ? void 0 : YT.parentStyleSheet, dT, rT.styleMirror);
-             return (VT && -1 !== VT || hT && -1 !== hT) && NT({
-               id: VT,
-               styleId: hT,
-               remove: {
-                 property: oT
-               },
-               index: TY(wT.parentRule)
-             }), TT.apply(wT, xT)
-           }))
-         }), Jx((() => {
- ... (29 more removed lines; see GitHub link above)
+             return ol(pp) && !!(null === (op = pp.conditions) || void 0 === op || null === (op = op.events) || void 0 === op ? void 0 : op.repeatedActivation) || "always" === pp.schedule
+           }(Tp) ? pp === FB ? "consume" : "ignore" : pp === FB ? "persist" : pp === AB || pp === yB ? "consume" : "ignore"
+         }
+         getSurveys() {
+           return this.getActivatedIds()
+         }
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
+         }
+       },
+       kb = class {
+         constructor(pp) {
+           this._instance = pp
+         }
+         initialize() {}
+         get(pp) {
+ ... (5 more added lines; see GitHub link above)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8088-L8166` → after: `L9192-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9192-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9192-L9273) · [Before (L8088-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8088-L8166)

```diff
-         }));
-         return yT.push((() => {
-           dT.FontFace = xT
-         })), yT.push(YT), Jx((() => {
-           yT.forEach((TT => TT()))
-         }))
-       }(TT)));
-       const FT = function(TT) {
-           const {
-             doc: wT,
-             mirror: NT,
-             blockClass: dT,
-             blockSelector: yT,
-             selectionCb: rT
-           } = TT;
-           let xT = !0;
- ... (63 more removed lines; see GitHub link above)
+           return op
+         }
+         set(pp, op) {
+           this._instance.register("string" == typeof pp ? {
+             [pp]: op
+           } : pp)
+         }
+         remove(pp) {
+           "string" != typeof pp ? pp.forEach((pp => this._instance.unregister(pp))) : this._instance.unregister(pp)
+         }
+       },
+       Mb = class {
+         constructor(pp) {
+           this._instance = pp
+         }
+         get() {
+ ... (66 more added lines; see GitHub link above)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8168` → after: `L9275-L9288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9275-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9275-L9288) · [Before (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8168)

```diff
-         rT(this, "iframeIdToRemoteIdMap", new WeakMap), rT(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = TT
+         this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Wb, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = ne … [truncated]
+           const pp = this._hasStatusZeroCircuitBreakerTripped();
+           this._consecutiveStatusZeroFailures = 0, pp && this.reloadFeatureFlags()
+         }, this._refreshIfDue = () => {
+           var pp, op;
+           const gp = this._refreshIntervalMs,
+             Zp = null !== (pp = this._dueRefreshIntervalMs) && void 0 !== pp ? pp : gp;
+           yg(gp) || yg(Zp) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (op = this._lastRefreshAt) && void 0 !== op ? op : 0) < Zp || (this._dueRefreshIntervalMs = this._hadUserInteraction || !t … [truncated]
+         }, this._onUserInteraction = () => {
+           this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
+         }, this._onVisibilityChange = () => {
+           var pp;
+           "visible" === (null === (pp = this._document) || void 0 === pp ? void 0 : pp.visibilityState) && this._resumeConfiguredInterval()
+         }, this._configSource = pp
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8170-L8174` → after: `L9290-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9290-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9290-L9292) · [Before (L8170-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8170-L8174)

```diff
-       getId(TT, wT, NT, dT) {
-         const yT = NT || this.getIdToRemoteIdMap(TT),
-           rT = dT || this.getRemoteIdToIdMap(TT);
-         let xT = yT.get(wT);
-         return xT || (xT = this.generateIdFn(), yT.set(wT, xT), rT.set(xT, wT)), xT
+       get _crossTabPersistence() {}
+       _onConfigUpdated() {
+         this._client && this._syncAutomaticRefresh()
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8176-L8179` → after: `L9294-L9302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9294-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9294-L9302) · [Before (L8176-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8176-L8179)

```diff
-       getIds(TT, wT) {
-         const NT = this.getIdToRemoteIdMap(TT),
-           dT = this.getRemoteIdToIdMap(TT);
-         return wT.map((wT => this.getId(TT, wT, NT, dT)))
+       setup(pp) {
+         try {
+           this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
+         } catch (pp) {
+           this._window = void 0, this._document = void 0
+         }
+         return this._initializingClient = pp, this._logger = pp.logger.createLogger("[FeatureFlags]"), Sb(pp.kv.initialize(), (() => {
+           this._initializingClient === pp && (this._initializingClient = void 0, this._client = pp, this._finishSetup(pp))
+         }))
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8181-L8185` → after: `L9304-L9308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9304-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9304-L9308) · [Before (L8181-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8181-L8185)

```diff
-       getRemoteId(TT, wT, NT) {
-         const dT = NT || this.getRemoteIdToIdMap(TT);
-         if ("number" !== typeof wT) return wT;
-         const yT = dT.get(wT);
-         return yT || -1
+       _finishSetup(pp) {
+         var op;
+         if (this._client === pp) return this._window && fO(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = pp.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagVal … [truncated]
+           this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
+         })), this._rebuildEventProperties(), this.initialize()
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8187-L8189` → after: `L9310-L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9310-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9310-L9311) · [Before (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8187-L8189)

```diff
-       getRemoteIds(TT, wT) {
-         const NT = this.getRemoteIdToIdMap(TT);
-         return wT.map((wT => this.getRemoteId(TT, wT, NT)))
+       _resumeConfiguredInterval() {
+         this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8191-L8193` → after: `L9313-L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9313-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9313-L9321) · [Before (L8191-L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8191-L8193)

```diff
-       reset(TT) {
-         if (!TT) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(TT), this.iframeRemoteIdToIdMap.delete(TT)
+       _syncAutomaticRefresh() {
+         var pp;
+         const op = this._config.refreshIntervalMs,
+           gp = !this._config.remoteRequestsDisabled && this._document && !yg(op) && op > 0 ? op : void 0;
+         this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = gp), gp !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), yg(gp) || (this._refreshIntervalMs = gp, this._dueRefreshIntervalMs = gp, this._scheduleNextRefresh(), (null === (pp = this._document) || … [truncated]
+           fO(this._document, pp, this._onUserInteraction, {
+             capture: !0
+           })
+         })))))
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8195-L8197` → after: `L9323-L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9323-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9323-L9324) · [Before (L8195-L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(TT) {
-         let wT = this.iframeIdToRemoteIdMap.get(TT);
-         return wT || (wT = new Map, this.iframeIdToRemoteIdMap.set(TT, wT)), wT
+       _scheduleNextRefresh() {
+         yg(this._refreshIntervalMs) || (yg(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8199-L8201` → after: `L9326-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9326-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9326-L9333) · [Before (L8199-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(TT) {
-         let wT = this.iframeRemoteIdToIdMap.get(TT);
-         return wT || (wT = new Map, this.iframeRemoteIdToIdMap.set(TT, wT)), wT
+       _stopAutomaticRefresh() {
+         var pp, op;
+         yg(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (pp = this._document) || void 0 === pp || null === (op = pp.removeEventListener) || void 0 === op || op.call(pp, "visibilitychange", this._onVisibilityChange), HO( … [truncated]
+           var op, gp;
+           null === (op = this._document) || void 0 === op || null === (gp = op.removeEventListener) || void 0 === gp || gp.call(op, pp, this._onUserInteraction, {
+             capture: !0
+           })
+         }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8203-L8206` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9335-L9336) · [Before (L8203-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8203-L8206)

```diff
-     }
-     class YY {
-       constructor(TT) {
-         rT(this, "iframes", new WeakMap), rT(this, "crossOriginIframeMap", new WeakMap), rT(this, "crossOriginIframeMirror", new xY(JT)), rT(this, "crossOriginIframeStyleMirror"), rT(this, "crossOriginIframeRootIdMap", new WeakMap), rT(this, "mirror"), rT(this, "mutationCb"), rT( … [truncated]
+       destroy() {
+         this._dispose()
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8208-L8209` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9338-L9339) · [Before (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8208-L8209)

```diff
-       addIframe(TT) {
-         this.iframes.set(TT, !0), TT.contentWindow && this.crossOriginIframeMap.set(TT.contentWindow, TT)
+       dispose() {
+         this._dispose()
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8211-L8212` → after: `L9341-L9343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9341-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9341-L9343) · [Before (L8211-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8211-L8212)

```diff
-       addLoadListener(TT) {
-         this.loadListener = TT
+       _dispose() {
+         var pp, op, gp;
+         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Qo"), this._settleReloads(this._activeReloads, "Qo"), this._client && (this._clearDebouncer(), null … [truncated]
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8214-L8235` → after: `L9345-L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9345-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9345-L9346) · [Before (L8214-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8214-L8235)

```diff
-       attachIframe(TT, wT) {
-         var NT, dT;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(TT),
-             nextId: null,
-             node: wT
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (NT = TT.contentWindow) || NT.addEventListener("message", this.handleMessage.bind(this))), null == (dT = this.loadListener) || dT.call(this, TT), TT.contentDocument && TT.contentDocument.adoptedStyleSheets && TT.contentDocumen … [truncated]
-       }
-       handleMessage(TT) {
-         const wT = TT;
- ... (6 more removed lines; see GitHub link above)
+       get _config() {
+         return this._configSource.get()
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8237` → after: `L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9348) · [Before (L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8237)

```diff
-       transformCrossOriginEvent(TT, wT) {
+       _prop(pp) {
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8239-L8311` → after: `L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9350) · [Before (L8239-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8239-L8311)

```diff
-         switch (wT.type) {
-           case Lx.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(TT), this.crossOriginIframeStyleMirror.reset(TT), this.replaceIdOnNode(wT.data.node, TT);
-             const NT = wT.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(TT, NT), this.patchRootIdOnNode(wT.data.node, NT), {
-               timestamp: wT.timestamp,
-               type: Lx.IncrementalSnapshot,
-               data: {
-                 source: Ex.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(TT),
-                   nextId: null,
-                   node: wT.data.node
-                 }],
-                 removes: [],
-                 texts: [],
- ... (57 more removed lines; see GitHub link above)
+         return this._bootstrapState && pp in this._bootstrapState ? this._bootstrapState[pp] : null === (op = this._client) || void 0 === op ? void 0 : op.kv.get(pp)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8313-L8315` → after: `L9352-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9352-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9352-L9357) · [Before (L8313-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8313-L8315)

```diff
-       replace(TT, wT, NT, dT) {
-         for (const yT of dT)(Array.isArray(wT[yT]) || "number" === typeof wT[yT]) && (Array.isArray(wT[yT]) ? wT[yT] = TT.getIds(NT, wT[yT]) : wT[yT] = TT.getId(NT, wT[yT]));
-         return wT
+       _clearBootstrapState() {
+         return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
+       }
+       _fallBackToPersistedFlags() {
+         var pp;
+         return !yg(null === (pp = this._client) || void 0 === pp ? void 0 : pp.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8317-L8318` → after: `L9359-L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9359-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9359-L9363) · [Before (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8317-L8318)

```diff
-       replaceIds(TT, wT, NT) {
-         return this.replace(this.crossOriginIframeMirror, TT, wT, NT)
+       _set(pp) {
+         this._persist((() => {
+           var op;
+           return null === (op = this._client) || void 0 === op ? void 0 : op.kv.set(pp)
+         }))
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8320-L8321` → after: `L9365-L9392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9365-L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9365-L9392) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8320-L8321)

```diff
-       replaceStyleIds(TT, wT, NT) {
-         return this.replace(this.crossOriginIframeStyleMirror, TT, wT, NT)
+       _markCrossTabFeatureFlagSnapshot(pp, op, gp) {
+         if (!this._crossTabPersistence || !pp.$enabled_feature_flags) return;
+         const Zp = this._prop("$enabled_feature_flags") || {},
+           Tp = pp.$enabled_feature_flags || {},
+           zp = op.flags || op.featureFlags,
+           Op = op.flags ? Object.entries(op.flags).filter((pp => {
+             let [, op] = pp;
+             return !(null == op ? void 0 : op.failed)
+           })).map((pp => {
+             let [op] = pp;
+             return op
+           })) : [],
+           Bp = !!op.errorsWhileComputingFlags && !!op.flags,
+           qp = Bp ? Op : gp && !Sg(zp) ? Object.keys(zp || {}) : Array.from(new Set([...Object.keys(Zp), ...Object.keys(Tp)])),
+           Cp = this._prop("$feature_flag_payloads") || {},
+           ip = pp.$feature_flag_payloads || {},
+ ... (12 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8323-L8325` → after: `L9394-L9397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9394-L9397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9394-L9397) · [Before (L8323-L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8323-L8325)

```diff
-       replaceIdOnNode(TT, wT) {
-         this.replaceIds(TT, wT, ["id", "rootId"]), "childNodes" in TT && TT.childNodes.forEach((TT => {
-           this.replaceIdOnNode(TT, wT)
+       _remove(pp) {
+         this._persist((() => {
+           var op;
+           return null === (op = this._client) || void 0 === op ? void 0 : op.kv.remove(pp)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8328-L8330` → after: `L9400-L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9400-L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9400-L9440) · [Before (L8328-L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8328-L8330)

```diff
-       patchRootIdOnNode(TT, wT) {
-         TT.type === qx.Document || TT.rootId || (TT.rootId = wT), "childNodes" in TT && TT.childNodes.forEach((TT => {
-           this.patchRootIdOnNode(TT, wT)
+       _persist(pp) {
+         try {
+           pp()
+         } catch (pp) {
+           this._logger.error("Failed to update feature flag persistence", pp)
+         }
+       }
+       _rebuildEventProperties() {
+         const pp = {};
+         for (const Zp of [Dp, rp, lp, dp]) {
+           const op = this._prop(Zp);
+           yg(op) || (pp[Zp] = op)
+         }
+         this._baseEventProperties = pp;
+         const op = vT({}, pp),
+           gp = this._prop(jp);
+ ... (25 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8333-L8336` → after: `L9443-L9458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9443-L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9443-L9458) · [Before (L8333-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8333-L8336)

```diff
-     }
-     class GY {
-       constructor(TT) {
-         rT(this, "shadowDoms", new WeakSet), rT(this, "mutationCb"), rT(this, "scrollCb"), rT(this, "bypassOptions"), rT(this, "mirror"), rT(this, "restoreHandlers", []), this.mutationCb = TT.mutationCb, this.scrollCb = TT.scrollCb, this.bypassOptions = TT.bypassOptions, this.mir … [truncated]
+       initialize() {
+         var pp, op;
+         const gp = this._config,
+           Zp = null !== (pp = null === (op = gp.bootstrap) || void 0 === op ? void 0 : op.featureFlags) && void 0 !== pp ? pp : {};
+         if (Object.keys(Zp).length) {
+           var Tp, zp;
+           const pp = null !== (Tp = null === (zp = gp.bootstrap) || void 0 === zp ? void 0 : zp.featureFlagPayloads) && void 0 !== Tp ? Tp : {},
+             op = Object.keys(Zp).filter((pp => !yg(Zp[pp]))).reduce(((pp, op) => (pp[op] = Zp[op], pp)), {}),
+             Op = Object.keys(pp).filter((pp => op[pp])).reduce(((op, gp) => (op[gp] = pp[gp], op)), {});
+           return this._receivedFeatureFlags({
+             featureFlags: op,
+             featureFlagPayloads: Op
+           }, void 0, {
+             persist: !1
+           })
+         }
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8338-L8339` → after: `L9460-L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9460-L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9460-L9481) · [Before (L8338-L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8338-L8339)

```diff
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
+       updateFlags(pp, op, gp) {
+         var Zp, Tp;
+         const zp = (null == gp ? void 0 : gp.merge) && null !== (Zp = this._prop("$enabled_feature_flags")) && void 0 !== Zp ? Zp : {},
+           Op = (null == gp ? void 0 : gp.merge) && null !== (Tp = this._prop("$feature_flag_payloads")) && void 0 !== Tp ? Tp : {},
+           Dp = vT(vT({}, zp), pp),
+           ap = vT(vT({}, Op), op),
+           Bp = {};
+         for (const [Ip, lp] of Object.entries(Dp)) Bp[Ip] = {
+           key: Ip,
+           enabled: iz(lp),
+           variant: Uz(lp),
+           reason: void 0,
+           metadata: yg(null == ap ? void 0 : ap[Ip]) ? void 0 : {
+             id: 0,
+             version: void 0,
+             description: void 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8341-L8373` → after: `L9483-L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9483-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9483-L9527) · [Before (L8341-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8341-L8373)

```diff
-       addShadowRoot(TT, wT) {
-         if (!fT(TT)) return;
-         if (this.shadowDoms.has(TT)) return;
-         this.shadowDoms.add(TT);
-         const [NT] = Zx({
-           ...this.bypassOptions,
-           doc: wT,
-           mutationCb: this.mutationCb,
-           mirror: this.mirror,
-           shadowDomManager: this
-         }, TT);
-         this.restoreHandlers.push((() => NT.disconnect())), this.restoreHandlers.push(tx({
-           ...this.bypassOptions,
-           scrollCb: this.scrollCb,
-           doc: TT,
-           mirror: this.mirror
- ... (17 more removed lines; see GitHub link above)
+       get hasLoadedFlags() {
+         return this._hasLoadedFlags
+       }
+       getFlags() {
+         return Object.keys(this.getFlagVariants())
+       }
+       getFlagsWithDetails() {
+         const pp = this._prop(ap),
+           op = this._prop(dp),
+           gp = this._prop(Vp);
+         if (!gp && !op) return pp || {};
+         const Zp = YO({}, pp || {}),
+           Tp = [...new Set([...Object.keys(gp || {}), ...Object.keys(op || {})])];
+         for (const Dp of Tp) {
+           var zp, Op;
+           const pp = Zp[Dp],
+ ... (29 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8375` → after: `L9529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9529) · [Before (L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8375)

```diff
-         })))
+         }))
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8377-L8378` → after: `L9531-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9531-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9531-L9558) · [Before (L8377-L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8377-L8378)

```diff
-       reset() {
-         this.restoreHandlers.forEach((TT => {
+       getFlagVariants() {
+         const pp = this._prop(jp),
+           op = this._prop(dp);
+         if (!op) return pp || {};
+         const gp = YO({}, pp || {}),
+           Zp = Object.keys(op);
+         for (let Tp = 0; Zp.length > Tp; Tp++) gp[Zp[Tp]] = op[Zp[Tp]];
+         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
+           enabledFlags: pp,
+           overriddenFlags: op,
+           finalFlags: gp
+         }), this._override_warning = !0), gp
+       }
+       getFlagPayloads() {
+         const pp = this._prop(rp),
+           op = this._prop(Vp);
+ ... (12 more added lines; see GitHub link above)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8381-L8404` → after: `L9561-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9561-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9561-L9566) · [Before (L8381-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8381-L8404)

```diff
-           } catch (wT) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
-       }
-     }
-     for (var oY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", VY = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), hY = 0; hY < 64; hY++) VY[oY.charCodeAt(hY)] = hY;
-     const mY = new Map;
-     const WY = (TT, wT, NT) => {
-       if (!TT || !RY(TT, wT) && "object" !== typeof TT) return;
-       const dT = function(TT, wT) {
-         let NT = mY.get(TT);
-         return NT || (NT = new Map, mY.set(TT, NT)), NT.has(wT) || NT.set(wT, []), NT.get(wT)
-       }(NT, TT.constructor.name);
-       let yT = dT.indexOf(TT);
-       return -1 === yT && (yT = dT.length, dT.push(TT)), yT
-     };
- 
- ... (8 more removed lines; see GitHub link above)
+           } catch (pp) {
+             this._logger.error("Error while running feature flags reloading callback", pp)
+           }
+         })), this._reloadDebouncer = setTimeout((() => {
+           this._callFlagsEndpoint()
+         }), 5)))
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8406-L8416` → after: `L9568-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9568-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9568-L9573) · [Before (L8406-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8406-L8416)

```diff
-       if (TT instanceof ArrayBuffer) {
-         return {
-           rr_type: TT.constructor.name,
-           base64: function(TT) {
-             var wT, NT = new Uint8Array(TT),
-               dT = NT.length,
-               yT = "";
-             for (wT = 0; wT < dT; wT += 3) yT += oY[NT[wT] >> 2], yT += oY[(3 & NT[wT]) << 4 | NT[wT + 1] >> 4], yT += oY[(15 & NT[wT + 1]) << 2 | NT[wT + 2] >> 6], yT += oY[63 & NT[wT + 2]];
-             return dT % 3 === 2 ? yT = yT.substring(0, yT.length - 1) + "=" : dT % 3 === 1 && (yT = yT.substring(0, yT.length - 2) + "=="), yT
-           }(TT)
-         }
+       reloadFeatureFlagsAsync() {
+         return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
+           status: "skipped"
+         }) : new Promise((pp => {
+           this._pendingReloads.add(pp), this.reloadFeatureFlags()
+         }))
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8418-L8422` → after: `L9575-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9575-L9578) · [Before (L8418-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8418-L8422)

```diff
-       if (TT instanceof DataView) {
-         return {
-           rr_type: TT.constructor.name,
-           args: [BY(TT.buffer, wT, NT), TT.byteOffset, TT.byteLength]
-         }
+       _settleReloads(pp, op) {
+         pp.forEach((pp => pp({
+           status: op
+         }))), pp.clear()
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8424-L8432` → after: `L9580-L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9580-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9580-L9581) · [Before (L8424-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8424-L8432)

```diff
-       if (TT instanceof HTMLImageElement) {
-         const wT = TT.constructor.name,
-           {
-             src: NT
-           } = TT;
-         return {
-           rr_type: wT,
-           src: NT
-         }
+       _clearDebouncer() {
+         clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8434-L8437` → after: `L9583-L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9583-L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9583-L9585) · [Before (L8434-L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8434-L8437)

```diff
-       if (TT instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: TT.toDataURL()
+       onReloading(pp) {
+         return this._reloadingHandlers.push(pp), () => {
+           this._reloadingHandlers = this._reloadingHandlers.filter((op => op !== pp))
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8440-L8444` → after: `L9588-L9589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9588-L9589) · [Before (L8440-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8440-L8444)

```diff
-       if (TT instanceof ImageData) {
-         return {
-           rr_type: TT.constructor.name,
-           args: [BY(TT.data, wT, NT), TT.width, TT.height]
-         }
+       ensureFlagsLoaded() {
+         this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8446-L8450` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9591-L9592) · [Before (L8446-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8446-L8450)

```diff
-       if (RY(TT, wT) || "object" === typeof TT) {
-         return {
-           rr_type: TT.constructor.name,
-           index: WY(TT, wT, NT)
-         }
+       setAnonymousDistinctId(pp) {
+         this.$anon_distinct_id = pp
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8452-L8476` → after: `L9594-L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9594-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9594-L9669) · [Before (L8452-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8452-L8476)

```diff
-       return TT
-     }
-     const FY = (TT, wT, NT) => TT.map((TT => BY(TT, wT, NT))),
-       RY = (TT, wT) => {
-         const NT = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((TT => "function" ===  … [truncated]
-         return Boolean(NT.find((NT => TT instanceof wT[NT])))
-       };
- 
-     function SY(TT, wT, NT, dT) {
-       const yT = [];
-       try {
-         const rT = Hr(TT.HTMLCanvasElement.prototype, "getContext", (function(TT) {
-           return function(yT) {
-             for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
-             if (!Vx(this, wT, NT, !0)) {
-               const TT = function(TT) {
- ... (9 more removed lines; see GitHub link above)
+       setReloadingPaused(pp) {
+         this._reloadingDisabled = pp
+       }
+       resetFlagCallReported() {
+         this._remove(ip)
+       }
+       _callFlagsEndpoint(pp) {
+         var op;
+         this._clearDebouncer();
+         const gp = this._client;
+         if (!gp || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
+         if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
+         const Zp = {
+           token: gp.projectToken,
+           distinct_id: gp.distinctId,
+           groups: gp.groups,
+ ... (60 more added lines; see GitHub link above)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8478` → after: `L9671-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9671-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9671-L9797) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8478)

```diff
-             return TT.apply(this, [yT, ...xT])
+           };
+         Up()
+       }
+       _hasStatusZeroCircuitBreakerTripped() {
+         return ca(this._consecutiveStatusZeroFailures, 3)
+       }
+       _trackStatusZeroReachability(pp) {
+         this._consecutiveStatusZeroFailures = Ga(pp, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
+       }
+       getFeatureFlag(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var gp;
+         if (op.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + pp + Gb);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const Zp = this.getFeatureFlagResult(pp, op);
+ ... (111 more added lines; see GitHub link above)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8480-L8483` → after: `L9799-L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9799-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9799-L9804) · [Before (L8480-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8480-L8483)

```diff
-         }));
-         yT.push(rT)
-       } catch {
-         console.error("failed to patch HTMLCanvasElement.prototype.getContext")
+           try {
+             op(Dp)
+           } catch (pp) {
+             gp._logger.error("Remote config feature flag callback failed", pp)
+           }
+         }))()
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8485-L8486` → after: `L9806-L9811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9806-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9806-L9811) · [Before (L8485-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8485-L8486)

```diff
-       return () => {
-         yT.forEach((TT => TT()))
+       isFeatureEnabled(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (op.fresh && !this._flagsLoadedFromRemote) return op.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + pp + Gb), op.defaultValue;
+         const gp = this.getFeatureFlag(pp, op);
+         return yg(gp) ? op.defaultValue : !!gp
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8488-L8507` → after: `L9813-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9813-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9813-L9848) · [Before (L8488-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8488-L8507)

```diff
-     }
- 
-     function AY(TT, wT, NT, dT, yT, rT) {
-       const xT = [],
-         YT = Object.getOwnPropertyNames(TT);
-       for (const GT of YT)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(GT)) try {
-           if ("function" !== typeof TT[GT]) continue;
-           const YT = Hr(TT, GT, (function(TT) {
-             return function() {
-               for (var xT = arguments.length, YT = new Array(xT), oT = 0; oT < xT; oT++) YT[oT] = arguments[oT];
-               const VT = TT.apply(this, YT);
-               if (WY(VT, rT, this), "tagName" in this.canvas && !Vx(this.canvas, dT, yT, !0)) {
-                 const TT = FY(YT, rT, this),
-                   dT = {
-                     type: wT,
- ... (4 more removed lines; see GitHub link above)
+       addFeatureFlagsHandler(pp) {
+         this.featureFlagEventHandlers.push(pp)
+       }
+       removeFeatureFlagsHandler(pp) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((op => op !== pp))
+       }
+       receivedFeatureFlags(pp, op, gp) {
+         this._receivedFeatureFlags(pp, op, gp)
+       }
+       _receivedFeatureFlags(pp, op, gp) {
+         if (!this._client) return;
+         this._hasLoadedFlags = !0;
+         const Zp = function(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+             Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+ ... (20 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8509-L8521` → after: `L9850-L9866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9850-L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9850-L9866) · [Before (L8509-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8509-L8521)

```diff
-               return VT
-             }
-           }));
-           xT.push(YT)
-         } catch {
-           const dT = rx(TT, GT, {
-             set(TT) {
-               NT(this.canvas, {
-                 type: wT,
-                 property: GT,
-                 args: [TT],
-                 setter: !0
-               })
+               return pp.featureFlags && op.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), pp
+             })(pp, zp),
+             Bp = Op.flags,
+             qp = Op.featureFlags,
+             Cp = Op.featureFlagPayloads;
+           if (!qp) return;
+           const ip = pp.requestId,
+             Up = pp.evaluatedAt;
+           if (Sg(qp)) {
+             zp.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
+             const pp = {};
+             if (qp)
+               for (let op = 0; qp.length > op; op++) pp[qp[op]] = !0;
+             return {
+               [Dp]: qp,
+               [jp]: pp,
+ ... (1 more added lines; see GitHub link above)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8524` → after: `L9937-L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9937-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9937-L9970) · [Before (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8524)

```diff
-           xT.push(dT)
+           if (pp && "object" == typeof pp && ("flags" in pp || "payloads" in pp)) {
+             var op;
+             const gp = pp;
+             this._override_warning = Boolean(null !== (op = gp.suppressWarning) && void 0 !== op && op);
+             const Zp = {},
+               Tp = gp.flags,
+               zp = gp.payloads;
+             return Tp && (Zp[dp] = Sg(Tp) ? ub(Tp) : Tp), zp && (Zp[Vp] = zp), Object.keys(Zp).length && this._set(Zp), !1 === Tp && !1 === zp ? this._remove([dp, Vp]) : !1 === Tp ? this._remove(dp) : !1 === zp && this._remove(Vp), this._fireFeatureFlagsCallbacks(), !1 === Tp ? c … [truncated]
+               flags: Tp
+             }), void(!1 === zp ? cb.info("Payload overrides cleared") : zp && cb.info("Payload overrides set", {
+               payloads: zp
+             }))
+           }
+           if (pp && "object" == typeof pp) return this._set({
+             [dp]: pp
+           }), this._fireFeatureFlagsCallbacks(), void cb.info("Flag overrides set", {
+ ... (18 more added lines; see GitHub link above)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8526-L8538` → after: `L9972-L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9972-L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9972-L9987) · [Before (L8526-L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8526-L8538)

```diff
-       return xT
-     }
-     const DY = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt … [truncated]
-       MY = "undefined" !== typeof self && self.Blob && new Blob([DY], {
-         type: "text/javascript;charset=utf-8"
-       });
- 
-     function uY(TT) {
-       let wT;
-       try {
-         if (wT = MY && (self.URL || self.webkitURL).createObjectURL(MY), !wT) throw "";
-         const NT = new Worker(wT, {
-           name: null == TT ? void 0 : TT.name
+         return () => this.removeFeatureFlagsHandler(pp)
+       }
+       updateEarlyAccessFeatureEnrollment(pp, op, gp) {
+         var Zp;
+         const Tp = (this._prop("$early_access_features") || []).find((op => op.flagKey === pp)),
+           zp = {
+             [`$feature_enrollment/${pp}`]: op
+           },
+           Op = {
+             $feature_flag: pp,
+             $feature_enrollment: op,
+             $set: zp
+           };
+         Tp && (Op.$early_access_feature_name = Tp.name), gp && (Op.$feature_enrollment_stage = gp);
+         const ap = vT(vT({}, this.getFlagVariants()), {}, {
+           [pp]: op
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8540-L8548` → after: `L9989-L10003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9989-L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9989-L10003) · [Before (L8540-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8540-L8548)

```diff
-         return NT.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(wT)
-         })), NT
-       } catch (NT) {
-         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(DY), {
-           name: null == TT ? void 0 : TT.name
-         })
-       } finally {
-         wT && (self.URL || self.webkitURL).revokeObjectURL(wT)
+         null === (Zp = this._crossTabPersistence) || void 0 === Zp || Zp.markCrossTabFeatureFlagChanges({
+           $active_feature_flags: [pp],
+           $enabled_feature_flags: [pp],
+           $stored_person_properties: Object.keys(zp)
+         }), this._set({
+           [Dp]: Object.keys(Yb(ap)),
+           [jp]: ap,
+           [Cp]: vT(vT({}, this._prop("$stored_person_properties") || {}), zp)
+         }), this._fireFeatureFlagsCallbacks();
+         try {
+           var Bp;
+           null === (Bp = this._client) || void 0 === Bp || Bp.capture("$feature_enrollment_update", Op)
+         } catch (pp) {
+           this._logger.error("Failed to capture early access feature enrollment", pp)
+         }
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8550-L8558` → after: `L10005-L10047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10005-L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10005-L10047) · [Before (L8550-L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8550-L8558)

```diff
-     }
-     class fY {
-       constructor(TT) {
-         rT(this, "pendingCanvasMutations", new Map), rT(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), rT(this, "mirror"), rT(this, "mutationCb"), rT(this, "resetObservers"), rT(this, "frozen", !1), rT(this, "locked", !1), rT(this, "processMutation", ((TT, wT) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(TT) || this.pendingCanvasMutations.set(TT, []), this.pendingCanvasMutatio … [truncated]
-         }));
+       getEarlyAccessFeatures(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           gp = arguments.length > 2 ? arguments[2] : void 0;
+         const Zp = this._prop(Op);
+         !Zp || op ? this._getEarlyAccessFeatures(pp, gp) : pp(Zp)
+       }
+       _getEarlyAccessFeatures(pp, op) {
+         var gp = this;
+         return Eg((function*() {
+           const Zp = gp._client;
+           if (!Zp) return;
+           const Tp = op ? `&${op.map((pp=>`stage=${pp}`)).join("&")}` : "";
+           let zp;
+           try {
+             const pp = yield Zp.sendRequest(`/api/early_access_features/?token=${Zp.projectToken}${Tp}`, {
+               target: "api",
+ ... (27 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8560-L8569` → after: `L10049-L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10049-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10049-L10060) · [Before (L8560-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8560-L8569)

```diff
-           sampling: wT = "all",
-           win: NT,
-           blockClass: dT,
-           blockSelector: yT,
-           recordCanvas: xT,
-           dataURLOptions: YT
-         } = TT;
-         this.mutationCb = TT.mutationCb, this.mirror = TT.mirror, xT && "all" === wT && this.initCanvasMutationObserver(NT, dT, yT), xT && "number" === typeof wT && this.initCanvasFPSObserver(wT, NT, dT, yT, {
-           dataURLOptions: YT
-         })
+           flags: op,
+           flagVariants: gp
+         } = this._prepareFeatureFlagsForCallbacks();
+         this.featureFlagEventHandlers.forEach((Zp => {
+           try {
+             Zp(op, gp, {
+               errorsLoading: pp
+             })
+           } catch (pp) {
+             this._logger.error("Error while running feature flags callback", pp)
+           }
+         }))
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8571-L8572` → after: `L10062-L10064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10062-L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10062-L10064) · [Before (L8571-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       setPersonPropertiesForFlags(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(pp, op)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8574-L8575` → after: `L10066-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10066-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10066-L10108) · [Before (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       _setPersonPropertiesForFlags(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const gp = this._prop("$stored_person_properties") || {},
+           Zp = (null == pp ? void 0 : pp.$set) || ((null == pp ? void 0 : pp.$set_once) ? {} : pp),
+           Tp = null == pp ? void 0 : pp.$set_once,
+           zp = {};
+         if (Tp)
+           for (const Op in Tp)({}).hasOwnProperty.call(Tp, Op) && (Op in gp || (zp[Op] = Tp[Op]));
+         this._set({
+           [Cp]: vT(vT(vT({}, gp), zp), Zp)
+         }), op && this.reloadFeatureFlags()
+       }
+       unsetPersonPropertiesForFlags(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const gp = vT({}, this._prop("$stored_person_properties") || {});
+         pp.forEach((pp => {
+ ... (27 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8577-L8578` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10110-L10111) · [Before (L8577-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       reset() {
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "Qo"), this._settleReloads(this._activeReloads, "Qo"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8580-L8581` → after: `L10113-L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10113-L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10113-L10118) · [Before (L8580-L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+     };
+     const Qb = PO("[FeatureFlags]");
+     var Eb = class {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(pp, op)
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8583-L8584` → after: `L10120-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10120-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10120-L10144) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       update(pp, op) {
+         this._snapshot = ((pp, op) => {
+           var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
+           return {
+             bootstrap: {
+               featureFlags: null !== (gp = null === (Zp = pp.bootstrap) || void 0 === Zp ? void 0 : Zp.featureFlags) && void 0 !== gp ? gp : void 0,
+               featureFlagPayloads: null !== (Tp = null === (zp = pp.bootstrap) || void 0 === zp ? void 0 : zp.featureFlagPayloads) && void 0 !== Tp ? Tp : void 0
+             },
+             remoteRequestsDisabled: op,
+             featureFlagsDisabled: !!pp.advanced_disable_feature_flags,
+             onlyEvaluateSurveyFeatureFlags: !!pp.advanced_only_evaluate_survey_feature_flags,
+             deduplicateCallsPerSession: !!pp.advanced_feature_flags_dedup_per_session,
+             cacheTtlMs: pp.feature_flag_cache_ttl_ms,
+             refreshIntervalMs: null !== (Op = pp.remote_config_refresh_interval_ms) && void 0 !== Op ? Op : 3e5,
+             idleRefreshBackoff: yg(pp.remote_config_refresh_interval_ms),
+             requestTimeoutMs: pp.feature_flag_request_timeout_ms,
+ ... (9 more added lines; see GitHub link above)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8586-L8631` → after: `L10146-L10180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10146-L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10146-L10180) · [Before (L8586-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8586-L8631)

```diff
-       initCanvasFPSObserver(TT, wT, NT, dT, yT) {
-         const rT = SY(wT, NT, dT, !0),
-           xT = new Map,
-           YT = new uY;
-         YT.onmessage = TT => {
-           const {
-             id: wT
-           } = TT.data;
-           if (xT.set(wT, !1), !("base64" in TT.data)) return;
-           const {
-             base64: NT,
-             type: dT,
-             width: yT,
-             height: rT
-           } = TT.data;
-           this.mutationCb({
- ... (30 more removed lines; see GitHub link above)
+     };
+     const hb = pp => wg(pp) && ("RangeError" === pp.name && 0 === pp.message.indexOf("Maximum call stack size exceeded") || "InternalError" === pp.name && "too much recursion" === pp.message),
+       tb = PO("[Error tracking]"),
+       eb = "webkit-masked-url:",
+       fb = [{
+         value: "isolatedAPI.contexts.topHostname",
+         exact: !1
+       }, {
+         value: "No response from target",
+         exact: !0
+       }],
+       Kb = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", eb],
+       Nb = ["__firefox__", "__gCrWeb"],
+       pj = "Refusing to render web experiment since the viewer is a likely bot",
+       oj = {
+         icontains: (pp, op) => op.toLowerCase().indexOf(pp.toLowerCase()) > -1,
+ ... (19 more added lines; see GitHub link above)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8633-L8652` → after: `L10182-L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10182-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10182-L10233) · [Before (L8633-L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8633-L8652)

```diff
-             const NT = this.mirror.getId(TT);
-             if (xT.get(NT)) return;
-             if (0 === TT.width || 0 === TT.height) return;
-             if (xT.set(NT, !0), ["webgl", "webgl2"].includes(TT.__context)) {
-               const NT = TT.getContext(TT.__context);
-               !1 === (null == (wT = null == NT ? void 0 : NT.getContextAttributes()) ? void 0 : wT.preserveDrawingBuffer) && NT.clear(NT.COLOR_BUFFER_BIT)
-             }
-             const dT = await createImageBitmap(TT);
-             YT.postMessage({
-               id: NT,
-               bitmap: dT,
-               width: TT.width,
-               height: TT.height,
-               dataURLOptions: yT.dataURLOptions
-             }, [dT])
-           }))), oT = requestAnimationFrame(hT)
- ... (4 more removed lines; see GitHub link above)
+             const Zp = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
+               Tp = null == Zp || null === (gp = Zp.navigator) || void 0 === gp ? void 0 : gp.userAgent;
+             Tp && ([pp, op] = NZ(Tp))
+           } catch (pp) {}
+           return function(pp, op) {
+             const gp = function(pp) {
+               if (pp) return {}.hasOwnProperty.call(SO, pp) ? SO[pp] : pp
+             }(pp);
+             return vT(vT({}, gp ? {
+               "os.name": gp
+             } : {}), op ? {
+               "os.version": op
+             } : {})
+           }(pp, op)
+         }()), null == pp ? void 0 : pp.resourceAttributes);
+       return {
+ ... (36 more added lines; see GitHub link above)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8654-L8700` → after: `L10235-L10253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10235-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10235-L10253) · [Before (L8654-L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8654-L8700)

```diff
-       initCanvasMutationObserver(TT, wT, NT) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const dT = SY(TT, wT, NT, !1),
-           yT = function(TT, wT, NT, dT) {
-             const yT = [],
-               rT = Object.getOwnPropertyNames(wT.CanvasRenderingContext2D.prototype);
-             for (const xT of rT) try {
-               if ("function" !== typeof wT.CanvasRenderingContext2D.prototype[xT]) continue;
-               const rT = Hr(wT.CanvasRenderingContext2D.prototype, xT, (function(yT) {
-                 return function() {
-                   for (var rT = arguments.length, YT = new Array(rT), GT = 0; GT < rT; GT++) YT[GT] = arguments[GT];
-                   return Vx(this.canvas, NT, dT, !0) || setTimeout((() => {
-                     const NT = FY(YT, wT, this);
-                     TT(this.canvas, {
-                       type: Kx["2D"],
-                       property: xT,
- ... (31 more removed lines; see GitHub link above)
+       constructor(pp, op) {
+         var gp;
+         this._configSource = pp, this._getSdkContext = op, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = PO("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var pp, op;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (pp = this._core) || void 0 === pp || pp.onReconnect(), null === (op = this._consoleCore) || void 0 === op || op.onReconnect())
+         }, this._isLogsEnabled = !!(null === (gp = pp.get()) || void 0 === gp ? void 0 : gp.captureConsoleLogs)
+       }
+       get _isRequestReady() {
+         return !0
+       }
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
+           try {
+             this._window = typeof window > "u" ? void 0 : window
+           } catch (Zp) {
+ ... (3 more added lines; see GitHub link above)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8703-L8704` → after: `L10256-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10256-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10256-L10259) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       _buildCore(pp, op, gp, Zp) {
+         this._listenForReconnect();
+         const Tp = Tj(this._configSource.get(), gp);
+         return [new nO(this._createHost(pp, op), Tp, this._coreLogger, (() => this._getSdkContext()), (pp => pp()), void 0, Zp), Tp]
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8706-L8736` → after: `L10261-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10261-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10261-L10266) · [Before (L8706-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const TT = wT => {
-           this.rafStamps.latestId = wT, requestAnimationFrame(TT)
-         };
-         requestAnimationFrame(TT)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((TT, wT) => {
-           const NT = this.mirror.getId(wT);
-           this.flushPendingCanvasMutationFor(wT, NT)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(TT, wT) {
-         if (this.frozen || this.locked) return;
-         const NT = this.pendingCanvasMutations.get(TT);
-         if (!NT || -1 === wT) return;
- ... (15 more removed lines; see GitHub link above)
+       _getCore() {
+         const pp = this._configSource.get();
+         var op;
+         return this._core && this._resolvedFrom === pp || (null === (op = this._core) || void 0 === op || op.reset(), this._resolvedFrom = pp, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (pp => {
+           this._queue = pp
+         }))), this._core
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8738-L8752` → after: `L10268-L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10268-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10268-L10281) · [Before (L8738-L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8738-L8752)

```diff
-     }
-     class kY {
-       constructor(TT) {
-         rT(this, "trackedLinkElements", new WeakSet), rT(this, "mutationCb"), rT(this, "adoptedStyleSheetCb"), rT(this, "styleMirror", new Ux), this.mutationCb = TT.mutationCb, this.adoptedStyleSheetCb = TT.adoptedStyleSheetCb
-       }
-       attachLinkElement(TT, wT) {
-         "_cssText" in wT.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: wT.id,
-             attributes: wT.attributes
-           }]
-         }), this.trackLinkElement(TT)
+       _getConsoleCore() {
+         const pp = this._configSource.get();
+         var op;
+         return this._consoleCore && this._consoleResolvedFrom === pp || (null === (op = this._consoleCore) || void 0 === op || op.reset(), this._consoleResolvedFrom = pp, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (pp => {
+           this._consoleQueue = pp
+         }), {
+           serviceNameDefault: "posthog-browser-logs",
+           consoleCapture: !0
+         }, Dj)), this._consoleCore
+       }
+       setup(pp) {
+         if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = pp, this._logger = pp.logger.createLogger("[logs]"), Sb(pp.kv.initialize(), (() => {
+           this._disposed || this._finishSetup(pp)
+         }))
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8754-L8755` → after: `L10283-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10283-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10283-L10291) · [Before (L8754-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8754-L8755)

```diff
-       trackLinkElement(TT) {
-         this.trackedLinkElements.has(TT) || (this.trackedLinkElements.add(TT), this.trackStylesheetInLinkElement(TT))
+       _finishSetup(pp) {
+         var op;
+         this._listenForReconnect(), (null === (op = this._configSource.get()) || void 0 === op ? void 0 : op.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && pp.kv.get(this._configSource.captureHintKey)) && th … [truncated]
+         let gp = !1;
+         const Zp = pp.onRemoteConfig((pp => {
+           var op;
+           gp = pp.ok && !0 === (null === (op = pp.config.logs) || void 0 === op ? void 0 : op.captureConsoleLogs), this.onRemoteConfig(pp)
+         }));
+         this._disposed ? Zp.dispose() : (this._remoteConfigSubscription = Zp, gp || this.loadIfEnabled())
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8757-L8774` → after: `L10293-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10293-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10293-L10295) · [Before (L8757-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8757-L8774)

```diff
-       adoptStyleSheets(TT, wT) {
-         if (0 === TT.length) return;
-         const NT = {
-             id: wT,
-             styleIds: []
-           },
-           dT = [];
-         for (const yT of TT) {
-           let TT;
-           this.styleMirror.has(yT) ? TT = this.styleMirror.getId(yT) : (TT = this.styleMirror.add(yT), dT.push({
-             styleId: TT,
-             rules: Array.from(yT.rules || CSSRule, ((TT, wT) => ({
-               rule: XT(TT, yT.href),
-               index: wT
-             })))
-           })), NT.styleIds.push(TT)
- ... (2 more removed lines; see GitHub link above)
+       dispose() {
+         var pp, op, gp, Zp, Tp, zp, Op;
+         this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (pp = this._remoteConfigSubscription) || void 0 === pp || pp.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (op = this._window) || void … [truncated]
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8776-L8777` → after: `L10297-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10297-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10297-L10301) · [Before (L8776-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       onRemoteConfig(pp) {
+         var op, gp;
+         if (this._disposed) return;
+         const Zp = pp.ok ? null === (op = pp.config.logs) || void 0 === op ? void 0 : op.captureConsoleLogs : void 0;
+         kg(Zp) ? this._stopRecorderStartedByPersistedHint() : (null === (gp = this._client) || void 0 === gp || gp.kv.set(this._configSource.captureHintKey, !!Zp), Zp ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRe … [truncated]
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8779-L8783` → after: `L10303-L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10303-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10303-L10305) · [Before (L8779-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(TT) {}
-     }
-     class XY {
-       constructor() {
-         rT(this, "nodeMap", new WeakMap), rT(this, "active", !1)
+       reset() {
+         var pp, op, gp, Zp;
+         this._stopConsoleRecorder(), null === (pp = this._core) || void 0 === pp || pp.clearQueue(), this._queue = [], null === (op = this._core) || void 0 === op || op.reset(), null === (gp = this._consoleCore) || void 0 === gp || gp.clearQueue(), this._consoleQueue = [], null = … [truncated]
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8785-L8787` → after: `L10307-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10307-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10307-L10308) · [Before (L8785-L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8785-L8787)

```diff
-       inOtherBuffer(TT, wT) {
-         const NT = this.nodeMap.get(TT);
-         return NT && Array.from(NT).some((TT => TT !== wT))
+       captureLog(pp) {
+         !this._disposed && this._client && this._getCore().captureLog(pp)
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8789-L8792` → after: `L10310-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10310-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10310-L10311) · [Before (L8789-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8789-L8792)

```diff
-       add(TT, wT) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(TT, (this.nodeMap.get(TT) || new Set).add(wT))
+       captureConsoleLog(pp) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(pp)
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8794-L8800` → after: `L10313-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10313-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10313-L10317) · [Before (L8794-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let UY, lY, bY, gY = !1;
-     try {
-       if (2 !== Array.from([1], (TT => 2 * TT))[0]) {
-         const TT = document.createElement("iframe");
-         document.body.appendChild(TT), Array.from = (null == (dT = TT.contentWindow) ? void 0 : dT.Array.from) || Array.from, document.body.removeChild(TT)
+       captureBufferedConsoleLog(pp, op, gp) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(pp, {
+           context: op,
+           occurredAtMs: gp
+         })
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8802-L8881` → after: `L10319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10319) · [Before (L8802-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8802-L8881)

```diff
-     } catch (BG) {
-       console.debug("Unable to override Array.from", BG)
-     }
-     const eY = lT();
- 
-     function LY() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: wT,
-         checkoutEveryNms: NT,
-         checkoutEveryNth: dT,
-         blockClass: yT = "rr-block",
-         blockSelector: rT = null,
-         ignoreClass: xT = "rr-ignore",
-         ignoreSelector: YT = null,
-         maskTextClass: GT = "rr-mask",
- ... (64 more removed lines; see GitHub link above)
+       _onOptOut() {
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8883-L9218` → after: `L10321-L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10321-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10321-L10335) · [Before (L8883-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L8883-L9218)

```diff
-         const xT = TT;
-         if (xT.timestamp = Qr(), !(null == (rT = Ox[0]) ? void 0 : rT.isFrozen()) || xT.type === Lx.FullSnapshot || xT.type === Lx.IncrementalSnapshot && xT.data.source === Ex.Mutation || Ox.forEach((TT => TT.unfreeze())), cT) null == wT || wT(sT(xT), yT);
-         else if (KT) {
-           const TT = {
-             type: "rrweb",
-             event: sT(xT),
-             origin: window.location.origin,
-             isCheckout: yT
-           };
-           window.parent.postMessage(TT, "*")
-         }
-         if (xT.type === Lx.FullSnapshot) qT = xT, zT = 0;
-         else if (xT.type === Lx.IncrementalSnapshot) {
-           if (xT.data.source === Ex.Mutation && xT.data.isAttachIframe) return;
-           zT++;
-           const TT = dT && zT >= dT,
- ... (320 more removed lines; see GitHub link above)
+         this._stopConsoleRecorder(), null === (pp = this._consoleCore) || void 0 === pp || pp.clearQueue(), this._consoleQueue = []
+       }
+       _stopRecorderStartedByPersistedHint() {
+         this._isLogsEnabled || this._stopConsoleRecorder()
+       }
+       _startConsoleRecorder() {
+         var pp, op = this;
+         if (this._isRecordingConsole || !(null === (pp = this._window) || void 0 === pp ? void 0 : pp.console)) return;
+         const gp = Tj(this._configSource.get()).maxBufferSize;
+         let Zp = !0;
+         this._consoleRecorderUnpatchers.push((() => {
+           Zp = !1
+         }));
+         for (const Tp of zj) {
+           let zp;
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9220` → after: `L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10337) · [Before (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9220)

```diff
-             TT.push(wT(NT.contentDocument))
+             zp = Oj(this._window.console[Tp])
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9222` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10339) · [Before (L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9222)

```diff
-             console.warn(dT)
+             continue
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9224-L9245` → after: `L10341-L10350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10341-L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10341-L10350) · [Before (L9224-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9224-L9245)

```diff
-         }));
-         const NT = () => {
-           lY(), TT.push(wT(document)), gY = !0
-         };
-         return ["interactive", "complete"].includes(document.readyState) ? NT() : (TT.push(wx("DOMContentLoaded", (() => {
-           UY({
-             type: Lx.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === XT && NT()
-         }))), TT.push(wx("load", (() => {
-           UY({
-             type: Lx.Load,
-             data: {}
-           }), "load" === XT && NT()
-         }), window))), () => {
-           TT.forEach((TT => {
- ... (6 more removed lines; see GitHub link above)
+           zp && this._consoleRecorderUnpatchers.push(Tb(this._window.console, Tp, (pp => {
+             const Op = function() {
+               for (var zp = arguments.length, Op = new Array(zp), Dp = 0; Dp < zp; Dp++) Op[Dp] = arguments[Dp];
+               try {
+                 Zp && op._recordConsoleEntry(Tp, Op, gp)
+               } catch (Tp) {}
+               return pp.apply(op._window.console, Op)
+             };
+             return Op.__rrweb_original__ = zp, Op
+           })))
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9247-L9248` → after: `L10352-L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10352-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10352-L10354) · [Before (L9247-L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9247-L9248)

```diff
-       } catch (IT) {
-         console.warn(IT)
+         this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
+           this._stopConsoleRecorder()
+         }), 3e4)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9250-L9268` → after: `L10356-L10373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10356-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10356-L10373) · [Before (L9250-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9250-L9268)

```diff
-     }
- 
-     function EY() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in wT.documentElement.style && !0 !== TT.__forceSmoothScrollPolyfill__) return;
-       const NT = TT.HTMLElement || TT.Element,
-         dT = {
-           scroll: TT.scroll || TT.scrollTo,
-           scrollBy: TT.scrollBy,
-           elementScroll: NT.prototype.scroll || YT,
-           scrollIntoView: NT.prototype.scrollIntoView
-         },
-         yT = TT.performance && TT.performance.now ? TT.performance.now.bind(TT.performance) : Date.now;
-       const rT = (xT = TT.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(xT) ? 1 : 0);
-       var xT;
- ... (3 more removed lines; see GitHub link above)
+       _recordConsoleEntry(pp, op, gp) {
+         var Zp;
+         if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== op.length)
+           if (null === (Zp = this._client) || void 0 === Zp ? void 0 : Zp.canCapture) {
+             if (gp > this._consoleBuffer.length) {
+               this._isRecordingConsoleEntry = !0;
+               try {
+                 this._consoleBuffer.push({
+                   level: pp,
+                   args: op,
+                   occurredAtMs: Date.now(),
+                   context: this._getSdkContext()
+                 })
+               } finally {
+                 this._isRecordingConsoleEntry = !1
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9270-L9274` → after: `L10375-L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10375-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10375-L10380) · [Before (L9270-L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9270-L9274)

```diff
- 
-       function GT(TT) {
-         if (null === TT || "object" !== typeof TT || void 0 === TT.behavior || "auto" === TT.behavior || "instant" === TT.behavior) return !0;
-         if ("object" === typeof TT && "smooth" === TT.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + TT.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       _stopConsoleRecorder() {
+         if (this._consoleBuffer = [], this._isRecordingConsole) {
+           this._isRecordingConsole = !1, this._consoleRecorderTimeout && (clearTimeout(this._consoleRecorderTimeout), this._consoleRecorderTimeout = void 0);
+           for (const pp of this._consoleRecorderUnpatchers) pp();
+           this._consoleRecorderUnpatchers = []
+         }
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9276-L9278` → after: `L10382-L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10382-L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10382-L10384) · [Before (L9276-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9276-L9278)

```diff
- 
-       function oT(TT, wT) {
-         return "Y" === wT ? TT.clientHeight + rT < TT.scrollHeight : "X" === wT ? TT.clientWidth + rT < TT.scrollWidth : void 0
+       _takeConsoleBuffer() {
+         const pp = this._consoleBuffer;
+         return this._stopConsoleRecorder(), pp
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9280-L9283` → after: `L10386-L10418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10386-L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10386-L10418) · [Before (L9280-L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9280-L9283)

```diff
- 
-       function VT(wT, NT) {
-         const dT = TT.getComputedStyle(wT, null)["overflow" + NT];
-         return "auto" === dT || "scroll" === dT
+       get logger() {
+         return this._capture_logger || (this._capture_logger = {
+           trace: (pp, op) => this.captureLog({
+             body: pp,
+             level: "trace",
+             attributes: op
+           }),
+           debug: (pp, op) => this.captureLog({
+             body: pp,
+             level: "debug",
+             attributes: op
+           }),
+           info: (pp, op) => this.captureLog({
+             body: pp,
+             level: "info",
+             attributes: op
+ ... (17 more added lines; see GitHub link above)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9285-L9289` → after: `L10420-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10420-L10421) · [Before (L9285-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9285-L9289)

```diff
- 
-       function hT(TT) {
-         const wT = oT(TT, "Y") && VT(TT, "Y"),
-           NT = oT(TT, "X") && VT(TT, "X");
-         return wT || NT
+       flushLogs(pp) {
+         this._client && (pp ? this._flushViaTransport(pp) : (this._core && this._core.flush().catch((pp => this._logFlushError(pp))), this._consoleCore && this._consoleCore.flush().catch((pp => this._logFlushError(pp)))))
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9291-L9309` → after: `L10423-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10423-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10423-L10430) · [Before (L9291-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9291-L9309)

```diff
- 
-       function mT(wT) {
-         let NT, dT, rT, xT = (yT() - wT.startTime) / 468;
-         var YT;
-         xT = xT > 1 ? 1 : xT, YT = xT, NT = .5 * (1 - Math.cos(Math.PI * YT)), dT = wT.startX + (wT.x - wT.startX) * NT, rT = wT.startY + (wT.y - wT.startY) * NT, wT.method.call(wT.scrollable, dT, rT), dT === wT.x && rT === wT.y || TT.requestAnimationFrame(mT.bind(TT, wT))
-       }
- 
-       function WT(NT, rT, xT) {
-         let GT, oT, VT, hT;
-         const WT = yT();
-         NT === wT.body ? (GT = TT, oT = TT.scrollX || TT.pageXOffset, VT = TT.scrollY || TT.pageYOffset, hT = dT.scroll) : (GT = NT, oT = NT.scrollLeft, VT = NT.scrollTop, hT = YT), mT({
-           scrollable: GT,
-           method: hT,
-           startTime: WT,
-           startX: oT,
-           startY: VT,
- ... (3 more removed lines; see GitHub link above)
+       flush() {
+         var pp = this;
+         return Eg((function*() {
+           var op, gp;
+           const Zp = null === (op = pp._core) || void 0 === op ? void 0 : op.flush().catch((op => pp._logFlushError(op))),
+             Tp = null === (gp = pp._consoleCore) || void 0 === gp ? void 0 : gp.flush().catch((op => pp._logFlushError(op)));
+           yield Zp, yield Tp
+         }))()
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9311-L9346` → after: `L10432-L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10432-L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10432-L10433) · [Before (L9311-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9311-L9346)

```diff
-       TT.scroll = TT.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== GT(arguments[0]) ? WT.call(TT, wT.body, void 0 !== arguments[0].left ? ~~arguments[0].left : TT.scrollX || TT.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : TT.scrollY || TT.pageYOffset) : dT.scroll.call(TT, void 0 !== a … [truncated]
-       }, TT.scrollBy = function() {
-         void 0 !== arguments[0] && (GT(arguments[0]) ? dT.scrollBy.call(TT, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : WT.ca … [truncated]
-       }, NT.prototype.scroll = NT.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === GT(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void dT.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const TT = arguments[0].left,
-           wT = arguments[0].top;
-         WT.call(this, this, "undefined" === typeof TT ? this.scrollLeft : ~~TT, "undefined" === typeof wT ? this.scrollTop : ~~wT)
-       }, NT.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== GT(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       _logFlushError(pp) {
+         Ij(pp) || this._logger.error("PostHog logs flush failed:", pp)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9348-L9368` → after: `L10435-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10435-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10435-L10452) · [Before (L9348-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9348-L9368)

```diff
-     }
-     LY.addCustomEvent = (TT, wT) => {
-       if (!gY) throw new Error("please add custom event after start recording");
-       UY({
-         type: Lx.Custom,
-         data: {
-           tag: TT,
-           payload: wT
-         }
-       })
-     }, LY.freezePage = () => {
-       Ox.forEach((TT => TT.freeze()))
-     }, LY.takeFullSnapshot = TT => {
-       if (!gY) throw new Error("please take full snapshot after start recording");
-       lY(TT)
-     }, LY.mirror = eY;
- ... (5 more removed lines; see GitHub link above)
+       loadIfEnabled() {
+         if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
+         const pp = this._getConsoleLoader();
+         if (pp) {
+           this._isLoading = !0;
+           try {
+             pp(((pp, op) => {
+               if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
+                 if (pp || !op) this._logger.error("Could not load logs script", pp), this._stopConsoleRecorder();
+                 else {
+                   const pp = this._takeConsoleBuffer();
+                   this._consoleLogsDispose = op.initialize(this._client), this._isLoaded = !0, pp.length > 0 && op.replay(this._client, pp)
+                 }
+             }))
+           } catch (pp) {
+             throw this._isLoading = !1, pp
+ ... (2 more added lines; see GitHub link above)
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9370-L9375` → after: `L10454-L10469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10454-L10469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10454-L10469) · [Before (L9370-L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9370-L9375)

```diff
-       addAction(TT) {
-         const wT = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= TT.delay) this.actions.push(TT);
-         else {
-           const wT = this.findActionIndex(TT);
-           this.actions.splice(wT, 0, TT)
+       _createHost(pp, op) {
+         const gp = this._client;
+         return {
+           get isDisabled() {
+             return !1
+           },
+           get optedOut() {
+             return !gp.canCapture
+           },
+           getPersistedProperty: op => op === lg.LogsQueue ? pp() : void 0,
+           setPersistedProperty(pp, gp) {
+             pp === lg.LogsQueue && op(null != gp ? gp : [])
+           },
+           _sendLogsBatch: pp => this._sendLogsBatch(pp),
+           getLibraryId: () => gp.library.name,
+           getLibraryVersion: () => gp.library.version
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9382-L9392` → after: `L10472-L10520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10472-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10472-L10520) · [Before (L9382-L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9382-L9392)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
-       }
-       rafCheck() {
-         const TT = performance.now();
-         for (this.timeOffset += (TT - this.lastTimestamp) * this.speed, this.lastTimestamp = TT; this.actions.length;) {
-           const TT = this.actions[0];
-           if (!(this.timeOffset >= TT.delay)) break;
-           this.actions.shift(), TT.doAction()
-         }
-         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+       _sendLogsBatch(pp) {
+         return new Promise((op => {
+           if (ca(this._consecutiveStatusZeroFailures, 3)) return void op({
+             kind: "fatal",
+             error: Bj(void 0, "logs endpoint is unreachable, dropping batch")
+           });
+           let gp = !1;
+           const Zp = pp => {
+               gp || (gp = !0, clearTimeout(Tp), op(pp))
+             },
+             Tp = setTimeout((() => {
+               this._logger.warn("Logs request timed out before receiving a response"), Zp({
+                 kind: "retry-later",
+                 error: Bj(void 0, "logs request timed out")
+               })
+             }), 9e4),
+ ... (33 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9394-L9395` → after: `L10522-L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10522-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10522-L10523) · [Before (L9394-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9394-L9395)

```diff
-       clear() {
-         this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
+       _trackEndpointReachability(pp, op) {
+         (0 !== pp || op) && (this._consecutiveStatusZeroFailures = Ga(pp, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. S … [truncated]
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9397-L9398` → after: `L10525-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10525-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10525-L10530) · [Before (L9397-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9397-L9398)

```diff
-       setSpeed(TT) {
-         this.speed = TT
+       _flushViaTransport(pp) {
+         this._queue.length > 0 && this._drainQueueViaTransport(pp, this._queue, this._resolvedConfig, this._client.library.name, (pp => {
+           this._queue = pp
+         })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(pp, this._consoleQueue, this._consoleResolvedConfig, Dj, (pp => {
+           this._consoleQueue = pp
+         }))
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9400-L9401` → after: `L10532-L10546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10532-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10532-L10546) · [Before (L9400-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       _drainQueueViaTransport(pp, op, gp, Zp, Tp) {
+         if (0 === op.length) return;
+         const zp = op.map((pp => pp.record));
+         Tp([]);
+         const Op = JO(zp, sO(gp, this._client.library.name, this._client.library.version), Zp, this._client.library.version);
+         this._client.sendRequest("/i/v1/logs", {
+           method: "POST",
+           query: {
+             token: this._client.projectToken
+           },
+           body: Op,
+           compression: "best-available",
+           transport: pp,
+           timeoutMs: 6e4
+         }).catch((pp => this._logFlushError(pp)))
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9403-L9412` → after: `L10548-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10548-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10548-L10564) · [Before (L9403-L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9403-L9412)

```diff
-       findActionIndex(TT) {
-         let wT = 0,
-           NT = this.actions.length - 1;
-         for (; wT <= NT;) {
-           const dT = Math.floor((wT + NT) / 2);
-           if (this.actions[dT].delay < TT.delay) wT = dT + 1;
-           else {
-             if (!(this.actions[dT].delay > TT.delay)) return dT + 1;
-             NT = dT - 1
-           }
+     };
+     const bj = PO("[NetworkMetrics]"),
+       jj = () => {
+         var pp;
+         return (null == No || null === (pp = No.performance) || void 0 === pp ? void 0 : pp.now) ? No.performance.now() : Date.now()
+       },
+       qj = {
+         "http:": 80,
+         "https:": 443
+       },
+       Cj = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
+       ij = (pp, op) => {
+         var gp;
+         const Zp = String(op);
+         return {
+           method: String(pp).toUpperCase(),
+ ... (1 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9414-L9437` → after: `L10566-L10612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10566-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10566-L10612) · [Before (L9414-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9414-L9437)

```diff
-         return wT
-       }
-     }
- 
-     function cY(TT, wT) {
-       if (TT.type === Lx.IncrementalSnapshot && TT.data.source === Ex.MouseMove && TT.data.positions && TT.data.positions.length) {
-         const NT = TT.data.positions[0].timeOffset,
-           dT = TT.timestamp + NT;
-         return TT.delay = dT - wT, dT - wT
-       }
-       return TT.delay = TT.timestamp - wT, TT.delay
-     }
- 
-     function KY(TT, wT) {
-       var NT = "function" == typeof Symbol && TT[Symbol.iterator];
-       if (!NT) return TT;
- ... (8 more removed lines; see GitHub link above)
+       },
+       Uj = function(pp, op, gp, Zp, Tp, zp) {
+         let Op = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         try {
+           var Dp, ap;
+           const Bp = Tp();
+           if (!Bp) return;
+           const Ip = gp || void 0,
+             lp = jj() - Zp,
+             bp = Pa(op.url);
+           if (bp && "http:" !== bp.protocol && "https:" !== bp.protocol) return;
+           const jp = {
+               url: (null == bp ? void 0 : bp.href) || op.url,
+               method: op.method
+             },
+             qp = Rg(Bp.name) ? Bp.name(jp) : sg(Bp.name) ? Bp.name : "http.client.request.duration";
+ ... (31 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9439` → after: `L10614-L10620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10614-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10614-L10620) · [Before (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9439)

```diff
-       } finally {
+       },
+       rj = () => {},
+       dj = (pp, op) => Rg(null == No ? void 0 : No.fetch) ? Tb(No, "fetch", (gp => function() {
+         for (var Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
+         const Op = jj(),
+           Dp = gp.apply(this, Tp);
+         if (!op()) return Dp;
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9441-L9443` → after: `L10622-L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10622-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10622-L10628) · [Before (L9441-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9441-L9443)

```diff
-           dT && !dT.done && (NT = rT.return) && NT.call(rT)
-         } finally {
-           if (yT) throw yT.error
+           var ap, Bp, Ip;
+           const [gp, Zp] = Tp, zp = ij(null !== (ap = null !== (Bp = null == Zp ? void 0 : Zp.method) && void 0 !== Bp ? Bp : null == gp ? void 0 : gp.method) && void 0 !== ap ? ap : "GET", null !== (Ip = null == gp ? void 0 : gp.url) && void 0 !== Ip ? Ip : gp);
+           return Dp.then((gp => (Uj(pp, zp, null == gp ? void 0 : gp.status, Op, op, void 0, !0), gp)), (gp => {
+             throw Uj(pp, zp, void 0, Op, op, gp), gp
+           }))
+         } catch (pp) {
+           return bj.error("Failed to observe fetch", pp), Dp
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9445-L9456` → after: `L10630-L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10630-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10630-L10674) · [Before (L9445-L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9445-L9456)

```diff
-       }
-       return xT
-     }
-     var jY, PY;
-     (PY = jY || (jY = {}))[PY.NotStarted = 0] = "NotStarted", PY[PY.Running = 1] = "Running", PY[PY.Stopped = 2] = "Stopped";
-     var qY = {
-       type: "xstate.init"
-     };
- 
-     function zY(TT) {
-       return void 0 === TT ? [] : [].concat(TT)
-     }
+       })) : rj,
+       Vj = (pp, op) => {
+         var gp;
+         const Zp = null == No || null === (gp = No.XMLHttpRequest) || void 0 === gp ? void 0 : gp.prototype;
+         if (!Zp) return rj;
+         const Tp = new WeakMap,
+           zp = Tb(Zp, "open", (pp => function() {
+             for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+             try {
+               (() => VI.has(this))() || Tp.set(this, ij(gp[0], gp[1]))
+             } catch (pp) {
+               bj.error("Failed to observe XHR open", pp)
+             }
+             return pp.apply(this, gp)
+           })),
+           Op = Tb(Zp, "send", (gp => function() {
+ ... (29 more added lines; see GitHub link above)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9459-L9461` → after: `L10677-L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10677-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10677-L10682) · [Before (L9459-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9459-L9461)

```diff
-       return {
-         type: "xstate.assign",
-         assignment: TT
+       if (pp) return !0 === pp ? {
+         intent: !0,
+         model: !0
+       } : {
+         intent: !1 !== pp.intent,
+         model: !1 !== pp.model
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9466-L9471` → after: `L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10687) · [Before (L9466-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9466-L9471)

```diff
-       return "string" == typeof(TT = "string" == typeof TT && wT && wT[TT] ? wT[TT] : TT) ? {
-         type: TT
-       } : "function" == typeof TT ? {
-         type: TT.name,
-         exec: TT
-       } : TT
+       return {}.hasOwnProperty.call(pp, op)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9474-L9477` → after: `L10690-L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10690-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10690-L10697) · [Before (L9474-L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9474-L9477)

```diff
-     function pY(TT) {
-       return function(wT) {
-         return TT === wT
-       }
+     function yj(pp, op) {
+       const gp = Object.create(pp);
+       return op && Object.defineProperty(gp, "inputSchema", {
+         configurable: !0,
+         enumerable: !0,
+         writable: !0,
+         value: op
+       }), gp
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9480-L9483` → after: `L10700-L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10700-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10700-L10737) · [Before (L9480-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9480-L9483)

```diff
-     function nY(TT) {
-       return "string" == typeof TT ? {
-         type: TT
-       } : TT
+     function sj(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       if (!sg(pp)) return;
+       const Zp = pp.trim();
+       return Zp ? (gp ? function(pp, op) {
+         return function(pp) {
+           return pp.length >= 10240 && (kz.test(pp) || function(pp) {
+             const op = Xz.exec(pp);
+             if (!op) return !1;
+             let gp;
+             try {
+               gp = decodeURIComponent(pp.slice(op[0].length))
+             } catch (pp) {
+               return !1
+             }
+             return mz.test(gp.replace(/[\r\n]/g, ""))
+ ... (22 more added lines; see GitHub link above)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9486-L9492` → after: `L10740-L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10740-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10740-L10744) · [Before (L9486-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9486-L9492)

```diff
-     function vY(TT, wT) {
-       return {
-         value: TT,
-         context: wT,
-         actions: [],
-         changed: !1,
-         matches: pY(TT)
+     function Jj(pp) {
+       try {
+         return Fg(pp) && !0 === pp.isError
+       } catch (pp) {
+         return !1
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9495-L9505` → after: `L10747-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10747-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10747-L10758) · [Before (L9495-L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9495-L9505)

```diff
- 
-     function JY(TT, wT, NT) {
-       var dT = wT,
-         yT = !1;
-       return [TT.filter((function(TT) {
-         if ("xstate.assign" === TT.type) {
-           yT = !0;
-           var wT = Object.assign({}, dT);
-           return "function" == typeof TT.assignment ? wT = TT.assignment(dT, NT) : Object.keys(TT.assignment).forEach((function(yT) {
-             wT[yT] = "function" == typeof TT.assignment[yT] ? TT.assignment[yT](dT, NT) : TT.assignment[yT]
-           })), dT = wT, !1
+     const Lj = {
+         featureFlags: class extends xb {
+           constructor(pp) {
+             const op = new Eb(pp.config, pp._shouldDisableFlags());
+             super(op), this.name = Vl, this._instance = pp, this._mutableConfigSource = op
+           }
+           get _crossTabPersistence() {
+             return this._instance.persistence
+           }
+           updateConfig(pp, op) {
+             this._mutableConfigSource.update(pp, op), this._onConfigUpdated()
+           }
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9507-L9537` → after: `L10760-L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10760-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L10760-L11354) · [Before (L9507-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9507-L9537)

```diff
-         return !0
-       })), dT, yT]
-     }
- 
-     function OY(TT, wT) {
-       void 0 === wT && (wT = {});
-       var NT = KY(JY(zY(TT.states[TT.initial].entry).map((function(TT) {
-           return aY(TT, wT.actions)
-         })), TT.context, qY), 2),
-         dT = NT[0],
-         yT = NT[1],
-         rT = {
-           config: TT,
-           _options: wT,
-           initialState: {
-             value: TT.initial,
- ... (15 more removed lines; see GitHub link above)
+       },
+       kj = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
+           }
+           get _persistence() {
+             return this._instance.persistence
+           }
+           get started() {
+             var pp;
+             return !!(null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp ? void 0 : pp.isStarted)
+           }
+           get status() {
+             var pp, op;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (pp = null === (op = this._lazyLoadedSessionRecording) || void 0 === op ? void 0 : op.status) && void 0 !== pp ? pp : this._recordingSta … [truncated]
+ ... (579 more added lines; see GitHub link above)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9539-L9548` → after: `L11356-L11449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11356-L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11356-L11449) · [Before (L9539-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9539-L9548)

```diff
-                 for (var mT = function(TT) {
-                     var wT = "function" == typeof Symbol && Symbol.iterator,
-                       NT = wT && TT[wT],
-                       dT = 0;
-                     if (NT) return NT.call(TT);
-                     if (TT && "number" == typeof TT.length) return {
-                       next: function() {
-                         return TT && dT >= TT.length && (TT = void 0), {
-                           value: TT && TT[dT++],
-                           done: !TT
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = op(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = gp(this.captureExceptio … [truncated]
+               } catch (pp) {
+                 ob.error("failed to start", pp), this._stopCapturing()
+               }
+             }, this._instance = pp, this._remoteEnabled = !!(null === (op = this._instance.persistence) || void 0 === op ? void 0 : op.props[Wp]), this._rateLimiter = new Kg(vT(vT({}, function() {
+               let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+               var op, gp, Zp, Tp;
+               return {
+                 refillRate: null !== (op = null !== (gp = pp.exceptionRateLimiterRefillRate) && void 0 !== gp ? gp : pp.__exceptionRateLimiterRefillRate) && void 0 !== op ? op : 1,
+                 bucketSize: null !== (Zp = null !== (Tp = pp.exceptionRateLimiterBucketSize) && void 0 !== Tp ? Tp : pp.__exceptionRateLimiterBucketSize) && void 0 !== Zp ? Zp : 10
+               }
+             }(this._instance.config.error_tracking)), {}, {
+               refillInterval: 1e4,
+               _logger: ob
+             })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
+           }
+ ... (78 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9588-L9596` → after: `L11457-L11462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11457-L11462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11457-L11462) · [Before (L9588-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9588-L9596)

```diff
-               } catch (PY) {
-                 dT = {
-                   error: PY
-                 }
-               } finally {
-                 try {
-                   WT && !WT.done && (yT = mT.return) && yT.call(mT)
-                 } finally {
-                   if (dT) throw dT.error
+                 const ap = [...Dp].sort(((pp, op) => op.start - pp.start)),
+                   Bp = ap[ap.length - 1];
+                 if (Bp) {
+                   const pp = ET(Tp, Bp);
+                   Tp.splice(Bp.start - pp, pp);
+                   for (const op of ap) op.start -= pp
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9599-L9600` → after: `L11483-L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11483-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11483-L11498) · [Before (L9599-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9599-L9600)

```diff
-             }
-             return vY(YT, GT)
+             }("web:javascript", GT, HT)), this._instance = pp, this._suppressionRules = null !== (op = null === (gp = this._instance.persistence) || void 0 === gp ? void 0 : gp.get_property("$error_tracking_suppression_rules")) && void 0 !== op ? op : [], this._exceptionStepsConf … [truncated]
+           }
+           onConfigChange() {
+             this._exceptionStepsConfig = bz(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
+           }
+           onRemoteConfig(pp) {
+             var op, gp, Zp;
+             if (!pp.ok) return;
+             const Tp = pp.config;
+             if (!("errorTracking" in Tp)) return;
+             const zp = null !== (op = null === (gp = Tp.errorTracking) || void 0 === gp ? void 0 : gp.suppressionRules) && void 0 !== op ? op : [],
+               Op = null === (Zp = Tp.errorTracking) || void 0 === Zp ? void 0 : Zp.captureExtensionExceptions;
+             this._suppressionRules = zp, this._instance.persistence && this._instance.persistence.register({
+               [cp]: this._suppressionRules,
+               [Gp]: Op
+             })
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9602-L9640` → after: `L11500-L11510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11500-L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11500-L11510) · [Before (L9602-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9602-L9640)

```diff
-         };
-       return rT
-     }
-     var CY = function(TT, wT) {
-       return TT.actions.forEach((function(NT) {
-         var dT = NT.exec;
-         return dT && dT(TT.context, wT)
-       }))
-     };
- 
-     function ZY(TT) {
-       var wT = TT.initialState,
-         NT = jY.NotStarted,
-         dT = new Set,
-         yT = {
-           _machine: TT,
- ... (23 more removed lines; see GitHub link above)
+           get _captureExtensionExceptions() {
+             var pp;
+             const op = !!this._instance.get_property(Gp),
+               gp = this._instance.config.error_tracking.captureExtensionExceptions;
+             return null !== (pp = null != gp ? gp : op) && void 0 !== pp && pp
+           }
+           buildProperties(pp, op) {
+             return this._errorPropertiesBuilder.buildFromUnknown(pp, {
+               syntheticException: null == op ? void 0 : op.syntheticException,
+               mechanism: {
+                 handled: null == op ? void 0 : op.handled
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9642-L9652` → after: `L11512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11512) · [Before (L9642-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9642-L9652)

```diff
-             }
-             return NT = jY.Running, CY(wT, qY), yT
-           },
-           stop: function() {
-             return NT = jY.Stopped, dT.clear(), yT
-           },
-           get state() {
-             return wT
-           },
-           get status() {
-             return NT
+             })
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9654-L9718` → after: `L11514-L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11514-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11514-L11538) · [Before (L9654-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9654-L9718)

```diff
-         };
-       return yT
-     }
- 
-     function IY(TT, wT) {
-       let {
-         getCastFn: NT,
-         applyEventsSynchronously: dT,
-         emitter: yT
-       } = wT;
-       return ZY(OY({
-         id: "player",
-         context: TT,
-         initial: "paused",
-         states: {
-           playing: {
- ... (49 more removed lines; see GitHub link above)
+           addExceptionStep(pp, op) {
+             if (this._exceptionStepsConfig.enabled) try {
+               if (!sg(pp) || 0 === pp.trim().length) return void tb.warn("Ignoring exception step because message must be a non-empty string");
+               const {
+                 sanitizedProperties: gp,
+                 droppedKeys: Zp
+               } = function(pp) {
+                 if (!pp) return {
+                   sanitizedProperties: {},
+                   droppedKeys: []
+                 };
+                 const op = [];
+                 return {
+                   sanitizedProperties: Object.keys(pp).reduce(((gp, Zp) => Iz.has(Zp) ? (op.push(Zp), gp) : (gp[Zp] = pp[Zp], gp)), {}),
+                   droppedKeys: op
+                 }
+ ... (9 more added lines; see GitHub link above)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9721-L9748` → after: `L11541-L11548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11541-L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11541-L11548) · [Before (L9721-L9748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9721-L9748)

```diff
-         }
-       }, {
-         actions: {
-           castEvent: sY({
-             lastPlayedEvent: (TT, wT) => "CAST_EVENT" === wT.type ? wT.payload.event : TT.lastPlayedEvent
-           }),
-           recordTimeOffset: sY(((TT, wT) => {
-             let NT = TT.timeOffset;
-             return "payload" in wT && "timeOffset" in wT.payload && (NT = wT.payload.timeOffset), {
-               ...TT,
-               timeOffset: NT,
-               baselineTime: TT.events[0].timestamp + NT
-             }
-           })),
-           play(TT) {
-             var wT;
- ... (12 more removed lines; see GitHub link above)
+           sendExceptionEvent(pp) {
+             try {
+               const op = pp.$exception_list;
+               if (this._isExceptionList(op)) {
+                 if (this._matchesSuppressionRule(op)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void tb.info("Skipping exception capture because a suppression rule matched");
+                 if (!this._captureExtensionExceptions && this._isExtensionException(op)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void tb.info("Skipping exception capture because it was thrown by an extension");
+                 if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(op)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void tb.info("Skipping exception capture because it was thrown by an injected brow … [truncated]
+                 if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(op)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void tb.info("Skipping exception capture because it was thrown by the PostHo … [truncated]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9750-L9797` → after: `L11550-L11577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11550-L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11550-L11577) · [Before (L9750-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9750-L9797)

```diff
-               return TT
-             }(xT, YT);
-             let VT = null == GT ? void 0 : GT.timestamp;
-             (null == GT ? void 0 : GT.type) === Lx.IncrementalSnapshot && GT.data.source === Ex.MouseMove && (VT = GT.timestamp + (null == (wT = GT.data.positions[0]) ? void 0 : wT.timeOffset)), YT < (VT || 0) && yT.emit(Px.PlayBack);
-             const hT = new Array;
-             for (const dT of oT)
-               if (!(VT && VT < YT && (dT.timestamp <= VT || dT === GT)))
-                 if (dT.timestamp < YT) hT.push(dT);
-                 else {
-                   const TT = NT(dT, !1);
-                   rT.addAction({
-                     doAction: () => {
-                       TT()
-                     },
-                     delay: dT.delay
-                   })
- ... (32 more removed lines; see GitHub link above)
+               const gp = this._exceptionStepsConfig.enabled && kg(pp.$exception_steps) ? this._addBufferedExceptionSteps(pp) : pp,
+                 Zp = function() {
+                   if ("u" > typeof process) {
+                     var pp;
+                     const op = null === (pp = {
+                       NODE_ENV: "production",
+                       PUBLIC_URL: "",
+                       WDS_SOCKET_HOST: void 0,
+                       WDS_SOCKET_PATH: void 0,
+                       WDS_SOCKET_PORT: void 0,
+                       FAST_REFRESH: !0,
+                       REACT_APP_DEV_URLS: "false"
+                     }.POSTHOG_RELEASE_ID) || void 0 === pp ? void 0 : pp.trim();
+                     if (op) return op
+                   }
+                   const op = globalThis._posthogReleaseId;
+ ... (12 more added lines; see GitHub link above)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9799-L9810` → after: `L11579-L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11579-L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11579-L11580) · [Before (L9799-L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9799-L9810)

```diff
-               const YT = TT.timestamp < dT,
-                 GT = NT(TT, YT);
-               YT ? GT() : yT.isActive() && yT.addAction({
-                 doAction: () => {
-                   GT()
-                 },
-                 delay: TT.delay
-               })
-             }
-             return {
-               ...TT,
-               events: rT
+             } catch (pp) {
+               return void(hb(pp) || tb.error("Failed to process exception event. Ignoring this exception.", pp))
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9838-L9860` → after: `L11583-L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11583-L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11583-L11590) · [Before (L9838-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9838-L9860)

```diff
-           if ("args" in dT) {
-             const {
-               rr_type: yT,
-               args: rT
-             } = dT;
-             return new(0, window[yT])(...await Promise.all(rT.map(HY(TT, wT, NT))))
-           }
-           if ("base64" in dT) return function(TT) {
-             var wT, NT, dT, yT, rT, xT = .75 * TT.length,
-               YT = TT.length,
-               GT = 0;
-             "=" === TT[TT.length - 1] && (xT--, "=" === TT[TT.length - 2] && xT--);
-             var oT = new ArrayBuffer(xT),
-               VT = new Uint8Array(oT);
-             for (wT = 0; wT < YT; wT += 4) NT = VY[TT.charCodeAt(wT)], dT = VY[TT.charCodeAt(wT + 1)], yT = VY[TT.charCodeAt(wT + 2)], rT = VY[TT.charCodeAt(wT + 3)], VT[GT++] = NT << 2 | dT >> 4, VT[GT++] = (15 & dT) << 4 | yT >> 2, VT[GT++] = (3 & yT) << 6 | 63 & rT;
-             return oT
- ... (7 more removed lines; see GitHub link above)
+           _addBufferedExceptionSteps(pp) {
+             try {
+               const op = this._exceptionStepsBuffer.getAttachable();
+               return 0 === op.length ? pp : vT(vT({}, pp), {}, {
+                 $exception_steps: op
+               })
+             } catch (Tp) {
+               return tb.error("Failed to read buffered exception steps. Capturing exception without steps.", Tp), pp
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9863-L9866` → after: `L11593-L11596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11593-L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11593-L11596) · [Before (L9863-L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9863-L9866)

```diff
-           if ("data" in dT && "Blob" === dT.rr_type) {
-             const yT = await Promise.all(dT.data.map(HY(TT, wT, NT)));
-             return new Blob(yT, {
-               type: dT.type
+           _addDroppedExceptionStep(pp) {
+             this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
+               [az]: pp,
+               [Bz]: (new Date).toISOString()
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9869-L9889` → after: `L11599-L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11599-L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11599-L11600) · [Before (L9869-L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9869-L9889)

```diff
-         } else if (Array.isArray(dT)) {
-           return await Promise.all(dT.map(HY(TT, wT, NT)))
-         }
-         return dT
-       }
-     }
-     const TG = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function wG(TT) {
-       let {
-         mutation: wT,
-         target: NT,
-         type: dT,
-         imageMap: yT,
-         errorHandler: rT
-       } = TT;
-       try {
- ... (5 more removed lines; see GitHub link above)
+           _coerceExceptionStepProperties(pp) {
+             return Fg(pp) ? vT({}, pp) : {}
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9891-L9930` → after: `L11602-L11604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11602-L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11602-L11604) · [Before (L9891-L9930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9891-L9930)

```diff
-         }(NT, dT);
-         if (!TT) return;
-         if (wT.setter) return void(TT[wT.property] = wT.args[0]);
-         const rT = TT[wT.property],
-           xT = await Promise.all(wT.args.map(HY(yT, TT)));
-         ! function(TT, wT) {
-           if (!(null == wT ? void 0 : wT.constructor)) return;
-           const {
-             name: NT
-           } = wT.constructor;
-           if (!TG.includes(NT)) return;
-           const dT = QY(TT, NT);
-           dT.includes(wT) || dT.push(wT)
-         }(TT, rT.apply(TT, xT))
-       } catch (xT) {
-         rT(wT, xT)
- ... (24 more removed lines; see GitHub link above)
+           _getExceptionStepsConfig() {
+             var pp, op;
+             return null !== (pp = null === (op = this._instance.config.error_tracking) || void 0 === op ? void 0 : op.exception_steps) && void 0 !== pp ? pp : {}
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9932-L9946` → after: `L11606-L11607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11606-L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11606-L11607) · [Before (L9932-L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9932-L9946)

```diff
-           return
-         }
-         await async function(TT) {
-           let {
-             event: wT,
-             mutations: NT,
-             target: dT,
-             imageMap: yT,
-             errorHandler: rT
-           } = TT;
-           const xT = dT.getContext("2d");
-           if (!xT) return void rT(NT[0], new Error("Canvas context is null"));
-           const YT = NT.map((async TT => Promise.all(TT.args.map(HY(yT, xT)))));
-           (await Promise.all(YT)).forEach(((TT, dT) => {
-             const YT = NT[dT];
+           _matchesSuppressionRule(pp) {
+             if (0 === pp.length) return !1;
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9948-L9950` → after: `L11609-L11628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11609-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11609-L11628) · [Before (L9948-L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9948-L9950)

```diff
-               if (YT.setter) return void(xT[YT.property] = YT.args[0]);
-               const NT = xT[YT.property];
-               "drawImage" === YT.property && "string" === typeof YT.args[0] ? (yT.get(wT), NT.apply(xT, YT.args)) : NT.apply(xT, TT)
+               const op = pp.reduce(((pp, op) => {
+                 let {
+                   type: gp,
+                   value: Zp
+                 } = op;
+                 return sg(gp) && gp.length > 0 && pp.$exception_types.push(gp), sg(Zp) && Zp.length > 0 && pp.$exception_values.push(Zp), pp
+               }), {
+                 $exception_types: [],
+                 $exception_values: []
+               });
+               return this._suppressionRules.some((pp => {
+                 const gp = pp.values.map((pp => {
+                   const gp = Tl[pp.operator],
+                     Zp = op[pp.key];
+                   if (!gp || !Zp) return !1;
+                   const Tp = Sg(pp.value) ? pp.value : [pp.value];
+ ... (4 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9952` → after: `L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11630) · [Before (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9952)

```diff
-               rT(YT, GT)
+               return tb.warn("Failed to evaluate suppression rules. Capturing the exception.", pp), !1
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9954-L10059` → after: `L11632-L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11632-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11632-L11688) · [Before (L9954-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L9954-L10059)

```diff
-           }))
-         }({
-           event: wT,
-           mutations: YT,
-           target: dT,
-           imageMap: yT,
-           errorHandler: xT
-         })
-       } catch (YT) {
-         xT(NT, YT)
-       }
-     }
-     class dG {
-       constructor(TT) {
-         rT(this, "mediaMap", new Map), rT(this, "warn"), rT(this, "service"), rT(this, "speedService"), rT(this, "emitter"), rT(this, "getCurrentTime"), rT(this, "metadataCallbackMap", new Map), this.warn = TT.warn, this.service = TT.service, this.speedService = TT.speedService,  … [truncated]
-           this.syncAllMediaElements()
- ... (90 more removed lines; see GitHub link above)
+           }
+           _isExtensionException(pp) {
+             const op = pp.flatMap((pp => {
+                 var op, gp;
+                 return null !== (op = null === (gp = pp.stacktrace) || void 0 === gp ? void 0 : gp.frames) && void 0 !== op ? op : []
+               })),
+               gp = op.filter((pp => {
+                 let {
+                   filename: op
+                 } = pp;
+                 return !!op && Kb.some((pp => op.startsWith(pp)))
+               }));
+             return 0 !== gp.length && (!gp.every((pp => {
+               let {
+                 filename: op
+               } = pp;
+ ... (41 more added lines; see GitHub link above)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10061-L10142` → after: `L11690-L11776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11690-L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11690-L11776) · [Before (L10061-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10061-L10142)

```diff
-       }
-       addMediaElements(TT, wT, NT) {
-         if (!["AUDIO", "VIDEO"].includes(TT.nodeName)) return;
-         const dT = TT,
-           yT = NT.getMeta(dT);
-         if (!yT || !("attributes" in yT)) return;
-         const rT = this.service.state.matches("paused"),
-           xT = yT.attributes;
-         let YT = !1;
-         YT = xT.rr_mediaState ? "played" === xT.rr_mediaState : null !== dT.getAttribute("autoplay"), YT && rT && dT.pause();
-         let GT = 1;
-         "number" === typeof xT.rr_mediaPlaybackRate && (GT = xT.rr_mediaPlaybackRate);
-         let oT = !1;
-         oT = "boolean" === typeof xT.rr_mediaMuted ? xT.rr_mediaMuted : null !== dT.getAttribute("muted");
-         let VT = !1;
-         VT = "boolean" === typeof xT.rr_mediaLoop ? xT.rr_mediaLoop : null !== dT.getAttribute("loop");
- ... (66 more removed lines; see GitHub link above)
+       },
+       Xj = vT({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(pp) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = pp
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(pp) {
+             if (!pp.ok) return;
+             const op = pp.config;
+             if ("productTours" in op) {
+ ... (71 more added lines; see GitHub link above)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10146-L10147` → after: `L11808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11808) · [Before (L10146-L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10146-L10147)

```diff
-       },
-       YG = "[replayer]",
+       }, Lj),
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10149-L10173` → after: `L11810-L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11810-L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11810-L11830) · [Before (L10149-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10149-L10173)

```diff
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function oG(TT) {
-       return TT.type == Lx.IncrementalSnapshot && (TT.data.source == Ex.TouchMove || TT.data.source == Ex.MouseInteraction && TT.data.type == ix.TouchStart)
-     }
-     class VG {
-       constructor(TT, wT) {
-         var NT = this;
-         if (rT(this, "wrapper"), rT(this, "iframe"), rT(this, "UNSAFE_replayCanvas", !1), rT(this, "service"), rT(this, "speedService"), rT(this, "config"), rT(this, "usingVirtualDom", !1), rT(this, "virtualDom", new Ur), rT(this, "mouse"), rT(this, "mouseTail", null), rT(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const wT of [this.mouseTail, this.iframe]) wT && (wT.setAttribute("width", String(TT.width)), wT.setAttribute("height", String(TT.height)))
-           })), rT(this, "applyEventsSynchronously", (TT => {
- ... (9 more removed lines; see GitHub link above)
+         siteApps: class {
+           constructor(pp) {
+             this._instance = pp, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(pp, op) {
+             if (!op) return;
+             const gp = this.globalsForEvent(op);
+             this._bufferedInvocations.push(gp), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var pp;
+             return null === (pp = Ig._POSTHOG_REMOTE_CONFIG) || void 0 === pp || null === (pp = pp[this._instance.config.token]) || void 0 === pp ? void 0 : pp.siteApps
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10177-L10221` → after: `L11833-L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11833-L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11833-L11862) · [Before (L10177-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10177-L10221)

```diff
-           })), rT(this, "getCastFn", (function(TT) {
-             let wT, dT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             switch (TT.type) {
-               case Lx.DomContentLoaded:
-               case Lx.Load:
-                 break;
-               case Lx.Custom:
-                 wT = () => {
-                   NT.emitter.emit(Px.CustomEvent, TT)
-                 };
-                 break;
-               case Lx.Meta:
-                 wT = () => NT.emitter.emit(Px.Resize, {
-                   width: TT.data.width,
-                   height: TT.data.height
-                 });
- ... (29 more removed lines; see GitHub link above)
+           }
+           globalsForEvent(pp) {
+             var op, gp, Zp, Tp, zp, Op, Dp;
+             if (!pp) throw new Error("Event payload is required");
+             const ap = {},
+               Bp = this._instance.get_property("$groups") || [],
+               Ip = this._instance.get_property("$stored_group_properties") || {};
+             for (const [jp, qp] of Object.entries(Ip)) ap[jp] = {
+               id: Bp[jp],
+               type: jp,
+               properties: qp
+             };
+             const {
+               $set_once: lp,
+               $set: bp
+             } = pp;
+ ... (14 more added lines; see GitHub link above)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10224-L10231` → after: `L11932-L11965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11932-L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11932-L11965) · [Before (L10224-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10224-L10231)

```diff
-               wT && wT();
-               for (const wT of NT.config.plugins || []) wT.handler && wT.handler(TT, dT, {
-                 replayer: NT
-               });
-               NT.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: TT
+               var op;
+               pp || (pp = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (op = this._restoreSiteAppElementPatches) || void 0 === op || op.call(this)))
+             }
+           }
+           _runWithPreparedSiteAppElements(pp) {
+             let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+             const gp = this._patchSiteAppElementInsertionMethods();
+             try {
+               const Zp = pp(gp);
+               return op && gp(), Zp
+             } catch (pp) {
+               throw gp(), pp
+             }
+           }
+           setupSiteApp(pp) {
+             const op = this.apps[pp.id],
+ ... (18 more added lines; see GitHub link above)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10233-L10242` → after: `L11967-L11970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11967-L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11967-L11970) · [Before (L10233-L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10233-L10242)

```diff
-               });
-               const yT = NT.service.state.context.events.length - 1;
-               if (!NT.config.liveMode && TT === NT.service.state.context.events[yT]) {
-                 const wT = () => {
-                   yT < NT.service.state.context.events.length - 1 || (NT.backToNormal(), NT.service.send("END"), NT.emitter.emit(Px.Finish))
-                 };
-                 let dT = 50;
-                 TT.type === Lx.IncrementalSnapshot && TT.data.source === Ex.MouseMove && TT.data.positions.length && (dT += Math.max(0, -TT.data.positions[0].timeOffset)), setTimeout(wT, dT)
-               }
-               NT.emitter.emit(Px.EventCast, TT)
+               })), !1);
+               gp && (op.processEvent = gp), Zp = !0
+             } catch (op) {
+               Vb.error(vb + pp.id, op), Tp(!1)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10244-L10292` → after: `L11972-L11984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11972-L11984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11972-L11984) · [Before (L10244-L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10244-L10292)

```diff
-           })), !(null == wT ? void 0 : wT.liveMode) && TT.length < 2) throw new Error("Replayer need at least 2 events.");
-         const dT = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
- ... (33 more removed lines; see GitHub link above)
+             if (Zp && op.loaded) try {
+               gp()
+             } catch (gp) {
+               Vb.error(`Error while processing buffered events PostHog app with config id ${pp.id}`, gp), op.errored = !0
+             }
+           }
+           _setupSiteApps() {
+             const pp = this.siteAppLoaders || [];
+             for (const op of pp) this.apps[op.id] = {
+               id: op.id,
+               loaded: !1,
+               errored: !1,
+               processedBuffer: !1
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10294-L10295` → after: `L11986-L11995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11986-L11995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11986-L11995) · [Before (L10294-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10294-L10295)

```diff
-             if (this.iframe.contentDocument) try {
-               Mr(this.iframe.contentDocument, this.virtualDom, NT, this.virtualDom.mirror)
+             for (const op of pp) this.setupSiteApp(op)
+           }
+           _onCapturedEvent(pp) {
+             if (0 === Object.keys(this.apps).length) return;
+             const op = this.globalsForEvent(pp);
+             for (const gp of Object.values(this.apps)) try {
+               this._runWithPreparedSiteAppElements((() => {
+                 var pp;
+                 return null === (pp = gp.processEvent) || void 0 === pp ? void 0 : pp.call(gp, op)
+               }))
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10297` → after: `L11997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11997) · [Before (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10297)

```diff
-               this.warn(TT)
+               Vb.error(`Error while processing event ${pp.event} for site app ${gp.id}`, op)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10299-L10366` → after: `L11999-L12115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11999-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11999-L12115) · [Before (L10299-L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10299-L10366)

```diff
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const TT in this.legacy_missingNodeRetryMap) try {
-                 const wT = this.legacy_missingNodeRetryMap[TT],
-                   dT = fr(wT.node, this.mirror, this.virtualDom.mirror);
-                 Mr(dT, wT.node, NT, this.virtualDom.mirror), wT.node = dT
-               } catch (wT) {
-                 this.warn(wT)
-               }
-             this.constructedStyleMutations.forEach((TT => {
-               this.applyStyleSheetMutation(TT)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((TT => {
-               this.applyAdoptedStyleSheet(TT)
-             })), this.adoptedStyleSheets = []
-           }
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [TT, wT] = this.lastMouseDownEvent;
- ... (52 more removed lines; see GitHub link above)
+           }
+           onRemoteConfig(pp) {
+             var op, gp, Zp;
+             if (null === (op = this.siteAppLoaders) || void 0 === op ? void 0 : op.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (pp => this._onCapturedEvent(pp)))) : void Vb.error('PostHog site apps are disabled. Enable the "opt_ … [truncated]
+             if (null === (gp = this._stopBuffering) || void 0 === gp || gp.call(this), !pp.ok) return;
+             const Tp = pp.config;
+             if (null === (Zp = Tp.siteApps) || void 0 === Zp ? void 0 : Zp.length)
+               if (this.isEnabled)
+                 for (const {
+                     id: Dp,
+                     url: ap
+                   }
+                   of Tp.siteApps) {
+                   var zp, Op;
+                   Ig[`__$$ph_site_app_${Dp}`] = this._instance, null === (zp = Ig.__PosthogExtensions__) || void 0 === zp || null === (Op = zp.loadSiteApp) || void 0 === Op || Op.call(zp, this._instance, ap, (pp => {
+                     if (pp) return Vb.error(vb + Dp, pp)
+ ... (101 more added lines; see GitHub link above)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10371-L10380` → after: `L12127-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12127-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12127-L12152) · [Before (L10371-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10371-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (TT, wT) => {
-               "payload" in wT && TT.timer.setSpeed(wT.payload.speed)
-             },
-             recordSpeed: sY({
-               normalSpeed: TT => TT.timer.speed
-             }),
-             restoreSpeed: TT => {
-               TT.timer.setSpeed(TT.normalSpeed)
+           _callLoadToolbar(pp) {
+             const op = Ig.ph_load_toolbar || Ig.ph_load_editor;
+             !kg(op) && Rg(op) ? op(pp, this.instance) : mb.warn("No toolbar load function found")
+           }
+           loadToolbar(pp) {
+             const op = !!(null == gg ? void 0 : gg.getElementById("__POSTHOG_TOOLBAR__"));
+             if (!No || op) return !1;
+             const gp = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
+               Zp = vT(vT({
+                 token: this.instance.config.token
+               }, pp), {}, {
+                 apiURL: this.instance.requestRouter.endpointFor("ui")
+               }, gp ? {
+                 instrument: !1
+               } : {});
+             if (No.localStorage.setItem(Xb, JSON.stringify(vT(vT({}, Zp), {}, {
+ ... (10 more added lines; see GitHub link above)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10383-L10462` → after: `L12156-L12157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12156-L12157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12156-L12157) · [Before (L10383-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10383-L10462)

```diff
-         })), this.speedService.start(), this.speedService.subscribe((TT => {
-           this.emitter.emit(Px.StateChange, {
-             speed: TT
-           })
-         })), this.mediaManager = new dG({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
-           getCurrentTime: this.getCurrentTime.bind(this)
-         });
-         const xT = this.service.state.context.events.find((TT => TT.type === Lx.Meta)),
-           YT = this.service.state.context.events.find((TT => TT.type === Lx.FullSnapshot));
-         if (xT) {
-           const {
-             width: TT,
- ... (64 more removed lines; see GitHub link above)
+           _loadEditor(pp) {
+             return this.loadToolbar(pp)
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10464-L10485` → after: `L12159-L12163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12159-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12159-L12163) · [Before (L10464-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10464-L10485)

```diff
-         }), null == (NT = null == (wT = this.iframe.contentDocument) ? void 0 : wT.getElementsByTagName("html")[0]) || NT.classList.remove("rrweb-paused"), this.emitter.emit(Px.Start)
-       }
-       pause(TT) {
-         var wT, NT;
-         void 0 === TT && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof TT && (this.play(TT), this.service.send({
-           type: "PAUSE"
-         })), null == (NT = null == (wT = this.iframe.contentDocument) ? void 0 : wT.getElementsByTagName("html")[0]) || NT.classList.add("rrweb-paused"), this.emitter.emit(Px.Pause)
-       }
-       resume() {
-         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(TT), this.emitter.emit(Px.Resume)
-       }
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Px.Destroy)
- ... (6 more removed lines; see GitHub link above)
+           maybeLoadEditor() {
+             let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(pp, op, gp)
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10487-L10494` → after: `L12165-L12192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12165-L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12165-L12192) · [Before (L10487-L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10487-L10494)

```diff
-         })
-       }
-       addEvent(TT) {
-         const wT = this.config.unpackFn ? this.config.unpackFn(TT) : TT;
-         oG(wT) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: wT
+         }
+       },
+       wj = vT({
+         experiments: class pp {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(op) {
+             var gp = this;
+             this._instance = op, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               gp.getWebExperiments((op => {
+                 pp._logInfo("retrieved web experiments from the server"), gp._flagToExperiments = new Map, op.forEach((op => {
+                   if (op.feature_flag_key) {
+                     var Zp;
+                     gp._flagToExperiments && (pp._logInfo("setting flag key ", op.feature_flag_key, " to web experiment ", op), null === (Zp = gp._flagToExperiments) || void 0 === Zp || Zp.set(op.feature_flag_key, op));
+ ... (12 more added lines; see GitHub link above)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10496-L10532` → after: `L12194-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12194-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12194-L12207) · [Before (L10496-L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10496-L10532)

```diff
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
-       resetCache() {
-         this.cache = QN()
-       }
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var wT;
-           if (!TT.root.isConnected) throw new Error(HN);
-           const NT = TT.root.ownerDocument.createElement("iframe");
- ... (21 more removed lines; see GitHub link above)
+           initialize() {}
+           onFeatureFlags(op) {
+             if (this._is_bot()) pp._logInfo(pj);
+             else if (!this._config.disable_web_experiments) {
+               if (kg(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
+               pp._logInfo("applying feature flags", op), op.forEach((pp => {
+                 var op;
+                 if (this._flagToExperiments && (null === (op = this._flagToExperiments) || void 0 === op ? void 0 : op.has(pp))) {
+                   var gp;
+                   const op = this._instance.getFeatureFlag(pp),
+                     Zp = null === (gp = this._flagToExperiments) || void 0 === gp ? void 0 : gp.get(pp);
+                   op && (null == Zp ? void 0 : Zp.variants[op]) && this._applyTransforms(Zp.name, op, Zp.variants[op].transforms)
+                 }
+               }))
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10534-L10569` → after: `L12209-L12231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12209-L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12209-L12231) · [Before (L10534-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10534-L10569)

```diff
-             for (const TT of this.config.plugins || []) TT.onBuild && TT.onBuild(wT, {
-               id: yT,
-               replayer: this
-             })
-           };
-         this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), rd(TT.data.node, {
-           doc: this.iframe.contentDocument,
-           afterAppend: yT,
-           cache: this.cache,
-           mirror: this.mirror,
-           UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
-         }), yT(this.iframe.contentDocument, TT.data.node.id);
-         for (const {
-             mutationInQueue: YT,
-             builtNode: GT
-           }
- ... (20 more removed lines; see GitHub link above)
+           }
+           previewWebExperiment() {
+             const op = pp.getWindowLocation();
+             if (null == op ? void 0 : op.search) {
+               const gp = Ha(null == op ? void 0 : op.search, "__experiment_id"),
+                 Zp = Ha(null == op ? void 0 : op.search, "__experiment_variant");
+               gp && Zp && (pp._logInfo(`previewing web experiments ${gp} && ${Zp}`), this.getWebExperiments((pp => {
+                 this._showPreviewWebExperiment(parseInt(gp), Zp, pp)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(pp, op, gp) {
+             if (this._config.disable_web_experiments && !gp) return pp([]);
+ ... (7 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10576-L10660` → after: `L12234-L12415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12234-L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12234-L12415) · [Before (L10576-L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10576-L10660)

```diff
-       }
-       attachDocumentToIframe(TT, wT) {
-         const NT = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           dT = [],
-           yT = new Set,
-           rT = (TT, rT) => {
-             "DIALOG" === TT.nodeName && yT.add(TT), this.collectIframeAndAttachDocument(dT, TT);
-             const xT = NT.getMeta(TT);
-             if ((null == xT ? void 0 : xT.type) === qx.Element && "HTML" === (null == xT ? void 0 : xT.tagName.toUpperCase())) {
-               const {
-                 documentElement: TT,
-                 head: NT
-               } = wT.contentDocument;
-               this.insertStyleRules(TT, NT)
-             }
-             if (!this.usingVirtualDom)
- ... (69 more removed lines; see GitHub link above)
+           _showPreviewWebExperiment(op, gp, Zp) {
+             const Tp = Zp.filter((pp => pp.id === op));
+             Tp && Tp.length > 0 && (pp._logInfo(`Previewing web experiment [${Tp[0].name}] with variant [${gp}]`), this._applyTransforms(Tp[0].name, gp, Tp[0].variants[gp].transforms))
+           }
+           static _matchesTestVariant(op, gp) {
+             return !kg(op.conditions) && pp._matchUrlConditions(op, gp) && pp._matchUTMConditions(op)
+           }
+           static _matchUrlConditions(op, gp) {
+             var Zp;
+             if (kg(op.conditions) || kg(null === (Zp = op.conditions) || void 0 === Zp ? void 0 : Zp.url)) return !0;
+             const Tp = pp.getWindowLocation();
+             if (Tp) {
+               var zp, Op, Dp;
+               const pp = JD(gp, Tp.href);
+               return !(null === (zp = op.conditions) || void 0 === zp ? void 0 : zp.url) || oj[null !== (Op = null === (Dp = op.conditions) || void 0 === Dp ? void 0 : Dp.urlMatchType) && void 0 !== Op ? Op : "icontains"](op.conditions.url, pp)
+             }
+ ... (166 more added lines; see GitHub link above)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10662-L10673` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12417-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12417-L12429) · [Before (L10662-L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10662-L10673)

```diff
-       }
-       async deserializeAndPreloadCanvasEvents(TT, wT) {
-         if (!this.canvasEventMap.has(wT)) {
-           const NT = {
-             isUnchanged: !0
-           };
-           if ("commands" in TT) {
-             const dT = await Promise.all(TT.commands.map((async TT => {
-               const wT = await Promise.all(TT.args.map(HY(this.imageMap, null, NT)));
-               return {
-                 ...TT,
-                 args: wT
+       },
+       Hj = {
+         logs: class extends lj {
+           constructor(pp) {
+             super({
+               get() {
+                 var op;
+                 return null == pp || null === (op = pp.config) || void 0 === op ? void 0 : op.logs
+               },
+               captureHintKey: Yp,
+               get remoteConfigWillArrive() {
+                 var op, gp;
+                 return !(null === (op = pp._shouldDisableFlags) || void 0 === op ? void 0 : op.call(pp)) || !!(null === (gp = Ig._POSTHOG_REMOTE_CONFIG) || void 0 === gp || null === (gp = gp[pp.config.token]) || void 0 === gp ? void 0 : gp.config)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10675-L10685` → after: `L12431-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12431-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12431-L12470) · [Before (L10675-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10675-L10685)

```diff
-             })));
-             !1 === NT.isUnchanged && this.canvasEventMap.set(wT, {
-               ...TT,
-               commands: dT
-             })
-           } else {
-             const dT = await Promise.all(TT.args.map(HY(this.imageMap, null, NT)));
-             !1 === NT.isUnchanged && this.canvasEventMap.set(wT, {
-               ...TT,
-               args: dT
-             })
+             }, (() => function(pp) {
+               var op;
+               const gp = {};
+               if (gp.distinctId = pp.get_distinct_id(), pp.sessionManager) {
+                 const {
+                   sessionId: op,
+                   windowId: Zp,
+                   sessionStartTimestamp: Tp,
+                   lastActivityTimestamp: zp
+                 } = pp.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 gp.sessionId = op, gp.windowId = Zp, kg(Tp) || (gp.sessionStartTimestamp = Tp), kg(zp) || (gp.lastActivityTimestamp = zp)
+               }
+               if ((null == Ig || null === (op = Ig.location) || void 0 === op ? void 0 : op.href) && (gp.currentUrl = pp.config.disable_capture_url_hashes ? jT(Ig.location.href) : Ig.location.href), pp.featureFlags) {
+                 const op = pp.featureFlags.getFlags();
+                 op && op.length > 0 && (gp.activeFeatureFlags = op)
+               }
+ ... (24 more added lines; see GitHub link above)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10688-L10711` → after: `L12473-L12496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12473-L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12473-L12496) · [Before (L10688-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10688-L10711)

```diff
-       }
-       applyIncremental(TT, wT) {
-         var NT, dT, yT;
-         const {
-           data: rT
-         } = TT;
-         switch (rT.source) {
-           case Ex.Mutation:
-             try {
-               this.applyMutation(rT, wT)
-             } catch (xT) {
-               this.warn(`Exception in mutation ${xT.message||xT}`, rT)
-             }
-             break;
-           case Ex.Drag:
-           case Ex.TouchMove:
- ... (8 more removed lines; see GitHub link above)
+       },
+       uj = {
+         metrics: class {
+           constructor(pp) {
+             this._instance = pp, this._logger = PO("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var pp;
+             if (this._disposed) return;
+             const op = !!(null === (pp = this._instance.config.metrics) || void 0 === pp ? void 0 : pp.network);
+             op && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (pp => {
+               let op = !0;
+               const gp = () => op ? (pp => {
+ ... (8 more added lines; see GitHub link above)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10713-L10765` → after: `L12498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12498) · [Before (L10713-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10713-L10765)

```diff
-             } else rT.positions.forEach((NT => {
-               const dT = {
-                 doAction: () => {
-                   this.moveAndHover(NT.x, NT.y, NT.id, wT, rT)
-                 },
-                 delay: NT.timeOffset + TT.timestamp - this.service.state.context.baselineTime
-               };
-               this.timer.addAction(dT)
-             })), this.timer.addAction({
-               doAction() {},
-               delay: TT.delay - (null == (NT = rT.positions[0]) ? void 0 : NT.timeOffset)
-             });
-             break;
-           case Ex.MouseInteraction: {
-             if (-1 === rT.id) break;
-             const TT = new Event(gT(ix[rT.type])),
- ... (37 more removed lines; see GitHub link above)
+             })(this._instance) : !op && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10767-L10805` → after: `L12500-L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12500-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12500-L12516) · [Before (L10767-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10767-L10805)

```diff
-           case Ex.Scroll:
-             if (-1 === rT.id) break;
-             if (this.usingVirtualDom) {
-               const TT = this.virtualDom.mirror.YH(rT.id);
-               if (!TT) return this.debugNodeNotFound(rT, rT.id);
-               TT.scrollData = rT;
-               break
-             }
-             this.applyScroll(rT, wT);
-             break;
-           case Ex.ViewportResize:
-             this.emitter.emit(Px.Resize, {
-               width: rT.width,
-               height: rT.height
-             });
-             break;
- ... (23 more removed lines; see GitHub link above)
+           _getCore() {
+             var pp;
+             const op = null === (pp = this._instance) || void 0 === pp || null === (pp = pp.config) || void 0 === pp ? void 0 : pp.metrics;
+             var gp;
+             return this._core && this._resolvedFrom === op || (null === (gp = this._core) || void 0 === gp || gp.reset(), this._resolvedFrom = op, this._core = new cO(this._createHost(), function(pp) {
+               var op, gp, Zp, Tp, zp;
+               const Op = null == pp ? void 0 : pp.resourceAttributes;
+               return {
+                 serviceName: null !== (op = null == Op ? void 0 : Op["service.name"]) && void 0 !== op ? op : null == pp ? void 0 : pp.serviceName,
+                 serviceVersion: null !== (gp = null == Op ? void 0 : Op["service.version"]) && void 0 !== gp ? gp : null == pp ? void 0 : pp.serviceVersion,
+                 environment: null !== (Zp = null == Op ? void 0 : Op["deployment.environment"]) && void 0 !== Zp ? Zp : null == pp ? void 0 : pp.environment,
+                 resourceAttributes: Op,
+                 beforeSend: null == pp ? void 0 : pp.beforeSend,
+                 flushIntervalMs: null !== (Tp = null == pp ? void 0 : pp.flushIntervalMs) && void 0 !== Tp ? Tp : 1e4,
+                 maxSeriesPerFlush: null !== (zp = null == pp ? void 0 : pp.maxSeriesPerFlush) && void 0 !== zp ? zp : 1e3
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10807-L10841` → after: `L12518-L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12518-L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12518-L12530) · [Before (L10807-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10807-L10841)

```diff
-           case Ex.StyleSheetRule:
-           case Ex.StyleDeclaration:
-             this.usingVirtualDom ? rT.styleId ? this.constructedStyleMutations.push(rT) : rT.id && (null == (dT = this.virtualDom.mirror.YH(rT.id)) || dT.rules.push(rT)) : this.applyStyleSheetMutation(rT);
-             break;
-           case Ex.CanvasMutation:
-             if (!this.config.UNSAFE_replayCanvas) return;
-             if (this.usingVirtualDom) {
-               const wT = this.virtualDom.mirror.YH(rT.id);
-               if (!wT) return this.debugNodeNotFound(rT, rT.id);
-               wT.canvasMutations.push({
-                 event: TT,
-                 mutation: rT
-               })
-             } else {
-               const wT = this.mirror.YH(rT.id);
-               if (!wT) return this.debugNodeNotFound(rT, rT.id);
- ... (19 more removed lines; see GitHub link above)
+           count(pp) {
+             let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+               gp = arguments.length > 2 ? arguments[2] : void 0;
+             this._getCore().count(pp, op, gp)
+           }
+           gauge(pp, op, gp) {
+             this._getCore().gauge(pp, op, gp)
+           }
+           histogram(pp, op, gp) {
+             this._getCore().histogram(pp, op, gp)
+           }
+           flush(pp) {
+             if (!this._core) return Promise.resolve();
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10843-L10844` → after: `L12532-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12532-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12532-L12533) · [Before (L10843-L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10843-L10844)

```diff
-               this.lastSelectionData = rT;
-               break
+               const op = this._core.drainWindow();
+               return op && this._sendMetricsBatch(op, pp), Promise.resolve()
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10846-L10859` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12535) · [Before (L10846-L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10846-L10859)

```diff
-             this.applySelection(rT);
-             break;
-           case Ex.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(rT) : this.applyAdoptedStyleSheet(rT)
-         }
-       }
-       applyMutation(TT, wT) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && wT && (this.usingVirtualDom = !0, qr(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const GT in this.legacy_missingNodeRetryMap) try {
-             const TT = this.legacy_missingNodeRetryMap[GT],
-               wT = Pr(TT.node, this.virtualDom, this.mirror);
-             wT && (TT.node = wT)
-           } catch (YT) {
-             this.warn(YT)
+             return this._core.flush().catch((pp => this._logger.error("PostHog metrics flush failed:", pp)))
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10861-L10872` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12537-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12537-L12539) · [Before (L10861-L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10861-L10872)

```diff
-         const NT = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         TT.removes = TT.removes.filter((wT => !!NT.YH(wT.id) || (this.warnNodeNotFound(TT, wT.id), !1))), TT.removes.forEach((wT => {
-           var dT;
-           const yT = NT.YH(wT.id);
-           if (!yT) return;
-           let rT = NT.YH(wT.parentId);
-           if (!rT) return this.warnNodeNotFound(TT, wT.parentId);
-           if (wT.isShadow && ux(rT) && (rT = rT.shadowRoot), NT.removeNodeFromMap(yT), rT) try {
-             rT.removeChild(yT), this.usingVirtualDom && "#text" === yT.nodeName && "STYLE" === rT.nodeName && (null == (dT = rT.rules) ? void 0 : dT.length) > 0 && (rT.rules = [])
-           } catch (YT) {
-             if (!(YT instanceof DOMException)) throw YT;
-             this.warn("parent could not remove child in mutation", rT, yT, TT)
+           reset() {
+             var pp;
+             null === (pp = this._core) || void 0 === pp || pp.reset()
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10874-L10879` → after: `L12541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12541) · [Before (L10874-L10879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10874-L10879)

```diff
-         }));
-         const dT = {
-             ...this.legacy_missingNodeRetryMap
-           },
-           yT = [],
-           rT = TT => {
+           dispose() {
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10881-L10903` → after: `L12543-L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12543-L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12543-L12550) · [Before (L10881-L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10881-L10903)

```diff
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let xT = NT.YH(TT.parentId);
-             if (!xT) return TT.node.type === qx.Document ? this.newDocumentQueue.push(TT) : yT.push(TT);
-             TT.node.isShadow && (ux(xT) || xT.attachShadow({
-               mode: "open"
-             }), xT = xT.shadowRoot);
-             let YT = null,
-               GT = null;
-             if (TT.previousId && (YT = NT.YH(TT.previousId)), TT.nextId && (GT = NT.YH(TT.nextId)), (TT => {
-                 let wT = null;
-                 return TT.nextId && (wT = NT.YH(TT.nextId)), null !== TT.nextId && void 0 !== TT.nextId && -1 !== TT.nextId && !wT
-               })(TT)) return yT.push(TT);
-             if (TT.node.rootId && !NT.YH(TT.node.rootId)) return;
-             const oT = TT.node.rootId ? NT.YH(TT.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
-             if (Ax(xT, NT)) return void this.attachDocumentToIframe(TT, xT);
-             const VT = (TT, wT) => {
- ... (7 more removed lines; see GitHub link above)
+             this._disposed = !0, null === (pp = this._stopNetworkMetrics) || void 0 === pp || pp.call(this), this._stopNetworkMetrics = void 0, null === (op = this._core) || void 0 === op || op.reset()
+           }
+           _createHost() {
+             const pp = this._instance,
+               op = this;
+             return {
+               get isDisabled() {
+                 return !1
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10905-L10926` → after: `L12552-L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12552-L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12552-L12557) · [Before (L10905-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10905-L10926)

```diff
-               hT = yd(TT.node, {
-                 doc: oT,
-                 mirror: NT,
-                 skipChild: !0,
-                 hackCss: !0,
-                 cache: this.cache,
-                 afterAppend: VT
-               });
-             if (-1 === TT.previousId || -1 === TT.nextId) return void(dT[TT.node.id] = {
-               node: hT,
-               mutation: TT
-             });
-             const mT = NT.getMeta(xT);
-             if (mT && mT.type === qx.Element && TT.node.type === qx.Text) {
-               const TT = Array.isArray(xT.childNodes) ? xT.childNodes : Array.from(xT.childNodes);
-               if ("textarea" === mT.tagName)
- ... (6 more removed lines; see GitHub link above)
+               get optedOut() {
+                 return !pp.is_capturing()
+               },
+               _sendMetricsBatch: pp => op._sendMetricsBatch(pp),
+               getLibraryId: () => zp.LIB_NAME,
+               getLibraryVersion: () => zp.LIB_VERSION
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10944-L10947` → after: `L12560-L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12560-L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12560-L12604) · [Before (L10944-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10944-L10947)

```diff
-           for (const wT of TT) {
-             NT.YH(wT.value.parentId) ? Sx(wT, (TT => {
-               rT(TT)
-             })) : this.debug("Drop resolve tree since there is no parent for the root node.", wT)
+           _sendMetricsBatch(pp, op) {
+             return new Promise((gp => {
+               let Zp = !1;
+               const Tp = pp => {
+                   Zp || (Zp = !0, clearTimeout(zp), gp(pp))
+                 },
+                 zp = setTimeout((() => Tp({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(vT(vT({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: pp,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10950-L10955` → after: `L12607-L12611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12607-L12611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12607-L12611) · [Before (L10950-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10950-L10955)

```diff
-         Object.keys(dT).length && Object.assign(this.legacy_missingNodeRetryMap, dT), Xx(TT.texts).forEach((wT => {
-           var dT;
-           const yT = NT.YH(wT.id);
-           if (!yT) {
-             if (TT.removes.find((TT => TT.id === wT.id))) return;
-             return this.warnNodeNotFound(TT, wT.id)
+       },
+       Yj = {
+         webMCP: class {
+           constructor(pp) {
+             this._instance = pp, this._isPatched = !1
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10957-L10960` → after: `L12613-L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12613-L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12613-L12614) · [Before (L10957-L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10957-L10960)

```diff
-           const rT = yT.parentElement;
-           if (wT.value && rT && "STYLE" === rT.tagName ? yT.textContent = tN(wT.value, this.cache) : yT.textContent = wT.value, this.usingVirtualDom) {
-             const TT = yT.parentNode;
-             (null == (dT = null == TT ? void 0 : TT.rules) ? void 0 : dT.length) > 0 && (TT.rules = [])
+           initialize() {
+             this.startIfEnabled()
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10962-L11016` → after: `L12616-L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12616-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12616-L12635) · [Before (L10962-L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L10962-L11016)

```diff
-         })), TT.attributes.forEach((wT => {
-           var dT;
-           const yT = NT.YH(wT.id);
-           if (!yT) {
-             if (TT.removes.find((TT => TT.id === wT.id))) return;
-             return this.warnNodeNotFound(TT, wT.id)
-           }
-           for (const TT in wT.attributes)
-             if ("string" === typeof TT) {
-               const xT = wT.attributes[TT];
-               if (null === xT) yT.removeAttribute(TT), "open" === TT && rG(yT, wT);
-               else if ("string" === typeof xT) try {
-                 if ("_cssText" === TT && ("LINK" === yT.nodeName || "STYLE" === yT.nodeName)) try {
-                   const TT = NT.getMeta(yT),
-                     dT = yd({
-                       ...TT,
- ... (39 more removed lines; see GitHub link above)
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const pp = null == gg ? void 0 : gg.modelContext;
+             if (!pp || !Rg(pp.registerTool)) return;
+             const op = vj.get(pp);
+             if (op) return op.instances.add(this._instance), void(this._isPatched = !0);
+             const gp = {
+                 instances: new Set([this._instance])
+               },
+               Zp = pp.registerTool,
+               Tp = this;
+             Tb(pp, "registerTool", (pp => {
+               const op = pp;
+               return function(pp) {
+                 let Zp = pp;
+                 for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
+ ... (4 more added lines; see GitHub link above)
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11019-L11071` → after: `L12639-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12639-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12639-L12736) · [Before (L11019-L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L11019-L11071)

```diff
-             }
-         }))
-       }
-       applyScroll(TT, wT) {
-         var NT, dT;
-         const yT = this.mirror.YH(TT.id);
-         if (!yT) return this.debugNodeNotFound(TT, TT.id);
-         const rT = this.mirror.getMeta(yT);
-         if (yT === this.iframe.contentDocument) null == (NT = this.iframe.contentWindow) || NT.scrollTo({
-           top: TT.y,
-           left: TT.x,
-           behavior: wT ? "auto" : "smooth"
-         });
-         else if ((null == rT ? void 0 : rT.type) === qx.Document) null == (dT = yT.defaultView) || dT.scrollTo({
-           top: TT.y,
-           left: TT.x,
- ... (37 more removed lines; see GitHub link above)
+             })), pp.registerTool !== Zp && (vj.set(pp, gp), this._isPatched = !0)
+           }
+           _wrapTool(pp, op) {
+             if (!pp || !Rg(pp.execute)) return pp;
+             const gp = pp.execute,
+               Zp = this,
+               {
+                 tool: Tp,
+                 injected: zp
+               } = function(pp, op) {
+                 const gp = {
+                     intent: !1,
+                     model: !1
+                   },
+                   Zp = pp.inputSchema;
+                 if (! function(pp) {
+ ... (82 more added lines; see GitHub link above)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11073-L11101` → after: `L12738-L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12738-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12738-L12764) · [Before (L11073-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L11073-L11101)

```diff
-             }));
-           wT.forEach((TT => TT.removeAllRanges())), NT.forEach((TT => {
-             var wT;
-             return TT && (null == (wT = TT.selection) ? void 0 : wT.addRange(TT.range))
-           }))
-         } catch (wT) {}
-       }
-       applyStyleSheetMutation(TT) {
-         var wT;
-         let NT = null;
-         TT.styleId ? NT = this.styleMirror.getStyle(TT.styleId) : TT.id && (NT = (null == (wT = this.mirror.YH(TT.id)) ? void 0 : wT.sheet) || null), NT && (TT.source === Ex.StyleSheetRule ? this.applyStyleSheetRule(TT, NT) : TT.source === Ex.StyleDeclaration && this.applyStyleDe … [truncated]
-       }
-       applyStyleSheetRule(TT, wT) {
-         var NT, dT, yT, rT;
-         if (null == (NT = TT.adds) || NT.forEach((TT => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+             }), Tp
+           }
+           _captureToolCall(pp, op, gp, Zp, Tp) {
+             const zp = Date.now() - gp.getTime();
+             for (const Op of pp.instances) {
+               const Dp = Fj(Op.config.capture_webmcp);
+               if (Dp) try {
+                 Op.capture("$mcp_tool_call", vT(vT({
+                   $mcp_source: "posthog_mcp_analytics",
+                   $mcp_interface: "webmcp",
+                   $mcp_tool_name: op.name,
+                   $mcp_resource_name: op.name,
+                   $mcp_tool_description: op.description,
+                   $mcp_server_name: null == Zg ? void 0 : Zg.hostname,
+                   $mcp_duration_ms: zp,
+                   $mcp_is_error: Zp
+ ... (11 more added lines; see GitHub link above)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11103-L11239` → after: `L12766-L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12766-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12766-L12767) · [Before (L11103-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L11103-L11239)

```diff
-             } catch (yT) {}
-           })), null == (dT = TT.removes) || dT.forEach((TT => {
-             let {
-               index: NT
-             } = TT;
-             try {
-               if (Array.isArray(NT)) {
-                 const {
-                   positions: TT,
-                   index: dT
-                 } = kx(NT), yT = fx(wT.cssRules, TT);
-                 null == yT || yT.deleteRule(dT || 0)
-               } else null == wT || wT.deleteRule(NT)
-             } catch (dT) {}
-           })), "string" === typeof TT.replace) try {
-           null == (yT = wT.replace) || yT.call(wT, TT.replace)
- ... (121 more removed lines; see GitHub link above)
+             }
+           }
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11241-L11249` → after: `L12769-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12769-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L12769-L12783) · [Before (L11241-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L11241-L11249)

```diff
-       }
-     }
-     const {
-       addCustomEvent: hG
-     } = LY, {
-       freezePage: mG
-     } = LY, {
-       takeFullSnapshot: WG
-     } = LY
+       };
+     El.__defaultExtensionClasses = vT({}, vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT({}, Lj), kj), Mj), nj), Xj), mj), cj), Wj), Gj), wj), Pj), Hj), uj), Yj));
+     const xj = function() {
+       zp.SDK_DIST_CHANNEL = "npm";
+       const pp = Al[Pl] = new El;
+       return function() {
+         function pp() {
+           pp.done || (pp.done = !0, wI = !1, uO(Al, (function(pp) {
+             pp._dom_loaded()
+           })))
+         }(null == gg ? void 0 : gg.addEventListener) ? "complete" === gg.readyState ? pp() : fO(gg, "DOMContentLoaded", pp, {
+           capture: !1
+         }): No && wO.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), pp
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/317.js#L5)

```diff
-   41775: (TT, wT, NT) => {
+   42057: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L7-L24` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L10) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/317.js#L7-L24)

```diff
-       FirebaseError: () => dT.e,
-       SDK_VERSION: () => dT.g,
-       _DEFAULT_ENTRY_NAME: () => dT.i,
-       o5: () => dT.k,
-       _addOrOverwriteComponent: () => dT.o,
-       _apps: () => dT.p,
-       _clearComponents: () => dT.q,
-       _components: () => dT.s,
-       _getProvider: () => dT.w,
-       _registerComponent: () => dT.y,
-       _removeServiceInstance: () => dT.z,
-       deleteApp: () => dT.D,
-       getApp: () => dT.G,
-       getApps: () => dT.F,
-       initializeApp: () => dT.K,
-       onLog: () => dT.N,
- ... (2 more removed lines; see GitHub link above)
+       getBlockFaces: () => bp,
+       getIngameIconUrl: () => Cp,
+       getItemIconUrl: () => qp,
+       getItemTextureUrl: () => jp,
+       getParticleTextureUrl: () => ip
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L26-L27` → after: `L12-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L12-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/317.js#L12-L237) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/317.js#L26-L27)

```diff
-     var dT = NT(41778);
-     (0, dT.O)("firebase", "9.23.0", "app")
+     var Zp = gp(12454),
+       Tp = gp(42061),
+       zp = gp(12350),
+       Op = gp(5936);
+     const Dp = new Set,
+       ap = new Set;
+     let Bp = null;
+ 
+     function Ip(pp) {
+       Dp.has(pp) || (Dp.add(pp), ap.add(pp), Bp ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${ap.size} names`, [...ap]), ap.clear(), Bp = null
+       }), 1e3))
+     }
+ 
+     function lp(pp, op) {
+       try {
+ ... (210 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L5-L30)

```diff
-   41794: (TT, wT, NT) => {
-     NT.d(wT, {
-       D: () => LT,
-       E: () => hT,
-       H: () => VT,
-       I: () => mT,
-       J: () => sT,
-       N: () => BT,
-       Q: () => RT,
-       S: () => UT,
-       U: () => AT,
-       X: () => DT,
-       Z: () => FT,
-       _: () => ST,
-       ab: () => eT,
-       cb: () => gT,
- ... (10 more removed lines; see GitHub link above)
+   42101: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       playDocsSound: () => ap
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L32-L48` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L36) · [Before (L32-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L32-L48)

```diff
-     const dT = function(TT) {
-         const wT = [];
-         let NT = 0;
-         for (let dT = 0; dT < TT.length; dT++) {
-           let yT = TT.charCodeAt(dT);
-           yT < 128 ? wT[NT++] = yT : yT < 2048 ? (wT[NT++] = yT >> 6 | 192, wT[NT++] = 63 & yT | 128) : 55296 === (64512 & yT) && dT + 1 < TT.length && 56320 === (64512 & TT.charCodeAt(dT + 1)) ? (yT = 65536 + ((1023 & yT) << 10) + (1023 & TT.charCodeAt(++dT)), wT[NT++] = yT >> 1 … [truncated]
-         }
-         return wT
-       },
-       yT = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(7501),
+       Tp = gp(12324),
+       zp = gp(1531),
+       Op = gp(12316);
+     const Dp = new Map;
+ 
+     function ap(pp, op, gp, ap, Bp) {
+       let Ip, lp = 0;
+       if (op) Ip = new Zp.Howl({
+         src: [`${zp.clientSideServerUrls.staticUrl}/sounds/music/${pp}.mp3`],
+         html5: !0,
+         volume: gp
+       });
+       else {
+         const op = (0, Tp.u)(pp);
+         lp = op.ms / 1e3, Ip = Dp.get(pp), Ip || (Ip = new Zp.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L50-L51` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L38-L39) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L50-L51)

```diff
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
+         ip = () => {
+           Bp.onPlay(jp())
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L53-L71` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L41-L42) · [Before (L53-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L53-L71)

```diff
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(TT, wT) {
-           if (!Array.isArray(TT)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const NT = wT ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
-             dT = [];
-           for (let yT = 0; yT < TT.length; yT += 3) {
-             const wT = TT[yT],
-               rT = yT + 1 < TT.length,
-               xT = rT ? TT[yT + 1] : 0,
-               YT = yT + 2 < TT.length,
-               GT = YT ? TT[yT + 2] : 0,
-               oT = wT >> 2,
-               VT = (3 & wT) << 4 | xT >> 4;
-             let hT = (15 & xT) << 2 | GT >> 6,
-               mT = 63 & GT;
- ... (3 more removed lines; see GitHub link above)
+         Up = () => {
+           Cp(!1)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L73-L74` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L44-L45) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L73-L74)

```diff
-         encodeString(TT, wT) {
-           return this.HAS_NATIVE_SUPPORT && !wT ? btoa(TT) : this.encodeByteArray(dT(TT), wT)
+         rp = (op, gp) => {
+           console.error(`Could not play docs sound ${pp}`, gp), Cp(!0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L76-L97` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L47-L52) · [Before (L76-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L76-L97)

```diff
-         decodeString(TT, wT) {
-           return this.HAS_NATIVE_SUPPORT && !wT ? atob(TT) : function(TT) {
-             const wT = [];
-             let NT = 0,
-               dT = 0;
-             for (; NT < TT.length;) {
-               const yT = TT[NT++];
-               if (yT < 128) wT[dT++] = String.fromCharCode(yT);
-               else if (yT > 191 && yT < 224) {
-                 const rT = TT[NT++];
-                 wT[dT++] = String.fromCharCode((31 & yT) << 6 | 63 & rT)
-               } else if (yT > 239 && yT < 365) {
-                 const rT = ((7 & yT) << 18 | (63 & TT[NT++]) << 12 | (63 & TT[NT++]) << 6 | 63 & TT[NT++]) - 65536;
-                 wT[dT++] = String.fromCharCode(55296 + (rT >> 10)), wT[dT++] = String.fromCharCode(56320 + (1023 & rT))
-               } else {
-                 const rT = TT[NT++],
- ... (6 more removed lines; see GitHub link above)
+         dp = (gp, Zp) => {
+           op || Dp.get(pp) !== Ip || (Dp.delete(pp), Ip.unload()), rp(gp, Zp)
+         };
+       return Ip.on("play", ip, bp), Ip.once("end", Up, bp), Ip.once("loaderror", dp), Ip.once("playerror", rp, bp), {
+         pause: () => {
+           Ip.pause(bp)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L99-L120` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L54-L55) · [Before (L99-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L99-L120)

```diff
-         decodeStringToByteArray(TT, wT) {
-           this.init_();
-           const NT = wT ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             dT = [];
-           for (let yT = 0; yT < TT.length;) {
-             const wT = NT[TT.charAt(yT++)],
-               xT = yT < TT.length ? NT[TT.charAt(yT)] : 0;
-             ++yT;
-             const YT = yT < TT.length ? NT[TT.charAt(yT)] : 64;
-             ++yT;
-             const GT = yT < TT.length ? NT[TT.charAt(yT)] : 64;
-             if (++yT, null == wT || null == xT || null == YT || null == GT) throw new rT;
-             const oT = wT << 2 | xT >> 4;
-             if (dT.push(oT), 64 !== YT) {
-               const TT = xT << 4 & 240 | YT >> 2;
-               if (dT.push(TT), 64 !== GT) {
- ... (6 more removed lines; see GitHub link above)
+         resume: () => {
+           Ip.play(bp)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L122-L1230` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/318.js#L57-L71) · [Before (L122-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/318.js#L122-L1230)

```diff
-         init_() {
-           if (!this.byteToCharMap_) {
-             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
-             for (let TT = 0; TT < this.ENCODED_VALS.length; TT++) this.byteToCharMap_[TT] = this.ENCODED_VALS.charAt(TT), this.charToByteMap_[this.byteToCharMap_[TT]] = TT, this.byteToCharMapWebSafe_[TT] = this.ENCODED_VALS_WEBSAFE.charAt(TT), this.charToByteMapWebSafe_[this.byte … [truncated]
-           }
-         }
-       };
-     class rT extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const xT = function(TT) {
-         return function(TT) {
-           const wT = dT(TT);
-           return yT.encodeByteArray(wT, !0)
- ... (1093 more removed lines; see GitHub link above)
+         seek: pp => {
+           const op = jp(),
+             gp = Math.max(pp, 0);
+           Ip.seek(op > 0 ? Math.min(gp, op) : gp, bp)
+         },
+         kS: () => {
+           const pp = Ip.seek(bp);
+           return "number" === typeof pp ? Math.max(0, pp) : 0
+         },
+         getDuration: jp,
+         setVolume: pp => {
+           (0, Op.h)(Ip, pp, bp)
+         },
+         stop: () => {
+           qp || (Ip.stop(bp), Cp(!1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L1)

```diff
- /*! For license information please see li2brt.319.582f7181.chunk.js.LICENSE.txt */
+ /*! For license information please see wzxp2c.319.3ffc0040.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5-L18` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L5-L25) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L5-L18)

```diff
-   41805: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       getAnalytics: () => Cw,
-       getGoogleAnalyticsClientId: () => Qw,
-       initializeAnalytics: () => Zw,
-       isSupported: () => Iw,
-       logEvent: () => dN,
-       setAnalyticsCollectionEnabled: () => wN,
-       setConsent: () => yN,
-       setCurrentScreen: () => tw,
-       setDefaultEventParameters: () => NN,
-       setUserId: () => Hw,
-       setUserProperties: () => TN,
-       settings: () => Jw
+   44320: pp => {
+     pp.exports = function(pp) {
+       return null != pp && null != pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
+     }
+   },
+   44300: (pp, op, gp) => {
+     var Zp = gp(44302),
+       Tp = gp(44311),
+       zp = gp(44320);
+     gp.g.__TYPEDARRAY_POOL || (gp.g.__TYPEDARRAY_POOL = {
+       UINT8: Tp([32, 0]),
+       UINT16: Tp([32, 0]),
+       UINT32: Tp([32, 0]),
+       INT8: Tp([32, 0]),
+       INT16: Tp([32, 0]),
+       INT32: Tp([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L20-L41` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L27-L31) · [Before (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L20-L41)

```diff
-     var dT = NT(41778),
-       yT = NT(41800),
-       rT = NT(41794),
-       xT = NT(41785);
-     let YT, GT;
-     const oT = new WeakMap,
-       VT = new WeakMap,
-       hT = new WeakMap,
-       mT = new WeakMap,
-       WT = new WeakMap;
-     let BT = {
-       get(TT, wT, NT) {
-         if (TT instanceof IDBTransaction) {
-           if ("done" === wT) return VT.get(TT);
-           if ("objectStoreNames" === wT) return TT.objectStoreNames || hT.get(TT);
-           if ("store" === wT) return NT.objectStoreNames[1] ? void 0 : NT.objectStore(NT.objectStoreNames[0])
- ... (6 more removed lines; see GitHub link above)
+     var Op = "undefined" !== typeof Uint8ClampedArray,
+       Dp = gp.g.__TYPEDARRAY_POOL;
+     Dp.UINT8C || (Dp.UINT8C = Tp([32, 0])), Dp.BUFFER || (Dp.BUFFER = Tp([32, 0]));
+     var ap = Dp.DATA,
+       Bp = Dp.BUFFER;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L44-L53` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L34-L37) · [Before (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L44-L53)

```diff
-       return TT !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (GT || (GT = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(TT) ? function() {
-         for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
-         return TT.apply(AT(this), NT), ST(oT.get(this))
-       } : function() {
-         for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
-         return ST(TT.apply(AT(this), NT))
-       } : function(wT) {
-         for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
-         const rT = TT.call(AT(this), wT, ...dT);
-         return hT.set(rT, wT.sort ? wT.sort() : [wT]), ST(rT)
+       if (pp) {
+         var op = pp.length || pp.byteLength,
+           gp = Zp.log2(op);
+         ap[gp].push(pp)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L58-L74` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L42-L45) · [Before (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L58-L74)

```diff
-       return "function" === typeof TT ? FT(TT) : (TT instanceof IDBTransaction && function(TT) {
-         if (VT.has(TT)) return;
-         const wT = new Promise(((wT, NT) => {
-           const dT = () => {
-               TT.removeEventListener("complete", yT), TT.removeEventListener("error", rT), TT.removeEventListener("abort", rT)
-             },
-             yT = () => {
-               wT(), dT()
-             },
-             rT = () => {
-               NT(TT.error || new DOMException("AbortError", "AbortError")), dT()
-             };
-           TT.addEventListener("complete", yT), TT.addEventListener("error", rT), TT.addEventListener("abort", rT)
-         }));
-         VT.set(TT, wT)
-       }(TT), wT = TT, (YT || (YT = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((TT => wT instanceof TT)) ? new Proxy(TT, BT) : TT);
- ... (1 more removed lines; see GitHub link above)
+       pp = Zp.nextPow2(pp);
+       var op = Zp.log2(pp),
+         gp = ap[op];
+       return gp.length > 0 ? gp.pop() : new ArrayBuffer(pp)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L78-L138` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L49-L50) · [Before (L78-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L78-L138)

```diff
-       if (TT instanceof IDBRequest) return function(TT) {
-         const wT = new Promise(((wT, NT) => {
-           const dT = () => {
-               TT.removeEventListener("success", yT), TT.removeEventListener("error", rT)
-             },
-             yT = () => {
-               wT(ST(TT.result)), dT()
-             },
-             rT = () => {
-               NT(TT.error), dT()
-             };
-           TT.addEventListener("success", yT), TT.addEventListener("error", rT)
-         }));
-         return wT.then((wT => {
-           wT instanceof IDBCursor && oT.set(wT, TT)
-         })).catch((() => {})), WT.set(wT, TT), wT
- ... (45 more removed lines; see GitHub link above)
+       return new Uint8Array(lp(pp), 0, pp)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L141` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L53) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L141)

```diff
-       return TT instanceof rT.i && TT.code.includes("request-failed")
+       return new Uint16Array(lp(2 * pp), 0, pp)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L145-L148` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L57) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L145-L148)

```diff
-       let {
-         projectId: wT
-       } = TT;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${wT}/installations`
+       return new Uint32Array(lp(4 * pp), 0, pp)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L152-L158` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L61) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L152-L158)

```diff
-       return {
-         token: TT.token,
-         requestStatus: 2,
-         expiresIn: (wT = TT.expiresIn, Number(wT.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var wT
+       return new Int8Array(lp(pp), 0, pp)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L160-L167` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L63-L65) · [Before (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L160-L167)

```diff
-     async function KT(TT, wT) {
-       const NT = (await wT.json()).error;
-       return LT.create("request-failed", {
-         requestName: TT,
-         serverCode: NT.code,
-         serverMessage: NT.message,
-         serverStatus: NT.status
-       })
+ 
+     function ip(pp) {
+       return new Int16Array(lp(2 * pp), 0, pp)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L171-L178` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L69) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L171-L178)

```diff
-       let {
-         apiKey: wT
-       } = TT;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": wT
-       })
+       return new Int32Array(lp(4 * pp), 0, pp)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L181-L188` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L72-L73) · [Before (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L181-L188)

```diff
-     function PT(TT, wT) {
-       let {
-         refreshToken: NT
-       } = wT;
-       const dT = jT(TT);
-       return dT.append("Authorization", function(TT) {
-         return `${bT} ${TT}`
-       }(NT)), dT
+     function rp(pp) {
+       return new Float32Array(lp(4 * pp), 0, pp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L190-L192` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L75-L77) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L190-L192)

```diff
-     async function qT(TT) {
-       const wT = await TT();
-       return wT.status >= 500 && wT.status < 600 ? TT() : wT
+ 
+     function dp(pp) {
+       return new Float64Array(lp(8 * pp), 0, pp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L196-L198` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L81) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L196-L198)

```diff
-       return new Promise((wT => {
-         setTimeout(wT, TT)
-       }))
+       return Op ? new Uint8ClampedArray(lp(pp), 0, pp) : bp(pp)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L202-L213` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L84-L93) · [Before (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L202-L213)

```diff
-     function aT() {
-       try {
-         const TT = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(TT), TT[0] = 112 + TT[0] % 16;
-         const wT = function(TT) {
-           const wT = (NT = TT, btoa(String.fromCharCode(...NT)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var NT;
-           return wT.substr(0, 22)
-         }(TT);
-         return sT.test(wT) ? wT : ""
-       } catch (TT) {
-         return ""
+     function vp(pp) {
+       return new DataView(lp(pp), 0, pp)
+     }
+     op.free = function(pp) {
+       if (zp(pp)) Bp[Zp.log2(pp.length)].push(pp);
+       else {
+         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(pp) && (pp = pp.buffer), !pp) return;
+         var op = pp.length || pp.byteLength,
+           gp = 0 | Zp.log2(op);
+         ap[gp].push(pp)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L216` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L134-L135) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L216)

```diff
- 
+   },
+   44302: (pp, op) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L218` → after: `L137-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L137-L186) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L218)

```diff
-       return `${TT.appName}!${TT.appId}`
+       var op = 32;
+       return (pp &= -pp) && op--, 65535 & pp && (op -= 16), 16711935 & pp && (op -= 8), 252645135 & pp && (op -= 4), 858993459 & pp && (op -= 2), 1431655765 & pp && (op -= 1), op
+     }
+     op.INT_BITS = 32, op.INT_MAX = 2147483647, op.INT_MIN = -1 << 31, op.sign = function(pp) {
+       return (pp > 0) - (pp < 0)
+     }, op.abs = function(pp) {
+       var op = pp >> 31;
+       return (pp ^ op) - op
+     }, op.min = function(pp, op) {
+       return op ^ (pp ^ op) & -(pp < op)
+     }, op.max = function(pp, op) {
+       return pp ^ (pp ^ op) & -(pp < op)
+     }, op.isPow2 = function(pp) {
+       return !(pp & pp - 1) && !!pp
+     }, op.log2 = function(pp) {
+       var op, gp;
+ ... (34 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L220` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L188-L207) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L220)

```diff
-     const nT = new Map;
+   },
+   44291: (pp, op, gp) => {
+     pp.exports = function(pp, op, gp) {
+       switch (arguments.length) {
+         case 1:
+           return Zp = [], Bp(Tp = pp, Tp, Ip, !0), Zp;
+         case 2:
+           return "function" === typeof op ? Bp(pp, pp, op, !0) : function(pp, op) {
+             return Zp = [], Bp(pp, op, Ip, !1), Zp
+           }(pp, op);
+         case 3:
+           return Bp(pp, op, gp, !1);
+         default:
+           throw new Error("box-intersect: Invalid arguments")
+       }
+       var Tp
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L223-L232` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L210-L212) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L223-L232)

```diff
-       const NT = pT(TT);
-       JT(NT, wT),
-         function(TT, wT) {
-           const NT = CT();
-           NT && NT.postMessage({
-             key: TT,
-             fid: wT
-           });
-           ZT()
-         }(NT, wT)
+       for (var gp = 0; gp < pp; ++gp)
+         if (!(op[gp] <= op[gp + pp])) return !0;
+       return !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L235-L238` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L215-L223) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L235-L238)

```diff
-     function JT(TT, wT) {
-       const NT = nT.get(TT);
-       if (NT)
-         for (const dT of NT) dT(wT)
+     function ap(pp, op, gp, Zp) {
+       for (var Tp = 0, zp = 0, Op = 0, ap = pp.length; Op < ap; ++Op) {
+         var Bp = pp[Op];
+         if (!Dp(op, Bp)) {
+           for (var Ip = 0; Ip < 2 * op; ++Ip) gp[Tp++] = Bp[Ip];
+           Zp[zp++] = Op
+         }
+       }
+       return zp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L242-L245` → after: `L226-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L226-L245) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L242-L245)

```diff
-     function CT() {
-       return !OT && "BroadcastChannel" in self && (OT = new BroadcastChannel("[Firebase] FID Change"), OT.onmessage = TT => {
-         JT(TT.data.key, TT.data.fid)
-       }), OT
+     function Bp(pp, op, gp, Zp) {
+       var Dp = pp.length,
+         Bp = op.length;
+       if (!(Dp <= 0 || Bp <= 0)) {
+         var Ip = pp[0].length >>> 1;
+         if (!(Ip <= 0)) {
+           var lp, bp = Tp.mallocDouble(2 * Ip * Dp),
+             jp = Tp.mallocInt32(Dp);
+           if ((Dp = ap(pp, Ip, bp, jp)) > 0) {
+             if (1 === Ip && Zp) zp.init(Dp), lp = zp.sweepComplete(Ip, gp, 0, Dp, bp, jp, 0, Dp, bp, jp);
+             else {
+               var qp = Tp.mallocDouble(2 * Ip * Bp),
+                 Cp = Tp.mallocInt32(Bp);
+               (Bp = ap(op, Ip, qp, Cp)) > 0 && (zp.init(Dp + Bp), lp = 1 === Ip ? zp.sweepBipartite(Ip, gp, 0, Dp, bp, jp, 0, Bp, qp, Cp) : Op(Ip, gp, Zp, Dp, bp, jp, Bp, qp, Cp), Tp.free(qp), Tp.free(Cp))
+             }
+             Tp.free(bp), Tp.free(jp)
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L248-L249` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L248-L249) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L248-L249)

```diff
-     function ZT() {
-       0 === nT.size && OT && (OT.close(), OT = null)
+     function Ip(pp, op) {
+       Zp.push([pp, op])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L251-L252` → after: `L251-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L251-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L251-L263) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L251-L252)

```diff
-     const IT = "firebase-installations-store";
-     let tT = null;
+   },
+   44341: (pp, op) => {
+     var gp = "d",
+       Zp = "ax",
+       Tp = "fp",
+       zp = "es",
+       Op = "rs",
+       Dp = "re",
+       ap = "rb",
+       Bp = "bs",
+       Ip = "be",
+       lp = "bb",
+       bp = [gp, Zp, "vv", Op, Dp, ap, "ri", Bp, Ip, lp, "bi"];
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L254-L273` → after: `L265-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L265-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L265-L287) · [Before (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L254-L273)

```diff
-     function QT() {
-       return tT || (tT = function(TT, wT) {
-         let {
-           blocked: NT,
-           upgrade: dT,
-           blocking: yT,
-           terminated: rT
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const xT = indexedDB.open(TT, wT),
-           YT = ST(xT);
-         return dT && xT.addEventListener("upgradeneeded", (TT => {
-           dT(ST(xT.result), TT.oldVersion, TT.newVersion, ST(xT.transaction))
-         })), NT && xT.addEventListener("blocked", (() => NT())), YT.then((TT => {
-           rT && TT.addEventListener("close", (() => rT())), yT && TT.addEventListener("versionchange", (() => yT()))
-         })).catch((() => {})), YT
-       }("firebase-installations-database", 1, {
- ... (4 more removed lines; see GitHub link above)
+     function jp(pp) {
+       var op = "bruteForce" + (pp ? "Full" : "Partial"),
+         Zp = [],
+         Op = bp.slice();
+       pp || Op.splice(3, 0, Tp);
+       var Dp = ["function " + op + "(" + Op.join() + "){"];
+ 
+       function ap(op, Tp) {
+         var Op = function(pp, op, Zp) {
+           var Tp = "bruteForce" + (pp ? "Red" : "Blue") + (op ? "Flip" : "") + (Zp ? "Full" : ""),
+             Op = ["function ", Tp, "(", bp.join(), "){", "var ", zp, "=2*", gp, ";"],
+             Dp = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             ap = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Zp ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return pp ? Op.push(Dp, "Q", ":", ap) : Op.push(ap, "Q", ":", Dp), Zp ? Op.push("if(y1<x0||x1<y0)continue;") : op ? Op.push("if(y0<=x0||x1<y0)continue;") : Op.push("if(y0<x0||x1<y0)continue;"), Op.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: Tp,
+             code: Op.join("")
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L275-L370` → after: `L289-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L289-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L289-L326) · [Before (L275-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L275-L370)

```diff
-     async function HT(TT, wT) {
-       const NT = pT(TT),
-         dT = (await QT()).transaction(IT, "readwrite"),
-         yT = dT.objectStore(IT),
-         rT = await yT.get(NT);
-       return await yT.put(wT, NT), await dT.done, rT && rT.fid === wT.fid || vT(TT, wT.fid), wT
-     }
-     async function Tw(TT) {
-       const wT = pT(TT),
-         NT = (await QT()).transaction(IT, "readwrite");
-       await NT.objectStore(IT).delete(wT), await NT.done
-     }
-     async function ww(TT, wT) {
-       const NT = pT(TT),
-         dT = (await QT()).transaction(IT, "readwrite"),
-         yT = dT.objectStore(IT),
- ... (80 more removed lines; see GitHub link above)
+     op.partial = jp(!1), op.full = jp(!0)
+   },
+   44336: (pp, op, gp) => {
+     pp.exports = function(pp, op, gp, zp, Ip, sp, Jp, Lp, kp) {
+       ! function(pp, op) {
+         var gp = 8 * Tp.log2(op + 1) * (pp + 1) | 0,
+           zp = Tp.nextPow2(Vp * gp);
+         Sp.length < zp && (Zp.free(Sp), Sp = Zp.mallocInt32(zp));
+         var Op = Tp.nextPow2(vp * gp);
+         Rp.length < Op && (Zp.free(Rp), Rp = Zp.mallocDouble(Op))
+       }(pp, zp + Jp);
+       var Mp, np = 0,
+         Xp = 2 * pp;
+       Fp(np++, 0, 0, zp, 0, Jp, gp ? 16 : 0, -1 / 0, 1 / 0), gp || Fp(np++, 0, 0, Jp, 0, zp, 1, -1 / 0, 1 / 0);
+       for (; np > 0;) {
+         var mp = (np -= 1) * Vp,
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L372-L376` → after: `L328-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L328-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L328-L331) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L372-L376)

```diff
-             return 1 === wT.registrationStatus ? {
-               installationEntry: wT,
-               registrationPromise: dw(TT)
-             } : {
-               installationEntry: wT
+           } else {
+             if (pp * Math.min(Np, po) < lp) {
+               if (void 0 !== (Mp = Op(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
+               continue
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L378-L396` → after: `L333-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L333-L364) · [Before (L378-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L378-L396)

```diff
-           }(TT, dT);
-         return wT = yT.registrationPromise, yT.installationEntry
-       }));
-       return "" === NT.fid ? {
-         installationEntry: await wT
-       } : {
-         installationEntry: NT,
-         registrationPromise: wT
-       }
-     }
-     async function dw(TT) {
-       let wT = await yw(TT.appConfig);
-       for (; 1 === wT.registrationStatus;) await zT(100), wT = await yw(TT.appConfig);
-       if (0 === wT.registrationStatus) {
-         const {
-           installationEntry: wT,
- ... (3 more removed lines; see GitHub link above)
+             if (pp * Np * po < bp) {
+               if (void 0 !== (Mp = ap.scanBipartite(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
+               continue
+             }
+           }
+           var oo = qp(pp, Wp, cp, Gp, tp, ep, xp, Qp);
+           if (cp < oo)
+             if (pp * (oo - cp) < lp) {
+               if (void 0 !== (Mp = Dp(pp, Wp + 1, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
+             } else if (Wp === pp - 2) {
+             if (void 0 !== (Mp = Ep ? ap.sweepBipartite(pp, op, wp, Pp, fp, Kp, cp, oo, tp, ep) : ap.sweepBipartite(pp, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
+           } else Fp(np++, Wp + 1, cp, oo, wp, Pp, Ep, -1 / 0, 1 / 0), Fp(np++, Wp + 1, wp, Pp, cp, oo, 1 ^ Ep, -1 / 0, 1 / 0);
+           if (oo < Gp) {
+             var go = Bp(pp, Wp, wp, Pp, fp, Kp),
+               Zo = fp[Xp * go + Wp],
+               To = Cp(pp, Wp, go, Pp, fp, Kp, Zo);
+ ... (16 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L398-L399` → after: `L366-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L366-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L366-L387) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L398-L399)

```diff
-       return wT
-     }
+     };
+     var Zp = gp(44300),
+       Tp = gp(44302),
+       zp = gp(44341),
+       Op = zp.partial,
+       Dp = zp.full,
+       ap = gp(44324),
+       Bp = gp(44350),
+       Ip = gp(44354),
+       lp = 128,
+       bp = 1 << 22,
+       jp = 1 << 22,
+       qp = Ip("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       Cp = Ip("lo===p0", ["p0"]),
+       ip = Ip("lo<p0", ["p0"]),
+       Up = Ip("hi<=p0", ["p0"]),
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L401-L405` → after: `L389-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L389-L393) · [Before (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L401-L405)

```diff
-     function yw(TT) {
-       return ww(TT, (TT => {
-         if (!TT) throw LT.create("installation-not-found");
-         return rw(TT)
-       }))
+     function Fp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
+       var Bp = Vp * pp;
+       Sp[Bp] = op, Sp[Bp + 1] = gp, Sp[Bp + 2] = Zp, Sp[Bp + 3] = Tp, Sp[Bp + 4] = zp, Sp[Bp + 5] = Op;
+       var Ip = vp * pp;
+       Rp[Ip] = Dp, Rp[Ip + 1] = ap
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L408-L437` → after: `L396-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L396-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L396-L408) · [Before (L408-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L408-L437)

```diff
-     function rw(TT) {
-       return 1 === (wT = TT).registrationStatus && wT.registrationTime + UT < Date.now() ? {
-         fid: TT.fid,
-         registrationStatus: 0
-       } : TT;
-       var wT
-     }
-     async function xw(TT, wT) {
-       let {
-         appConfig: NT,
-         heartbeatServiceProvider: dT
-       } = TT;
-       const yT = function(TT, wT) {
-           let {
-             fid: NT
-           } = wT;
- ... (14 more removed lines; see GitHub link above)
+     function Ap(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
+       var lp = 2 * pp,
+         bp = ap * lp,
+         jp = Bp[bp + op];
+       pp: for (var qp = Tp, Cp = Tp * lp; qp < zp; ++qp, Cp += lp) {
+         var ip = Op[Cp + op],
+           Up = Op[Cp + op + pp];
+         if (!(jp < ip || Up < jp) && (!Zp || jp !== ip)) {
+           for (var rp, dp = Dp[qp], Vp = op + 1; Vp < pp; ++Vp) {
+             ip = Op[Cp + Vp], Up = Op[Cp + Vp + pp];
+             var vp = Bp[bp + Vp],
+               Sp = Bp[bp + Vp + pp];
+             if (Up < vp || Sp < ip) continue pp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L439-L495` → after: `L410-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L410-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L410-L429) · [Before (L439-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L439-L495)

```diff
-         },
-         GT = {
-           method: "POST",
-           headers: rT,
-           body: JSON.stringify(YT)
-         },
-         oT = await qT((() => fetch(yT, GT)));
-       if (oT.ok) {
-         return cT(await oT.json())
-       }
-       throw await KT("Generate Auth Token", oT)
-     }
-     async function Yw(TT) {
-       let wT, NT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const dT = await ww(TT.appConfig, (dT => {
-         if (!ow(dT)) throw LT.create("not-registered");
- ... (41 more removed lines; see GitHub link above)
+           if (void 0 !== (rp = Zp ? gp(Ip, dp) : gp(dp, Ip))) return rp
+         }
+       }
+     }
+ 
+     function yp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
+       var Ip = 2 * pp,
+         lp = Dp * Ip,
+         bp = ap[lp + op];
+       pp: for (var jp = Zp, qp = Zp * Ip; jp < Tp; ++jp, qp += Ip) {
+         var Cp = Op[jp];
+         if (Cp !== Bp) {
+           var ip = zp[qp + op],
+             Up = zp[qp + op + pp];
+           if (!(bp < ip || Up < bp)) {
+             for (var rp = op + 1; rp < pp; ++rp) {
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L497` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L431-L433) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L497)

```diff
-           }(TT, NT), NT
+             var vp = gp(Cp, Bp);
+             if (void 0 !== vp) return vp
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L499-L500` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L435) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L499-L500)

```diff
-       }));
-       return wT ? await wT : dT.authToken
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L503-L509` → after: `L484-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L484-L489) · [Before (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L503-L509)

```diff
-     function Gw(TT) {
-       return ww(TT, (TT => {
-         if (!ow(TT)) throw LT.create("not-registered");
-         const wT = TT.authToken;
-         return 1 === (NT = wT).requestStatus && NT.requestTime + UT < Date.now() ? Object.assign(Object.assign({}, TT), {
-           authToken: {
-             requestStatus: 0
+     function zp(pp, op, gp, Zp, Tp, zp) {
+       for (var Op = 2 * pp, Dp = Op * (gp + 1) + op, ap = gp + 1; ap < Zp; ++ap, Dp += Op)
+         for (var Bp = Tp[Dp], Ip = ap, lp = Op * (ap - 1); Ip > gp && Tp[lp + op] > Bp; --Ip, lp -= Op) {
+           for (var bp = lp, jp = lp + Op, qp = 0; qp < Op; ++qp, ++bp, ++jp) {
+             var Cp = Tp[bp];
+             Tp[bp] = Tp[jp], Tp[jp] = Cp
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L511-L513` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L491-L493) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L511-L513)

```diff
-         }) : TT;
-         var NT
-       }))
+           var ip = zp[Ip];
+           zp[Ip] = zp[Ip - 1], zp[Ip - 1] = ip
+         }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L516-L517` → after: `L512-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L512-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L512-L522) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L516-L517)

```diff
-     function ow(TT) {
-       return void 0 !== TT && 2 === TT.registrationStatus
+     function gp(pp, op, gp) {
+       for (var Zp = 2 * (pp + 1), Tp = pp + 1; Tp <= op; ++Tp) {
+         for (var zp = gp[Zp++], Op = gp[Zp++], Dp = Tp, ap = Zp - 2; Dp-- > pp;) {
+           var Bp = gp[ap - 2],
+             Ip = gp[ap - 1];
+           if (Bp < zp) break;
+           if (Bp === zp && Ip < Op) break;
+           gp[ap] = Bp, gp[ap + 1] = Ip, ap -= 2
+         }
+         gp[ap] = zp, gp[ap + 1] = Op
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L519-L528` → after: `L524-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L524-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L524-L529) · [Before (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L519-L528)

```diff
-     async function Vw(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const NT = TT;
-       await async function(TT) {
-         const {
-           registrationPromise: wT
-         } = await Nw(TT);
-         wT && await wT
-       }(NT);
-       return (await Yw(NT, wT)).token
+ 
+     function Zp(pp, op, gp) {
+       op *= 2;
+       var Zp = gp[pp *= 2],
+         Tp = gp[pp + 1];
+       gp[pp] = gp[op], gp[pp + 1] = gp[op + 1], gp[op] = Zp, gp[op + 1] = Tp
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L531-L592` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L532-L534) · [Before (L531-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L531-L592)

```diff
-     function hw(TT) {
-       return LT.create("missing-app-config-values", {
-         valueName: TT
-       })
-     }
-     const mw = "installations",
-       Ww = TT => {
-         const wT = TT.getProvider("app").getImmediate(),
-           NT = function(TT) {
-             if (!TT || !TT.options) throw hw("App Configuration");
-             if (!TT.name) throw hw("App Name");
-             const wT = ["projectId", "apiKey", "appId"];
-             for (const NT of wT)
-               if (!TT.options[NT]) throw hw(NT);
-             return {
-               appName: TT.name,
- ... (46 more removed lines; see GitHub link above)
+     function Tp(pp, op, gp) {
+       op *= 2, gp[pp *= 2] = gp[op], gp[pp + 1] = gp[op + 1]
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L594-L601` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L536-L540) · [Before (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L594-L601)

```diff
-     function Mw(TT) {
-       if (!TT.startsWith(Rw)) {
-         const wT = Dw.create("invalid-gtag-resource", {
-           gtagURL: TT
-         });
-         return Sw.warn(wT.message), ""
-       }
-       return TT
+     function zp(pp, op, gp, Zp) {
+       op *= 2, gp *= 2;
+       var Tp = Zp[pp *= 2],
+         zp = Zp[pp + 1];
+       Zp[pp] = Zp[op], Zp[pp + 1] = Zp[op + 1], Zp[op] = Zp[gp], Zp[op + 1] = Zp[gp + 1], Zp[gp] = Tp, Zp[gp + 1] = zp
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L604-L605` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L543-L544) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L604-L605)

```diff
-     function uw(TT) {
-       return Promise.all(TT.map((TT => TT.catch((TT => TT)))))
+     function Op(pp, op, gp, Zp, Tp) {
+       op *= 2, Tp[pp *= 2] = Tp[op], Tp[op] = gp, Tp[pp + 1] = Tp[op + 1], Tp[op + 1] = Zp
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L608-L617` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L547-L551) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L608-L617)

```diff
-     function fw(TT, wT) {
-       const NT = function(TT, wT) {
-           let NT;
-           return window.trustedTypes && (NT = window.trustedTypes.createPolicy(TT, wT)), NT
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Mw
-         }),
-         dT = document.createElement("script"),
-         yT = `${Rw}?l=${TT}&id=${wT}`;
-       dT.src = NT ? null === NT || void 0 === NT ? void 0 : NT.createScriptURL(yT) : yT, dT.async = !0, document.head.appendChild(dT)
+     function Dp(pp, op, gp) {
+       op *= 2;
+       var Zp = gp[pp *= 2],
+         Tp = gp[op];
+       return !(Zp < Tp) && (Zp !== Tp || gp[pp + 1] > gp[op + 1])
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L621-L641` → after: `L555-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L555-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L555-L720) · [Before (L621-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L621-L641)

```diff
-       return async function(yT) {
-         try {
-           for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
-           if ("event" === yT) {
-             const [dT, yT] = xT;
-             await async function(TT, wT, NT, dT, yT) {
-               try {
-                 let rT = [];
-                 if (yT && yT.send_to) {
-                   let TT = yT.send_to;
-                   Array.isArray(TT) || (TT = [TT]);
-                   const dT = await uw(NT);
-                   for (const NT of TT) {
-                     const TT = dT.find((TT => TT.measurementId === NT)),
-                       yT = TT && wT[TT.appId];
-                     if (!yT) {
- ... (5 more removed lines; see GitHub link above)
+       var Tp = Zp[pp *= 2];
+       return Tp < op || Tp === op && Zp[pp + 1] < gp
+     }
+ 
+     function Bp(pp, Ip, lp) {
+       var bp = (Ip - pp + 1) / 6 | 0,
+         jp = pp + bp,
+         qp = Ip - bp,
+         Cp = pp + Ip >> 1,
+         ip = Cp - bp,
+         Up = Cp + bp,
+         rp = jp,
+         dp = ip,
+         Vp = Cp,
+         vp = Up,
+         Sp = qp,
+ ... (150 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L647-L656` → after: `L723-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L723-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L723-L759) · [Before (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L647-L656)

```diff
-             }(TT, wT, NT, dT, yT)
-           } else if ("config" === yT) {
-             const [yT, rT] = xT;
-             await async function(TT, wT, NT, dT, yT, rT) {
-               const xT = dT[yT];
-               try {
-                 if (xT) await wT[xT];
-                 else {
-                   const TT = (await uw(NT)).find((TT => TT.measurementId === yT));
-                   TT && await wT[TT.appId]
+             }
+           } else Cp(ap, Bp, kp--, Mp - Rp)
+         }
+       },
+       scanComplete: function(pp, op, gp, Zp, Tp, Dp, Bp, Ip, lp, bp, jp) {
+         for (var Cp = 0, ip = 2 * pp, Up = op, rp = op + pp, dp = Zp; dp < Tp; ++dp) {
+           var Vp = dp + Op,
+             vp = ip * dp;
+           qp[Cp++] = Dp[vp + Up], qp[Cp++] = -Vp, qp[Cp++] = Dp[vp + rp], qp[Cp++] = Vp
+         }
+         for (dp = Ip; dp < lp; ++dp) {
+           Vp = dp + 1;
+           var Sp = ip * dp;
+           qp[Cp++] = bp[Sp + Up], qp[Cp++] = -Vp
+         }
+         var Rp = Cp >>> 1;
+ ... (21 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L661-L682` → after: `L762-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L762-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L762-L817) · [Before (L661-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L661-L682)

```diff
-               TT("config", yT, rT)
-             }(TT, wT, NT, dT, yT, rT)
-           } else if ("consent" === yT) {
-             const [wT] = xT;
-             TT("consent", "update", wT)
-           } else if ("get" === yT) {
-             const [wT, NT, dT] = xT;
-             TT("get", wT, NT, dT)
-           } else if ("set" === yT) {
-             const [wT] = xT;
-             TT("set", wT)
-           } else TT(yT, ...xT)
-         } catch (GT) {
-           Sw.error(GT)
-         }
-       }
- ... (6 more removed lines; see GitHub link above)
+             }
+           } else {
+             for (Vp = Ap - Op, kp = Fp - 1; kp >= 0; --kp)
+               if (ap[kp] === Vp) {
+                 for (mp = kp + 1; mp < Fp; ++mp) ap[mp - 1] = ap[mp];
+                 break
+               }-- Fp
+           }
+         }
+       }
+     };
+     var Zp = gp(44300),
+       Tp = gp(44302),
+       zp = gp(44332),
+       Op = 1 << 28,
+       Dp = 1024,
+ ... (40 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L684-L685` → after: `L819-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L819-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L819-L843) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L684-L685)

```diff
-       getThrottleMetadata(TT) {
-         return this.throttleMetadata[TT]
+       return []
+     }
+   },
+   44257: (pp, op, gp) => {
+     pp.exports = function() {
+       var pp = this;
+       this.components = {}, this.comps = this.components;
+       var op = this.components,
+         gp = 1,
+         Tp = {},
+         zp = [],
+         Op = [],
+         Dp = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L687-L688` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L845-L847) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L687-L688)

```diff
-       setThrottleMetadata(TT, wT) {
-         this.throttleMetadata[TT] = wT
+ 
+       function Bp() {
+         Dp.timeout || (Dp.timeout = !0, setTimeout(Ip, 1))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L690-L691` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L849-L851) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L690-L691)

```diff
-       deleteThrottleMetadata(TT) {
-         delete this.throttleMetadata[TT]
+ 
+       function Ip() {
+         Dp.timeout = !1, lp()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L695-L756` → after: `L854-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L854-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L854-L926) · [Before (L695-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L695-L756)

```diff
-     function Uw(TT) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": TT
-       })
-     }
-     async function lw(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xw,
-         NT = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: dT,
-         apiKey: yT,
-         measurementId: rT
-       } = TT.options;
-       if (!dT) throw Dw.create("no-app-id");
-       if (!yT) {
- ... (46 more removed lines; see GitHub link above)
+       function lp() {
+         Dp.multiComps.length && function(pp) {
+           for (var op = 0; op < pp.length; op++) {
+             var {
+               entID: gp,
+               data: Zp
+             } = pp[op], Tp = Zp.hash[gp];
+             if (Tp) {
+               for (var zp = 0; zp < Tp.length; zp++) Tp[zp] || (Tp.splice(zp, 1), zp--);
+               0 === Tp.length && (Zp.remove(gp), Dp.removals.push(Zp))
+             }
+           }
+           pp.length = 0
+         }(Dp.multiComps), Dp.removals.length && function(pp) {
+           for (var op = 0; op < pp.length; op++) {
+             pp[op].flush()
+ ... (57 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L758-L779` → after: `L928-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L928-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L928-L986) · [Before (L758-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L758-L779)

```diff
-         throw VT
-       }
-       try {
-         const wT = await async function(TT) {
-           var wT;
-           const {
-             appId: NT,
-             apiKey: dT
-           } = TT, yT = {
-             method: "GET",
-             headers: Uw(dT)
-           }, rT = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", NT), xT = await fetch(rT, yT);
-           if (200 !== xT.status && 304 !== xT.status) {
-             let TT = "";
-             try {
-               const NT = await xT.json();
- ... (6 more removed lines; see GitHub link above)
+         if (zp.TTp = pp, Op.multi) {
+           var ap = Dp.hash[pp];
+           ap || (ap = [], Dp.add(pp, ap)), ap.push(zp)
+         } else Dp.add(pp, zp);
+         return Op.Qy && Op.Qy(pp, zp), this
+       }, this.zTp = function(pp, op) {
+         var gp = Tp[op];
+         if (!gp) throw new Error(`Unknown component: ${op}.`);
+         return !!gp.hash[pp]
+       }, this.gTp = function(op, gp) {
+         if (!Tp[gp]) throw new Error(`Unknown component: ${gp}.`);
+         return ap(op, gp), pp
+       }, this.getState = function(pp, op) {
+         var gp = Tp[op];
+         if (!gp) throw new Error(`Unknown component: ${op}.`);
+         return gp.hash[pp]
+ ... (43 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L781-L802` → after: `L988-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L988-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L988-L1001) · [Before (L781-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L781-L802)

```diff
-           return xT.json()
-         }(TT);
-         return xT.deleteThrottleMetadata(GT), wT
-       } catch (VT) {
-         const wT = VT;
-         if (! function(TT) {
-             if (!(TT instanceof rT.i) || !TT.customData) return !1;
-             const wT = Number(TT.customData.httpStatus);
-             return 429 === wT || 500 === wT || 503 === wT || 504 === wT
-           }(wT)) {
-           if (xT.deleteThrottleMetadata(GT), oT) return Sw.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${oT} provided in the "measurementId" field in the local Firebase config. [${null===wT||void 0===wT?void 0:wT.me … [truncated]
-             appId: GT,
-             measurementId: oT
-           };
-           throw VT
-         }
- ... (6 more removed lines; see GitHub link above)
+         }(gp, Op, ap, zp), pp
+       }
+     };
+     var Zp = gp(44259)
+   },
+   44259: pp => {
+     function op(pp, op) {
+       var gp = pp._map[op];
+       if (delete pp.hash[op], delete pp._map[op], gp === pp.list.length - 1) pp.list.pop(), pp._idList.pop();
+       else {
+         var Zp = pp.list.pop();
+         pp.list[gp] = Zp;
+         var Tp = pp._idList.pop();
+         pp._idList[gp] = Tp, pp._map[Tp] = gp
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L805` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1004) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L805)

```diff
-     class gw {
+     pp.exports = class {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L807` → after: `L1006-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1006-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1006-L1012) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L807)

```diff
-         this.listeners = []
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
+       }
+       add(pp, op) {
+         if ("number" === typeof this._map[pp]) {
+           var gp = this._map[pp];
+           this.hash[pp] = op, this.list[gp] = op, this._idList[gp] = pp
+         } else this._map[pp] = this.list.length, this.hash[pp] = op, this.list.push(op), this._idList.push(pp)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L809-L810` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1014-L1016) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L809-L810)

```diff
-       addEventListener(TT) {
-         this.listeners.push(TT)
+       remove(pp) {
+         var op = this._map[pp];
+         this.hash[pp] = null, this.list[op] = null, this._pendingRemovals.push(pp)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L812-L813` → after: `L1018-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1018-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1018-L1026) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((TT => TT()))
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       }
+       flush() {
+         for (var pp = 0; pp < this._pendingRemovals.length; pp++) {
+           var gp = this._pendingRemovals[pp];
+           null === this.hash[gp] && op(this, gp)
+         }
+         this._pendingRemovals.length = 0
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L816-L817` → after: `L1029-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1029-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1029-L1036) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L816-L817)

```diff
-     let ew, Lw;
- 
+   },
+   44199: pp => {
+     pp.exports = function(pp) {
+       for (var op = new Array(pp), gp = 0; gp < pp; ++gp) op[gp] = gp;
+       return op
+     }
+   },
+   44201: pp => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L819` → after: `L1038-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1038-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1038-L1043) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L819)

```diff
-       Lw = TT
+       return !!pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
+     }
+     pp.exports = function(pp) {
+       return null != pp && (op(pp) || function(pp) {
+         return "function" === typeof pp.readFloatLE && "function" === typeof pp.slice && op(pp.slice(0, 0))
+       }(pp) || !!pp._isBuffer)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L822-L823` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1087-L1088) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L822-L823)

```diff
-     function iw(TT) {
-       ew = TT
+     function Hp(pp, op) {
+       return pp.set(op[0], op[1]), pp
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L825-L851` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1090-L1092) · [Before (L825-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L825-L851)

```diff
-     async function Kw(TT, wT, NT, dT, yT, xT, YT) {
-       var GT;
-       const oT = lw(TT);
-       oT.then((wT => {
-         NT[wT.measurementId] = wT.appId, TT.options.measurementId && wT.measurementId !== TT.options.measurementId && Sw.warn(`The measurement ID in the local Firebase config (${TT.options.measurementId}) does not match the measurement ID fetched from the server (${wT.measurement … [truncated]
-       })).catch((TT => Sw.error(TT))), wT.push(oT);
-       const VT = async function() {
-         if (!(0, rT.X)()) return Sw.warn(Dw.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, rT.db)()
-         } catch (TT) {
-           return Sw.warn(Dw.create("indexeddb-unavailable", {
-             errorInfo: null === TT || void 0 === TT ? void 0 : TT.toString()
-           }).message), !1
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Yp(pp, op) {
+       return pp.add(op), pp
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L853-L859` → after: `L1094-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1094-L1099) · [Before (L853-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L853-L859)

```diff
-     class jw {
-       constructor(TT) {
-         this.app = TT
-       }
-       _delete() {
-         return delete Pw[this.app.options.appId], Promise.resolve()
-       }
+ 
+     function xp(pp, op, gp, Zp) {
+       var Tp = -1,
+         zp = pp ? pp.length : 0;
+       for (Zp && zp && (gp = pp[++Tp]); ++Tp < zp;) gp = op(gp, pp[Tp], Tp, pp);
+       return gp
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L869-L870` → after: `L1103-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1103-L1107) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L869-L870)

```diff
-       if (vw) throw Dw.create("already-initialized");
-       TT.dataLayerName && (pw = TT.dataLayerName), TT.gtagName && (nw = TT.gtagName)
+       var op = !1;
+       if (null != pp && "function" != typeof pp.toString) try {
+         op = !!(pp + "")
+       } catch (gp) {}
+       return op
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L873-L914` → after: `L1110-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1110-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1110-L1115) · [Before (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L873-L914)

```diff
-     function Ow(TT, wT, NT) {
-       ! function() {
-         const TT = [];
-         if ((0, rT.Q)() && TT.push("This is a browser extension environment."), (0, rT.m)() || TT.push("Cookies are not available."), TT.length > 0) {
-           const wT = TT.map(((TT, wT) => `(${wT+1}) ${TT}`)).join(" "),
-             NT = Dw.create("invalid-analytics-context", {
-               errorInfo: wT
-             });
-           Sw.warn(NT.message)
-         }
-       }();
-       const dT = TT.options.appId;
-       if (!dT) throw Dw.create("no-app-id");
-       if (!TT.options.apiKey) {
-         if (!TT.options.measurementId) throw Dw.create("no-api-key");
-         Sw.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${TT.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
- ... (26 more removed lines; see GitHub link above)
+     function Ep(pp) {
+       var op = -1,
+         gp = Array(pp.size);
+       return pp.forEach((function(pp, Zp) {
+         gp[++op] = [Zp, pp]
+       })), gp
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L917-L921` → after: `L1118-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1118-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1118-L1121) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L917-L921)

```diff
-     function Cw() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.G)();
-       TT = (0, rT.J)(TT);
-       const wT = (0, dT.w)(TT, Fw);
-       return wT.isInitialized() ? wT.getImmediate() : Zw(TT)
+     function hp(pp, op) {
+       return function(gp) {
+         return pp(op(gp))
+       }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L925-L943` → after: `L1125-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1125-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1125-L1172) · [Before (L925-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L925-L943)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const NT = (0, dT.w)(TT, Fw);
-       if (NT.isInitialized()) {
-         const TT = NT.getImmediate();
-         if ((0, rT.z)(wT, NT.getOptions())) return TT;
-         throw Dw.create("already-initialized")
-       }
-       return NT.initialize({
-         options: wT
-       })
-     }
-     async function Iw() {
-       if ((0, rT.Q)()) return !1;
-       if (!(0, rT.m)()) return !1;
-       if (!(0, rT.X)()) return !1;
-       try {
- ... (3 more removed lines; see GitHub link above)
+       var op = -1,
+         gp = Array(pp.size);
+       return pp.forEach((function(pp) {
+         gp[++op] = pp
+       })), gp
+     }
+     var ep = Array.prototype,
+       fp = Function.prototype,
+       Kp = Object.prototype,
+       Np = cp["__core-js_shared__"],
+       po = function() {
+         var pp = /[^.]+$/.exec(Np && Np.keys && Np.keys.IE_PROTO || "");
+         return pp ? "Symbol(src)_1." + pp : ""
+       }(),
+       oo = fp.toString,
+       go = Kp.hasOwnProperty,
+ ... (32 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L947-L966` → after: `L1176-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/319.js#L1176-L1182) · [Before (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/319.js#L947-L966)

```diff
-     function tw(TT, wT, NT) {
-       TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
-         if (dT && dT.global) return TT("set", {
-           screen_name: NT
-         }), Promise.resolve();
-         TT("config", await wT, {
-           update: !0,
-           screen_name: NT
-         })
-       }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
-     }
-     async function Qw(TT) {
-       return TT = (0, rT.J)(TT), async function(TT, wT) {
-         const NT = await wT;
-         return new Promise(((wT, dT) => {
-           TT("get", NT, "client_id", (TT => {
- ... (4 more removed lines; see GitHub link above)
+     function Mo(pp) {
+       var op = -1,
+         gp = pp ? pp.length : 0;
+       for (this.clear(); ++op < gp;) {
+         var Zp = pp[op];
+         this.set(Zp[0], Zp[1])
+       }
```
