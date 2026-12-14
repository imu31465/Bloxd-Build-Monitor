# Changed — Bundle Modifications Report (Part 037 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `37 / 106` (**274** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (543 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 82. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1235-L1238` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1070-L1077) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1235-L1238)

```diff
-         rawValue(TT, wT) {
-           let NT = TT[wT],
-             dT = TT.raws[wT];
-           return dT && dT.value === NT ? dT.raw : NT
+         coerce(pp, op) {
+           var gp;
+           if (null != pp.error) return op.apply(pp.error);
+           const Zp = op.apply(pp.message);
+           return vT(vT({}, Zp), {}, {
+             stack: null !== (gp = this._buildLocationStack(pp)) && void 0 !== gp ? gp : Zp.stack,
+             synthetic: !0
+           })
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1240-L1241` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1079-L1080) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1240-L1241)

```diff
-         root(TT) {
-           this.body(TT), TT.raws.after && this.builder(TT.raws.after)
+         _hasUsableMessage(pp) {
+           return sg(pp.message) && pp.message.length > 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1243-L1244` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1082-L1087) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1243-L1244)

```diff
-         rule(TT) {
-           this.block(TT, this.rawValue(TT, "selector")), TT.raws.ownSemicolon && this.builder(TT.raws.ownSemicolon, TT, "end")
+         _buildLocationStack(pp) {
+           var op, gp;
+           const Zp = pp,
+             Tp = null !== (op = Zp.lineno) && void 0 !== op ? op : 0,
+             zp = null !== (gp = Zp.colno) && void 0 !== gp ? gp : 0;
+           if (sg(Zp.filename) && 0 !== Zp.filename.length && 0 !== Tp) return `Error\n    at ${Zp.filename}:${Tp}:${zp}`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1246-L1248` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1089-L1102) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1246-L1248)

```diff
-         stringify(TT, wT) {
-           if (!this[TT.type]) throw new Error("Unknown AST node type " + TT.type + ". Maybe you need to change PostCSS stringifier.");
-           this[TT.type](TT, wT)
+       };
+     const pz = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var oz = class {
+       match(pp) {
+         return "string" == typeof pp
+       }
+       coerce(pp, op) {
+         var gp;
+         const [Zp, Tp] = this.getInfos(pp);
+         return {
+           type: null != Zp ? Zp : "Error",
+           value: null != Tp ? Tp : pp,
+           stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
+           synthetic: !0
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1251-L1257` → after: `L1105-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1105-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1105-L1112) · [Before (L1251-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1251-L1257)

```diff
-       return fw = wT, wT.default = wT, fw
-     }
- 
-     function lN() {
-       if (Uw) return Xw;
-       Uw = 1;
-       let TT = UN();
+       getInfos(pp) {
+         let op = "Error",
+           gp = pp;
+         const Zp = pp.match(pz);
+         return Zp && (op = Zp[1], gp = Zp[2]), [op, gp]
+       }
+     };
+     const gz = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1259-L1260` → after: `L1114-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1114-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1114-L1120) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1259-L1260)

```diff
-       function wT(wT, NT) {
-         new TT(NT).stringify(wT)
+     function Zz(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const gp = Object.keys(pp);
+       if (gp.sort(), !gp.length) return "[object has no keys]";
+       for (let Zp = gp.length; Zp > 0; Zp--) {
+         const pp = gp.slice(0, Zp).join(", ");
+         if (op >= pp.length) return Zp === gp.length ? pp : pp.length > op ? `${pp.slice(0,op)}...` : pp
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1262` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1122) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1262)

```diff
-       return Xw = wT, wT.default = wT, Xw
+       return ""
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1264-L1280` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1124-L1126) · [Before (L1264-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1264-L1280)

```diff
- 
-     function bN() {
-       if (bw) return lw;
-       bw = 1;
-       let {
-         isClean: TT,
-         my: wT
-       } = XN(), NT = Mw(), dT = UN(), yT = lN();
- 
-       function rT(TT, wT) {
-         let NT = new TT.constructor;
-         for (let dT in TT) {
-           if (!Object.prototype.hasOwnProperty.call(TT, dT)) continue;
-           if ("proxyCache" === dT) continue;
-           let yT = TT[dT],
-             xT = typeof yT;
- ... (1 more removed lines; see GitHub link above)
+     var Tz = class {
+         match(pp) {
+           return "object" == typeof pp && null !== pp
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1282-L1297` → after: `L1128-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1128-L1136) · [Before (L1282-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1282-L1297)

```diff
-         return NT
-       }
-       class xT {
-         constructor() {
-           let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[TT] = !1, this[wT] = !0;
-           for (let TT in NT)
-             if ("nodes" === TT) {
-               this.nodes = [];
-               for (let wT of NT[TT]) "function" === typeof wT.clone ? this.append(wT.clone()) : this.append(wT)
-             } else this[TT] = NT[TT]
-         }
-         addToError(TT) {
-           if (TT.postcssNode = this, TT.stack && this.source && /\n\s{4}at /.test(TT.stack)) {
-             let wT = this.source;
-             TT.stack = TT.stack.replace(/\n\s{4}at /, `$&${wT.input.from}:${wT.start.line}:${wT.start.column}$&`)
+         coerce(pp, op) {
+           var gp, Zp;
+           const Tp = this.getErrorPropertyFromObject(pp);
+           return Tp ? op.apply(Tp) : {
+             type: this.getType(pp),
+             value: this.getValue(pp),
+             stack: null !== (gp = this.getStack(pp)) && void 0 !== gp ? gp : null === (Zp = op.syntheticException) || void 0 === Zp ? void 0 : Zp.stack,
+             level: this.isSeverityLevel(pp.level) ? pp.level : "error",
+             synthetic: !0
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1301-L1302` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1139-L1142) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1301-L1302)

```diff
-         after(TT) {
-           return this.parent.insertAfter(this, TT), this
+         getType(pp) {
+           if (Pg(pp)) return pp.constructor.name;
+           const op = "name" in pp ? pp.name : void 0;
+           return sg(op) && !Jg(op) ? op : "Error"
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1304-L1324` → after: `L1144-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1144-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1144-L1151) · [Before (L1304-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1304-L1324)

```diff
-         assign() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let wT in TT) this[wT] = TT[wT];
-           return this
-         }
-         before(TT) {
-           return this.parent.insertBefore(this, TT), this
-         }
-         cleanRaws(TT) {
-           delete this.raws.before, delete this.raws.after, TT || delete this.raws.between
-         }
-         clone() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             wT = rT(this);
-           for (let NT in TT) wT[NT] = TT[NT];
-           return wT
- ... (5 more removed lines; see GitHub link above)
+         getValue(pp) {
+           if ("name" in pp && "string" == typeof pp.name) {
+             let op = `'${pp.name}' captured as exception`;
+             return "message" in pp && "string" == typeof pp.message && (op += ` with message: '${pp.message}'`), op
+           }
+           if ("message" in pp && "string" == typeof pp.message) return pp.message;
+           const op = this.getObjectClassName(pp);
+           return `${op&&"Object"!==op?`'${op}'`:"Object"} captured as exception with keys: ${Zz(pp)}`
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1326-L1329` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1153-L1154) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1326-L1329)

```diff
-         cloneBefore() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             wT = this.clone(TT);
-           return this.parent.insertBefore(this, wT), wT
+         isSeverityLevel(pp) {
+           return sg(pp) && !Jg(pp) && gz.indexOf(pp) >= 0
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1331-L1344` → after: `L1156-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1156-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1156-L1160) · [Before (L1331-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1331-L1344)

```diff
-         error(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: NT,
-               start: dT
-             } = this.rangeBy(wT);
-             return this.source.input.error(TT, {
-               column: dT.column,
-               line: dT.line
-             }, {
-               column: NT.column,
-               line: NT.line
-             }, wT)
+         getStack(pp) {
+           try {
+             return sg(pp.stacktrace) && pp.stacktrace.length > 0 ? pp.stacktrace : sg(pp.stack) && pp.stack.length > 0 ? pp.stack : void 0
+           } catch (pp) {
+             return
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1348-L1352` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1163-L1168) · [Before (L1348-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (TT, wT) => "proxyOf" === wT ? TT : "root" === wT ? () => TT.root().toProxy() : TT[wT],
-             set: (TT, wT, NT) => (TT[wT] === NT || (TT[wT] = NT, "prop" !== wT && "value" !== wT && "name" !== wT && "params" !== wT && "important" !== wT && "text" !== wT || TT.markDirty()), !0)
-           }
+         getErrorPropertyFromObject(pp) {
+           for (const op in pp)
+             if ({}.hasOwnProperty.call(pp, op)) {
+               const gp = pp[op];
+               if (wg(gp)) return gp
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1354-L1358` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1170-L1175) · [Before (L1354-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1354-L1358)

```diff
-         markDirty() {
-           if (this[TT]) {
-             this[TT] = !1;
-             let wT = this;
-             for (; wT = wT.parent;) wT[TT] = !1
+         getObjectClassName(pp) {
+           try {
+             const op = Object.getPrototypeOf(pp);
+             return op ? op.constructor.name : void 0
+           } catch (pp) {
+             return
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1361-L1364` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1178-L1181) · [Before (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let TT = this.parent.index(this);
-           return this.parent.nodes[TT + 1]
+       },
+       zz = class {
+         match(pp) {
+           return Pg(pp)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1366-L1370` → after: `L1183-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1183-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1183-L1190) · [Before (L1366-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1366-L1370)

```diff
-         positionBy(TT, wT) {
-           let NT = this.source.start;
-           if (TT.index) NT = this.positionInside(TT.index, wT);
-           else if (TT.word) {
-             let dT = (wT = this.toString()).indexOf(TT.word); - 1 !== dT && (NT = this.positionInside(dT, wT))
+         coerce(pp, op) {
+           var gp;
+           const Zp = pp.constructor.name;
+           return {
+             type: Zp,
+             value: `${Zp} captured as exception with keys: ${Zz(pp)}`,
+             stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
+             synthetic: !0
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1374-L1378` → after: `L1193-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1193-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1193-L1199) · [Before (L1374-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1374-L1378)

```diff
-         positionInside(TT, wT) {
-           let NT = wT || this.toString(),
-             dT = this.source.start.column,
-             yT = this.source.start.line;
-           for (let rT = 0; rT < TT; rT++) "\n" === NT[rT] ? (dT = 1, yT += 1) : dT += 1;
+       },
+       Oz = class {
+         match(pp) {
+           return cg(pp)
+         }
+         coerce(pp, op) {
+           var gp;
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1380-L1381` → after: `L1201-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1201-L1204) · [Before (L1380-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1380-L1381)

```diff
-             column: dT,
-             line: yT
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(pp)}`,
+             stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
+             synthetic: !0
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1384-L1387` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1207-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1207-L1210) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1384-L1387)

```diff
-         prev() {
-           if (!this.parent) return;
-           let TT = this.parent.index(this);
-           return this.parent.nodes[TT - 1]
+       },
+       Dz = class {
+         match(pp) {
+           return Gg(pp, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(pp)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1389-L1431` → after: `L1212-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1212-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1212-L1218) · [Before (L1389-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1389-L1431)

```diff
-         rangeBy(TT) {
-           let wT = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             NT = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: wT.column + 1,
-               line: wT.line
-             };
-           if (TT.word) {
-             let dT = this.toString(),
-               yT = dT.indexOf(TT.word); - 1 !== yT && (wT = this.positionInside(yT, dT), NT = this.positionInside(yT + TT.word.length, dT))
-           } else TT.start ? wT = {
- ... (27 more removed lines; see GitHub link above)
+         isCustomEventWrappingRejection(pp) {
+           if (!Pg(pp)) return !1;
+           try {
+             const op = pp.detail;
+             return null != op && "object" == typeof op && "reason" in op
+           } catch (pp) {
+             return !1
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1435-L1437` → after: `L1221-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1221-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1221-L1235) · [Before (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1435-L1437)

```diff
-         root() {
-           let TT = this;
-           for (; TT.parent && "document" !== TT.parent.type;) TT = TT.parent;
+         coerce(pp, op) {
+           var gp;
+           const Zp = this.getUnhandledRejectionReason(pp);
+           return cg(Zp) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(Zp)}`,
+             stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
+             synthetic: !0
+           } : op.apply(Zp)
+         }
+         getUnhandledRejectionReason(pp) {
+           try {
+             if ("reason" in pp) return pp.reason;
+             if ("detail" in pp && null != pp.detail && "object" == typeof pp.detail && "reason" in pp.detail) return pp.detail.reason
+           } catch (pp) {}
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1440-L1458` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1238-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1238-L1267) · [Before (L1440-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1440-L1458)

```diff
-         toJSON(TT, wT) {
-           let NT = {},
-             dT = null == wT;
-           wT = wT || new Map;
-           let yT = 0;
-           for (let rT in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, rT)) continue;
-             if ("parent" === rT || "proxyCache" === rT) continue;
-             let TT = this[rT];
-             if (Array.isArray(TT)) NT[rT] = TT.map((TT => "object" === typeof TT && TT.toJSON ? TT.toJSON(null, wT) : TT));
-             else if ("object" === typeof TT && TT.toJSON) NT[rT] = TT.toJSON(null, wT);
-             else if ("source" === rT) {
-               let dT = wT.get(TT.input);
-               null == dT && (dT = yT, wT.set(TT.input, yT), yT++), NT[rT] = {
-                 end: TT.end,
-                 inputId: dT,
- ... (3 more removed lines; see GitHub link above)
+       };
+     const az = "$message",
+       Bz = "$timestamp",
+       Iz = new Set([az, Bz]),
+       lz = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function bz(pp) {
+       var op;
+       return pp ? {
+         enabled: null !== (op = pp.enabled) && void 0 !== op ? op : lz.enabled,
+         max_bytes: qz(pp.max_bytes, lz.max_bytes)
+       } : vT({}, lz)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1460-L1481` → after: `L1269-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1269-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1269-L1310) · [Before (L1460-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1460-L1481)

```diff
-           return dT && (NT.inputs = [...wT.keys()].map((TT => TT.toJSON()))), NT
-         }
-         toProxy() {
-           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
-         }
-         toString() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT;
-           TT.stringify && (TT = TT.stringify);
-           let wT = "";
-           return TT(this, (TT => {
-             wT += TT
-           })), wT
-         }
-         warn(TT, wT, NT) {
-           let dT = {
-             node: this
- ... (6 more removed lines; see GitHub link above)
+           try {
+             const pp = JSON.parse(op);
+             if (!Fg(pp)) return;
+             const gp = pp,
+               Zp = gp[az],
+               Tp = gp[Bz];
+             if (!sg(Zp) || 0 === Zp.trim().length) return;
+             if (!sg(Tp) && !Mg(Tp)) return;
+             return {
+               step: gp,
+               json: op
+             }
+           } catch (pp) {
+             return
+           }
+         }(pp);
+ ... (26 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1484` → after: `L1313-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1313-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1313-L1330) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1484)

```diff
-       return lw = xT, xT.default = xT, lw
+     };
+ 
+     function qz(pp, op) {
+       if (!Mg(pp) || 1 / 0 === pp || -1 / 0 === pp) return op;
+       const gp = Math.floor(pp);
+       return 0 > gp ? op : gp
+     }
+     const Cz = pp => {
+       if ("string" != typeof pp) return pp;
+       try {
+         return JSON.parse(pp)
+       } catch (Tp) {
+         return pp
+       }
+     };
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1488-L1499` → after: `L1373-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1373-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1373-L1393) · [Before (L1488-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1488-L1499)

```diff
-       if (ew) return gw;
-       ew = 1;
-       let TT = bN();
-       class wT extends TT {
-         constructor(TT) {
-           TT && "undefined" !== typeof TT.value && "string" !== typeof TT.value && (TT = {
-             ...TT,
-             value: String(TT.value)
-           }), super(TT), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+       return sz = Eg((function*(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           gp = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const op = (new TextEncoder).encode(pp),
+             gp = new globalThis.CompressionStream("gzip"),
+             Tp = gp.writable.getWriter(),
+             zp = Tp.write(op).then((() => Tp.close())).catch((Zp = Eg((function*(pp) {
+               try {
+                 yield Tp.abort(pp)
+               } catch (pp) {}
+               throw pp
+             })), function(pp) {
+               return Zp.apply(this, arguments)
+             })),
+             Op = new Response(gp.readable).blob(),
+ ... (5 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1502` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1414) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1502)

```diff
-       return gw = wT, wT.default = wT, gw
+       return Tp
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1505-L1524` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1442-L1445) · [Before (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1505-L1524)

```diff
-     function eN() {
-       if (Ew) return Lw;
-       Ew = 1;
-       return Lw = {
-         nanoid: function() {
-           let TT = "",
-             wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; wT--;) TT += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return TT
-         },
-         customAlphabet: function(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let NT = "",
-               dT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wT;
-             for (; dT--;) NT += TT[Math.random() * TT.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function gO(pp) {
+       return function(pp) {
+         return cz.test(pp)
+       }(pp) || xz.test(pp) || Qz.test(pp)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1527-L1604` → after: `L1448-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1448-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1448-L1475) · [Before (L1527-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1527-L1604)

```diff
-     function LN() {
-       if (Kw) return iw;
-       Kw = 1;
-       let {
-         SourceMapConsumer: TT,
-         SourceMapGenerator: wT
-       } = Sw, {
-         existsSync: NT,
-         readFileSync: dT
-       } = Sw, {
-         dirname: yT,
-         join: rT
-       } = Sw;
-       class xT {
-         constructor(TT, wT) {
-           if (!1 === wT.map) return;
- ... (62 more removed lines; see GitHub link above)
+     function ZO(pp) {
+       return pp.split("&", 129).length > 128
+     }
+ 
+     function TO(pp, op, gp) {
+       return gO(pp) || op.includes(";") && function(pp) {
+         return pp.split(";").some((pp => gO(pp.split("=", 1)[0])))
+       }(op) ? Lz : Pz.test(op) ? gp ? IO(op, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Lz : op
+     }
+ 
+     function zO(pp, op) {
+       const gp = new URLSearchParams;
+       let Zp = !1,
+ ... (12 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1609-L1744` → after: `L1479-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1479-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1479-L1487) · [Before (L1609-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1609-L1744)

```diff
-     function EN() {
-       if (Pw) return jw;
-       Pw = 1;
-       let {
-         SourceMapConsumer: TT,
-         SourceMapGenerator: wT
-       } = Sw, {
-         fileURLToPath: NT,
-         pathToFileURL: dT
-       } = Sw, {
-         isAbsolute: yT,
-         resolve: rT
-       } = Sw, {
-         nanoid: xT
-       } = eN(), YT = Sw, GT = Mw(), oT = LN(), VT = Symbol("fromOffsetCache"), hT = Boolean(TT && wT), mT = Boolean(rT && yT);
-       class WT {
- ... (120 more removed lines; see GitHub link above)
+     function OO(pp, op) {
+       if (!pp.includes("=")) return {
+         value: DO(pp, op),
+         lastFieldSensitive: !1
+       };
+       const gp = zO(pp, op);
+       return {
+         value: gp.changed ? gp.serialized : pp,
+         lastFieldSensitive: gp.lastFieldSensitive
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1749-L1785` → after: `L1491-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1491-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1491-L1513) · [Before (L1749-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1749-L1785)

```diff
-     function iN() {
-       if (zw) return qw;
-       zw = 1;
-       let {
-         SourceMapConsumer: TT,
-         SourceMapGenerator: wT
-       } = Sw, {
-         dirname: NT,
-         relative: dT,
-         resolve: yT,
-         sep: rT
-       } = Sw, {
-         pathToFileURL: xT
-       } = Sw, YT = EN(), GT = Boolean(TT && wT), oT = Boolean(NT && yT && dT && rT);
-       return qw = class {
-         constructor(TT, wT, NT, dT) {
- ... (21 more removed lines; see GitHub link above)
+     function DO(pp, op) {
+       return op ? IO(pp, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Pz.test(pp) ? Lz : pp
+     }
+ 
+     function aO(pp, op, gp) {
+       return "#" === pp ? !op.fragment && (op.fragment = !0) : "?" === pp && (op.fragment ? "=" !== gp && !op.fragmentQuery && (op.fragmentQuery = !0) : !op.query && (op.query = !0))
+     }
+ 
+     function BO(pp, op) {
+       var gp;
+       if (pp.length > 8192 && uz.test(pp)) return Lz;
+       const {
+         address: Zp,
+ ... (7 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1787-L1793` → after: `L1515-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1515-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1515-L1535) · [Before (L1787-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1787-L1793)

```diff
-         generate() {
-           if (this.clearAnnotation(), oT && GT && this.isMap()) return this.generateMap();
-           {
-             let TT = "";
-             return this.stringify(this.root, (wT => {
-               TT += wT
-             })), [TT]
+       }(pp) : {
+         address: pp,
+         suffix: ""
+       };
+       let zp;
+       try {
+         zp = new URL(Zp)
+       } catch (pp) {
+         return Lz + Tp
+       }
+       const Op = zp.search.slice(1),
+         Dp = "" !== zp.hash,
+         ap = function(pp) {
+           const op = pp.slice(1),
+             gp = op.indexOf("?");
+           return 0 > gp ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1795-L1826` → after: `L1537-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1537-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1537-L1560) · [Before (L1795-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1795-L1826)

```diff
-         }
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let TT = this.previous()[0].consumer();
-             TT.file = this.outputFile(), this.map = wT.fromSourceMap(TT, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new wT({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
- ... (16 more removed lines; see GitHub link above)
+         }(zp.hash);
+       if (ZO(Op) || ZO(ap.head) || ZO(null !== (gp = ap.tail) && void 0 !== gp ? gp : "")) return Lz + Tp;
+       let Bp = !1;
+       (zp.username || zp.password) && (zp.username = Lz, zp.password = "", Bp = !0);
+       const Ip = zO(Op, op.allowNestedUrls);
+       Ip.changed && (zp.search = Ip.serialized, Bp = !0);
+       const lp = OO(ap.head, op.allowNestedUrls),
+         bp = null === ap.tail ? null : (jp = ap.tail, lp.lastFieldSensitive ? {
+           value: "" === jp ? "" : Lz,
+           lastFieldSensitive: !0
+         } : OO(jp, op.allowNestedUrls));
+       var jp;
+       const qp = null === bp ? lp.value : `${lp.value}?${bp.value}`;
+       qp !== zp.hash.slice(1) && (zp.hash = qp, Bp = !0);
+       const Cp = Dp ? null != bp ? bp : lp : Ip;
+       return (Bp ? lO(zp.toString()) : Zp) + (Cp.lastFieldSensitive ? "" : Tp)
+ ... (8 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1828-L1836` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1562-L1564) · [Before (L1828-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1828-L1836)

```diff
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
-               },
-               source: ""
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1838-L1916` → after: `L1566-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1566-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1566-L1572) · [Before (L1838-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1838-L1916)

```diff
-           this.stringify(this.root, ((wT, YT, GT) => {
-             if (this.css += wT, YT && "end" !== GT && (xT.generated.line = dT, xT.generated.column = yT - 1, YT.source && YT.source.start ? (xT.source = this.sourcePath(YT), xT.original.line = YT.source.start.line, xT.original.column = YT.source.start.column - 1, this.map.addMapp … [truncated]
-               let TT = YT.parent || {
-                 raws: {}
-               };
-               ("decl" === YT.type || "atrule" === YT.type && !YT.nodes) && YT === TT.last && !TT.raws.semicolon || (YT.source && YT.source.end ? (xT.source = this.sourcePath(YT), xT.original.line = YT.source.end.line, xT.original.column = YT.source.end.column - 1, xT.generated.li … [truncated]
-             }
-           }))
-         }
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((TT => TT.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let TT = this.mapOpts.annotation;
-           return ("undefined" === typeof TT || !0 === TT) && (!this.previous().length || this.previous().some((TT => TT.inline)))
- ... (63 more removed lines; see GitHub link above)
+           let Tp = 0,
+             zp = !1,
+             Op = "";
+           for (let Dp = 0; pp.length > Dp && op.length > Tp; Dp++) {
+             op[Tp] === Dp && (Dp > 0 && "=" !== Op && gp.push(Dp), Tp++);
+             const ap = pp[Dp];
+             aO(ap, Zp, Op) ? (Op = ap, zp = !0) : zp && "=&".includes(ap) && (Op = ap)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1918-L1927` → after: `L1574-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1574-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1574-L1585) · [Before (L1918-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1918-L1927)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
-         }
-         toUrl(TT) {
-           let wT = this.memoizedURLs.get(TT);
-           if (wT) return wT;
-           "\\" === rT && (TT = TT.replace(/\\/g, "/"));
-           let NT = encodeURI(TT).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(TT, NT), NT
-         }
-       }
+           return gp
+         }(pp);
+         if (0 === gp.length) return BO(pp, op);
+         let Zp = "",
+           Tp = 0;
+         for (const zp of gp) Zp += BO(pp.slice(Tp, zp), vT(vT({}, op), {}, {
+           stripPunctuation: !1
+         })), Tp = zp;
+         return Zp + BO(pp.slice(Tp), op)
+       }(gp, vT(vT({}, op), {}, {
+         stripPunctuation: op.stripPunctuation && gp.length !== pp.length
+       }))))
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1930-L1939` → after: `L1588-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1588-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1588-L1589) · [Before (L1930-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1930-L1939)

```diff
-     function cN() {
-       if (aw) return sw;
-       aw = 1;
-       let TT = bN();
-       class wT extends TT {
-         constructor(TT) {
-           super(TT), this.type = "comment"
-         }
-       }
-       return sw = wT, wT.default = wT, sw
+     function lO(pp) {
+       return pp.replace(Wz, Lz)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1942-L2039` → after: `L1592-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1592-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1592-L1647) · [Before (L1942-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1942-L2039)

```diff
-     function KN() {
-       if (nw) return pw;
-       nw = 1;
-       let TT, wT, NT, dT, {
-           isClean: yT,
-           my: rT
-         } = XN(),
-         xT = gN(),
-         YT = cN(),
-         GT = bN();
- 
-       function oT(TT) {
-         return TT.map((TT => (TT.nodes && (TT.nodes = oT(TT.nodes)), delete TT.source, TT)))
-       }
- 
-       function VT(TT) {
- ... (82 more removed lines; see GitHub link above)
+     function bO(pp) {
+       let op = 0,
+         gp = !1;
+       for (let Zp = pp.length - 1; Zp >= 0; Zp--) {
+         let Tp = pp.charCodeAt(Zp) - 48;
+         if (0 > Tp || Tp > 9) return !1;
+         gp && (Tp *= 2, Tp > 9 && (Tp -= 9)), op += Tp, gp = !gp
+       }
+       return op % 10 == 0
+     }
+ 
+     function jO(pp) {
+       const op = [];
+       for (let zp = Nz.exec(pp); null !== zp; zp = Nz.exec(pp)) op.push({
+         digits: zp[0],
+         start: zp.index,
+ ... (40 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2041-L2047` → after: `L1649-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1649-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1649-L1665) · [Before (L2041-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2041-L2047)

```diff
-         prepend() {
-           for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
-           wT = wT.reverse();
-           for (let dT of wT) {
-             let TT = this.normalize(dT, this.first, "prepend").reverse();
-             for (let wT of TT) this.proxyOf.nodes.unshift(wT);
-             for (let wT in this.indexes) this.indexes[wT] = this.indexes[wT] + TT.length
+       }(pp, op);
+       if ("number" == typeof pp) {
+         if (!Number.isFinite(pp)) return {
+           stringValue: String(pp)
+         };
+         if (Number.isInteger(pp)) {
+           if (Number.isSafeInteger(pp)) return {
+             intValue: String(pp)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(pp)
+           };
+           const gp = BigInt(pp).toString();
+           return pp >= 0x8000000000000000 || -0x8000000000000000 > pp ? (null == op || op.debug(`Attribute ${gp} is outside the int64 range; encoding it as a string`), {
+             stringValue: gp
+           }) : {
+ ... (1 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2058-L2067` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1668-L1669) · [Before (L2058-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2058-L2067)

```diff
-         removeChild(TT) {
-           let wT;
-           TT = this.index(TT), this.proxyOf.nodes[TT].parent = void 0, this.proxyOf.nodes.splice(TT, 1);
-           for (let NT in this.indexes) wT = this.indexes[NT], wT >= TT && (this.indexes[NT] = wT - 1);
-           return this.markDirty(), this
-         }
-         replaceValues(TT, wT, NT) {
-           return NT || (NT = wT, wT = {}), this.walkDecls((dT => {
-             wT.props && !wT.props.includes(dT.prop) || wT.fast && !dT.value.includes(wT.fast) || (dT.value = dT.value.replace(TT, NT))
-           })), this.markDirty(), this
+         return {
+           doubleValue: pp
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2069-L2070` → after: `L1671-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1671-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1671-L1693) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2069-L2070)

```diff
-         some(TT) {
-           return this.nodes.some(TT)
+       }
+       if ("string" == typeof pp) return {
+         stringValue: OT(pp)
+       };
+       if ("function" == typeof pp) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof pp) return {
+         stringValue: String(pp)
+       };
+       if ("object" == typeof pp && null !== pp) {
+         if (gp.ancestors.has(pp)) return {
+           stringValue: "[Circular]"
+         };
+         if (Zp >= 20) return {
+           stringValue: TT
+ ... (7 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2072-L2078` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1695-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1695-L1703) · [Before (L2072-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2072-L2078)

```diff
-         walk(TT) {
-           return this.each(((wT, NT) => {
-             let dT;
-             try {
-               dT = TT(wT, NT)
-             } catch (yT) {
-               throw wT.addToError(yT)
+         gp.ancestors.add(pp);
+         try {
+           try {
+             const Tp = pp.toJSON;
+             if ("function" == typeof Tp) return iO(Tp.call(pp), op, gp, Zp + 1)
+           } catch (pp) {}
+           return Sg(pp) ? {
+             arrayValue: {
+               values: UO(pp, op, gp, Zp + 1)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2080-L2119` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1705-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1705-L1711) · [Before (L2080-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2080-L2119)

```diff
-             return !1 !== dT && wT.walk && (dT = wT.walk(TT)), dT
-           }))
-         }
-         walkAtRules(TT, wT) {
-           return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
-             if ("atrule" === NT.type && TT.test(NT.name)) return wT(NT, dT)
-           })) : this.walk(((NT, dT) => {
-             if ("atrule" === NT.type && NT.name === TT) return wT(NT, dT)
-           })) : (wT = TT, this.walk(((TT, NT) => {
-             if ("atrule" === TT.type) return wT(TT, NT)
-           })))
-         }
-         walkComments(TT) {
-           return this.walk(((wT, NT) => {
-             if ("comment" === wT.type) return TT(wT, NT)
-           }))
- ... (24 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: rO(pp, op, gp, Zp + 1)
+             }
+           }
+         } finally {
+           gp.ancestors.delete(pp)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2122-L2151` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1714-L1715) · [Before (L2122-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2122-L2151)

```diff
-       return hT.registerParse = wT => {
-         TT = wT
-       }, hT.registerRule = TT => {
-         wT = TT
-       }, hT.registerAtRule = TT => {
-         NT = TT
-       }, hT.registerRoot = TT => {
-         dT = TT
-       }, pw = hT, hT.default = hT, hT.rebuild = TT => {
-         "atrule" === TT.type ? Object.setPrototypeOf(TT, NT.prototype) : "rule" === TT.type ? Object.setPrototypeOf(TT, wT.prototype) : "decl" === TT.type ? Object.setPrototypeOf(TT, xT.prototype) : "comment" === TT.type ? Object.setPrototypeOf(TT, YT.prototype) : "root" === TT.t … [truncated]
-           hT.rebuild(TT)
-         }))
-       }, pw
-     }
- 
-     function jN() {
- ... (14 more removed lines; see GitHub link above)
+       return {
+         stringValue: OT(String(pp))
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2160-L2165` → after: `L1719-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1719-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1719-L1730) · [Before (L2160-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2160-L2165)

```diff
-     function PN() {
-       if (Cw) return Ow;
-       Cw = 1;
-       let TT = {};
-       return Ow = function(wT) {
-         TT[wT] || (TT[wT] = !0, "undefined" !== typeof console && console.warn && console.warn(wT))
+     function UO(pp, op, gp, Zp) {
+       const Tp = [],
+         zp = Math.min(pp.length, 1e3);
+       let Op = 0;
+       for (; zp > Op && gp.remainingNodes > 0; Op++) try {
+         const zp = Op in pp ? pp[Op] : void 0;
+         if (kg(zp)) continue;
+         Tp.push(iO(zp, op, gp, Zp))
+       } catch (pp) {
+         Tp.push({
+           stringValue: zT
+         })
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2169-L2177` → after: `L1737-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1737-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1737-L1743) · [Before (L2169-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2169-L2177)

```diff
-     function qN() {
-       if (Iw) return Zw;
-       Iw = 1;
-       class TT {
-         constructor(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = TT, wT.node && wT.node.source) {
-             let TT = wT.node.rangeBy(wT);
-             this.line = TT.start.line, this.column = TT.start.column, this.endLine = TT.end.line, this.endColumn = TT.end.column
+     function rO(pp, op, gp, Zp) {
+       const Tp = [];
+       for (const zp in pp)
+         if (qO.call(pp, zp)) {
+           if (!zp) {
+             null == op || op.debug("Dropping an attribute with an empty key");
+             continue
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2179-L2189` → after: `L1745-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1745-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1745-L1764) · [Before (L2179-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2179-L2189)

```diff
-           for (let NT in wT) this[NT] = wT[NT]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
-         }
-       }
-       return Zw = TT, TT.default = TT, Zw
+           if (Tp.length >= 1e3 || 0 >= gp.remainingNodes) {
+             null == op || op.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
+           try {
+             const Op = pp[zp];
+             if (Lg(Op) || yg(Op)) continue;
+             Tp.push({
+               key: OT(zp),
+               value: iO(Op, op, gp, Zp)
+             })
+           } catch (pp) {
+             Tp.push({
+               key: OT(zp),
+               value: {
+                 stringValue: zT
+ ... (4 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2192-L2216` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1767-L1777) · [Before (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2192-L2216)

```diff
-     function zN() {
-       if (Qw) return tw;
-       Qw = 1;
-       let TT = qN();
-       class wT {
-         constructor(TT, wT, NT) {
-           this.processor = TT, this.messages = [], this.root = wT, this.opts = NT, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(wT) {
-           let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           NT.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (NT.plugin = this.lastPlugin.postcssPlugin);
-           let dT = new TT(wT, NT);
-           return this.messages.push(dT), dT
- ... (9 more removed lines; see GitHub link above)
+     function dO(pp, op, gp) {
+       return vT(vT(vT(vT({}, DT({}, pp.resourceAttributes)), {}, {
+         "service.name": pp.serviceName || "unknown_service"
+       }, pp.environment && {
+         "deployment.environment": pp.environment
+       }), pp.serviceVersion && {
+         "service.version": pp.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": op,
+         "telemetry.sdk.version": gp
+       })
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2219-L2231` → after: `L1781-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1781-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1781-L1824) · [Before (L2219-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2219-L2231)

```diff
-     function sN() {
-       if (NN) return wN;
-       NN = 1;
-       let TT = KN();
-       class wT extends TT {
-         constructor(TT) {
-           super(TT), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+     function vO(pp, op) {
+       const gp = DT({}, pp),
+         Zp = {};
+       for (const Tp of VO)({}).hasOwnProperty.call(gp, Tp) && (Zp[Tp] = gp[Tp], delete gp[Tp]);
+       return [...CO(gp, op), ...CO(Zp, op)]
+     }
+     const SO = {
+         darwin: "macOS",
+         win32: "Windows",
+         cygwin: "Windows",
+         linux: "Linux",
+         android: "Android",
+         freebsd: "FreeBSD",
+         openbsd: "OpenBSD",
+         netbsd: "NetBSD",
+         sunos: "SunOS",
+ ... (28 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2237-L2255` → after: `L1837-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1837-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1837-L1856) · [Before (L2237-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2237-L2255)

```diff
-     function aN() {
-       if (yN) return dN;
-       yN = 1;
-       let TT, wT, NT = KN();
-       class dT extends NT {
-         constructor(TT) {
-           super(TT), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(TT, wT, NT) {
-           let dT = super.normalize(TT);
-           if (wT)
-             if ("prepend" === NT) this.nodes.length > 1 ? wT.raws.before = this.nodes[1].raws.before : delete wT.raws.before;
-             else if (this.first !== wT)
-             for (let yT of dT) yT.raws.before = wT.raws.before;
-           return dT
-         }
- ... (3 more removed lines; see GitHub link above)
+     function yO(pp, op, gp, Zp) {
+       const Tp = pp.level || "info",
+         {
+           text: zp,
+           number: Op
+         } = RO[Tp] || FO,
+         Dp = function() {
+           let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(pp) + "000000"
+         }(Mg(Zp) ? Zp : void 0),
+         ap = {};
+       op.distinctId && (ap.posthogDistinctId = op.distinctId), op.sessionId && (ap.sessionId = op.sessionId), op.windowId && (ap["window.id"] = op.windowId), kg(op.sessionStartTimestamp) || (ap.sessionStartTimestamp = String(op.sessionStartTimestamp)), kg(op.lastActivityTimestamp … [truncated]
+       const Bp = vT({}, ap),
+         Ip = pp.attributes;
+       if (Ip) {
+         let pp = [];
+ ... (4 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2257-L2259` → after: `L1858-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1858-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1858-L1870) · [Before (L2257-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2257-L2259)

```diff
-         toResult() {
-           let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new TT(new wT, this, NT).stringify()
+         for (const gp of pp) {
+           let pp;
+           try {
+             pp = Ip[gp]
+           } catch (op) {
+             pp = zT
+           }
+           Object.defineProperty(Bp, gp, {
+             value: pp,
+             enumerable: !0,
+             writable: !0,
+             configurable: !0
+           })
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2262-L2266` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1873-L1883) · [Before (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2262-L2266)

```diff
-       return dT.registerLazyResult = wT => {
-         TT = wT
-       }, dT.registerProcessor = TT => {
-         wT = TT
-       }, dN = dT, dT.default = dT, NT.registerRoot(dT), dN
+       const lp = {
+         timeUnixNano: Dp,
+         observedTimeUnixNano: Dp,
+         severityNumber: Op,
+         severityText: zp,
+         body: {
+           stringValue: AO(pp.body)
+         },
+         attributes: CO(Bp, gp)
+       };
+       return pp.trace_id && (lp.traceId = pp.trace_id), pp.span_id && (lp.spanId = pp.span_id), yg(pp.trace_flags) || (lp.flags = pp.trace_flags), lp
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2269-L2287` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1886-L1887) · [Before (L2269-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2269-L2287)

```diff
-     function pN() {
-       if (xN) return rN;
-       xN = 1;
-       let TT = {
-         comma: wT => TT.split(wT, [","], !0),
-         space: wT => TT.split(wT, [" ", "\n", "\t"]),
-         split(TT, wT, NT) {
-           let dT = [],
-             yT = "",
-             rT = !1,
-             xT = 0,
-             YT = !1,
-             GT = "",
-             oT = !1;
-           for (let VT of TT) oT ? oT = !1 : "\\" === VT ? oT = !0 : YT ? VT === GT && (YT = !1) : '"' === VT || "'" === VT ? (YT = !0, GT = VT) : "(" === VT ? xT += 1 : ")" === VT ? xT > 0 && (xT -= 1) : 0 === xT && wT.includes(VT) && (rT = !0), rT ? ("" !== yT && dT.push(yT.trim … [truncated]
-           return (NT || "" !== yT) && dT.push(yT.trim()), dT
- ... (3 more removed lines; see GitHub link above)
+     function sO(pp, op, gp) {
+       return dO(pp, op, gp)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2290-L2306` → after: `L1890-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1890-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1890-L1903) · [Before (L2290-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2290-L2306)

```diff
-     function nN() {
-       if (GN) return YN;
-       GN = 1;
-       let TT = KN(),
-         wT = pN();
-       class NT extends TT {
-         constructor(TT) {
-           super(TT), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return wT.comma(this.selector)
-         }
-         set selectors(TT) {
-           let wT = this.selector ? this.selector.match(/,\s*/) : null,
-             NT = wT ? wT[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = TT.join(NT)
- ... (1 more removed lines; see GitHub link above)
+     function JO(pp, op, gp, Zp) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: vO(op)
+           },
+           scopeLogs: [{
+             scope: {
+               name: gp,
+               version: Zp
+             },
+             logRecords: pp
+           }]
+         }]
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2312-L2348` → after: `L1927-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1927-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1927-L1928) · [Before (L2312-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2312-L2348)

```diff
-       if (VN) return oN;
-       VN = 1;
-       let TT = gN(),
-         wT = function() {
-           if (TN) return Hw;
-           TN = 1;
-           const TT = "'".charCodeAt(0),
-             wT = '"'.charCodeAt(0),
-             NT = "\\".charCodeAt(0),
-             dT = "/".charCodeAt(0),
-             yT = "\n".charCodeAt(0),
-             rT = " ".charCodeAt(0),
-             xT = "\f".charCodeAt(0),
-             YT = "\t".charCodeAt(0),
-             GT = "\r".charCodeAt(0),
-             oT = "[".charCodeAt(0),
- ... (21 more removed lines; see GitHub link above)
+       return .75 + .5 * Math.random()
+     }
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2350-L2512` → after: `L1930-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1930-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1930-L1975) · [Before (L2350-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2350-L2512)

```diff
-             function pT(TT) {
-               throw kT.error("Unclosed " + TT, zT)
-             }
-             return {
-               back: function(TT) {
-                 aT.push(TT)
-               },
-               endOfFile: function() {
-                 return 0 === aT.length && zT >= qT
-               },
-               nextToken: function(kT) {
-                 if (aT.length) return aT.pop();
-                 if (zT >= qT) return;
-                 let KT = !!kT && kT.ignoreUnclosed;
-                 switch (XT = jT.charCodeAt(zT), XT) {
-                   case yT:
- ... (147 more removed lines; see GitHub link above)
+     function MO(pp, op, gp, Zp) {
+       const Tp = Math.min(Math.max(0, op - 1), 6),
+         zp = pp * Math.pow(2, Tp);
+       return Math.round((void 0 === Zp ? zp : Math.min(zp, Math.max(Zp, pp))) * gp)
+     }
+     var nO = class {
+       constructor(pp, op, gp, Zp, Tp) {
+         let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Op = arguments.length > 6 ? arguments[6] : void 0;
+         var Dp;
+         this._instance = pp, this._config = op, this._logger = gp, this._getContext = Zp, this._onReady = Tp, this._waitForStoragePersist = zp, this._scopeName = Op, this._flushTimer = new LO((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(lg.LogsQueue, [])
+       }
+       reset() {
+ ... (30 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2514-L2547` → after: `L1977-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1977-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1977-L2014) · [Before (L2514-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2514-L2547)

```diff
-         comment(TT) {
-           let wT = new NT;
-           this.init(wT, TT[2]), wT.source.end = this.XM(TT[3] || TT[2]), wT.source.end.offset++;
-           let dT = TT[1].slice(2, -2);
-           if (/^\s*$/.test(dT)) wT.text = "", wT.raws.left = dT, wT.raws.right = "";
-           else {
-             let TT = dT.match(/^(\s*)([^]*\S)(\s*)$/);
-             wT.text = TT[2], wT.raws.left = TT[1], wT.raws.right = TT[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = wT(this.input)
-         }
-         decl(wT, NT) {
-           let dT = new TT;
-           this.init(dT, wT[0][2]);
- ... (18 more removed lines; see GitHub link above)
+         return Zp
+       }
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const pp = Date.now(),
+           op = pp - this._intervalWindowStart;
+         return this._rateCapWindowMs > op && op >= 0 || (this._intervalWindowStart = pp, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var pp = this;
+         return Eg((function*() {
+           if (!pp._instance.isDisabled) return pp._flushPromise || (pp._flushPromise = pp._flushInner().finally((() => {
+             pp._flushPromise = null
+           }))), pp._flushPromise
+         }))()
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2551-L2570` → after: `L2017-L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2017-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2017-L2127) · [Before (L2551-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2551-L2570)

```diff
-           "_" !== dT.prop[0] && "*" !== dT.prop[0] || (dT.raws.before += dT.prop[0], dT.prop = dT.prop.slice(1));
-           let xT, YT = [];
-           for (; wT.length && (xT = wT[0][0], "space" === xT || "comment" === xT);) YT.push(wT.shift());
-           this.precheckMissedSemicolon(wT);
-           for (let TT = wT.length - 1; TT >= 0; TT--) {
-             if (yT = wT[TT], "!important" === yT[1].toLowerCase()) {
-               dT.important = !0;
-               let NT = this.stringFrom(wT, TT);
-               NT = this.spacesFromEnd(wT) + NT, " !important" !== NT && (dT.raws.important = NT);
-               break
-             }
-             if ("important" === yT[1].toLowerCase()) {
-               let NT = wT.slice(0),
-                 yT = "";
-               for (let wT = TT; wT > 0; wT--) {
-                 let TT = NT[wT][0];
- ... (4 more removed lines; see GitHub link above)
+         }))()
+       }
+       _persistQueueAdvance(pp) {
+         var op = this;
+         return Eg((function*() {
+           var gp;
+           const Zp = Math.max(0, pp - op._evictedSinceAdvance),
+             Tp = null !== (gp = op._instance.getPersistedProperty(lg.LogsQueue)) && void 0 !== gp ? gp : [];
+           op._instance.setPersistedProperty(lg.LogsQueue, Tp.slice(Zp)), yield op._waitForStoragePersist()
+         }))()
+       }
+       _buildResourceAttributes() {
+         return sO(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
+       }
+       _enqueue(pp) {
+         var op;
+ ... (95 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2572-L2591` → after: `L2129-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2129-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2129-L2153) · [Before (L2572-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2572-L2591)

```diff
-             if ("space" !== yT[0] && "comment" !== yT[0]) break
-           }
-           wT.some((TT => "space" !== TT[0] && "comment" !== TT[0])) && (dT.raws.between += YT.map((TT => TT[1])).join(""), YT = []), this.raw(dT, "value", YT.concat(wT), NT), dT.value.includes(":") && !NT && this.checkMissedSemicolon(wT)
-         }
-         doubleColon(TT) {
-           throw this.input.error("Double colon", {
-             offset: TT[2]
-           }, {
-             offset: TT[2] + TT[1].length
-           })
-         }
-         emptyRule(TT) {
-           let wT = new rT;
-           this.init(wT, TT[2]), wT.selector = "", wT.raws.between = "", this.current = wT
-         }
-         end(TT) {
- ... (4 more removed lines; see GitHub link above)
+           }()().finally((() => {
+             this._flushPromise === gp && (this._flushPromise = null)
+           }));
+         return this._flushPromise = gp, gp
+       }
+       drainWindow() {
+         if (0 === this._series.size) return null;
+         const pp = this._series;
+         return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(pp)
+       }
+       reset() {
+         this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Se … [truncated]
+       }
+       _capture(pp) {
+         if (this._instance.isDisabled || this._instance.optedOut) return;
+         const op = this._runBeforeSend(pp);
+ ... (9 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2593-L2597` → after: `L2155-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2155-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2155-L2164) · [Before (L2593-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2593-L2597)

```diff
-         freeSemicolon(TT) {
-           if (this.spaces += TT[1], this.current.nodes) {
-             let TT = this.current.nodes[this.current.nodes.length - 1];
-             TT && "rule" === TT.type && !TT.raws.ownSemicolon && (TT.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
+         let Tp = this._series.get(Zp);
+         if (!Tp) {
+           if (!this._admitNewSeries()) return;
+           Tp = {
+             name: op.name,
+             type: op.type,
+             unit: op.unit,
+             attributes: gp,
+             windowStartMs: Date.now()
+           }, this._series.set(Zp, Tp)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2599-L2604` → after: `L2166-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2166-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2166-L2195) · [Before (L2599-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2599-L2604)

```diff
-         XM(TT) {
-           let wT = this.input.fromOffset(TT);
-           return {
-             column: wT.col,
-             line: wT.line,
-             offset: TT
+         const zp = this._typeByName.get(op.name);
+         void 0 === zp ? this._typeByName.set(op.name, op.type) : zp === op.type || this._typeCollisionWarned.has(op.name) || (this._typeCollisionWarned.add(op.name), this._logger.warn(`Metric name '${op.name}' is already used as a ${zp}; recording it as a ${op.type} too will blen … [truncated]
+       }
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
+       }
+       _fold(pp, op) {
+         switch (pp.type) {
+           case "count":
+             var gp;
+             pp.total = (null !== (gp = pp.total) && void 0 !== gp ? gp : 0) + op;
+             break;
+           case "gauge":
+             pp.last = op;
+             break;
+           case "histogram": {
+ ... (14 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2607-L2611` → after: `L2198-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2198-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2198-L2209) · [Before (L2607-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2607-L2611)

```diff
-         init(TT, wT) {
-           this.current.push(TT), TT.source = {
-             input: this.input,
-             start: this.XM(wT)
-           }, TT.raws.before = this.spaces, this.spaces = "", "comment" !== TT.type && (this.semicolon = !1)
+       }
+       _runBeforeSend(pp) {
+         const op = this._config.beforeSend;
+         if (!op) return pp;
+         const gp = Sg(op) ? op : [op];
+         let Zp = pp;
+         for (const Tp of gp) try {
+           const pp = Tp(Zp);
+           if (!pp) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           Zp = pp
+         } catch (pp) {
+           return this._logger.error("Error in beforeSend function for metric:", pp), null
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2613-L2643` → after: `L2211-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2211-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2211-L2308) · [Before (L2613-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2613-L2643)

```diff
-         other(TT) {
-           let wT = !1,
-             NT = null,
-             dT = !1,
-             yT = null,
-             rT = [],
-             xT = TT[1].startsWith("--"),
-             YT = [],
-             GT = TT;
-           for (; GT;) {
-             if (NT = GT[0], YT.push(GT), "(" === NT || "[" === NT) yT || (yT = GT), rT.push("(" === NT ? ")" : "]");
-             else if (xT && dT && "{" === NT) yT || (yT = GT), rT.push("}");
-             else if (0 === rT.length) {
-               if (";" === NT) {
-                 if (dT) return void this.decl(YT, xT);
-                 break
- ... (15 more removed lines; see GitHub link above)
+         return Zp
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+       }
+       _nextFlushDelay() {
+         return Math.max(MO(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _doFlush() {
+         var pp = this;
+         return Eg((function*() {
+           if (pp._flushTimer.clear(), 0 === pp._series.size) return;
+           const op = pp._series;
+           pp._series = new Map, pp._seriesCapWarned = !1, pp._typeByName = new Map, pp._typeCollisionWarned = new Set;
+           const gp = pp._generation,
+             Zp = yield pp._instance._sendMetricsBatch(pp._buildPayload(op));
+ ... (82 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2645-L2661` → after: `L2310-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2310-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2310-L2318) · [Before (L2645-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2645-L2661)

```diff
-         parse() {
-           let TT;
-           for (; !this.tokenizer.endOfFile();) switch (TT = this.tokenizer.nextToken(), TT[0]) {
-             case "space":
-               this.spaces += TT[1];
-               break;
-             case ";":
-               this.freeSemicolon(TT);
-               break;
-             case "}":
-               this.end(TT);
-               break;
-             case "comment":
-               this.comment(TT);
-               break;
-             case "at-word":
- ... (1 more removed lines; see GitHub link above)
+         return Array.from(gp.values())
+       }
+       _mergeWindowBack(pp) {
+         for (const [Zp, Tp] of pp) {
+           const pp = this._series.get(Zp);
+           if (pp) switch (pp.windowStartMs = Math.min(pp.windowStartMs, Tp.windowStartMs), pp.type) {
+             case "count":
+               var op, gp;
+               pp.total = (null !== (op = pp.total) && void 0 !== op ? op : 0) + (null !== (gp = Tp.total) && void 0 !== gp ? gp : 0);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2663-L2664` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2320) · [Before (L2663-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2663-L2664)

```diff
-             case "{":
-               this.emptyRule(TT);
+             case "gauge":
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2666-L2669` → after: `L2322-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2322-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2322-L2328) · [Before (L2666-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2666-L2669)

```diff
-             default:
-               this.other(TT)
-           }
-           this.endFile()
+             case "histogram":
+               if (Tp.hist)
+                 if (pp.hist) {
+                   pp.hist.count += Tp.hist.count, pp.hist.sum += Tp.hist.sum, pp.hist.min = Math.min(pp.hist.min, Tp.hist.min), pp.hist.max = Math.max(pp.hist.max, Tp.hist.max);
+                   for (let op = 0; pp.hist.bucketCounts.length > op; op++) pp.hist.bucketCounts[op] += Tp.hist.bucketCounts[op]
+                 } else pp.hist = Tp.hist
+           } else this._admitNewSeries() && this._series.set(Zp, Tp)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2671-L2681` → after: `L2330-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2330-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2330-L2342) · [Before (L2671-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2671-L2681)

```diff
-         precheckMissedSemicolon() {}
-         raw(TT, wT, NT, dT) {
-           let yT, rT, YT, GT, oT = NT.length,
-             VT = "",
-             hT = !0;
-           for (let mT = 0; mT < oT; mT += 1) yT = NT[mT], rT = yT[0], "space" !== rT || mT !== oT - 1 || dT ? "comment" === rT ? (GT = NT[mT - 1] ? NT[mT - 1][0] : "empty", YT = NT[mT + 1] ? NT[mT + 1][0] : "empty", xT[GT] || xT[YT] || "," === VT.slice(-1) ? hT = !1 : VT += yT[1] … [truncated]
-           if (!hT) {
-             let dT = NT.reduce(((TT, wT) => TT + wT[1]), "");
-             TT.raws[wT] = {
-               raw: dT,
-               value: VT
+       }
+     };
+     const GO = function(pp) {
+         let {
+           debugEnabled: op
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const gp = {
+           _log(gp) {
+             let Zp;
+             try {
+               Zp = typeof window > "u" ? void 0 : window
+             } catch (pp) {
+               return
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2686-L2689` → after: `L2411-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2411-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2411-L2473) · [Before (L2686-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2686-L2689)

```diff
-         rule(TT) {
-           TT.pop();
-           let wT = new rT;
-           this.init(wT, TT[0][2]), wT.raws.between = this.spacesAndCommentsFromEnd(TT), this.raw(wT, "selector", TT), this.current = wT
+       },
+       EO = function(pp) {
+         const op = {};
+         return uO(pp, (function(pp, gp) {
+           (sg(pp) && pp.length > 0 || Mg(pp)) && (op[gp] = pp)
+         })), op
+       };
+ 
+     function hO(pp) {
+       const op = vT({}, pp);
+       for (const gp of ["name", "message", "stack", "cause", "errors"]) try {
+         gp in pp && (op[gp] = pp[gp])
+       } catch (pp) {}
+       return op
+     }
+     const tO = ["herokuapp.com", "vercel.app", "netlify.app"];
+ ... (47 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2691-L2694` → after: `L2475-L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2475-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2475-L2478) · [Before (L2691-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(TT) {
-           let wT, NT = "";
-           for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT || "comment" === wT);) NT = TT.pop()[1] + NT;
-           return NT
+         static fromFieldsV7(op, gp, Zp, Tp) {
+           if (!Number.isInteger(op) || !Number.isInteger(gp) || !Number.isInteger(Zp) || !Number.isInteger(Tp) || 0 > op || 0 > gp || 0 > Zp || 0 > Tp || op > 0xffffffffffff || gp > 4095 || Zp > 1073741823 || Tp > 4294967295) throw new RangeError("invalid field value");
+           const zp = new Uint8Array(16);
+           return zp[0] = op / Math.pow(2, 40), zp[1] = op / Math.pow(2, 32), zp[2] = op / Math.pow(2, 24), zp[3] = op / Math.pow(2, 16), zp[4] = op / 256, zp[5] = op, zp[6] = 112 | gp >>> 8, zp[7] = gp, zp[8] = 128 | Zp >>> 24, zp[9] = Zp >>> 16, zp[10] = Zp >>> 8, zp[11] = Zp, z … [truncated]
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2696-L2698` → after: `L2480-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2480-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2480-L2483) · [Before (L2696-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2696-L2698)

```diff
-         spacesAndCommentsFromStart(TT) {
-           let wT, NT = "";
-           for (; TT.length && (wT = TT[0][0], "space" === wT || "comment" === wT);) NT += TT.shift()[1];
+         toString() {
+           let pp = "";
+           for (let op = 0; this.bytes.length > op; op++) pp = pp + (this.bytes[op] >>> 4).toString(16) + (15 & this.bytes[op]).toString(16), 3 !== op && 5 !== op && 7 !== op && 9 !== op || (pp += "-");
+           if (36 !== pp.length) throw new Error("Invalid UUIDv7 was generated");
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2701-L2704` → after: `L2486-L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2486-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2486-L2487) · [Before (L2701-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2701-L2704)

```diff
-         spacesFromEnd(TT) {
-           let wT, NT = "";
-           for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT);) NT = TT.pop()[1] + NT;
-           return NT
+         clone() {
+           return new pp(this.bytes.slice(0))
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2706-L2709` → after: `L2489-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2489-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2489-L2490) · [Before (L2706-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2706-L2709)

```diff
-         stringFrom(TT, wT) {
-           let NT = "";
-           for (let dT = wT; dT < TT.length; dT++) NT += TT[dT][1];
-           return TT.splice(wT, TT.length - wT), NT
+         equals(pp) {
+           return 0 === this.compareTo(pp)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2711-L2713` → after: `L2492-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2492-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2492-L2497) · [Before (L2711-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2711-L2713)

```diff
-         unclosedBlock() {
-           let TT = this.current.source.start;
-           throw this.input.error("Unclosed block", TT.line, TT.column)
+         compareTo(pp) {
+           for (let op = 0; 16 > op; op++) {
+             const gp = this.bytes[op] - pp.bytes[op];
+             if (0 !== gp) return Math.sign(gp)
+           }
+           return 0
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2715-L2720` → after: `L2499-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2499-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2499-L2509) · [Before (L2715-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2715-L2720)

```diff
-         unclosedBracket(TT) {
-           throw this.input.error("Unclosed bracket", {
-             offset: TT[2]
-           }, {
-             offset: TT[2] + 1
-           })
+       },
+       oD = class {
+         generate() {
+           const pp = this.generateOrAbort();
+           if (!yg(pp)) return pp;
+           {
+             this._timestamp = 0;
+             const pp = this.generateOrAbort();
+             if (yg(pp)) throw new Error("Could not generate UUID after timestamp reset");
+             return pp
+           }
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2722-L2727` → after: `L2511-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2511-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2511-L2521) · [Before (L2722-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2722-L2727)

```diff
-         unexpectedClose(TT) {
-           throw this.input.error("Unexpected }", {
-             offset: TT[2]
-           }, {
-             offset: TT[2] + 1
-           })
+         generateOrAbort() {
+           const pp = (() => {
+             const pp = Date.now();
+             return Mg(pp) && isFinite(pp) ? Math.min(Math.max(Math.floor(pp), 0), 0xffffffffffff) : 0
+           })();
+           if (pp > this._timestamp) this._timestamp = pp, this._resetCounter();
+           else {
+             if (this._timestamp >= pp + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
+           }
+           return pD.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2729-L2734` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2523-L2524) · [Before (L2729-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2729-L2734)

```diff
-         unknownWord(TT) {
-           throw this.input.error("Unknown word", {
-             offset: TT[0][2]
-           }, {
-             offset: TT[0][2] + TT[0][1].length
-           })
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2736-L2741` → after: `L2526-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2526-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2526-L2527) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2736-L2741)

```diff
-         unnamedAtrule(TT, wT) {
-           throw this.input.error("At-rule without name", {
-             offset: wT[2]
-           }, {
-             offset: wT[2] + wT[1].length
-           })
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new ZD
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2744-L2757` → after: `L2540-L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2540-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2540-L2555) · [Before (L2744-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2744-L2757)

```diff
-     }
- 
-     function JN() {
-       if (mN) return hN;
-       mN = 1;
-       let TT = KN(),
-         wT = vN(),
-         NT = EN();
- 
-       function dT(TT, dT) {
-         let yT = new NT(TT, dT),
-           rT = new wT(yT);
-         try {
-           rT.parse()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
+       }
+     };
+     let TD;
+     const zD = () => OD().toString(),
+       OD = () => (TD || (TD = new oD)).generate();
+     let DD = "";
+     const aD = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let BD = null;
+     const ID = {
+       _is_supported() {
+         if (!Lg(BD)) return BD;
+         if (BD = !1, gg) try {
+           const pp = `__ph_cookie_support_${zD()}`;
+           ID._set(pp, "xyz"), BD = '"xyz"' === NO(pp), ID._remove(pp)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2759` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2557) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2759)

```diff
-           throw xT
+           BD = !1
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2761-L2815` → after: `L2559-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2559-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2559-L2565) · [Before (L2761-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2761-L2815)

```diff
-         return rT.root
-       }
-       return hN = dT, dT.default = dT, TT.registerParse(dT), hN
-     }
- 
-     function ON() {
-       if (BN) return WN;
-       BN = 1;
-       let {
-         isClean: TT,
-         my: wT
-       } = XN(), NT = iN(), dT = lN(), yT = KN(), rT = jN(), xT = (PN(), zN()), YT = JN(), GT = aN();
-       const oT = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (39 more removed lines; see GitHub link above)
+         return BD
+       },
+       _error(pp) {
+         wO.error("cookieStore error: " + pp)
+       },
+       _get: NO,
+       _parse(pp) {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2817-L2842` → after: `L2567-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2567-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2567-L2599) · [Before (L2817-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2817-L2842)

```diff
-         return wT = "document" === TT.type ? ["Document", 0, "DocumentExit"] : "root" === TT.type ? ["Root", 0, "RootExit"] : WT(TT), {
-           eventIndex: 0,
-           events: wT,
-           iterator: 0,
-           node: TT,
-           visitorIndex: 0,
-           visitors: []
-         }
-       }
- 
-       function FT(wT) {
-         return wT[TT] = !1, wT.nodes && wT.nodes.forEach((TT => FT(TT))), wT
-       }
-       let RT = {};
-       class ST {
-         constructor(TT, NT, dT) {
- ... (10 more removed lines; see GitHub link above)
+         try {
+           op = JSON.parse(ID._get(pp)) || {}
+         } catch (pp) {}
+         return op
+       },
+       _set(pp, op, gp, Zp, Tp) {
+         if (!gg) return !1;
+         try {
+           let zp = "",
+             Op = "";
+           const Dp = function(pp, op) {
+             if (op) {
+               let op = function(pp) {
+                 let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gg;
+                 if (DD) return DD;
+                 if (!op) return "";
+ ... (17 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2844` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2601) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2844)

```diff
-               rT && !rT[wT] && yT.rebuild(rT)
+               return op ? "; domain=." + op : ""
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2846-L2857` → after: `L2603-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2603-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2603-L2611) · [Before (L2846-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2846-L2857)

```diff
-           else rT = FT(NT);
-           this.result = new xT(TT, rT, dT), this.helpers = {
-             ...RT,
-             postcss: RT,
-             result: this.result
-           }, this.plugins = this.processor.plugins.map((TT => "object" === typeof TT && TT.prepare ? {
-             ...TT,
-             ...TT.prepare(this.result)
-           } : TT))
-         }
-         async () {
-           return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
+             return ""
+           }(gg.location.hostname, Zp);
+           if (gp) {
+             const pp = new Date;
+             pp.setTime(pp.getTime() + 864e5 * gp), zp = "; expires=" + pp.toUTCString()
+           }
+           Tp && (Op = "; secure");
+           const ap = pp + "=" + encodeURIComponent(JSON.stringify(op)) + zp + "; SameSite=Lax; path=/" + Dp + Op;
+           return ap.length > 3686.4 && wO.warn("cookieStore warning: large cookie, len=" + ap.length), gg.cookie = ap, !0
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2859-L2861` → after: `L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2613) · [Before (L2859-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2859-L2861)

```diff
-           return this.async().catch(TT)
-         } finally(TT) {
-           return this.async().then(TT, TT)
+           return !1
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2863-L2864` → after: `L2615-L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2615-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2615-L2620) · [Before (L2863-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2863-L2864)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+       },
+       _remove(pp, op) {
+         if ((null == gg ? void 0 : gg.cookie) && (!op || !Lg(NO(pp)))) try {
+           ID._set(pp, "", -1, op)
+         } catch (pp) {
+           return
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2866-L2869` → after: `L2622-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2622-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2622-L2632) · [Before (L2866-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2866-L2869)

```diff
-         handleError(TT, wT) {
-           let NT = this.result.lastPlugin;
-           try {
-             wT && wT.addToError(TT), this.error = TT, "CssSyntaxError" !== TT.name || TT.plugin ? NT.postcssVersion : (TT.plugin = NT.postcssPlugin, TT.setMessage())
+       }
+     };
+     let lD = null;
+     const bD = {
+         _is_supported() {
+           if (!Lg(lD)) return lD;
+           let pp = !0;
+           if (yg(No)) pp = !1;
+           else try {
+             const op = "__mplssupport__";
+             bD._set(op, "xyz"), '"xyz"' !== bD._get(op) && (pp = !1), bD._remove(op)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2871` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2634) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2871)

```diff
-             console && console.error && console.error(dT)
+             pp = !1
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2873-L2900` → after: `L2636-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2636-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2636-L2645) · [Before (L2873-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2873-L2900)

```diff
-           return TT
-         }
-         prepareVisitors() {
-           this.listeners = {};
-           let TT = (TT, wT, NT) => {
-             this.listeners[wT] || (this.listeners[wT] = []), this.listeners[wT].push([TT, NT])
-           };
-           for (let wT of this.plugins)
-             if ("object" === typeof wT)
-               for (let NT in wT) {
-                 if (!VT[NT] && /^[A-Z]/.test(NT)) throw new Error(`Unknown event ${NT} in ${wT.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!hT[NT])
-                   if ("object" === typeof wT[NT])
-                     for (let dT in wT[NT]) TT(wT, "*" === dT ? NT : NT + "-" + dT.toLowerCase(), wT[NT][dT]);
-                   else "function" === typeof wT[NT] && TT(wT, NT, wT[NT])
-               }
- ... (12 more removed lines; see GitHub link above)
+           return pp || wO.error("localStorage unsupported; falling back to cookie store"), lD = pp, pp
+         },
+         _error(pp) {
+           wO.error("localStorage error: " + pp)
+         },
+         _get(pp) {
+           try {
+             return null == No ? void 0 : No.localStorage.getItem(pp)
+           } catch (pp) {
+             bD._error(pp)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2902-L2928` → after: `L2647-L2659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2647-L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2647-L2659) · [Before (L2902-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2902-L2928)

```diff
-           if (this.prepareVisitors(), this.hasListener) {
-             let wT = this.result.root;
-             for (; !wT[TT];) {
-               wT[TT] = !0;
-               let dT = [BT(wT)];
-               for (; dT.length > 0;) {
-                 let TT = this.visitTick(dT);
-                 if (mT(TT)) try {
-                   await TT
-                 } catch (NT) {
-                   let TT = dT[dT.length - 1].node;
-                   throw this.handleError(NT, TT)
-                 }
-               }
-             }
-             if (this.listeners.OnceExit)
- ... (11 more removed lines; see GitHub link above)
+           return null
+         },
+         _parse(pp) {
+           try {
+             return JSON.parse(bD._get(pp)) || {}
+           } catch (pp) {}
+           return null
+         },
+         _set(pp, op) {
+           try {
+             return null == No || No.localStorage.setItem(pp, JSON.stringify(op)), !0
+           } catch (pp) {
+             bD._error(pp)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2930-L2933` → after: `L2661-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2661-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2661-L2663) · [Before (L2930-L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2930-L2933)

```diff
-           return this.processed = !0, this.stringify()
-         }
-         runOnRoot(TT) {
-           this.result.lastPlugin = TT;
+           return !1
+         },
+         _remove(pp) {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2935-L2942` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2665) · [Before (L2935-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2935-L2942)

```diff
-             if ("object" === typeof TT && TT.Once) {
-               if ("document" === this.result.root.type) {
-                 let wT = this.result.root.nodes.map((wT => TT.Once(wT, this.helpers)));
-                 return mT(wT[0]) ? Promise.all(wT) : wT
-               }
-               return TT.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof TT) return TT(this.result.root, this.result)
+             null == No || No.localStorage.removeItem(pp)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2944` → after: `L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2667) · [Before (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2944)

```diff
-             throw this.handleError(wT)
+             bD._error(pp)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2947-L2990` → after: `L2670-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2670-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2670-L2713) · [Before (L2947-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2947-L2990)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let TT = this.result.opts,
-             wT = dT;
-           TT.syntax && (wT = TT.syntax.stringify), TT.stringifier && (wT = TT.stringifier), wT.stringify && (wT = wT.stringify);
-           let yT = new NT(wT, this.result.root, this.result.opts).generate();
-           return this.result.css = yT[0], this.result.map = yT[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let TT of this.plugins) {
-             if (mT(this.runOnRoot(TT))) throw this.getAsyncError()
- ... (28 more removed lines; see GitHub link above)
+       },
+       jD = [Cp, Dp, jp, ap, rp, lp, Ip, Bp, ip],
+       qD = [Fp, Rp, Np, po, so, yo, Lp, vo],
+       CD = pp => pp + "_cpm",
+       iD = ["__proto__", "constructor", "prototype"],
+       UD = pp => {
+         if (!Fg(pp)) return {};
+         const op = {};
+         return Object.keys(pp).forEach((gp => {
+           -1 === iD.indexOf(gp) && (op[gp] = pp[gp])
+         })), op
+       },
+       rD = function(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         const gp = {};
+         return [...qD, ...op].forEach((op => {
+ ... (28 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2992-L3007` → after: `L2715-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2715-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2715-L2718) · [Before (L2992-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L2992-L3007)

```diff
-         }
-         visitTick(wT) {
-           let NT = wT[wT.length - 1],
-             {
-               node: dT,
-               visitors: yT
-             } = NT;
-           if ("root" !== dT.type && "document" !== dT.type && !dT.parent) return void wT.pop();
-           if (yT.length > 0 && NT.visitorIndex < yT.length) {
-             let [TT, wT] = yT[NT.visitorIndex];
-             NT.visitorIndex += 1, NT.visitorIndex === yT.length && (NT.visitors = [], NT.visitorIndex = 0), this.result.lastPlugin = TT;
-             try {
-               return wT(dT.toProxy(), this.helpers)
-             } catch (xT) {
-               throw this.handleError(xT, dT)
-             }
+         } catch (pp) {
+           return {
+             properties: [],
+             isValid: !1
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3047-L3048` → after: `L2721-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2721-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2721-L2733) · [Before (L3047-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3047-L3048)

```diff
-         get messages() {
-           return this.sync().messages
+       },
+       SD = (pp, op) => op + "|" + (ID._get(CD(pp)) || ""),
+       RD = {},
+       FD = {
+         _is_supported: () => !0,
+         _error(pp) {
+           wO.error("memoryStorage error: " + pp)
+         },
+         _get: pp => pp in RD ? RD[pp] : null,
+         _parse: pp => pp in RD ? RD[pp] : null,
+         _set: (pp, op) => (RD[pp] = op, !0),
+         _remove(pp) {
+           delete RD[pp]
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3050-L3051` → after: `L2735-L2745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2735-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2735-L2745) · [Before (L3050-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3050-L3051)

```diff
-         get opts() {
-           return this.result.opts
+       };
+     let AD = null;
+     const yD = {
+       _is_supported() {
+         if (!Lg(AD)) return AD;
+         if (AD = !0, yg(No)) AD = !1;
+         else try {
+           const pp = "__support__";
+           yD._set(pp, "xyz"), '"xyz"' !== yD._get(pp) && (AD = !1), yD._remove(pp)
+         } catch (Zp) {
+           AD = !1
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3053-L3054` → after: `L2747-L2756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2747-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2747-L2756) · [Before (L3053-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3053-L3054)

```diff
-         get processor() {
-           return this.result.processor
+         return AD
+       },
+       _error(pp) {
+         wO.error("sessionStorage error: ", pp)
+       },
+       _get(pp) {
+         try {
+           return null == No ? void 0 : No.sessionStorage.getItem(pp)
+         } catch (pp) {
+           yD._error(pp)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3056-L3057` → after: `L2758-L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2758-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2758-L2770) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3056-L3057)

```diff
-         get root() {
-           return this.sync().root
+         return null
+       },
+       _parse(pp) {
+         try {
+           return JSON.parse(yD._get(pp)) || null
+         } catch (pp) {}
+         return null
+       },
+       _set(pp, op) {
+         try {
+           return null == No || No.sessionStorage.setItem(pp, JSON.stringify(op)), !0
+         } catch (pp) {
+           yD._error(pp)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3059-L3060` → after: `L2772-L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2772-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2772-L2778) · [Before (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3059-L3060)

```diff
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
+         return !1
+       },
+       _remove(pp) {
+         try {
+           null == No || No.sessionStorage.removeItem(pp)
+         } catch (pp) {
+           yD._error(pp)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3063-L3174` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2781-L2784) · [Before (L3063-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3063-L3174)

```diff
-       return ST.registerPostcss = TT => {
-         RT = TT
-       }, WN = ST, ST.default = ST, GT.registerLazyResult(ST), rT.registerLazyResult(ST), WN
-     }
- 
-     function CN() {
-       if (AN) return SN;
-       AN = 1;
-       let TT = function() {
-           if (RN) return FN;
-           RN = 1;
-           let TT = iN(),
-             wT = lN(),
-             NT = (PN(), JN());
-           const dT = zN();
-           class yT {
- ... (96 more removed lines; see GitHub link above)
+     };
+     var sD = class {
+       constructor(pp) {
+         this._instance = pp
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3176-L3247` → after: `L2786-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2786-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2786-L2834) · [Before (L3176-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3176-L3247)

```diff
-       return SN = yT, yT.default = yT, dT.registerProcessor(yT), NT.registerProcessor(yT), SN
-     }
-     const ZN = mw(function() {
-       if (fN) return uN;
-       fN = 1;
-       let TT = Mw(),
-         wT = gN(),
-         NT = ON(),
-         dT = KN(),
-         yT = CN(),
-         rT = lN(),
-         xT = function() {
-           if (MN) return DN;
-           MN = 1;
-           let TT = gN(),
-             wT = LN(),
- ... (56 more removed lines; see GitHub link above)
+       get _config() {
+         return this._instance.config
+       }
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
+       }
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
+       }
+       isOptedIn() {
+         return !this.isOptedOut()
+       }
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
+       }
+       isRejected() {
+ ... (33 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3322-L3324` → after: `L2839-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2839-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2839-L2841) · [Before (L3322-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3322-L3324)

```diff
-       const NT = null == wT ? void 0 : wT.stylesWithHoverClass.get(TT);
-       if (NT) return NT;
-       let dT = TT;
+       var gp;
+       const Zp = null == pp || null === (gp = pp.config) || void 0 === gp ? void 0 : gp.get_current_url;
+       if (!Rg(Zp)) return op;
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3326` → after: `L2843-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2843-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2843-L2844) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3326)

```diff
-         dT = ZN([Vw, hw]).process(TT).css
+         const pp = Zp(op);
+         return sg(pp) && pp ? pp : op
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3328` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2846) · [Before (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3328)

```diff
-         console.warn("Failed to adapt css for replay", yT)
+         return wO.error("Error in get_current_url, falling back to window.location.href", pp), op
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3333-L3336` → after: `L2850-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2850-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2850-L2852) · [Before (L3333-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3333-L3336)

```diff
-     function QN() {
-       return {
-         stylesWithHoverClass: new Map
-       }
+     function LD(pp) {
+       var op;
+       return pp instanceof Element && ("__POSTHOG_TOOLBAR__" === pp.id || !!(null === (op = pp.closest) || void 0 === op ? void 0 : op.call(pp, ".toolbar-global-fade-container")))
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3342-L3349` → after: `L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2856) · [Before (L3342-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3342-L3349)

```diff
-       if (TT.UNSAFE_allowUnprotectedRebuild) return;
-       const wT = TT.doc.defaultView;
-       if (wT && (!Td.has(TT.doc) || ! function(TT) {
-           if (!TT || "IFRAME" !== TT.tagName) return !1;
-           if (!("sandbox" in TT)) return !1;
-           const wT = Array.from(TT.sandbox);
-           return 1 === wT.length && "allow-same-origin" === wT[0]
-         }(wT.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
+       return !!pp && 1 === pp.nodeType
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3352-L3387` → after: `L2859-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2859-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2859-L2872) · [Before (L3352-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3352-L3387)

```diff
-     function Nd(TT, wT, NT, dT) {
-       const {
-         doc: yT,
-         hackCss: rT,
-         cache: xT
-       } = dT;
-       TT.childNodes.length ? function(TT, wT, NT, dT) {
-         const yT = [];
-         for (const VT of TT.childNodes) VT.type === GT.Text && yT.push(VT);
-         const rT = wT.split("/* rr_split */");
-         for (; rT.length > 1 && rT.length > yT.length;) rT.splice(-2, 2, rT.slice(-2).join(""));
-         let xT = "";
-         NT && (xT = tN(rT.join(""), dT));
-         let YT = 0,
-           oT = -1;
-         for (let GT = 0; GT < yT.length && GT !== rT.length; GT++) {
- ... (20 more removed lines; see GitHub link above)
+     function MD(pp, op) {
+       return !!pp && !!pp.tagName && pp.tagName.toLowerCase() === op.toLowerCase()
+     }
+ 
+     function nD(pp) {
+       return !!pp && 3 === pp.nodeType
+     }
+ 
+     function XD(pp) {
+       return !!pp && 11 === pp.nodeType && kD(pp.host)
+     }
+ 
+     function mD(pp) {
+       return pp ? ig(pp).split(/\s+/) : []
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3391-L3476` → after: `L2876-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2876-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2876-L2892) · [Before (L3391-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3391-L3476)

```diff
-       var NT;
-       const {
-         doc: dT,
-         hackCss: yT,
-         cache: rT
-       } = wT;
-       switch (TT.type) {
-         case GT.Document:
-           return dT.implementation.createDocument(null, "", null);
-         case GT.DocumentType:
-           return dT.implementation.createDocumentType(TT.name || "html", TT.publicId, TT.systemId);
-         case GT.Element: {
-           const yT = function(TT) {
-             let wT = IN[TT.tagName] ? IN[TT.tagName] : TT.tagName;
-             return "link" === wT && TT.attributes._cssText && (wT = "style"), wT
-           }(TT);
- ... (70 more removed lines; see GitHub link above)
+       const gp = function(pp) {
+         var op;
+         const gp = null == No || null === (op = No.location) || void 0 === op ? void 0 : op.href;
+         return yg(gp) ? void 0 : JD(pp, gp)
+       }(op);
+       return !!(gp && pp && pp.some((pp => gp.match(pp))))
+     }
+ 
+     function cD(pp) {
+       let op = "";
+       switch (typeof pp.className) {
+         case "string":
+           op = pp.className;
+           break;
+         case "object":
+           op = (pp.className && "baseVal" in pp.className ? pp.className.baseVal : null) || pp.getAttribute("class") || "";
+ ... (1 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3478` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2894) · [Before (L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3478)

```diff
-           return null
+           op = ""
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3483-L3494` → after: `L2918-L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2918-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2918-L2922) · [Before (L3483-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3483-L3494)

```diff
-       const {
-         doc: NT,
-         mirror: dT,
-         skipChild: yT = !1,
-         hackCss: rT = !0,
-         afterAppend: xT,
-         cache: YT
-       } = wT;
-       if (dT.has(TT.id)) {
-         const wT = dT.YH(TT.id),
-           NT = dT.getMeta(wT);
-         if (VT = TT, (oT = NT) && VT && oT.type === VT.type && (oT.type === GT.Document ? oT.compatMode === VT.compatMode : oT.type === GT.DocumentType ? oT.name === VT.name && oT.publicId === VT.publicId && oT.systemId === VT.systemId : oT.type === GT.Comment || oT.type === GT.T … [truncated]
+       const gp = pp.matches || pp.matchesSelector || pp.msMatchesSelector || pp.mozMatchesSelector || pp.webkitMatchesSelector || pp.oMatchesSelector;
+       try {
+         return !!gp && gp.call(pp, op)
+       } catch (pp) {
+         return !1
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3529-L3560` → after: `L2927-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2927-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2927-L2930) · [Before (L3529-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3529-L3560)

```diff
-       wd(wT);
-       const {
-         doc: NT,
-         onVisit: dT,
-         hackCss: yT = !0,
-         afterAppend: rT,
-         cache: xT,
-         mirror: YT = new UT
-       } = wT, oT = yd(TT, {
-         doc: NT,
-         mirror: YT,
-         skipChild: !1,
-         hackCss: yT,
-         afterAppend: rT,
-         cache: xT
-       });
- ... (16 more removed lines; see GitHub link above)
+       if (yg(op)) return !0;
+       for (const gp of pp)
+         if (op.some((pp => uD(gp, pp)))) return !0;
+       return !1
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3562-L3607` → after: `L2932-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2932-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2932-L2957) · [Before (L3562-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3562-L3607)

```diff
-     var xd = Object.defineProperty,
-       Yd = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? xd(TT, wT, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: NT
-       }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
-       Gd = Object.defineProperty,
-       od = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? Gd(TT, wT, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: NT
-       }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT);
-     Date.now().toString();
-     let Vd = class {
- ... (30 more removed lines; see GitHub link above)
+ 
+     function xD(pp) {
+       const op = pp.parentNode;
+       return !(!op || !kD(op)) && op
+     }
+     const QD = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       ED = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       hD = [...ED, "+", "-", "\u2212", "\u2013"],
+       tD = hD.length + 10,
+       eD = ["button", "a", "input", "select", "textarea", "label"],
+       fD = ["button", "link", "tab", "menuitem", "option"],
+       KD = (pp, op) => /[a-z0-9]/i.test(op) ? Cg(hD, op) ? new RegExp(`\\b${op}\\b`).test(pp) : pp.includes(op) : pp === op,
+       ND = pp => Cg(eD, pp.tagName.toLowerCase()) || Cg(fD, (pp.getAttribute("role") || "").toLowerCase());
+ 
+     function pa(pp) {
+       let op = "",
+ ... (10 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3609-L3613` → after: `L2959-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2959-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L2959-L3001) · [Before (L3609-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3609-L3613)

```diff
-       replace(TT, wT) {
-         const NT = this.YH(TT);
-         if (NT) {
-           const TT = this.nodeMetaMap.get(NT);
-           TT && this.nodeMetaMap.set(wT, TT)
+     }
+     const oa = [".ph-no-rageclick", ".ph-no-capture"],
+       ga = ["", "text", "search", "email", "password", "url", "tel", "number"];
+ 
+     function Za(pp, op) {
+       if (!No || Ta(pp)) return !1;
+       let gp, Zp, Tp;
+       var zp, Op;
+       if (Xg(op) ? (gp = !!op && oa, Zp = void 0, Tp = !1) : (gp = null !== (zp = null == op ? void 0 : op.css_selector_ignorelist) && void 0 !== zp ? zp : oa, Zp = null == op ? void 0 : op.content_ignorelist, Tp = null !== (Op = null == op ? void 0 : op.ignore_text_selection) && … [truncated]
+       if (Tp && function(pp) {
+           return !(!pp || !kD(pp)) && (!!MD(pp, "textarea") || (MD(pp, "input") ? Cg(ga, (pp.getAttribute("type") || "").toLowerCase()) : function(pp) {
+             var op;
+             if (pp.isContentEditable) return !0;
+             const gp = null === (op = pp.getAttribute) || void 0 === op ? void 0 : op.call(pp, "contenteditable");
+             return "true" === gp || "" === gp
+           }(pp)))
+ ... (27 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3615-L3620` → after: `L3003-L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3003-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3003-L3033) · [Before (L3615-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3615-L3620)

```diff
-         this.idNodeMap.set(TT, wT)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
-       }
-     };
+         return pa(pp)
+       }(pp, Dp)) || YD(Dp, gp))
+     }
+     const Ta = pp => !pp || MD(pp, "html") || !kD(pp),
+       za = (pp, op) => {
+         if (!No || Ta(pp)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let gp = !1;
+         const Zp = [pp];
+         let Tp = pp;
+         for (; Tp.parentNode && !MD(Tp, "body");) {
+           if (XD(Tp.parentNode)) {
+             Zp.push(Tp.parentNode.host), Tp = Tp.parentNode.host;
+             continue
+ ... (15 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3623` → after: `L3036-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3036-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3036-L3052) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3623)

```diff
-       return TT && TT.__esModule && Object.prototype.hasOwnProperty.call(TT, "default") ? TT.default : TT
+       const op = new Set;
+       let gp = 0;
+       for (let zp = pp; zp.parentNode && !MD(zp, "body"); zp = zp.parentNode) {
+         if (gp++ >= 1e3 || op.has(zp)) return !1;
+         op.add(zp);
+         const pp = cD(zp);
+         if (Cg(pp, "ph-sensitive") || Cg(pp, "ph-no-capture")) return !1
+       }
+       if (Cg(cD(pp), "ph-include")) return !0;
+       const Zp = pp.type || "";
+       if (sg(Zp)) switch (Zp.toLowerCase()) {
+         case "hidden":
+         case "password":
+           return !1
+       }
+       const Tp = pp.name || pp.id || "";
+ ... (1 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3627-L3645` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3056) · [Before (L3627-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3627-L3645)

```diff
-       if (TT.__esModule) return TT;
-       var wT = TT.default;
-       if ("function" == typeof wT) {
-         var NT = function TT() {
-           return this instanceof TT ? Reflect.construct(wT, arguments, this.constructor) : wT.apply(this, arguments)
-         };
-         NT.prototype = wT.prototype
-       } else NT = {};
-       return Object.defineProperty(NT, "__esModule", {
-         value: !0
-       }), Object.keys(TT).forEach((function(wT) {
-         var dT = Object.getOwnPropertyDescriptor(TT, wT);
-         Object.defineProperty(NT, wT, dT.get ? dT : {
-           enumerable: !0,
-           get: function() {
-             return TT[wT]
- ... (3 more removed lines; see GitHub link above)
+       return !!(MD(pp, "input") && !["button", "checkbox", "submit", "reset"].includes(pp.type) || MD(pp, "select") || MD(pp, "textarea") || "true" === pp.getAttribute("contenteditable"))
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3647-L3649` → after: `L3058-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3058-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3058-L3063) · [Before (L3647-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3647-L3649)

```diff
-     var Wd, Bd = {
-       exports: {}
-     };
+     const aa = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       Ba = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       Ia = [16, 15, 14, 13],
+       la = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       ba = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       ja = /[0-9A-Za-z_]/;
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3651-L3685` → after: `L3065-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3065-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3065-L3072) · [Before (L3651-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3651-L3685)

```diff
-     function Fd() {
-       if (Wd) return Bd.exports;
-       Wd = 1;
-       var TT = String,
-         wT = function() {
-           return {
-             isColorSupported: !1,
-             reset: TT,
-             bold: TT,
-             dim: TT,
-             italic: TT,
-             underline: TT,
-             inverse: TT,
-             hidden: TT,
-             strikethrough: TT,
-             black: TT,
- ... (19 more removed lines; see GitHub link above)
+     function qa(pp) {
+       let op = 0,
+         gp = !1;
+       for (let Zp = pp.length - 1; Zp >= 0; Zp--) {
+         let Tp = pp.charCodeAt(Zp) - 48;
+         gp && (Tp *= 2, Tp > 9 && (Tp -= 9)), op += Tp, gp = !gp
+       }
+       return op % 10 == 0
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3695-L3728` → after: `L3075-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3075-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3075-L3092) · [Before (L3695-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3695-L3728)

```diff
-     function Dd() {
-       if (Ad) return Sd;
-       Ad = 1;
-       let TT = Fd(),
-         wT = Rd;
-       class NT extends Error {
-         constructor(TT, wT, dT, yT, rT, xT) {
-           super(TT), this.name = "CssSyntaxError", this.reason = TT, rT && (this.file = rT), yT && (this.source = yT), xT && (this.plugin = xT), "undefined" !== typeof wT && "undefined" !== typeof dT && ("number" === typeof wT ? (this.line = wT, this.column = dT) : (this.line = w … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(NT) {
-           if (!this.source) return "";
-           let dT = this.source;
-           null == NT && (NT = TT.isColorSupported), wT && NT && (dT = wT(dT));
- ... (18 more removed lines; see GitHub link above)
+     function Ca(pp) {
+       let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (kg(pp)) return !1;
+       if (sg(pp)) {
+         if (pp = ig(pp), op ? aa.test((pp || "").replace(/[- ]/g, "")) : function(pp) {
+             let op;
+             for (Ba.lastIndex = 0; op = Ba.exec(pp);) {
+               const pp = op[2];
+               if (!pp) continue;
+               const gp = pp.replace(/[- ]/g, "");
+               for (let op = 0; gp.length > op; op++)
+                 for (const pp of Ia) {
+                   const Zp = op + pp;
+                   if (gp.length >= Zp) {
+                     const pp = gp.slice(op, Zp);
+                     if (aa.test(pp) && qa(pp)) return !0
+ ... (2 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3730-L3736` → after: `L3094-L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3094-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3094-L3104) · [Before (L3730-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3730-L3736)

```diff
-             return " " + rT(dT) + TT
-           })).join("\n")
-         }
-         toString() {
-           let TT = this.showSourceCode();
-           return TT && (TT = "\n\n" + TT + "\n"), this.name + ": " + this.message + TT
-         }
+             return !1
+           }(pp)) return !1;
+         if (op ? la.test(pp) : function(pp) {
+             let op;
+             for (ba.lastIndex = 0; op = ba.exec(pp);) {
+               const pp = op[1],
+                 gp = op[3];
+               if (!(pp && gp && ja.test(pp) && ja.test(gp))) return !0
+             }
+             return !1
+           }(pp)) return !1
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3738` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3106) · [Before (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3738)

```diff
-       return Sd = NT, NT.default = NT, Sd
+       return !0
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3742-L3743` → after: `L3109-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3109-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3109-L3111) · [Before (L3742-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3742-L3743)

```diff
-     function Xy() {
-       return Md || (Md = 1, ky.isClean = Symbol("isClean"), ky.my = Symbol("my")), ky
+     function ia(pp) {
+       let op = wD(pp);
+       return op = `${op} ${Ua(pp)}`.trim(), Ca(op) ? op : ""
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3746-L3909` → after: `L3114-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3114-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3114-L3122) · [Before (L3746-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3746-L3909)

```diff
-     function Uy() {
-       if (fd) return ud;
-       fd = 1;
-       const TT = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (148 more removed lines; see GitHub link above)
+     function Ua(pp) {
+       let op = "";
+       return pp && pp.childNodes && pp.childNodes.length && uO(pp.childNodes, (function(pp) {
+         var gp;
+         if (pp && "span" === (null === (gp = pp.tagName) || void 0 === gp ? void 0 : gp.toLowerCase())) try {
+           const gp = wD(pp);
+           op = `${op} ${gp}`.trim(), pp.childNodes && pp.childNodes.length && (op = `${op} ${Ua(pp)}`.trim())
+         } catch (pp) {
+           wO.error("[AutoCapture]", pp)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3911-L3912` → after: `L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3124) · [Before (L3911-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3911-L3912)

```diff
-       }
-       return ud = wT, wT.default = wT, ud
+       })), op
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3915-L3918` → after: `L3127-L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3127-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3127-L3129) · [Before (L3915-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3915-L3918)

```diff
-     function ly() {
-       if (Xd) return kd;
-       Xd = 1;
-       let TT = Uy();
+     function ra(pp) {
+       return pp.replace(/"|\\"/g, '\\"')
+     }
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3920-L3921` → after: `L3131-L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3131-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3131-L3175) · [Before (L3920-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3920-L3921)

```diff
-       function wT(wT, NT) {
-         new TT(NT).stringify(wT)
+     function da(pp) {
+       const op = pp.attr__class;
+       if (op) return Sg(op) ? op : mD(op)
+     }
+     const Va = PO("[Dead Clicks]"),
+       va = () => !0,
+       Sa = pp => {
+         var op;
+         const gp = !!(null === (op = pp.instance.persistence) || void 0 === op ? void 0 : op.get_property(Pp)),
+           Zp = pp.instance.config.capture_dead_clicks;
+         return Xg(Zp) ? Zp : !!Fg(Zp) || gp
+       };
+     var Ra = class {
+       get lazyLoadedDeadClicksAutocapture() {
+         return this._lazyLoadedDeadClicksAutocapture
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3923` → after: `L3177-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3177-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3177-L3252) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3923)

```diff
-       return kd = wT, wT.default = wT, kd
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Va.info("stopping..."))
+       }
+     };
+     const Fa = PO("[SegmentIntegration]");
+ 
+     function Aa(pp, op) {
+       let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const Zp = pp.config.segment;
+       if (!Zp) return op();
+       const {
+         analytics: Tp,
+         filterProperties: zp
+       } = (pp => Rg(pp.register))(Op = Zp) ? {
+         analytics: Op
+       } : Op;
+ ... (60 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3926-L3928` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3256) · [Before (L3926-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3926-L3928)

```diff
-     function by() {
-       if (ld) return Ud;
-       ld = 1;
+     function sa(pp) {
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3930-L3943` → after: `L3258-L3293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3258-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3258-L3293) · [Before (L3930-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3930-L3943)

```diff
-         isClean: TT,
-         my: wT
-       } = Xy(), NT = Dd(), dT = Uy(), yT = ly();
- 
-       function rT(TT, wT) {
-         let NT = new TT.constructor;
-         for (let dT in TT) {
-           if (!Object.prototype.hasOwnProperty.call(TT, dT)) continue;
-           if ("proxyCache" === dT) continue;
-           let yT = TT[dT],
-             xT = typeof yT;
-           "parent" === dT && "object" === xT ? wT && (NT[dT] = wT) : "source" === dT ? NT[dT] = yT : Array.isArray(yT) ? NT[dT] = yT.map((TT => rT(TT, NT))) : ("object" === xT && null !== yT && (yT = rT(yT)), NT[dT] = yT)
-         }
-         return NT
+         organization: op,
+         projectId: gp,
+         prefix: Zp,
+         severityAllowList: Tp = ["error"],
+         sendExceptionsToPostHog: zp = !0
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return Op => {
+         var Dp, ap, Bp, Ip, lp;
+         if ("*" !== Tp && !Tp.includes(Op.level) || !pp.__loaded) return Op;
+         Op.tags || (Op.tags = {});
+         const bp = pp.requestRouter.endpointFor("ui", `/project/${pp.config.token}/person/${pp.get_distinct_id()}`);
+         Op.tags["PostHog Person URL"] = bp, pp.sessionRecordingStarted() && (Op.tags["PostHog Recording URL"] = pp.get_session_replay_url({
+           withTimestamp: !0
+         }));
+         const jp = (null === (Dp = Op.exception) || void 0 === Dp ? void 0 : Dp.values) || [],
+           qp = jp.map((pp => vT(vT({}, pp), {}, {
+ ... (20 more added lines; see GitHub link above)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L3945-L4012` → after: `L3295-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3295-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3295-L3305) · [Before (L3945-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L3945-L4012)

```diff
-       class xT {
-         constructor() {
-           let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[TT] = !1, this[wT] = !0;
-           for (let TT in NT)
-             if ("nodes" === TT) {
-               this.nodes = [];
-               for (let wT of NT[TT]) "function" === typeof wT.clone ? this.append(wT.clone()) : this.append(wT)
-             } else this[TT] = NT[TT]
-         }
-         addToError(TT) {
-           if (TT.postcssNode = this, TT.stack && this.source && /\n\s{4}at /.test(TT.stack)) {
-             let wT = this.source;
-             TT.stack = TT.stack.replace(/\n\s{4}at /, `$&${wT.input.from}:${wT.start.line}:${wT.start.column}$&`)
-           }
-           return TT
- ... (52 more removed lines; see GitHub link above)
+     }
+     var Ja = class {
+         constructor(pp, op, gp, Zp, Tp, zp) {
+           this.name = ya, this.setupOnce = function(Op) {
+             Op(sa(pp, {
+               organization: op,
+               projectId: gp,
+               prefix: Zp,
+               severityAllowList: Tp,
+               sendExceptionsToPostHog: null == zp || zp
+             }))
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4015-L4020` → after: `L3308-L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3308-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3308-L3320) · [Before (L4015-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4015-L4020)

```diff
-         markDirty() {
-           if (this[TT]) {
-             this[TT] = !1;
-             let wT = this;
-             for (; wT = wT.parent;) wT[TT] = !1
-           }
+       },
+       La = class {
+         constructor(pp) {
+           this._onSessionIdChange = (pp, op, gp) => {
+             gp && (gp.noSessionId || gp.activityTimeout || gp.sessionPastMaximumLength || gp.crossTabAdoption) && (wO.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: pp,
+               changeReason: gp
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = pp, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var pp;
+           this._unsubscribeSessionId = null === (pp = this._instance.sessionManager) || void 0 === pp ? void 0 : pp.onSessionId(this._onSessionIdChange)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4022-L4025` → after: `L3322-L3324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3322-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3322-L3324) · [Before (L4022-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4022-L4025)

```diff
-         next() {
-           if (!this.parent) return;
-           let TT = this.parent.index(this);
-           return this.parent.nodes[TT + 1]
+         destroy() {
+           var pp;
+           null === (pp = this._unsubscribeSessionId) || void 0 === pp || pp.call(this), this._unsubscribeSessionId = void 0
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4027-L4033` → after: `L3326-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3326-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3326-L3337) · [Before (L4027-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4027-L4033)

```diff
-         positionBy(TT, wT) {
-           let NT = this.source.start;
-           if (TT.index) NT = this.positionInside(TT.index, wT);
-           else if (TT.word) {
-             let dT = (wT = this.toString()).indexOf(TT.word); - 1 !== dT && (NT = this.positionInside(dT, wT))
-           }
-           return NT
+         doPageView(pp, op) {
+           var gp;
+           const Zp = this._previousPageViewProperties(pp, op);
+           return this._currentPageview = {
+             pathname: null !== (gp = null == No ? void 0 : No.location.pathname) && void 0 !== gp ? gp : "",
+             pageViewId: op,
+             timestamp: pp
+           }, this._instance.scrollManager.resetContext(), Zp
+         }
+         doPageLeave(pp) {
+           var op;
+           return this._previousPageViewProperties(pp, null === (op = this._currentPageview) || void 0 === op ? void 0 : op.pageViewId)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4035-L4039` → after: `L3339-L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3339-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3339-L3340) · [Before (L4035-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4035-L4039)

```diff
-         positionInside(TT, wT) {
-           let NT = wT || this.toString(),
-             dT = this.source.start.column,
-             yT = this.source.start.line;
-           for (let rT = 0; rT < TT; rT++) "\n" === NT[rT] ? (dT = 1, yT += 1) : dT += 1;
+         doEvent() {
+           var pp;
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4041-L4092` → after: `L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3342) · [Before (L4041-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4041-L4092)

```diff
-             column: dT,
-             line: yT
-           }
-         }
-         prev() {
-           if (!this.parent) return;
-           let TT = this.parent.index(this);
-           return this.parent.nodes[TT - 1]
-         }
-         rangeBy(TT) {
-           let wT = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             NT = this.source.end ? {
-               column: this.source.end.column + 1,
- ... (36 more removed lines; see GitHub link above)
+             $pageview_id: null === (pp = this._currentPageview) || void 0 === pp ? void 0 : pp.pageViewId
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4096-L4134` → after: `L3345-L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3345-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3345-L3349) · [Before (L4096-L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4096-L4134)

```diff
-         root() {
-           let TT = this;
-           for (; TT.parent && "document" !== TT.parent.type;) TT = TT.parent;
-           return TT
-         }
-         toJSON(TT, wT) {
-           let NT = {},
-             dT = null == wT;
-           wT = wT || new Map;
-           let yT = 0;
-           for (let rT in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, rT)) continue;
-             if ("parent" === rT || "proxyCache" === rT) continue;
-             let TT = this[rT];
-             if (Array.isArray(TT)) NT[rT] = TT.map((TT => "object" === typeof TT && TT.toJSON ? TT.toJSON(null, wT) : TT));
-             else if ("object" === typeof TT && TT.toJSON) NT[rT] = TT.toJSON(null, wT);
- ... (23 more removed lines; see GitHub link above)
+         _previousPageViewProperties(pp, op) {
+           const gp = this._currentPageview;
+           if (!gp) return {
+             $pageview_id: op
+           };
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4136` → after: `L3351-L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3351-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3351-L3352) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4136)

```diff
-             node: this
+             $pageview_id: op,
+             $prev_pageview_id: gp.pageViewId
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4138-L4160` → after: `L3354-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3354-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3354-L3382) · [Before (L4138-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4138-L4160)

```diff
-           for (let yT in NT) dT[yT] = NT[yT];
-           return TT.warn(wT, dT)
-         }
-         get proxyOf() {
-           return this
-         }
-       }
-       return Ud = xT, xT.default = xT, Ud
-     }
- 
-     function gy() {
-       if (gd) return bd;
-       gd = 1;
-       let TT = by();
-       class wT extends TT {
-         constructor(TT) {
- ... (7 more removed lines; see GitHub link above)
+           const Tp = this._instance.scrollManager.getContext();
+           if (Tp && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: pp,
+               lastScrollY: op,
+               maxScrollY: gp,
+               maxContentHeight: zp,
+               lastContentY: Op,
+               maxContentY: Dp
+             } = Tp;
+             if (!(yg(pp) || yg(op) || yg(gp) || yg(zp) || yg(Op) || yg(Dp))) {
+               pp = Math.ceil(pp), op = Math.ceil(op), gp = Math.ceil(gp), zp = Math.ceil(zp), Op = Math.ceil(Op), Dp = Math.ceil(Dp);
+               const Tp = pp > 1 ? fg(op / pp, 0, 1, wO) : 1,
+                 ap = pp > 1 ? fg(gp / pp, 0, 1, wO) : 1,
+                 Bp = zp > 1 ? fg(Op / zp, 0, 1, wO) : 1,
+                 Ip = zp > 1 ? fg(Dp / zp, 0, 1, wO) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4162-L4183` → after: `L3384-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3384-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3384-L3629) · [Before (L4162-L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4162-L4183)

```diff
-       }
-       return bd = wT, wT.default = wT, bd
-     }
- 
-     function ey() {
-       if (Ld) return ed;
-       Ld = 1;
-       return ed = {
-         nanoid: function() {
-           let TT = "",
-             wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; wT--;) TT += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return TT
-         },
-         customAlphabet: function(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (6 more removed lines; see GitHub link above)
+       };
+     const ka = ["flags", "surveys"],
+       Ma = {
+         [Sp]: {
+           exposure: "hidden"
+         },
+         [yp]: {
+           exposure: "hidden"
+         },
+         [sp]: {
+           exposure: "hidden"
+         },
+         [np]: {
+           exposure: "hidden"
+         },
+         [Lp]: {
+ ... (230 more added lines; see GitHub link above)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4185-L4186` → after: `L3631-L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3631-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3631-L3648) · [Before (L4185-L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4185-L4186)

```diff
-       }, ed
-     }
+       },
+       na = [
+         ["$posthog_sr_group_event_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_url_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_sampling_", {
+           exposure: "hidden"
+         }]
+       ],
+       Xa = pp => {
+         const op = Ma[pp];
+         if (op) return op;
+         for (const [gp, Zp] of na)
+ ... (2 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4189-L4265` → after: `L3651-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3651-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3651-L3654) · [Before (L4189-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4189-L4265)

```diff
-       if (cd) return Ed;
-       cd = 1;
-       let {
-         SourceMapConsumer: TT,
-         SourceMapGenerator: wT
-       } = Rd, {
-         existsSync: NT,
-         readFileSync: dT
-       } = Rd, {
-         dirname: yT,
-         join: rT
-       } = Rd;
-       class xT {
-         constructor(TT, wT) {
-           if (!1 === wT.map) return;
-           this.loadAnnotation(TT), this.inline = this.startWith(this.annotation, "data:");
- ... (61 more removed lines; see GitHub link above)
+       try {
+         return Intl.DateTimeFormat().resolvedOptions().timeZone
+       } catch (Zp) {
+         return
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4269-L4368` → after: `L3657-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3657-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3657-L3661) · [Before (L4269-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4269-L4368)

```diff
- 
-     function Ey() {
-       if (jd) return Kd;
-       jd = 1;
-       let {
-         SourceMapConsumer: TT,
-         SourceMapGenerator: wT
-       } = Rd, {
-         fileURLToPath: NT,
-         pathToFileURL: dT
-       } = Rd, {
-         isAbsolute: yT,
-         resolve: rT
-       } = Rd, {
-         nanoid: xT
-       } = ey(), YT = Rd, GT = Dd(), oT = Ly(), VT = Symbol("fromOffsetCache"), hT = Boolean(TT && wT), mT = Boolean(rT && yT);
- ... (84 more removed lines; see GitHub link above)
+     const Wa = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (Zp) {
+           return !1
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4370-L4391` → after: `L3663-L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3663-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3663-L3669) · [Before (L4370-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4370-L4391)

```diff
-         origin(TT, wT, rT, xT) {
-           if (!this.map) return !1;
-           let YT, GT, oT = this.map.consumer(),
-             VT = oT.originalPositionFor({
-               column: wT,
-               line: TT
-             });
-           if (!VT.source) return !1;
-           "number" === typeof rT && (YT = oT.originalPositionFor({
-             column: xT,
-             line: rT
-           })), GT = yT(VT.source) ? dT(VT.source) : new URL(VT.source, this.map.consumer().sourceRoot || dT(this.map.mapFile));
-           let hT = {
-             column: VT.column,
-             endColumn: YT && YT.column,
-             endLine: YT && YT.line,
- ... (6 more removed lines; see GitHub link above)
+       },
+       ca = (pp, op) => pp >= op && Wa(),
+       Ga = (pp, op, gp, Zp) => {
+         if (0 === pp) {
+           if (Wa()) {
+             const pp = op + 1;
+             return pp === gp && Zp(), pp
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4393-L4426` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3671) · [Before (L4393-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4393-L4426)

```diff
-           let mT = oT.sourceContentFor(VT.source);
-           return mT && (hT.source = mT), hT
-         }
-         toJSON() {
-           let TT = {};
-           for (let wT of ["hasBOM", "css", "file", "id"]) null != this[wT] && (TT[wT] = this[wT]);
-           return this.map && (TT.map = {
-             ...this.map
-           }, TT.map.consumerCache && (TT.map.consumerCache = void 0)), TT
-         }
-         get from() {
-           return this.file || this.id
-         }
-       }
-       return Kd = WT, WT.default = WT, YT && YT.registerInput && YT.registerInput(WT), Kd
-     }
- ... (18 more removed lines; see GitHub link above)
+           return op
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4428` → after: `L3673-L3676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3673-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3673-L3676) · [Before (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4428)

```diff
-         addAnnotation() {
+         return 0
+       },
+       wa = (pp, op) => {
+         try {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4430-L4506` → after: `L3678-L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3678-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3678-L3683) · [Before (L4430-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4430-L4506)

```diff
-           TT = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let wT = "\n";
-           this.css.includes("\r\n") && (wT = "\r\n"), this.css += wT + "/*# sourceMappingURL=" + TT + " */"
-         }
-         applyPrevMaps() {
-           for (let wT of this.previous()) {
-             let dT, yT = this.toUrl(this.path(wT.file)),
-               rT = wT.root || NT(wT.file);
-             !1 === this.mapOpts.sourcesContent ? (dT = new TT(wT.text), dT.sourcesContent && (dT.sourcesContent = null)) : dT = wT.consumer(), this.map.applySourceMap(dT, yT, this.toUrl(this.path(rT)))
-           }
-         }
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let TT;
-               for (let wT = this.root.nodes.length - 1; wT >= 0; wT--) TT = this.root.nodes[wT], "comment" === TT.type && 0 === TT.text.indexOf("# sourceMappingURL=") && this.root.removeChild(wT)
- ... (61 more removed lines; see GitHub link above)
+           return JSON.stringify(pp, ((pp, op) => {
+             var Zp;
+             return wg(op) ? (null !== (Zp = gp) && void 0 !== Zp || (gp = new WeakMap), gp.has(op) || gp.set(op, hO(op)), gp.get(op)) : "bigint" == typeof op ? op.toString() : op
+           }), op)
+         } catch (op) {
+           return rg(pp)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4508-L4563` → after: `L3685-L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3685-L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3685-L3697) · [Before (L4508-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4508-L4563)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((TT => TT.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let TT = this.mapOpts.annotation;
-           return ("undefined" === typeof TT || !0 === TT) && (!this.previous().length || this.previous().some((TT => TT.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((TT => TT.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (40 more removed lines; see GitHub link above)
+       },
+       Pa = pp => {
+         const op = null == gg ? void 0 : gg.createElement("a");
+         return yg(op) ? null : (op.href = pp, op)
+       },
+       Ha = function(pp, op) {
+         const gp = ((pp.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
+         let Zp;
+         for (let Tp = 0; gp.length > Tp; Tp++) {
+           const pp = gp[Tp].split("=");
+           if (pp[0] === op) {
+             Zp = pp;
+             break
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4566-L4577` → after: `L3700-L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3700-L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3700-L3706) · [Before (L4566-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4566-L4577)

```diff
-         sourcePath(TT) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(TT.source.input.from) : this.toUrl(this.path(TT.source.input.from))
-         }
-         toBase64(TT) {
-           return Buffer ? Buffer.from(TT).toString("base64") : window.btoa(unescape(encodeURIComponent(TT)))
-         }
-         toFileUrl(TT) {
-           let wT = this.memoizedFileURLs.get(TT);
-           if (wT) return wT;
-           if (xT) {
-             let wT = xT(TT).toString();
-             return this.memoizedFileURLs.set(TT, wT), wT
+         if (!Sg(Zp) || 2 > Zp.length) return "";
+         {
+           let pp = Zp[1];
+           try {
+             pp = decodeURIComponent(pp)
+           } catch (op) {
+             wO.error("Skipping decoding for malformed query param: " + pp)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4579` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3708) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4579)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+           return pp.replace(/\+/g, " ")
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4581-L4586` → after: `L3710-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3710-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3710-L3722) · [Before (L4581-L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4581-L4586)

```diff
-         toUrl(TT) {
-           let wT = this.memoizedURLs.get(TT);
-           if (wT) return wT;
-           "\\" === rT && (TT = TT.replace(/\\/g, "/"));
-           let NT = encodeURI(TT).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(TT, NT), NT
+       },
+       ua = function(pp, op, gp) {
+         if (!pp || !op || !op.length) return pp;
+         const Zp = pp.split("#"),
+           Tp = Zp[1],
+           zp = (Zp[0] || "").split("?"),
+           Op = zp[1],
+           Dp = zp[0],
+           ap = (Op || "").split("&"),
+           Bp = [];
+         for (let lp = 0; ap.length > lp; lp++) {
+           const pp = ap[lp].split("=");
+           Sg(pp) && (op.includes(pp[0]) ? Bp.push(pp[0] + "=" + gp) : Bp.push(ap[lp]))
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4588-L4589` → after: `L3724-L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3724-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3724-L3734) · [Before (L4588-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4588-L4589)

```diff
-       }
-     }
+         let Ip = Dp;
+         return null != Op && (Ip += "?" + Bp.join("&")), null != Tp && (Ip += "#" + Tp), Ip
+       },
+       Ya = function(pp, op) {
+         const gp = pp.match(new RegExp(op + "=([^&]*)"));
+         return gp ? gp[1] : null
+       },
+       xa = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
+       Qa = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...xa],
+       Ea = "<masked>",
+       ha = ["li_fat_id"];
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4591-L4600` → after: `L3736-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3736-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3736-L3747) · [Before (L4591-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4591-L4600)

```diff
-     function cy() {
-       if (sd) return zd;
-       sd = 1;
-       let TT = by();
-       class wT extends TT {
-         constructor(TT) {
-           super(TT), this.type = "comment"
-         }
-       }
-       return zd = wT, wT.default = wT, zd
+     function ta(pp, op, gp) {
+       if (!gg) return {};
+       const Zp = op ? [...xa, ...gp || []] : [],
+         Tp = ea(ua(gg.URL, Zp, Ea), pp),
+         zp = function() {
+           const pp = {};
+           return uO(ha, (function(op) {
+             const gp = NO(op);
+             pp[op] = gp || null
+           })), pp
+         }();
+       return YO(zp, Tp)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4603-L4795` → after: `L3750-L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3750-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3750-L3756) · [Before (L4603-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4603-L4795)

```diff
-     function Ky() {
-       if (nd) return pd;
-       nd = 1;
-       let TT, wT, NT, dT, {
-           isClean: yT,
-           my: rT
-         } = Xy(),
-         xT = gy(),
-         YT = cy(),
-         GT = by();
- 
-       function oT(TT) {
-         return TT.map((TT => (TT.nodes && (TT.nodes = oT(TT.nodes)), delete TT.source, TT)))
-       }
- 
-       function VT(TT) {
- ... (177 more removed lines; see GitHub link above)
+     function ea(pp, op) {
+       const gp = Qa.concat(op || []),
+         Zp = {};
+       return uO(gp, (function(op) {
+         const gp = Ha(pp, op);
+         Zp[op] = gp || null
+       })), Zp
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4798-L4812` → after: `L3759-L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3759-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3759-L3768) · [Before (L4798-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4798-L4812)

```diff
-     function jy() {
-       if (Jd) return vd;
-       Jd = 1;
-       let TT, wT, NT = Ky();
-       class dT extends NT {
-         constructor(TT) {
-           super({
-             type: "document",
-             ...TT
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new TT(new wT, this, NT).stringify()
-         }
+     function fa(pp) {
+       const op = function(pp) {
+           return pp ? 0 === pp.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === pp.search("https?://(.*)bing.com") ? "bing" : 0 === pp.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === pp.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
+         }(pp),
+         gp = "yahoo" != op ? "q" : "p",
+         Zp = {};
+       if (!Lg(op)) {
+         Zp.$search_engine = op;
+         const pp = gg ? Ha(gg.referrer, gp) : "";
+         pp.length && (Zp.ph_keyword = pp)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4814-L4818` → after: `L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3770) · [Before (L4814-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4814-L4818)

```diff
-       return dT.registerLazyResult = wT => {
-         TT = wT
-       }, dT.registerProcessor = TT => {
-         wT = TT
-       }, vd = dT, dT.default = dT, vd
+       return Zp
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4822-L4827` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3774) · [Before (L4822-L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4822-L4827)

```diff
-       if (Cd) return Od;
-       Cd = 1;
-       let TT = {};
-       return Od = function(wT) {
-         TT[wT] || (TT[wT] = !0, "undefined" !== typeof console && console.warn && console.warn(wT))
-       }
+       return navigator.language || navigator.userLanguage
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4831-L4850` → after: `L3778-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3778-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3778-L3779) · [Before (L4831-L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4831-L4850)

```diff
-       if (Id) return Zd;
-       Id = 1;
-       class TT {
-         constructor(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = TT, wT.node && wT.node.source) {
-             let TT = wT.node.rangeBy(wT);
-             this.line = TT.start.line, this.column = TT.start.column, this.endLine = TT.end.line, this.endColumn = TT.end.column
-           }
-           for (let NT in wT) this[NT] = wT[NT]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
- ... (4 more removed lines; see GitHub link above)
+       const pp = Ka();
+       return "string" == typeof pp ? pp.split("-")[0] : void 0
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4854-L4877` → after: `L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3784) · [Before (L4854-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4854-L4877)

```diff
-       if (Qd) return td;
-       Qd = 1;
-       let TT = qy();
-       class wT {
-         constructor(TT, wT, NT) {
-           this.processor = TT, this.messages = [], this.root = wT, this.opts = NT, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(wT) {
-           let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           NT.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (NT.plugin = this.lastPlugin.postcssPlugin);
-           let dT = new TT(wT, NT);
-           return this.messages.push(dT), dT
-         }
- ... (8 more removed lines; see GitHub link above)
+       return (null == gg ? void 0 : gg.referrer) || pB
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4880-L4893` → after: `L3787-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3787-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3787-L3794) · [Before (L4880-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4880-L4893)

```diff
-     function sy() {
-       if (Ny) return wy;
-       Ny = 1;
-       let TT = Ky();
-       class wT extends TT {
-         constructor(TT) {
-           super(TT), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
+     function gB(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Zp = pp ? [...xa, ...op || []] : [],
+         Tp = gp ? jT(null == Zg ? void 0 : Zg.href) : null == Zg ? void 0 : Zg.href,
+         zp = null == Tp ? void 0 : Tp.substring(0, 1e3);
+       return {
+         r: oB().substring(0, 1e3),
+         u: zp ? ua(zp, Zp, Ea) : void 0
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4898-L4921` → after: `L3798-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3798-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3798-L3817) · [Before (L4898-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4898-L4921)

```diff
-     function ay() {
-       if (yy) return dy;
-       yy = 1;
-       let TT, wT, NT = Ky();
-       class dT extends NT {
-         constructor(TT) {
-           super(TT), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(TT, wT, NT) {
-           let dT = super.normalize(TT);
-           if (wT)
-             if ("prepend" === NT) this.nodes.length > 1 ? wT.raws.before = this.nodes[1].raws.before : delete wT.raws.before;
-             else if (this.first !== wT)
-             for (let yT of dT) yT.raws.before = wT.raws.before;
-           return dT
-         }
- ... (8 more removed lines; see GitHub link above)
+     function ZB(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var gp;
+       const {
+         r: Zp,
+         u: Tp
+       } = pp, zp = op ? jT(Tp) : Tp, Op = {
+         $referrer: Zp,
+         $referring_domain: null == Zp ? void 0 : Zp == pB ? pB : null === (gp = Pa(Zp)) || void 0 === gp ? void 0 : gp.host
+       };
+       if (zp) {
+         Op.$current_url = zp;
+         const pp = Pa(zp);
+         Op.$host = null == pp ? void 0 : pp.host, Op.$pathname = null == pp ? void 0 : pp.pathname;
+         const op = ea(zp);
+         YO(Op, op)
+ ... (4 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4923-L4927` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3819) · [Before (L4923-L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4923-L4927)

```diff
-       return dT.registerLazyResult = wT => {
-         TT = wT
-       }, dT.registerProcessor = TT => {
-         wT = TT
-       }, dy = dT, dT.default = dT, NT.registerRoot(dT), dy
+       return Op
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4931-L4948` → after: `L3823-L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3823-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3823-L3827) · [Before (L4931-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4931-L4948)

```diff
-       if (xy) return ry;
-       xy = 1;
-       let TT = {
-         comma: wT => TT.split(wT, [","], !0),
-         space: wT => TT.split(wT, [" ", "\n", "\t"]),
-         split(TT, wT, NT) {
-           let dT = [],
-             yT = "",
-             rT = !1,
-             xT = 0,
-             YT = !1,
-             GT = "",
-             oT = !1;
-           for (let VT of TT) oT ? oT = !1 : "\\" === VT ? oT = !0 : YT ? VT === GT && (YT = !1) : '"' === VT || "'" === VT ? (YT = !0, GT = VT) : "(" === VT ? xT += 1 : ")" === VT ? xT > 0 && (xT -= 1) : 0 === xT && wT.includes(VT) && (rT = !0), rT ? ("" !== yT && dT.push(yT.trim … [truncated]
-           return (NT || "" !== yT) && dT.push(yT.trim()), dT
-         }
- ... (2 more removed lines; see GitHub link above)
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (Zp) {
+         return
+       }
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4950-L4958` → after: `L3829-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3829-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3829-L3841) · [Before (L4950-L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4950-L4958)

```diff
- 
-     function ny() {
-       if (Gy) return Yy;
-       Gy = 1;
-       let TT = Ky(),
-         wT = py();
-       class NT extends TT {
-         constructor(TT) {
-           super(TT), this.type = "rule", this.nodes || (this.nodes = [])
+     const zB = {
+         flags: Ip,
+         surveys: ao
+       },
+       OB = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       DB = pp => `${pp}_cookie_identity_change_pending`,
+       aB = pp => {
+         let op = "",
+           gp = 0;
+         for (const Zp of pp) {
+           const pp = encodeURIComponent(JSON.stringify(Zp).slice(1, -1)).length;
+           if (gp + pp > 1e3) break;
+           op += Zp, gp += pp
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4960-L4961` → after: `L3843-L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3843-L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3843-L3854) · [Before (L4960-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4960-L4961)

```diff
-         get selectors() {
-           return wT.comma(this.selector)
+         return op
+       },
+       BB = "main",
+       IB = [jp, Dp, ap, rp, lp, Ip, bp, Cp],
+       lB = pp => -1 !== IB.indexOf(pp),
+       bB = [Lp, Mp],
+       jB = pp => -1 !== bB.indexOf(pp),
+       qB = (pp, op) => {
+         try {
+           return JSON.stringify(pp) === JSON.stringify(op)
+         } catch (zp) {
+           return pp === op
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4963-L4966` → after: `L3856-L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3856-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3856-L3889) · [Before (L4963-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4963-L4966)

```diff
-         set selectors(TT) {
-           let wT = this.selector ? this.selector.match(/,\s*/) : null,
-             NT = wT ? wT[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = TT.join(NT)
+       },
+       CB = pp => {
+         if (!pp) return {};
+         const op = JSON.parse(pp);
+         return Fg(op) ? op : {}
+       },
+       iB = (pp, op) => {
+         uO(pp, ((gp, Zp) => {
+           const Tp = Xa(Zp);
+           Tp && "event" !== Tp.exposure || {}.hasOwnProperty.call(op, Zp) || delete pp[Zp]
+         }))
+       };
+     var UB = class {
+       constructor(pp, op) {
+         let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !pp.cookieless_mode;
+ ... (18 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4969-L5117` → after: `L3892-L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3892-L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3892-L3914) · [Before (L4969-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L4969-L5117)

```diff
-       return Yy = NT, NT.default = NT, TT.registerRule(NT), Yy
-     }
- 
-     function vy() {
-       if (Vy) return oy;
-       Vy = 1;
-       let TT = gy(),
-         wT = function() {
-           if (Ty) return Hd;
-           Ty = 1;
-           const TT = "'".charCodeAt(0),
-             wT = '"'.charCodeAt(0),
-             NT = "\\".charCodeAt(0),
-             dT = "/".charCodeAt(0),
-             yT = "\n".charCodeAt(0),
-             rT = " ".charCodeAt(0),
- ... (133 more removed lines; see GitHub link above)
+       markCrossTabFeatureFlagChanges(pp) {
+         Object.entries(pp).forEach((pp => {
+           let [op, gp] = pp;
+           const Zp = this._pendingCrossTabFeatureFlagChanges.get(op);
+           if (!lB(op) || !0 === Zp) return;
+           if (!0 === gp) return void this._setCrossTabFeatureFlagChangesPending(op, !0);
+           const Tp = new Set(Zp || []);
+           gp.forEach((pp => Tp.add(pp))), Tp.size && this._setCrossTabFeatureFlagChangesPending(op, Tp)
+         }))
+       }
+       onCrossTabFeatureFlagChange(pp) {
+         return this._crossTabFeatureFlagHandlers.add(pp), () => this._crossTabFeatureFlagHandlers.delete(pp)
+       }
+       destroy() {
+         this._onStorage && No && (No.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5120-L5152` → after: `L3920-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3920-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3920-L3936) · [Before (L5120-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5120-L5152)

```diff
-         atrule(TT) {
-           let wT, NT, yT, rT = new dT;
-           rT.name = TT[1].slice(1), "" === rT.name && this.unnamedAtrule(rT, TT), this.init(rT, TT[2]);
-           let xT = !1,
-             YT = !1,
-             GT = [],
-             oT = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (wT = (TT = this.tokenizer.nextToken())[0], "(" === wT || "[" === wT ? oT.push("(" === wT ? ")" : "]") : "{" === wT && oT.length > 0 ? oT.push("}") : wT === oT[oT.length - 1] && oT.pop(), 0 === oT.length) {
-               if (";" === wT) {
-                 rT.source.end = this.XM(TT[2]), rT.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === wT) {
-                 YT = !0;
-                 break
- ... (17 more removed lines; see GitHub link above)
+         const zp = op === BB ? gp : bD._parse(this._name);
+         if (zp && this._hasCrossTabFeatureFlagIdentityMismatch(zp)) return !1;
+         const Op = this._mergeCrossTabFeatureFlagProperties(gp, op, Tp);
+         return op === BB && this._splitStorage && !qB(this._partitionProps().main, gp) || this._rememberCrossTabStorageFingerprint(gp, op, !0, Zp), Op
+       }
+       _hasCrossTabFeatureFlagIdentityMismatch(pp) {
+         const op = this.props[Rp],
+           gp = pp[Rp];
+         return !yg(op) && !yg(gp) && op !== gp
+       }
+       _rememberCrossTabStorageFingerprint(pp, op, gp, Zp) {
+         const Tp = this._slotWriteState(op);
+         Tp.storageValue = Zp, op !== BB && (Tp.persisted = gp);
+         try {
+           Tp.fingerprint = this._entryFingerprint(pp, op)
+         } catch (pp) {
+ ... (1 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5154-L5159` → after: `L3938-L3978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3938-L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3938-L3978) · [Before (L5154-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5154-L5159)

```diff
-         checkMissedSemicolon(TT) {
-           let wT = this.colon(TT);
-           if (!1 === wT) return;
-           let NT, dT = 0;
-           for (let yT = wT - 1; yT >= 0 && (NT = TT[yT], "space" === NT[0] || (dT += 1, 2 !== dT)); yT--);
-           throw this.input.error("Missed semicolon", "word" === NT[0] ? NT[3] + 1 : NT[2])
+       }
+       _mergeCrossTabFeatureFlagProperties(pp, op, gp) {
+         let Zp = !1;
+         return IB.forEach((gp => {
+           var Tp;
+           const zp = null === (Tp = Xa(gp)) || void 0 === Tp ? void 0 : Tp.storageGroup;
+           if (op === BB && this._splitStorage && zp || op !== BB && zp !== op) return;
+           const Op = gp in pp,
+             Dp = this._mergePendingCrossTabFeatureFlagChanges(gp, Op ? pp[gp] : void 0),
+             ap = this._pendingCrossTabFeatureFlagChanges.has(gp) ? gp in this.props : Op;
+           ap === gp in this.props && qB(Dp, this.props[gp]) || (ap ? this._setProp(gp, Dp, !1) : this._deleteProp(gp, !1), Zp = !0)
+         })), Zp && gp && this._crossTabFeatureFlagHandlers.forEach((pp => pp())), Zp
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+ ... (25 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5161-L5169` → after: `L3980-L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L3980-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L3980-L3999) · [Before (L5161-L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5161-L5169)

```diff
-         colon(TT) {
-           let wT, NT, dT, yT = 0;
-           for (let [rT, xT] of TT.entries()) {
-             if (wT = xT, NT = wT[0], "(" === NT && (yT += 1), ")" === NT && (yT -= 1), 0 === yT && ":" === NT) {
-               if (dT) {
-                 if ("word" === dT[0] && "progid" === dT[1]) continue;
-                 return rT
-               }
-               this.doubleColon(wT)
+       }
+       _setCrossTabFeatureFlagChangesPending(pp, op) {
+         this._pendingCrossTabFeatureFlagChanges.set(pp, op);
+         const gp = Xa(pp);
+         (null == gp ? void 0 : gp.volatile) || (this._slotWriteState((this._splitStorage ? null == gp ? void 0 : gp.storageGroup : void 0) || BB).fingerprint = void 0, this._markGroupDirty(pp))
+       }
+       _markAllCrossTabFeatureFlagChangesPending() {
+         IB.forEach((pp => this._pendingCrossTabFeatureFlagChanges.set(pp, !0)))
+       }
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const pp = bD._get(this._name),
+             op = CB(pp);
+           this._slotWriteState(BB).storageValue = pp, IB.forEach((pp => {
+             var gp;
+             const Zp = this._splitStorage ? null === (gp = Xa(pp)) || void 0 === gp ? void 0 : gp.storageGroup : void 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5171` → after: `L4001-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4001-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4001-L4053) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5171)

```diff
-             dT = wT
+             const zp = Zp && !Lg(Tp) ? CB(Tp) : op;
+             pp in this.props ? this._markPendingCrossTabFeatureFlagChanges(pp, zp[pp], this.props[pp]) : pp in zp && this._setCrossTabFeatureFlagChangesPending(pp, !0)
+           }))
+         } catch (Zp) {}
+       }
+       _mergePendingCrossTabFeatureFlagChanges(pp, op) {
+         const gp = this._pendingCrossTabFeatureFlagChanges.get(pp);
+         if (!gp) return op;
+         if (!0 === gp) return this.props[pp];
+         if ("$active_feature_flags" === pp) {
+           const Zp = new Set(Sg(op) ? op : []),
+             Tp = new Set(Sg(this.props[pp]) ? this.props[pp] : []);
+           return gp.forEach((pp => Tp.has(pp) ? Zp.add(pp) : Zp.delete(pp))), Array.from(Zp)
+         }
+         const Zp = Fg(op) ? vT({}, op) : {},
+           Tp = Fg(this.props[pp]) ? this.props[pp] : {};
+ ... (37 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5175-L5196` → after: `L4093-L4202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4093-L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4093-L4202) · [Before (L5175-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5175-L5196)

```diff
-         comment(TT) {
-           let wT = new NT;
-           this.init(wT, TT[2]), wT.source.end = this.XM(TT[3] || TT[2]), wT.source.end.offset++;
-           let dT = TT[1].slice(2, -2);
-           if (/^\s*$/.test(dT)) wT.text = "", wT.raws.left = dT, wT.raws.right = "";
-           else {
-             let TT = dT.match(/^(\s*)([^]*\S)(\s*)$/);
-             wT.text = TT[2], wT.raws.left = TT[1], wT.raws.right = TT[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = wT(this.input)
-         }
-         decl(wT, NT) {
-           let dT = new TT;
-           this.init(dT, wT[0][2]);
- ... (6 more removed lines; see GitHub link above)
+         if ((ID._get(this._name) || void 0) !== op) return !1;
+         this._lastSeenCookiePropertiesFingerprint = Zp, this._lastSeenMainCookieValue = op;
+         const zp = vD(this._name, op),
+           Op = [...qD, ...zp.properties],
+           bp = {};
+         if (Object.keys(Tp).forEach((pp => {
+             const op = Tp[pp];
+             (yg(op) || Lg(op) || "" === op || "$user_state" === pp && "anonymous" !== op && "identified" !== op) && (bp[pp] = !0, delete Tp[pp])
+           })), Ag(Tp)) return !1;
+         const Up = "distinct_id" in Tp || "anonymous" === Tp.$user_state || "identified" === Tp.$user_state,
+           dp = this.props,
+           Vp = dp[Rp],
+           vp = dp[vo],
+           Sp = YO({}, dp);
+         [...qD, ...pp.cookie_persisted_properties || []].forEach((pp => {
+           if (-1 !== Op.indexOf(pp) && !(pp in Tp) && !bp[pp] && (Up || "distinct_id" !== pp && "$user_state" !== pp)) {
+ ... (94 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5198-L5229` → after: `L4204-L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4204-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4204-L4210) · [Before (L5198-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5198-L5229)

```diff
-             }(wT)), dT.source.end.offset++;
-             "word" !== wT[0][0];) 1 === wT.length && this.unknownWord(wT), dT.raws.before += wT.shift()[1];
-           for (dT.source.start = this.XM(wT[0][2]), dT.prop = ""; wT.length;) {
-             let TT = wT[0][0];
-             if (":" === TT || "space" === TT || "comment" === TT) break;
-             dT.prop += wT.shift()[1]
-           }
-           for (dT.raws.between = ""; wT.length;) {
-             if (yT = wT.shift(), ":" === yT[0]) {
-               dT.raws.between += yT[1];
-               break
-             }
-             "word" === yT[0] && /\w/.test(yT[1]) && this.unknownWord([yT]), dT.raws.between += yT[1]
-           }
-           "_" !== dT.prop[0] && "*" !== dT.prop[0] || (dT.raws.before += dT.prop[0], dT.prop = dT.prop.slice(1));
-           let xT, YT = [];
- ... (16 more removed lines; see GitHub link above)
+               return ap
+             },
+             _remove(pp, op) {
+               try {
+                 null == No || No.localStorage.removeItem(pp), ID._remove(pp, op), ID._remove(CD(pp), op)
+               } catch (pp) {
+                 bD._error(pp)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5243-L5257` → after: `L4214-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4214-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4214-L4233) · [Before (L5243-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5243-L5257)

```diff
-         }
-         emptyRule(TT) {
-           let wT = new rT;
-           this.init(wT, TT[2]), wT.selector = "", wT.raws.between = "", this.current = wT
-         }
-         end(TT) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.XM(TT … [truncated]
-         }
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.XM(this.tokenizer.positio … [truncated]
-         }
-         freeSemicolon(TT) {
-           if (this.spaces += TT[1], this.current.nodes) {
-             let TT = this.current.nodes[this.current.nodes.length - 1];
-             TT && "rule" === TT.type && !TT.raws.ownSemicolon && (TT.raws.ownSemicolon = this.spaces, this.spaces = "")
+         }(pp.cookie_persisted_properties || [], pp.cookieWinsOnConflict, (() => !!this._disabled));
+         let gp, Zp = !1,
+           Tp = !1;
+         const zp = pp.persistence.toLowerCase();
+         return "localstorage" === zp && bD._is_supported() ? (gp = bD, Tp = !0) : "localstorage+cookie" === zp && op._is_supported() ? (gp = op, Tp = !0, Zp = !0) : "sessionstorage" === zp && yD._is_supported() ? gp = yD : "memory" === zp ? gp = FD : "cookie" === zp && ID._is_sup … [truncated]
+       }
+       _groupEntryName(pp) {
+         return `${this._name}__${pp}`
+       }
+       _resolveSplitStorage(pp) {
+         return this._splitStorageEligible && !!pp.split_storage
+       }
+       properties() {
+         const pp = {};
+         return uO(this.props, ((op, gp) => {
+           const Zp = Xa(gp);
+ ... (4 more added lines; see GitHub link above)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5259-L5265` → after: `L4235-L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4235-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4235-L4274) · [Before (L5259-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5259-L5265)

```diff
-         }
-         XM(TT) {
-           let wT = this.input.fromOffset(TT);
-           return {
-             column: wT.col,
-             line: wT.line,
-             offset: TT
+         })), pp
+       }
+       load() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled && !pp) return;
+         const op = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
+           gp = op ? bD._parse(this._name) : null;
+         let Zp = {};
+         if (op) try {
+           Zp = UD(ID._parse(this._name)), uO(Zp, ((pp, op) => {
+             (yg(pp) || Lg(pp) || "" === pp) && delete Zp[op]
+           }))
+         } catch (pp) {}
+         const Tp = this.NZp._parse(this._name);
+         if (Tp && (this.props = YO({}, Tp)), this._splitStorage && this._loadGroupEntries(), op && Tp) {
+           var zp, Op;
+ ... (24 more added lines; see GitHub link above)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5268-L5298` → after: `L4277-L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4277-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4277-L4284) · [Before (L5268-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5268-L5298)

```diff
-         init(TT, wT) {
-           this.current.push(TT), TT.source = {
-             input: this.input,
-             start: this.XM(wT)
-           }, TT.raws.before = this.spaces, this.spaces = "", "comment" !== TT.type && (this.semicolon = !1)
-         }
-         other(TT) {
-           let wT = !1,
-             NT = null,
-             dT = !1,
-             yT = null,
-             rT = [],
-             xT = TT[1].startsWith("--"),
-             YT = [],
-             GT = TT;
-           for (; GT;) {
- ... (15 more removed lines; see GitHub link above)
+         yD._get(DB(this._name)) && (this._cookieIdentityChangePending = !0)
+       }
+       _loadGroupEntries() {
+         for (const pp of ka) {
+           const op = bD._parse(this._groupEntryName(pp));
+           if (op && !Ag(op)) {
+             const gp = this._slotWriteState(pp);
+             gp.persisted = !0, this._mainCarriesGroupKey(pp) || (gp.fingerprint = this._entryFingerprint(op, pp)), this._groupEntryIsStale(pp, op) || YO(this.props, op)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5306-L5328` → after: `L4287-L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4287-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4287-L4311) · [Before (L5306-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5306-L5328)

```diff
-         parse() {
-           let TT;
-           for (; !this.tokenizer.endOfFile();) switch (TT = this.tokenizer.nextToken(), TT[0]) {
-             case "space":
-               this.spaces += TT[1];
-               break;
-             case ";":
-               this.freeSemicolon(TT);
-               break;
-             case "}":
-               this.end(TT);
-               break;
-             case "comment":
-               this.comment(TT);
-               break;
-             case "at-word":
- ... (7 more removed lines; see GitHub link above)
+       }
+       _mainCarriesGroupKey(pp) {
+         return Object.keys(this.props).some((op => {
+           var gp;
+           return (null === (gp = Xa(op)) || void 0 === gp ? void 0 : gp.storageGroup) === pp
+         }))
+       }
+       _groupEntryIsStale(pp, op) {
+         const gp = zB[pp];
+         if (!gp) return !1;
+         const Zp = op[gp],
+           Tp = this.props[gp];
+         return Mg(Zp) && Mg(Tp) && Tp > Zp
+       }
+       refreshKey(pp) {
+         var op;
+ ... (9 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5330` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4313) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5330)

```diff
-           this.endFile()
+           this._deleteProp(pp, !1)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5332-L5343` → after: `L4315-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4315-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4315-L4355) · [Before (L5332-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5332-L5343)

```diff
-         precheckMissedSemicolon() {}
-         raw(TT, wT, NT, dT) {
-           let yT, rT, YT, GT, oT = NT.length,
-             VT = "",
-             hT = !0;
-           for (let mT = 0; mT < oT; mT += 1) yT = NT[mT], rT = yT[0], "space" !== rT || mT !== oT - 1 || dT ? "comment" === rT ? (GT = NT[mT - 1] ? NT[mT - 1][0] : "empty", YT = NT[mT + 1] ? NT[mT + 1][0] : "empty", xT[GT] || xT[YT] || "," === VT.slice(-1) ? hT = !1 : VT += yT[1] … [truncated]
-           if (!hT) {
-             let dT = NT.reduce(((TT, wT) => TT + wT[1]), "");
-             TT.raws[wT] = {
-               raw: dT,
-               value: VT
-             }
+       }
+       save() {
+         if (this._disabled) return;
+         const pp = this._saveDebounceMs();
+         pp > 0 ? yg(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), pp)) : this._writeNow()
+       }
+       flush() {
+         yg(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
+       }
+       _writeNow() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !pp) return;
+         pp || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || bB.forEach((pp => this.refreshKey(pp))));
+         const op = !pp && !this._storageMigrationInProgress;
+ ... (25 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5345` → after: `L4357-L4361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4357-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4357-L4361) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5345)

```diff
-           TT[wT] = VT
+           const gp = this._writeEntry(bD, this._groupEntryName(Tp), pp, Tp);
+           "failed" !== gp && IB.forEach((pp => {
+             const op = Xa(pp);
+             (null == op ? void 0 : op.storageGroup) !== Tp || "written" !== gp && op.volatile || this._pendingCrossTabFeatureFlagChanges.delete(pp)
+           }))
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5347-L5402` → after: `L4363-L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4363-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4363-L4376) · [Before (L5347-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5347-L5402)

```diff
-         rule(TT) {
-           TT.pop();
-           let wT = new rT;
-           this.init(wT, TT[0][2]), wT.raws.between = this.spacesAndCommentsFromEnd(TT), this.raw(wT, "selector", TT), this.current = wT
-         }
-         spacesAndCommentsFromEnd(TT) {
-           let wT, NT = "";
-           for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT || "comment" === wT);) NT = TT.pop()[1] + NT;
-           return NT
-         }
-         spacesAndCommentsFromStart(TT) {
-           let wT, NT = "";
-           for (; TT.length && (wT = TT[0][0], "space" === wT || "comment" === wT);) NT += TT.shift()[1];
-           return NT
-         }
-         spacesFromEnd(TT) {
- ... (40 more removed lines; see GitHub link above)
+       }
+       _partitionProps() {
+         const pp = {},
+           op = {
+             flags: {},
+             surveys: {}
+           };
+         return uO(this.props, ((gp, Zp) => {
+           var Tp;
+           const zp = null === (Tp = Xa(Zp)) || void 0 === Tp ? void 0 : Tp.storageGroup;
+           zp ? op[zp][Zp] = gp : pp[Zp] = gp
+         })), {
+           main: pp,
+           groups: op
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5405-L5416` → after: `L4379-L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4379-L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4379-L4390) · [Before (L5405-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5405-L5416)

```diff
-     }
- 
-     function Jy() {
-       if (my) return hy;
-       my = 1;
-       let TT = Ky(),
-         wT = vy(),
-         NT = Ey();
- 
-       function dT(TT, dT) {
-         let yT = new NT(TT, dT),
-           rT = new wT(yT);
+       _entryFingerprint(pp, op) {
+         if (op === BB) return JSON.stringify(pp) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const gp = {};
+         return uO(pp, ((pp, op) => {
+           var Zp;
+           gp[op] = (null === (Zp = Xa(op)) || void 0 === Zp ? void 0 : Zp.volatile) ? "__volatile__" : pp
+         })), JSON.stringify(gp)
+       }
+       _writeEntry(pp, op, gp, Zp) {
+         const Tp = this._slotWriteState(Zp);
+         if (Zp !== BB && !Tp.pM && !yg(Tp.fingerprint)) return "skipped";
+         let zp;
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5418` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4392) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5418)

```diff
-           rT.parse()
+           if (zp = this._entryFingerprint(gp, Zp), zp === Tp.fingerprint) return Tp.pM = !1, "skipped"
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5420` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4394) · [Before (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5420)

```diff
-           throw xT
+           zp = void 0
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5422` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4396) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5422)

```diff
-         return rT.root
+         return pp._set(op, gp, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Tp.pM = !1, Zp !== BB && (Tp.persisted = !0), yg(zp) || (Tp.fingerprint = zp), this._splitStorageEligible && (Tp.storageValue = bD._get(op)), "written") : (this._config.d … [truncated]
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5424-L5467` → after: `L4398-L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4398-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4398-L4404) · [Before (L5424-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5424-L5467)

```diff
-       return hy = dT, dT.default = dT, TT.registerParse(dT), hy
-     }
- 
-     function Oy() {
-       if (By) return Wy;
-       By = 1;
-       let {
-         isClean: TT,
-         my: wT
-       } = Xy(), NT = iy(), dT = ly(), yT = Ky(), rT = jy(), xT = (Py(), zy()), YT = Jy(), GT = ay();
-       const oT = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       remove() {
+         let {
+           keepGroupEntries: pp = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), yg(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.NZp._remove(this._name, !1), this.NZp._remove(this._name, !0), !pp && this._ownsSplitStorage)
+           for (const op of ka) bD._remove(this._groupEntryName(op));
+         pp ? delete this._slotState[BB] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5469-L5473` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4406-L4407) · [Before (L5469-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5469-L5473)

```diff
- 
-       function WT(TT) {
-         let wT = !1,
-           NT = oT[TT.type];
-         return "decl" === TT.type ? wT = TT.prop.toLowerCase() : "atrule" === TT.type && (wT = TT.name.toLowerCase()), wT && TT.append ? [NT, NT + "-" + wT, 0, NT + "Exit", NT + "Exit-" + wT] : wT ? [NT, NT + "-" + wT, NT + "Exit", NT + "Exit-" + wT] : TT.append ? [NT, 0, NT + "E … [truncated]
+       clear() {
+         this.remove(), this.props = {}
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5475-L5484` → after: `L4409-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4409-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4409-L4415) · [Before (L5475-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5475-L5484)

```diff
- 
-       function BT(TT) {
-         let wT;
-         return wT = "document" === TT.type ? ["Document", 0, "DocumentExit"] : "root" === TT.type ? ["Root", 0, "RootExit"] : WT(TT), {
-           eventIndex: 0,
-           events: wT,
-           iterator: 0,
-           node: TT,
-           visitorIndex: 0,
-           visitors: []
+       register_once(pp, op, gp) {
+         if (Fg(pp)) {
+           this.syncCookieProperties(), yg(op) && (op = "None"), this._expire_days = yg(gp) ? this._default_expiry : gp;
+           let Zp = !1;
+           if (uO(pp, ((pp, gp) => {
+               this.props.hasOwnProperty(gp) && this.props[gp] !== op || (this._setProp(gp, pp), Zp = !0)
+             })), Zp) return this.save(), !0
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5487-L5721` → after: `L4419-L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4419-L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4419-L4425) · [Before (L5487-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5487-L5721)

```diff
- 
-       function FT(wT) {
-         return wT[TT] = !1, wT.nodes && wT.nodes.forEach((TT => FT(TT))), wT
-       }
-       let RT = {};
-       class ST {
-         constructor(TT, NT, dT) {
-           let rT;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof NT || null === NT || "root" !== NT.type && "document" !== NT.type)
-             if (NT instanceof ST || NT instanceof xT) rT = FT(NT.root), NT.map && ("undefined" === typeof dT.map && (dT.map = {}), dT.map.inline || (dT.map.inline = !1), dT.map.prev = NT.map);
-             else {
-               let TT = YT;
-               dT.syntax && (TT = dT.syntax.parse), dT.parser && (TT = dT.parser), TT.parse && (TT = TT.parse);
-               try {
-                 rT = TT(NT, dT)
-               } catch (GT) {
- ... (219 more removed lines; see GitHub link above)
+       register(pp, op) {
+         if (Fg(pp)) {
+           this.syncCookieProperties(), this._expire_days = yg(op) ? this._default_expiry : op;
+           let gp = !1;
+           if (uO(pp, ((op, Zp) => {
+               pp.hasOwnProperty(Zp) && (this.props[Zp] !== op || Fg(op) || Sg(op)) && (this._setProp(Zp, op), gp = !0)
+             })), gp) return this.save(), !0
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5724-L5834` → after: `L4429-L4483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4429-L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4429-L4483) · [Before (L5724-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5724-L5834)

```diff
-       return ST.registerPostcss = TT => {
-         RT = TT
-       }, Wy = ST, ST.default = ST, GT.registerLazyResult(ST), rT.registerLazyResult(ST), Wy
-     }
- 
-     function Cy() {
-       if (Ay) return Sy;
-       Ay = 1;
-       let TT = function() {
-           if (Ry) return Fy;
-           Ry = 1;
-           let TT = iy(),
-             wT = ly(),
-             NT = (Py(), Jy());
-           const dT = zy();
-           class yT {
- ... (95 more removed lines; see GitHub link above)
+       unregister(pp) {
+         this.syncCookieProperties();
+         const op = "string" == typeof pp ? [pp] : pp;
+         let gp = !1;
+         for (const Zp of op) Zp in this.props && (this._deleteProp(Zp), gp = !0);
+         gp && this.save()
+       }
+       update_campaign_params() {
+         const pp = null == gg ? void 0 : gg.URL;
+         if (pp === this._campaign_params_url) return;
+         const op = ta(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           gp = !Ag(EO(op));
+         return gp && this.register(op), this._campaign_params_url = pp, gp ? op : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (39 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5969-L5980` → after: `L4487-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4487-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4487-L4490) · [Before (L5969-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5969-L5980)

```diff
-       contains(TT) {
-         if (!(TT instanceof dr)) return !1;
-         if (TT.ownerDocument !== this.ownerDocument) return !1;
-         if (TT === this) return !0;
-         for (; TT.parentNode;) {
-           if (TT.parentNode === this) return !0;
-           TT = TT.parentNode
-         }
-         return !1
-       }
-       appendChild(TT) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       safe_merge(pp) {
+         return uO(this.props, (function(op, gp) {
+           gp in pp || (pp[gp] = op)
+         })), pp
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5982-L5983` → after: `L4492-L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4492-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4492-L4520) · [Before (L5982-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5982-L5983)

```diff
-       insertBefore(TT, wT) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       update_config(pp, op, gp) {
+         const Zp = pp.persistence !== op.persistence,
+           Tp = !((pp, op) => {
+             if (pp.length !== op.length) return !1;
+             const gp = [...pp].sort(),
+               Zp = [...op].sort();
+             return gp.every(((pp, op) => pp === Zp[op]))
+           })(pp.cookie_persisted_properties || [], op.cookie_persisted_properties || []),
+           zp = Zp || Tp,
+           Op = pp.cookieWinsOnConflict !== op.cookieWinsOnConflict,
+           Dp = pp.disable_persistence || !!gp,
+           ap = !!this._disabled && !Dp;
+         Dp || this._syncCookieProperties(op, ap), this._config = pp, !Dp && (Zp || Tp || Op) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(vT(vT({}, pp), {}, {
+           cookie_persisted_properties: op.cookie_persisted_properties
+         }), ap));
+         const Bp = zp || Op ? this._buildStorage(pp) : this.NZp;
+ ... (13 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5985-L5986` → after: `L4522-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4522-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4522-L4530) · [Before (L5985-L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5985-L5986)

```diff
-       removeChild(TT) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       _truncateExistingPersonInfoForCookie() {
+         const pp = this.props[yo];
+         if (!this._storesIdentityInCookie || !Fg(pp) || "string" != typeof pp.r) return;
+         const op = aB(pp.r),
+           gp = "string" == typeof pp.u ? aB(pp.u) : pp.u;
+         op === pp.r && gp === pp.u || this._setProp(yo, vT(vT({}, pp), {}, {
+           r: op,
+           u: gp
+         }))
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5988-L5989` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4532-L4533) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       set_disabled(pp) {
+         this._disabled = pp, this._disabled ? this.remove() : this.save()
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5991-L5995` → after: `L4535-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4535-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4535-L4538) · [Before (L5991-L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5991-L5995)

```diff
-     }
-     class yr extends dr {
-       constructor() {
-         for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
-         super(wT), Yd(this, "nodeType", 9), Yd(this, "nodeName", "#document"), Yd(this, "compatMode", "CSS1Compat"), Yd(this, "RRNodeType", Iy.Document), Yd(this, "textContent", null), this.ownerDocument = this
+       set_cross_subdomain(pp) {
+         pp !== this._cross_subdomain && (this._cross_subdomain = pp, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5997-L5998` → after: `L4540-L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4540-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4540-L4543) · [Before (L5997-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((TT => TT.RRNodeType === Iy.Element && "HTML" === TT.tagName)) || null
+       set_secure(pp) {
+         pp !== this._secure && (this._secure = pp, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6000-L6002` → after: `L4545-L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4545-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4545-L4547) · [Before (L6000-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6000-L6002)

```diff
-       get body() {
-         var TT;
-         return (null == (TT = this.documentElement) ? void 0 : TT.childNodes.find((TT => TT.RRNodeType === Iy.Element && "BODY" === TT.tagName))) || null
+       set_event_timer(pp, op) {
+         const gp = this.props.__timers || {};
+         gp[pp] = op, this._setProp(np, gp), this.save()
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6004-L6006` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4549-L4552) · [Before (L6004-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6004-L6006)

```diff
-       get head() {
-         var TT;
-         return (null == (TT = this.documentElement) ? void 0 : TT.childNodes.find((TT => TT.RRNodeType === Iy.Element && "HEAD" === TT.tagName))) || null
+       remove_event_timer(pp) {
+         const op = this.props.__timers || {},
+           gp = op[pp];
+         return yg(gp) || (delete op[pp], this._setProp(np, op), this.save()), gp
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6008-L6009` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4554-L4555) · [Before (L6008-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       get_property(pp) {
+         return this.props[pp]
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6011-L6012` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4557-L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4557-L4558) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       set_property(pp, op) {
+         this._setProp(pp, op), this.save()
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6014-L6018` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4560-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4560-L4564) · [Before (L6014-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6014-L6018)

```diff
-       appendChild(TT) {
-         const wT = TT.RRNodeType;
-         if ((wT === Iy.Element || wT === Iy.DocumentType) && this.childNodes.some((TT => TT.RRNodeType === wT))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${wT===Iy.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const NT = Wr(this, TT);
-         return NT.parentElement = null, NT
+       _setProp(pp, op) {
+         let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var Zp;
+         const Tp = this.props[pp];
+         this.props[pp] = op, gp && ("distinct_id" !== pp && "$user_state" !== pp || Tp === op || (this._localIdentityChangePending = !0), jB(pp) && !qB(Tp, op) && this._metaIdentifierChangePending.add(pp), this._markPendingCrossTabFeatureFlagChanges(pp, Tp, op), (null === (Zp = X … [truncated]
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6020-L6024` → after: `L4566-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4566-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4566-L4568) · [Before (L6020-L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6020-L6024)

```diff
-       insertBefore(TT, wT) {
-         const NT = TT.RRNodeType;
-         if ((NT === Iy.Element || NT === Iy.DocumentType) && this.childNodes.some((TT => TT.RRNodeType === NT))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${NT===Iy.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const dT = Br(this, TT, wT);
-         return dT.parentElement = null, dT
+       _deleteProp(pp) {
+         let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[pp], op && (lB(pp) && this._setCrossTabFeatureFlagChangesPending(pp, !0), jB(pp) && this._metaIdentifierChangePending.add(pp), this._markGroupDirty(pp))
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6026-L6027` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4570-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4570-L4573) · [Before (L6026-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6026-L6027)

```diff
-       removeChild(TT) {
-         return Fr(this, TT)
+       _markGroupDirty(pp) {
+         var op;
+         const gp = null === (op = Xa(pp)) || void 0 === op ? void 0 : op.storageGroup;
+         gp && (this._slotWriteState(gp).pM = !0)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6029-L6030` → after: `L4575-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4575-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4575-L4576) · [Before (L6029-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       _slotWriteState(pp) {
+         return this._slotState[pp] || (this._slotState[pp] = {})
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6032-L6037` → after: `L4578-L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4578-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4578-L4605) · [Before (L6032-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6032-L6037)

```diff
-       close() {}
-       write(TT) {
-         let wT;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === TT ? wT = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === TT && (wT = "-//W3C//DTD HTML 4.0 Transitional//EN"), wT) {
-           const TT = this.createDocumentType("html", wT, "");
-           this.open(), this.appendChild(TT)
+     };
+     const rB = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       dB = "events",
+       VB = "cancelEvents",
+       vB = "popover",
+       SB = "api",
+       RB = "widget",
+       FB = "survey shown",
+       AB = "survey dismissed",
+       yB = "survey sent",
+       sB = "$survey_id",
+       JB = "$survey_iteration",
+       LB = "$survey_last_seen_date",
+ ... (12 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6078` → after: `L4609-L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4609-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4609-L4613) · [Before (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6078)

```diff
-     class xr extends dr {
+     const XB = "product tour shown",
+       mB = "$product_tour_last_seen_date",
+       WB = "$product_tour_type",
+       cB = PO("[RateLimiter]");
+     var GB = class {
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6080-L6095` → after: `L4615-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4615-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4615-L4626) · [Before (L6080-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6080-L6095)

```diff
-         super(), Yd(this, "nodeType", 1), Yd(this, "RRNodeType", Iy.Element), Yd(this, "tagName"), Yd(this, "attributes", {}), Yd(this, "shadowRoot", null), Yd(this, "scrollLeft"), Yd(this, "scrollTop"), this.tagName = TT.toUpperCase(), this.nodeName = TT.toUpperCase()
-       }
-       get textContent() {
-         let TT = "";
-         return this.childNodes.forEach((wT => TT += wT.textContent)), TT
-       }
-       set textContent(TT) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(TT))
-       }
-       get classList() {
-         return new mr(this.attributes.class, (TT => {
-           this.attributes.class = TT
-         }))
-       }
-       get id() {
-         return this.attributes.id || ""
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = pp => {
+           const op = pp.text;
+           if (op && op.length) try {
+             (JSON.parse(op).quota_limited || []).forEach((pp => {
+               cB.info(`${pp||"events"} is quota limited.`), this.serverLimits[pp] = (new Date).getTime() + 6e4
+             }))
+           } catch (pp) {
+             return void cB.warn(`could not rate limit - continuing. Error: "${null==pp?void 0:pp.message}"`, {
+               text: op
+             })
+           }
+         }, this.instance = pp, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6097-L6098` → after: `L4628-L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4628-L4630) · [Before (L6097-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       get captureEventsPerSecond() {
+         var pp;
+         return (null === (pp = this.instance.config.rate_limiting) || void 0 === pp ? void 0 : pp.events_per_second) || 10
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6100-L6121` → after: `L4632-L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4632-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4632-L4634) · [Before (L6100-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6100-L6121)

```diff
-       get style() {
-         const TT = this.attributes.style ? function(TT) {
-             const wT = {},
-               NT = /:(.+)/;
-             return TT.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(TT) {
-               if (TT) {
-                 const dT = TT.split(NT);
-                 dT.length > 1 && (wT[Tr(dT[0].trim())] = dT[1].trim())
-               }
-             })), wT
-           }(this.attributes.style) : {},
-           wT = /\B([A-Z])/g;
-         return TT.setProperty = (NT, dT, yT) => {
-           if (wT.test(NT)) return;
-           const rT = Tr(NT);
-           dT ? TT[rT] = dT : delete TT[rT], "important" === yT && (TT[rT] += " !important"), this.attributes.style = ty(TT)
- ... (6 more removed lines; see GitHub link above)
+       get captureEventsBurstLimit() {
+         var pp;
+         return Math.max((null === (pp = this.instance.config.rate_limiting) || void 0 === pp ? void 0 : pp.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6123-L6124` → after: `L4636-L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4636-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4636-L4655) · [Before (L6123-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6123-L6124)

```diff
-       getAttribute(TT) {
-         return void 0 === this.attributes[TT] ? null : this.attributes[TT]
+       clientRateLimitContext() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var op, gp, Zp;
+         const {
+           captureEventsBurstLimit: Tp,
+           captureEventsPerSecond: zp
+         } = this, Op = (new Date).getTime(), Dp = null !== (op = null === (gp = this.instance.persistence) || void 0 === gp ? void 0 : gp.get_property("$capture_rate_limit")) && void 0 !== op ? op : {
+           tokens: Tp,
+           last: Op
+         };
+         Dp.tokens += (Op - Dp.last) / 1e3 * zp, Dp.last = Op, Dp.tokens > Tp && (Dp.tokens = Tp);
+         const ap = 1 > Dp.tokens;
+         if (ap || pp || (Dp.tokens = Math.max(0, Dp.tokens - 1)), ap && !pp) {
+           const pp = (Mg(Dp.dropped) ? Dp.dropped : 0) + 1;
+           Dp.dropped = pp, !this.lastEventRateLimited && this._captureWarning(pp) && (Dp.dropped = 0)
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6126-L6127` → after: `L4657-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4657-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4657-L4659) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6126-L6127)

```diff
-       setAttribute(TT, wT) {
-         this.attributes[TT] = wT
+       _isPropertyAllowed(pp) {
+         const op = this.instance.config.property_denylist;
+         return !Sg(op) || !op.includes(pp)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6129-L6130` → after: `L4661-L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4661-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4661-L4663) · [Before (L6129-L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6129-L6130)

```diff
-       setAttributeNS(TT, wT, NT) {
-         this.setAttribute(wT, NT)
+       _triggeringPage() {
+         var pp;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Zg ? void 0 : Zg.pathname)) return `${null!==(pp=Zg.origin)&&void 0!==pp?pp:""}${Zg.pathname}`
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6132-L6133` → after: `L4665-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4665-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4665-L4675) · [Before (L6132-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6132-L6133)

```diff
-       removeAttribute(TT) {
-         delete this.attributes[TT]
+       _captureWarning(pp) {
+         var op, gp;
+         const {
+           captureEventsBurstLimit: Zp,
+           captureEventsPerSecond: Tp
+         } = this, zp = this._triggeringPage(), Op = this._isPropertyAllowed("$session_id") ? null === (op = (gp = this.instance).get_session_id) || void 0 === op ? void 0 : op.call(gp) : void 0, Dp = [`${pp} event(s) dropped since the last warning`, zp ? `triggered on ${zp}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${Dp}. Config is set to ${Tp} events per second and ${Zp} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6135-L6136` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4677-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4677-L4679) · [Before (L6135-L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6135-L6136)

```diff
-       appendChild(TT) {
-         return Wr(this, TT)
+       isServerRateLimited(pp) {
+         const op = this.serverLimits[pp || "events"] || !1;
+         return !1 !== op && (new Date).getTime() < op
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6138-L6139` → after: `L4681-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4681-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4681-L4685) · [Before (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6138-L6139)

```diff
-       insertBefore(TT, wT) {
-         return Br(this, TT, wT)
+     };
+     const wB = PO("[RemoteConfig]");
+     var PB = class {
+       constructor(pp) {
+         this._instance = pp
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6141-L6142` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4687-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4687-L4689) · [Before (L6141-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6141-L6142)

```diff
-       removeChild(TT) {
-         return Fr(this, TT)
+       get remoteConfig() {
+         var pp;
+         return null === (pp = Ig._POSTHOG_REMOTE_CONFIG) || void 0 === pp || null === (pp = pp[this._instance.config.token]) || void 0 === pp ? void 0 : pp.config
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6144-L6146` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4691-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4691-L4693) · [Before (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6144-L6146)

```diff
-       attachShadow(TT) {
-         const wT = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = wT, wT
+       _loadRemoteConfigJs(pp) {
+         var op, gp, Zp;
+         (null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.loadExternalDependency) ? null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, "remote-config", (() = … [truncated]
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6148-L6149` → after: `L4695-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4695-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4695-L4700) · [Before (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6148-L6149)

```diff
-       dispatchEvent(TT) {
-         return !0
+       _loadRemoteConfigJSON(pp) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: pp
+         })
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6151-L6154` → after: `L4702-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4702-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4702-L4714) · [Before (L6151-L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6151-L6154)

```diff
-       toString() {
-         let TT = "";
-         for (const wT in this.attributes) TT += `${wT}="${this.attributes[wT]}" `;
-         return `${this.tagName} ${TT}`
+       load() {
+         try {
+           if (this.remoteConfig) return wB.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void wB.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((pp => {
+             if (!pp) return wB.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((pp => {
+               this._onRemoteConfig(pp.json, pp)
+             }));
+             this._onRemoteConfig(pp)
+           }))
+         } catch (Zp) {
+           wB.error("Error loading remote config", Zp), this._onRemoteConfig()
+         }
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6156-L6248` → after: `L4716-L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4716-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4716-L4732) · [Before (L6156-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6156-L6248)

```diff
-     }
-     class Yr extends xr {
-       constructor() {
-         super(...arguments), Yd(this, "currentTime"), Yd(this, "volume"), Yd(this, "paused"), Yd(this, "muted"), Yd(this, "playbackRate"), Yd(this, "loop")
-       }
-       attachShadow(TT) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
-       }
-       play() {
-         this.paused = !1
-       }
-       pause() {
-         this.paused = !0
-       }
-     }
-     class Gr extends xr {
- ... (77 more removed lines; see GitHub link above)
+       _onRemoteConfig(pp, op) {
+         !pp && op && (0 === op.statusCode ? op.error || wB.warn("Failed to fetch remote config from PostHog.") : wB.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(pp ? {
+             ok: !0,
+             config: pp
+           } : {
+             ok: !1
+           })
+         } catch (pp) {
+           wB.error("Error applying remote config", pp)
+         }
+         if (!1 !== (null == pp ? void 0 : pp.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var gp;
+           null === (gp = this._instance.featureFlags) || void 0 === gp || gp.ensureFlagsLoaded()
+         } catch (pp) {
+ ... (1 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6252-L6272` → after: `L4735-L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4735-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4735-L4747) · [Before (L6252-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6252-L6272)

```diff
-     }
- 
-     function Wr(TT, wT) {
-       return wT.parentNode && wT.parentNode.removeChild(wT), TT.lastChild ? (TT.lastChild.nextSibling = wT, wT.previousSibling = TT.lastChild) : (TT.firstChild = wT, wT.previousSibling = null), TT.lastChild = wT, wT.nextSibling = null, wT.parentNode = TT, wT.parentElement = TT, w … [truncated]
-     }
- 
-     function Br(TT, wT, NT) {
-       if (!NT) return Wr(TT, wT);
-       if (NT.parentNode !== TT) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
-       return wT === NT || (wT.parentNode && wT.parentNode.removeChild(wT), wT.previousSibling = NT.previousSibling, NT.previousSibling = wT, wT.nextSibling = NT, wT.previousSibling ? wT.previousSibling.nextSibling = wT : TT.firstChild = wT, wT.parentElement = TT, wT.parentNode =  … [truncated]
-     }
- 
-     function Fr(TT, wT) {
-       if (wT.parentNode !== TT) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
-       return wT.previousSibling ? wT.previousSibling.nextSibling = wT.nextSibling : TT.firstChild = wT.nextSibling, wT.nextSibling ? wT.nextSibling.previousSibling = wT.previousSibling : TT.lastChild = wT.previousSibling, wT.previousSibling = null, wT.nextSibling = null, wT.paren … [truncated]
-     }
- ... (5 more removed lines; see GitHub link above)
+     };
+     var HB = Uint8Array,
+       uB = Uint16Array,
+       YB = Uint32Array,
+       xB = new HB([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       QB = new HB([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       EB = new HB([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       hB = function(pp, op) {
+         for (var gp = new uB(31), Zp = 0; 31 > Zp; ++Zp) gp[Zp] = op += 1 << pp[Zp - 1];
+         var Tp = new YB(gp[30]);
+         for (Zp = 1; 30 > Zp; ++Zp)
+           for (var zp = gp[Zp]; gp[Zp + 1] > zp; ++zp) Tp[zp] = zp - gp[Zp] << 5 | Zp;
+         return [gp, Tp]
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6274-L6310` → after: `L4749-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4749-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4749-L4926) · [Before (L6274-L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6274-L6310)

```diff
-       Ar = {
-         altglyph: "altGlyph",
-         altglyphdef: "altGlyphDef",
-         altglyphitem: "altGlyphItem",
-         animatecolor: "animateColor",
-         animatemotion: "animateMotion",
-         animatetransform: "animateTransform",
-         clippath: "clipPath",
-         feblend: "feBlend",
-         fecolormatrix: "feColorMatrix",
-         fecomponenttransfer: "feComponentTransfer",
-         fecomposite: "feComposite",
-         feconvolvematrix: "feConvolveMatrix",
-         fediffuselighting: "feDiffuseLighting",
-         fedisplacementmap: "feDisplacementMap",
-         fedistantlight: "feDistantLight",
- ... (21 more removed lines; see GitHub link above)
+       tB = hB(xB, 2),
+       eB = tB[1];
+     tB[0][28] = 258, eB[258] = 28;
+     for (var fB = hB(QB, 0)[1], KB = new uB(32768), NB = 0; 32768 > NB; ++NB) {
+       var pI = (43690 & NB) >>> 1 | (21845 & NB) << 1;
+       KB[NB] = ((65280 & (pI = (61680 & (pI = (52428 & pI) >>> 2 | (13107 & pI) << 2)) >>> 4 | (3855 & pI) << 4)) >>> 8 | (255 & pI) << 8) >>> 1
+     }
+     var oI = function(pp, op, gp) {
+         for (var Zp = pp.length, Tp = 0, zp = new uB(op); Zp > Tp; ++Tp) ++zp[pp[Tp] - 1];
+         var Op, Dp = new uB(op);
+         for (Tp = 0; op > Tp; ++Tp) Dp[Tp] = Dp[Tp - 1] + zp[Tp - 1] << 1;
+         if (gp) {
+           Op = new uB(1 << op);
+           var ap = 15 - op;
+           for (Tp = 0; Zp > Tp; ++Tp)
+             if (pp[Tp])
+ ... (162 more added lines; see GitHub link above)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6312-L6316` → after: `L4928-L4942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4928-L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4928-L4942) · [Before (L6312-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6312-L6316)

```diff
-     let Dr = null;
- 
-     function Mr(TT, wT, NT) {
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wT.mirror || wT.ownerDocument.mirror;
-       TT = function(TT, wT, NT, dT) {
+     const dI = !!zg || !!Tg,
+       VI = new WeakMap,
+       vI = "text/plain";
+     let SI = 0,
+       RI = !1;
+     const FI = (pp, op) => {
+         const [gp, Zp] = pp.split("#"), [Tp, zp] = gp.split("?");
+         if (!zp) return pp;
+         const Op = zp.split("&").filter((pp => pp.split("=")[0] !== op)).join("&");
+         return `${Tp}${Op?`?${Op}`:""}${Zp?`#${Zp}`:""}`
+       },
+       AI = function(pp, op) {
+         let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var Zp;
+         const [Tp, zp] = pp.split("?"), Op = vT({}, op), Dp = null !== (Zp = null == zp ? void 0 : zp.split("&").map((pp => {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6318-L6340` → after: `L4944-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4944-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4944-L4972) · [Before (L6318-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6318-L6340)

```diff
-           NT.afterAppend && !Dr && (Dr = new WeakSet, setTimeout((() => {
-             Dr = null
-           }), 0));
-           if (!kr(TT, wT)) {
-             const rT = fr(wT, NT.mirror, dT);
-             null == (yT = TT.parentNode) || yT.replaceChild(rT, TT), TT = rT
-           }
-           switch (wT.RRNodeType) {
-             case Iy.Document:
-               if (!Xr(TT, wT, NT.mirror, dT)) {
-                 const yT = dT.getMeta(wT);
-                 yT && (NT.mirror.removeNodeFromMap(TT), TT.close(), TT.open(), NT.mirror.add(TT, yT), null == Dr || Dr.add(TT))
-               }
-               break;
-             case Iy.Element: {
-               const yT = TT,
- ... (7 more removed lines; see GitHub link above)
+           const [Zp, Tp] = pp.split("="), zp = gp && null !== (op = Op[Zp]) && void 0 !== op ? op : Tp;
+           return delete Op[Zp], `${Zp}=${zp}`
+         }))) && void 0 !== Zp ? Zp : [], ap = function(pp) {
+           let op, gp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
+           const Tp = [];
+           return uO(pp, (function(pp, Zp) {
+             yg(pp) || yg(Zp) || "undefined" === Zp || (op = encodeURIComponent((pp => pp instanceof File)(pp) ? pp.name : pp.toString()), gp = encodeURIComponent(Zp), Tp[Tp.length] = gp + "=" + op)
+           })), Tp.join(Zp)
+         }(Op);
+         return ap && Dp.push(ap), Dp.length > 0 ? `${Tp}?${Dp.join("&")}` : Tp
+       },
+       yI = pp => {
+         if (pp._encodedBody) return pp._encodedBody;
+         const {
+           data: op,
+           compression: gp
+ ... (13 more added lines; see GitHub link above)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6342-L6364` → after: `L4974-L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4974-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4974-L5026) · [Before (L6342-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6342-L6364)

```diff
-               }
-               rT.shadowRoot && (yT.shadowRoot || yT.attachShadow({
-                   mode: "open"
-                 }), ur(yT.shadowRoot, rT.shadowRoot, NT, dT)),
-                 function(TT, wT, NT) {
-                   const dT = TT.attributes,
-                     yT = wT.attributes;
-                   for (const xT in yT) {
-                     const dT = yT[xT],
-                       YT = NT.getMeta(wT);
-                     if ((null == YT ? void 0 : YT.isSVG) && Sr[xT]) TT.setAttributeNS(Sr[xT], xT, dT);
-                     else if ("CANVAS" === wT.tagName && "rr_dataURL" === xT) {
-                       const wT = document.createElement("img");
-                       wT.src = dT, wT.onload = () => {
-                         const NT = TT.getContext("2d");
-                         NT && NT.drawImage(wT, 0, 0, wT.width, wT.height)
- ... (7 more removed lines; see GitHub link above)
+               }(),
+               Zp = pp.length;
+             gp.p(pp);
+             var Tp, zp, Op, Dp, ap = (Dp = 10 + ((Tp = op).filename && Tp.filename.length + 1 || 0), function(pp, op, gp, Zp, Tp, zp) {
+                 var Op = pp.length,
+                   Dp = new HB(Zp + Op + 5 * (1 + Math.floor(Op / 7e3)) + 8),
+                   ap = Dp.subarray(Zp, Dp.length - 8),
+                   Bp = 0;
+                 if (!op || 8 > Op)
+                   for (var Ip = 0; Op >= Ip; Ip += 65535) {
+                     var lp = Ip + 65535;
+                     Op > lp ? Bp = qI(ap, Bp, pp.subarray(Ip, lp)) : (ap[Ip] = zp, Bp = qI(ap, Bp, pp.subarray(Ip, Op)))
+                   } else {
+                     for (var bp = iI[op - 1], jp = bp >>> 13, qp = 8191 & bp, Cp = (1 << gp) - 1, ip = new uB(32768), Up = new uB(Cp + 1), rp = Math.ceil(gp / 3), dp = 2 * rp, Vp = function(op) {
+                         return (pp[op] ^ pp[op + 1] << rp ^ pp[op + 2] << dp) & Cp
+                       }, vp = new YB(25e3), Sp = new uB(288), Rp = new uB(32), Fp = 0, Ap = 0, yp = (Ip = 0, 0), sp = 0, Jp = 0; Op > Ip; ++Ip) {
+ ... (37 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6368-L6374` → after: `L5031-L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5031-L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5031-L5052) · [Before (L6368-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6368-L6374)

```diff
-                   for (const {
-                       name: xT
-                     }
-                     of Array.from(dT)) xT in yT || TT.removeAttribute(xT);
-                   wT.scrollLeft && (TT.scrollLeft = wT.scrollLeft), wT.scrollTop && (TT.scrollTop = wT.scrollTop)
-                 }(yT, rT, dT);
-               break
+                 return DI(Dp, 0, Zp + OI(Bp) + 8)
+               }(zp = pp, null == (Op = op).level ? 6 : Op.level, null == Op.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(zp.length)))) : 12 + Op.mem, Dp, 0, !0)),
+               Bp = ap.length;
+             return function(pp, op) {
+               var gp = op.filename;
+               if (pp[0] = 31, pp[1] = 139, pp[2] = 8, pp[8] = 2 > op.level ? 4 : 9 == op.level ? 2 : 0, pp[9] = 3, 0 != op.mtime && rI(pp, 4, Math.floor(new Date(op.mtime || Date.now()) / 1e3)), gp) {
+                 pp[3] = 8;
+                 for (var Zp = 0; gp.length >= Zp; ++Zp) pp[Zp + 10] = gp.charCodeAt(Zp)
+               }
+             }(ap, op), rI(ap, Bp - 8, gp.d()), rI(ap, Bp - 4, Zp), ap
+           }(function(pp) {
+             var op = pp.length;
+             if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(pp);
+             for (var gp = new HB(pp.length + (pp.length >>> 1)), Zp = 0, Tp = function(pp) {
+                 gp[Zp++] = pp
+               }, zp = 0; op > zp; ++zp) {
+ ... (6 more added lines; see GitHub link above)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6377-L6379` → after: `L5063-L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5063-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5063-L5114) · [Before (L6377-L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6377-L6379)

```diff
-           return TT
-         }(TT, wT, NT, dT), ur(TT, wT, NT, dT),
-         function(TT, wT, NT) {
+         }
+         if (gp === rB.Base64) {
+           const pp = function(pp) {
+               return pp ? btoa(encodeURIComponent(pp).replace(/%([0-9A-F]{2})/g, ((pp, op) => String.fromCharCode(parseInt(op, 16))))) : pp
+             }(wa(op)),
+             gp = (pp => "data=" + encodeURIComponent("string" == typeof pp ? pp : wa(pp)))(pp);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: gp,
+             estimatedSize: new Blob([gp]).size
+           }
+         }
+         const Zp = wa(op);
+         return {
+           contentType: "application/json",
+           body: Zp,
+ ... (36 more added lines; see GitHub link above)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6381-L6432` → after: `L5116-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5116-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5116-L5135) · [Before (L6381-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6381-L6432)

```diff
-           switch (wT.RRNodeType) {
-             case Iy.Document: {
-               const TT = wT.scrollData;
-               TT && NT.applyScroll(TT, !0);
-               break
-             }
-             case Iy.Element: {
-               const dT = TT,
-                 rT = wT;
-               switch (rT.scrollData && NT.applyScroll(rT.scrollData, !0), rT.inputData && NT.applyInput(rT.inputData), rT.tagName) {
-                 case "AUDIO":
-                 case "VIDEO": {
-                   const wT = TT,
-                     NT = rT;
-                   void 0 !== NT.paused && (NT.paused ? wT.pause() : wT.play()), void 0 !== NT.muted && (wT.muted = NT.muted), void 0 !== NT.volume && (wT.volume = NT.volume), void 0 !== NT.currentTime && (wT.currentTime = NT.currentTime), void 0 !== NT.playbackRate && (wT.playbac … [truncated]
-                   break
- ... (36 more removed lines; see GitHub link above)
+           return wO.error(zp), void(null === (op = pp.callback) || void 0 === op || op.call(pp, {
+             statusCode: 0,
+             error: zp
+           }))
+         }
+       },
+       LI = function() {
+         var pp = Eg((function*(pp) {
+           const op = yield function(pp) {
+             return sz.apply(this, arguments)
+           }(wa(pp.data), zp.DEBUG, {
+             rethrow: !0
+           });
+           if (!op) return pp;
+           const gp = yield op.arrayBuffer();
+           return vT(vT({}, pp), {}, {
+ ... (4 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6434-L6459` → after: `L5137-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5137-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5137-L5145) · [Before (L6434-L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6434-L6459)

```diff
-             case Iy.Text:
-             case Iy.Comment:
-             case Iy.CDATA:
-               TT.textContent !== wT.data && (TT.textContent = wT.data)
-           }(null == Dr ? void 0 : Dr.has(TT)) && (Dr.delete(TT), null == (dT = NT.afterAppend) || dT.call(NT, TT, NT.mirror.getId(TT)))
-         }(TT, wT, NT)
-     }
- 
-     function ur(TT, wT, NT, dT) {
-       const yT = Array.from(TT.childNodes),
-         rT = wT.childNodes;
-       if (0 === yT.length && 0 === rT.length) return;
-       let xT, YT, GT = 0,
-         oT = yT.length - 1,
-         VT = 0,
-         hT = rT.length - 1,
- ... (10 more removed lines; see GitHub link above)
+           })
+         }));
+         return function(op) {
+           return pp.apply(this, arguments)
+         }
+       }(),
+       kI = /Failed to fetch|NetworkError|Load failed/i,
+       MI = pp => "TypeError" === (null == pp ? void 0 : pp.name) && kI.test((null == pp ? void 0 : pp.message) || ""),
+       nI = pp => {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6461` → after: `L5147-L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5147-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5147-L5161) · [Before (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6461)

```diff
-           TT.insertBefore(mT, WT.nextSibling)
+           const op = function(pp) {
+             let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+             if ("string" != typeof pp || !pp) return;
+             const gp = pp.trim(),
+               Zp = /^\d+\s*,/.test(gp) ? gp.slice(0, gp.indexOf(",")).trim() : gp;
+             if (/^\d+$/.test(Zp)) {
+               const pp = 1e3 * Math.min(Number(Zp), 300);
+               return pp > 0 ? pp : void 0
+             }
+             if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Zp)) return;
+             const Tp = /^\w{3} \w{3} /.test(Zp) ? Zp + " GMT" : Zp,
+               zp = Date.parse(Tp) - op;
+             return Number.isFinite(zp) && zp > 0 ? Math.min(zp, aT) : void 0
+           }(pp());
+           return yg(op) ? void 0 : Math.min(op, 3e4)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6463` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5163) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6463)

```diff
-           console.warn(AT)
+           return
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6465-L6466` → after: `L5165-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5165-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5165-L5238) · [Before (L6465-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6465-L6466)

```diff
-         mT = yT[++GT], FT = rT[--hT]
-       } else if (Xr(WT, BT, NT.mirror, dT)) {
+       },
+       XI = pp => {
+         const op = JI(pp);
+         if (!op) return;
+         const gp = new zg;
+         VI.set(gp, !0);
+         const {
+           url: Zp,
+           encodedBody: Tp
+         } = op;
+         gp.open(pp.method || "GET", Zp, !0);
+         const {
+           contentType: zp,
+           body: Op
+         } = null != Tp ? Tp : {};
+         uO(pp.headers, (function(pp, op) {
+ ... (58 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6468` → after: `L5240-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5240-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5240-L5263) · [Before (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6468)

```diff
-           TT.insertBefore(WT, mT)
+           const op = vT({
+               method: (null == pp ? void 0 : pp.method) || "GET",
+               headers: Dp,
+               referrerPolicy: "strict-origin",
+               body: zp,
+               signal: null == ap ? void 0 : ap.signal
+             }, pp.fetchOptions),
+             Zp = null != Op ? Op : yg(zp) ? 0 : void 0;
+           op.keepalive = "POST" === op.method && !pp._keepaliveDisabled && !1 !== op.keepalive && op.body === zp && !yg(Zp) && Zp >= 0 && 52428.8 > SI + Zp, op.keepalive && (bp = Zp, SI += bp), Tg(gp, op).then((op => op.text().then((gp => {
+             var Zp;
+             if (Ip) return;
+             const Tp = {
+               statusCode: op.status,
+               text: gp
+             };
+             if (200 === op.status) try {
+ ... (8 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6470` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5265) · [Before (L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6470)

```diff
-           console.warn(AT)
+           jp(), lp(pp)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6472-L6478` → after: `L5267-L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5267-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5267-L5294) · [Before (L6472-L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6472-L6478)

```diff
-         WT = yT[--oT], BT = rT[++VT]
-       } else {
-         if (!xT) {
-           xT = {};
-           for (let TT = GT; TT <= oT; TT++) {
-             const wT = yT[TT];
-             wT && NT.mirror.hasNode(wT) && (xT[NT.mirror.getId(wT)] = TT)
+       },
+       WI = pp => {
+         try {
+           var op;
+           const {
+             url: gp,
+             encodedBody: Zp
+           } = sI(pp), {
+             contentType: Tp,
+             body: zp,
+             estimatedSize: Op
+           } = null != Zp ? Zp : {};
+           if (!zp) return;
+           const Dp = zp instanceof Blob ? zp : new Blob([zp], {
+             type: Tp
+           });
+ ... (12 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6481-L6487` → after: `L5302-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5302-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5302-L5337) · [Before (L6481-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6481-L6487)

```diff
-         YT = xT[dT.getId(BT)];
-         const wT = yT[YT];
-         if (void 0 !== YT && wT && Xr(wT, BT, NT.mirror, dT)) {
-           try {
-             TT.insertBefore(wT, mT)
-           } catch (AT) {
-             console.warn(AT)
+       },
+       cI = (pp, op, gp, Zp) => {
+         const Tp = "query" === Zp ? "POST" === op ? "sent_at" : "_" : void 0;
+         return AI(gp === rB.GZipJS ? FI(pp, "compression") : pp, vT(vT({}, Tp ? {
+           [Tp]: Date.now().toString()
+         } : {}), gp === rB.GZipJS ? {} : {
+           compression: gp
+         }))
+       },
+       GI = (() => {
+         const pp = [];
+         return Tg && pp.push({
+           transport: "fetch",
+           method: mI
+         }), zg && pp.push({
+           transport: "XHR",
+ ... (20 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6489-L6492` → after: `L5339-L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5339-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5339-L5367) · [Before (L6489-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6489-L6492)

```diff
-           yT[YT] = void 0
-         } else {
-           const wT = fr(BT, NT.mirror, dT);
-           "#document" === TT.nodeName && mT && (wT.nodeType === wT.DOCUMENT_TYPE_NODE && mT.nodeType === mT.DOCUMENT_TYPE_NODE || wT.nodeType === wT.ELEMENT_NODE && mT.nodeType === mT.ELEMENT_NODE) && (TT.removeChild(mT), NT.mirror.removeNodeFromMap(mT), mT = yT[++GT]);
+         });
+         zp.timeout = zp.timeout || 6e4;
+         const Op = null !== (gp = zp.transport) && void 0 !== gp ? gp : "fetch";
+         "sendBeacon" === Op && yg(zp.compression) && zp.data && (zp.compression = rB.Base64), "POST" === zp.method && zp.data && ("capture-body" === zp.timestampMode ? zp.data = (pp => {
+           var op, gp;
+           const Zp = (Sg(pp) ? pp : [pp]).map((pp => vT(vT({}, pp), pp.timestamp instanceof Date && !isNaN(pp.timestamp.getTime()) ? {
+               timestamp: pp.timestamp.toISOString()
+             } : {}))),
+             Tp = Zp[0];
+           return {
+             api_key: null !== (op = null == Tp || null === (gp = Tp.properties) || void 0 === gp ? void 0 : gp.token) && void 0 !== op ? op : null == Tp ? void 0 : Tp.token,
+             batch: Zp,
+             sent_at: (new Date).toISOString()
+           }
+         })(zp.data) : "body" === zp.timestampMode && (zp.data = function(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
+ ... (13 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6494` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5369) · [Before (L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6494)

```diff
-             TT.insertBefore(wT, mT || null)
+             ap(pp)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6496` → after: `L5371-L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5371-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5371-L5375) · [Before (L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6496)

```diff
-             console.warn(AT)
+             var op;
+             MI(pp) ? wO.warn(pp) : wO.error(pp), null === (op = zp.callback) || void 0 === op || op.call(zp, {
+               statusCode: 0,
+               error: pp
+             })
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6501-L6510` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5429-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5429-L5433) · [Before (L6501-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6501-L6510)

```diff
-       if (GT > oT) {
-         const wT = rT[hT + 1];
-         let yT = null;
-         for (wT && (yT = NT.mirror.YH(dT.getId(wT))); VT <= hT; ++VT) {
-           const wT = fr(rT[VT], NT.mirror, dT);
-           try {
-             TT.insertBefore(wT, yT)
-           } catch (AT) {
-             console.warn(AT)
-           }
+       _sendRequestSafely(pp, op) {
+         try {
+           this._sendRequest(pp, op)
+         } catch (pp) {
+           wO.error(pp)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6512-L6513` → after: `L5435-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5435-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5435-L5452) · [Before (L6512-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6512-L6513)

```diff
-       } else if (VT > hT)
-         for (; GT <= oT; GT++) {
+       }
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
+       }
+       _formatQueue() {
+         const pp = {},
+           op = {};
+         uO(this._queue, (gp => {
+           var Zp;
+           const Tp = gp,
+             zp = ((Tp ? Tp.batchKey : null) || Tp.url) + (Tp.batchGroup ? `:${Tp.batchGroup}` : "");
+           yg(pp[zp]) && (pp[zp] = vT(vT({}, Tp), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), op[zp] = []), null === (Zp = pp[zp].data) || void 0 === Zp || Zp.push(Tp.data), Tp.callback && op[zp].push(Tp.callback)
+ ... (2 more added lines; see GitHub link above)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6515-L6519` → after: `L5454-L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5454-L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5454-L5456) · [Before (L6515-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6515-L6519)

```diff
-           if (wT && wT.parentNode === TT) try {
-             TT.removeChild(wT), NT.mirror.removeNodeFromMap(wT)
-           } catch (AT) {
-             console.warn(AT)
-           }
+           Zp.length && (pp[gp].callback = pp => {
+             for (const op of Zp) op(pp)
+           })
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6521-L6572` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5458) · [Before (L6521-L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6521-L6572)

```diff
-       let RT = TT.firstChild,
-         ST = wT.firstChild;
-       for (; null !== RT && null !== ST;) Mr(RT, ST, NT, dT), RT = RT.nextSibling, ST = ST.nextSibling
-     }
- 
-     function fr(TT, wT, NT) {
-       const dT = NT.getId(TT),
-         yT = NT.getMeta(TT);
-       let rT = null;
-       if (dT > -1 && (rT = wT.YH(dT)), null !== rT && kr(rT, TT)) return rT;
-       switch (TT.RRNodeType) {
-         case Iy.Document:
-           rT = new Document;
-           break;
-         case Iy.DocumentType:
-           rT = document.implementation.createDocumentType(TT.name, TT.publicId, TT.systemId);
- ... (36 more removed lines; see GitHub link above)
+         return this._queue = [], pp
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6574-L6578` → after: `L5460-L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5460-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5460-L5662) · [Before (L6574-L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6574-L6578)

```diff
-       get unserializedId() {
-         return this._unserializedId--
-       }
-       createDocument(TT, wT, NT) {
-         return new Ur
+     };
+     const uI = ["retriesPerformedSoFar"];
+     var YI = class {
+         constructor(pp) {
+           this._instance = pp, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!yg(No) && "onLine" in No.navigator) {
+             if (this._areWeOnline = No.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, fO(No, "online", this._onlineListener), fO(No, "offline", this._offlineListener)
+           }
+         }
+ ... (187 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6580-L6582` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5664-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5664-L5704) · [Before (L6580-L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6580-L6582)

```diff
-       createDocumentType(TT, wT, NT) {
-         const dT = new lr(TT, wT, NT);
-         return dT.ownerDocument = this, dT
+       constructor(pp, op, gp) {
+         var Zp;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new hI, this._sessionHasBeenIdleTooLong = (pp, op) => !(!ng(pp) || ! … [truncated]
+         if ("always" === pp.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = pp.config, this._persistence = pp.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = op || zD, this._w … [truncated]
+         const Tp = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * fg(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, tI.createLogger("session_idle_timeout_seconds"), 1800), pp.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Tp + "_window_id", this._primary_window_exists_storage_key = "ph_" + Tp + "_primary_window_exists", this._canUseSessionStorage()) {
+           const pp = yD._parse(this._window_id_storage_key),
+             op = yD._parse(this._primary_window_exists_storage_key);
+           pp && !op ? this._windowId = pp : yD._remove(this._window_id_storage_key), yD._set(this._primary_window_exists_storage_key, !0)
+         }(null === (Zp = this._config.bootstrap) || void 0 === Zp ? void 0 : Zp.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6584-L6607` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5706-L5709) · [Before (L6584-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6584-L6607)

```diff
-       createElement(TT) {
-         const wT = TT.toUpperCase();
-         let NT;
-         switch (wT) {
-           case "AUDIO":
-           case "VIDEO":
-             NT = new gr(wT);
-             break;
-           case "IFRAME":
-             NT = new ir(wT, this.mirror);
-             break;
-           case "CANVAS":
-             NT = new Lr(wT);
-             break;
-           case "STYLE":
-             NT = new Er(wT);
- ... (8 more removed lines; see GitHub link above)
+       _useCrossTabRefreshHardening() {
+         var pp;
+         const op = null === (pp = this._config) || void 0 === pp ? void 0 : pp.persistence_save_debounce_ms;
+         return ng(op) && op > 0
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6609-L6611` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5711-L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5711-L5712) · [Before (L6609-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6609-L6611)

```diff
-       createComment(TT) {
-         const wT = new Kr(TT);
-         return wT.ownerDocument = this, wT
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Np) : (this._persistence.flush(), this._persistence.load())
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6613-L6615` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5714-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5714-L5721) · [Before (L6613-L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6613-L6615)

```diff
-       createCDATASection(TT) {
-         const wT = new jr(TT);
-         return wT.ownerDocument = this, wT
+       _flushPendingActivityTimestamp() {
+         var pp;
+         if (Lg(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, op, gp] = this._getSessionId();
+         op === this._sessionId && gp === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [Np]: [this._sessionActivityTimestamp, null !== (pp = this._sessionId) && void 0 !== pp ? pp : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6617-L6619` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5723-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5723-L5725) · [Before (L6617-L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6617-L6619)

```diff
-       createTextNode(TT) {
-         const wT = new cr(TT);
-         return wT.ownerDocument = this, wT
+       _freshestActivityTimestamp() {
+         const [pp] = this._getSessionId(), op = ng(pp) ? pp : 0, gp = ng(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(op, gp)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6621-L6622` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5727-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5727-L5728) · [Before (L6621-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6621-L6622)

```diff
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
+       _isSessionIdleAfterCrossTabRefresh(pp) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(pp, this._freshestActivityTimestamp())
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6624-L6625` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5730-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5730-L5732) · [Before (L6624-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6624-L6625)

```diff
-       open() {
-         super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
+       _getSessionId() {
+         const pp = this._persistence.props[Np];
+         return Sg(pp) && 2 === pp.length && pp.push(pp[0]), pp || [0, null, 0]
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6627-L6631` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5734-L5735) · [Before (L6627-L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6627-L6631)

```diff
-     }
-     const lr = rr;
-     class br extends xr {
-       constructor() {
-         super(...arguments), Yd(this, "inputData", null), Yd(this, "scrollData", null)
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6633-L6638` → after: `L5737-L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5737-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5737-L5756) · [Before (L6633-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6633-L6638)

```diff
-     }
-     class gr extends Yr {}
-     class er extends Gr {}
-     class Lr extends br {
-       constructor() {
-         super(...arguments), Yd(this, "rr_dataURL", null), Yd(this, "canvasMutations", [])
+       setBootstrapSessionId(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const gp = function(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const gp = (pp => {
+               const op = pp.replace(/-/g, "");
+               if (32 !== op.length) throw new Error("Not a valid UUID");
+               if ("7" !== op[12]) throw new Error("Not a UUIDv7");
+               return parseInt(op.substring(0, 12), 16)
+             })(pp);
+             return gp > op + 6e4 ? void tI.error("Bootstrap sessionID cannot be in the future") : gp
+           } catch (pp) {
+             return void tI.error("Invalid sessionID in bootstrap", pp)
+           }
+         }(pp);
+ ... (4 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6640-L6641` → after: `L5758-L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5758-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5758-L5768) · [Before (L6640-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       destroy() {
+         this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && No && (No.removeEventListener(ho, this._beforeUnloadListener, {
+           capture: !1
+         }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
+       }
+       _listenToReloadWindow() {
+         this._beforeUnloadListener = () => {
+           this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && yD._remove(this._primary_window_exists_storage_key)
+         }, fO(No, ho, this._beforeUnloadListener, {
+           capture: !1
+         })
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6643-L6646` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5770-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5770-L5839) · [Before (L6643-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6643-L6646)

```diff
-     }
-     class Er extends br {
-       constructor() {
-         super(...arguments), Yd(this, "rules", [])
+       checkAndGetSessionAndWindowId() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const Zp = op || (new Date).getTime(),
+           Tp = this._sessionId;
+         if (gp) this._lastCookieSyncTimestamp = Zp;
+         else if (Lg(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Zp || Zp - this._lastCookieSyncTimestamp >= 1e3) {
+           var zp, Op;
+           null === (zp = (Op = this._persistence).syncCookieProperties) || void 0 === zp || zp.call(Op), this._lastCookieSyncTimestamp = Zp
+         }
+         let [, Dp, ap] = this._getSessionId();
+         const Bp = !yg(Tp) && Dp !== Tp,
+           Ip = this._freshestActivityTimestamp();
+         let lp = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6649-L6652` → after: `L5864-L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5864-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5864-L5867) · [Before (L6649-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6649-L6652)

```diff
-     class ir extends br {
-       constructor(TT, wT) {
-         super(TT), Yd(this, "contentDocument", new Ur), this.contentDocument.mirror = wT
-       }
+ 
+     function pl(pp, op) {
+       let gp = `$survey_${op}/${pp.id}`;
+       return pp.current_iteration && pp.current_iteration > 0 && (gp = `$survey_${op}/${pp.id}/${pp.current_iteration}`), gp
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6658-L6676` → after: `L5870-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5870-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5870-L5879) · [Before (L6658-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6658-L6676)

```diff
-     function Pr(TT, wT, NT, dT) {
-       let yT;
-       switch (TT.nodeType) {
-         case Rr.DOCUMENT_NODE:
-           dT && "IFRAME" === dT.nodeName ? yT = dT.contentDocument : (yT = wT, yT.compatMode = TT.compatMode);
-           break;
-         case Rr.DOCUMENT_TYPE_NODE: {
-           const NT = TT;
-           yT = wT.createDocumentType(NT.name, NT.publicId, NT.systemId);
-           break
-         }
-         case Rr.ELEMENT_NODE: {
-           const NT = TT,
-             dT = (rT = NT) instanceof HTMLFormElement ? "FORM" : rT.tagName.toUpperCase();
-           yT = wT.createElement(dT);
-           const xT = yT;
- ... (3 more removed lines; see GitHub link above)
+     function ol(pp) {
+       var op;
+       return !!(null === (op = pp.conditions) || void 0 === op || null === (op = op.events) || void 0 === op || null === (op = op.values) || void 0 === op ? void 0 : op.length)
+     }
+     const gl = (pp, op) => {
+         if (!(pp => {
+             try {
+               new RegExp(pp)
+             } catch (pp) {
+               return !1
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6678-L6680` → after: `L5881-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5881-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5881-L5886) · [Before (L6678-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6678-L6680)

```diff
-             of Array.from(NT.attributes)) xT.attributes[TT] = wT;
-           NT.scrollLeft && (xT.scrollLeft = NT.scrollLeft), NT.scrollTop && (xT.scrollTop = NT.scrollTop);
-           break
+             return !0
+           })(op)) return !1;
+         try {
+           return new RegExp(op).test(pp)
+         } catch (pp) {
+           return !1
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6682-L6703` → after: `L5888-L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5888-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5888-L5914) · [Before (L6682-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6682-L6703)

```diff
-         case Rr.TEXT_NODE:
-           yT = wT.createTextNode(TT.textContent || "");
-           break;
-         case Rr.CDATA_SECTION_NODE:
-           yT = wT.createCDATASection(TT.data);
-           break;
-         case Rr.COMMENT_NODE:
-           yT = wT.createComment(TT.textContent || "");
-           break;
-         case Rr.DOCUMENT_FRAGMENT_NODE:
-           yT = dT.attachShadow({
-             mode: "open"
-           });
-           break;
-         default:
-           return null
- ... (6 more removed lines; see GitHub link above)
+       },
+       Zl = pp => pp.toLowerCase(),
+       Tl = {
+         exact: (pp, op) => op.some((op => pp.some((pp => op === pp)))),
+         is_not: (pp, op) => op.every((op => pp.every((pp => op !== pp)))),
+         regex: (pp, op) => op.some((op => pp.some((pp => gl(op, pp))))),
+         not_regex: (pp, op) => op.every((op => pp.every((pp => !gl(op, pp))))),
+         icontains: (pp, op) => op.map(Zl).some((op => pp.map(Zl).some((pp => op.includes(pp))))),
+         not_icontains: (pp, op) => op.map(Zl).every((op => pp.map(Zl).every((pp => !op.includes(pp))))),
+         gt: (pp, op) => op.some((op => {
+           const gp = parseFloat(op);
+           return !isNaN(gp) && pp.some((pp => gp > parseFloat(pp)))
+         })),
+         lt: (pp, op) => op.some((op => {
+           const gp = parseFloat(op);
+           return !isNaN(gp) && pp.some((pp => gp < parseFloat(pp)))
+ ... (11 more added lines; see GitHub link above)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6706-L6728` → after: `L5917-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5917-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5917-L5930) · [Before (L6706-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6706-L6728)

```diff
-     function qr(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Vd,
-         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ur;
-       return function TT(dT, yT) {
-         const rT = Pr(dT, NT, wT, yT);
-         if (null !== rT)
-           if ("IFRAME" !== (null == yT ? void 0 : yT.nodeName) && dT.nodeType !== Rr.DOCUMENT_FRAGMENT_NODE && (null == yT || yT.appendChild(rT), rT.parentNode = yT, rT.parentElement = yT), "IFRAME" === dT.nodeName) {
-             const wT = dT.contentDocument;
-             wT && TT(wT, rT)
-           } else dT.nodeType !== Rr.DOCUMENT_NODE && dT.nodeType !== Rr.ELEMENT_NODE && dT.nodeType !== Rr.DOCUMENT_FRAGMENT_NODE || (dT.nodeType === Rr.ELEMENT_NODE && dT.shadowRoot && TT(dT.shadowRoot, rT), dT.childNodes.forEach((wT => TT(wT, rT))))
-       }(TT, null), NT
-     }
-     class zr {
-       constructor() {
-         Yd(this, "idNodeMap", new Map), Yd(this, "nodeMetaMap", new WeakMap)
-       }
- ... (7 more removed lines; see GitHub link above)
+     function Ol(pp, op, gp) {
+       return wa({
+         distinct_id: pp,
+         userPropertiesToSet: op,
+         userPropertiesToSetOnce: gp
+       })
+     }
+     const Dl = "custom",
+       al = "i.posthog.com",
+       Bl = /^\/static\//,
+       Il = ["/s/", "/e/", "/i/"];
+     var ll = class {
+       constructor(pp) {
+         this._regionCache = {}, this.instance = pp
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6730-L6731` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5932-L5934) · [Before (L6730-L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6730-L6731)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get apiHost() {
+         const pp = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === pp ? "https://us.i.posthog.com" : pp
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6733-L6734` → after: `L5936-L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5936-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5936-L5938) · [Before (L6733-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6733-L6734)

```diff
-       getMeta(TT) {
-         return this.nodeMetaMap.get(TT) || null
+       get flagsApiHost() {
+         const pp = this.instance.config.flags_api_host;
+         return pp ? pp.trim().replace(/\/$/, "") : this.apiHost
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6736-L6738` → after: `L5940-L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5940-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5940-L5943) · [Before (L6736-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6736-L6738)

```diff
-       removeNodeFromMap(TT) {
-         const wT = this.getId(TT);
-         this.idNodeMap.delete(wT), TT.childNodes && TT.childNodes.forEach((TT => this.removeNodeFromMap(TT)))
+       get uiHost() {
+         var pp;
+         let op = null === (pp = this.instance.config.ui_host) || void 0 === pp ? void 0 : pp.replace(/\/$/, "");
+         return op || (op = this.apiHost.replace(`.${al}`, ".posthog.com")), "https://app.posthog.com" === op ? "https://us.posthog.com" : op
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6740-L6741` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5945-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5945-L5946) · [Before (L6740-L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6740-L6741)

```diff
-       has(TT) {
-         return this.idNodeMap.has(TT)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Dl), this._regionCache[this.apiHost]
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6743-L6744` → after: `L5948-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5948-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5948-L5951) · [Before (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6743-L6744)

```diff
-       hasNode(TT) {
-         return this.nodeMetaMap.has(TT)
+       _staticAssetHostOverride(pp) {
+         if (!Bl.test(pp)) return;
+         const op = this.instance.config.asset_host;
+         return "string" == typeof op && op.trim().replace(/\/$/, "") || void 0
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6746-L6748` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5953-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5953-L5955) · [Before (L6746-L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6746-L6748)

```diff
-       add(TT, wT) {
-         const NT = wT.id;
-         this.idNodeMap.set(NT, TT), this.nodeMetaMap.set(TT, wT)
+       _urlKey(pp) {
+         const op = Pa(pp);
+         return op ? op.protocol + "//" + op.host + op.pathname : void 0
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6750-L6751` → after: `L5957-L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5957-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5957-L5960) · [Before (L6750-L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6750-L6751)

```diff
-       replace(TT, wT) {
-         const NT = this.YH(TT);
+       _prepareEndpoint(pp, op, gp) {
+         if ("ui" === pp) return gp;
+         let Zp = gp;
+         const Tp = this.instance.config.rewriteRequestPath;
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6753-L6754` → after: `L5962-L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5962-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5962-L5964) · [Before (L6753-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6753-L6754)

```diff
-           const TT = this.nodeMetaMap.get(NT);
-           TT && this.nodeMetaMap.set(wT, TT)
+           var zp;
+           const pp = (null === (zp = Pa(gp)) || void 0 === zp ? void 0 : zp.href) || gp;
+           Zp = Tp(new URL(pp)).toString()
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6756-L6776` → after: `L5966-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5966-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5966-L5975) · [Before (L6756-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6756-L6776)

```diff
-         this.idNodeMap.set(TT, wT)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
-       }
-     }
- 
-     function sr(TT, wT) {
-       switch (TT.RRNodeType) {
-         case Iy.Document:
-           return {
-             id: wT, type: TT.RRNodeType, childNodes: []
-           };
-         case Iy.DocumentType: {
-           const NT = TT;
-           return {
- ... (5 more removed lines; see GitHub link above)
+         if (Tp && "api" === pp && Il.some((pp => 0 === op.indexOf(pp)))) {
+           const pp = this._urlKey(Zp);
+           if (pp) {
+             const op = this.apiHost;
+             let gp = this._ingestionEndpoints;
+             (null == gp ? void 0 : gp.apiHost) === op && gp.rewriteRequestPath === Tp || (gp = {
+               apiHost: op,
+               rewriteRequestPath: Tp,
+               urls: new Set
+             }, this._ingestionEndpoints = gp), gp.urls.add(pp)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6836-L6872` → after: `L5980-L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5980-L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L5980-L5999) · [Before (L6836-L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6836-L6872)

```diff
-     }
-     const Or = {};
- 
-     function Cr(TT, wT, NT) {
-       var dT, yT;
-       const rT = null == (dT = Or[TT]) ? void 0 : dT[NT];
-       if (rT) return rT.call(wT);
-       const xT = Jr(TT),
-         YT = null == (yT = Object.getOwnPropertyDescriptor(xT, NT)) ? void 0 : yT.get;
-       return YT ? ((Or[TT] || (Or[TT] = {}))[NT] = YT, YT.call(wT)) : wT[NT]
-     }
-     const Zr = {};
- 
-     function Ir(TT, wT, NT) {
-       const dT = `${TT}.${String(NT)}`;
-       if (Zr[dT]) return Zr[dT].bind(wT);
- ... (21 more removed lines; see GitHub link above)
+       isIngestionEndpoint(pp) {
+         const op = this._ingestionEndpoints,
+           gp = this._urlKey(pp);
+         return (null == op ? void 0 : op.apiHost) === this.apiHost && op.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!gp && op.urls.has(gp)
+       }
+       endpointFor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (op && (op = "/" === op[0] ? op : `/${op}`), "ui" === pp) return this._prepareEndpoint(pp, op, this.uiHost + op);
+         if ("flags" === pp) return this._prepareEndpoint(pp, op, this.flagsApiHost + op);
+         if ("assets" === pp) {
+           const gp = this._staticAssetHostOverride(op);
+           if (gp) return this._prepareEndpoint(pp, op, `${gp}${op}`)
+         }
+         if (this.region === Dl) return this._prepareEndpoint(pp, op, this.apiHost + op);
+         const gp = al + op;
+         switch (pp) {
+ ... (4 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6877-L6923` → after: `L6002-L6011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6002-L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6002-L6011) · [Before (L6877-L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6877-L6923)

```diff
-     }
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (Qr = () => (new Date).getTime());
-     const Tx = {
-       ownerDocument: function(TT) {
-         return Cr("Node", TT, "ownerDocument")
-       },
-       childNodes: function(TT) {
-         return Cr("Node", TT, "childNodes")
-       },
-       parentNode: function(TT) {
-         return Cr("Node", TT, "parentNode")
-       },
-       parentElement: function(TT) {
-         return Cr("Node", TT, "parentElement")
-       },
-       textContent: function(TT) {
- ... (31 more removed lines; see GitHub link above)
+     };
+     const bl = PO("[Surveys]"),
+       jl = pp => {
+         try {
+           const op = (pp => ((pp, op) => `seenSurvey_${function(pp){return pp.current_iteration&&pp.current_iteration>0?`${pp.id}_${pp.current_iteration}`:pp.id}(op)}`)(0, pp))(pp);
+           if (localStorage.getItem(op)) return;
+           localStorage.setItem(op, "true")
+         } catch (pp) {
+           bl.error("Failed to persist survey seen state", pp)
+         }
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6925-L6926` → after: `L6013-L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6013-L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6013-L6017) · [Before (L6925-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6925-L6926)

```diff
-       querySelectorAll: function(TT, wT) {
-         return Cr("Element", TT, "querySelectorAll")(wT)
+       ql = [vB, RB, SB],
+       Cl = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: kB
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6928-L6937` → after: `L6019-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6019-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6019-L6022) · [Before (L6928-L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6928-L6937)

```diff
-       nowTimestamp: Qr,
-       mutationObserverCtor: tr,
-       patch: Hr
-     };
- 
-     function wx(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
-       const dT = {
-         capture: !0,
-         passive: !0
+       il = PO("[PostHog ExternalIntegrations]"),
+       Ul = {
+         intercom: "intercom-integration",
+         crispChat: "crisp-chat-integration"
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6939-L6951` → after: `L6024-L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6024-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6024-L6026) · [Before (L6939-L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6939-L6951)

```diff
-       return NT.addEventListener(TT, wT, dT), () => NT.removeEventListener(TT, wT, dT)
-     }
-     const Nx = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
-     let dx = {
-       map: {},
-       getId: () => (console.error(Nx), -1),
-       YH: () => (console.error(Nx), null),
-       removeNodeFromMap() {
-         console.error(Nx)
-       },
-       has: () => (console.error(Nx), !1),
-       reset() {
-         console.error(Nx)
+     var rl = class {
+       constructor(pp) {
+         this._instance = pp
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6953-L6967` → after: `L6028-L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6028-L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6028-L6033) · [Before (L6953-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L6953-L6967)

```diff
-     };
- 
-     function yx(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         dT = null,
-         yT = 0;
-       return function() {
-         for (var rT = arguments.length, xT = new Array(rT), YT = 0; YT < rT; YT++) xT[YT] = arguments[YT];
-         const GT = Date.now();
-         yT || !1 !== NT.leading || (yT = GT);
-         const oT = wT - (GT - yT),
-           VT = this;
-         oT <= 0 || oT > wT ? (dT && (clearTimeout(dT), dT = null), yT = GT, TT.apply(VT, xT)) : dT || !1 === NT.trailing || (dT = setTimeout((() => {
-           yT = !1 === NT.leading ? 0 : Date.now(), dT = null, TT.apply(VT, xT)
-         }), oT))
+       _loadScript(pp, op) {
+         var gp, Zp;
+         null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, pp, (pp => {
+           if (pp) return il.error("failed to load script", pp);
+           op()
+         }))
```
