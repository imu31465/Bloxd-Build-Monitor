export const id = 104;
export const ids = [104];
export const modules = {
  7289: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => Fb,
      d: () => Yb,
      g: () => SQ,
      i: () => zQ,
      m: () => ob,
      o: () => Cb,
      q: () => UQ
    });
    var lY = bY(3224);
    const HY = Function.prototype.toString,
      vY = RegExp.prototype.exec,
      qY = Reflect.apply,
      BY = Function.prototype.call,
      VY = Function.prototype.apply,
      yY = Function.prototype.bind,
      pY = Object.defineProperty,
      ZY = Uint8Array;
    let fY, CY;
    try {
      fY = globalThis.crypto, CY = void 0 === fY || null === fY ? void 0 : fY.getRandomValues
    } catch {}
    const oY = "bloxdBindApply";
    let FY;
    try {
      const YY = BY;
      pY(YY, oY, {
        __proto__: null,
        value: yY,
        configurable: !0
      });
      try {
        FY = YY[oY](VY)
      } finally {
        delete YY[oY]
      }
    } catch {}
    const xY = 16,
      KY = 256,
      eY = 0,
      DY = 1,
      GY = 2,
      AY = 3;
    let LY, mY = eY,
      PY = qY,
      rY = 0;

    function jY(YY, QY) {
      return YY === `function ${QY}() { [native code] }` || YY === `function ${QY}() {\n    [native code]\n}`
    }
    const cY = 0,
      hY = 1,
      wY = 2;
    let dY = cY;

    function gY(YY, QY, bY) {
      if (dY === wY && mY === DY && ! function() {
          const YY = LY;
          return rY >= KY && (PY(CY, fY, [YY]), rY = 0), YY[rY++] < 256 / xY
        }()) return function(YY, QY, bY) {
        return PY(YY, QY, bY ?? 0)
      }(...arguments);
      if (dY === cY || mY === GY) return qY(YY, QY, bY);
      let lY;
      dY = cY;
      try {
        mY === eY && (mY = AY, mY = function() {
          const YY = qY(HY, qY, []);
          if (jY(YY, "apply")) return GY;
          if (null === qY(vY, /\(\.\.\.arguments\)/, [YY]) && null === qY(vY, /^function\s*\(\.\.\.[\w$]+\)/, [YY])) return GY;
          if ("function" !== typeof FY || "function" !== typeof BY || "function" !== typeof VY || "function" !== typeof yY || "function" !== typeof pY || "function" !== typeof CY || "function" !== typeof ZY || !jY(qY(HY, BY, []), "call") || !jY(qY(HY, VY, []), "apply") || !jY(qY(HY, yY, []), "bind") || !jY(qY(HY, pY, []), "defineProperty") || !jY(qY(HY, CY, []), "getRandomValues") || !jY(qY(HY, ZY, []), "Uint8Array")) return GY;
          const QY = FY,
            bY = {},
            lY = function(YY) {
              return this === bY && YY === bY
            };
          try {
            if (!0 !== QY(lY, bY, [bY])) return GY;
            const YY = new ZY(KY);
            QY(CY, fY, [YY]), LY = YY
          } catch {
            return GY
          }
          return PY = QY, DY
        }()), lY = qY(YY, QY, bY)
      } catch (oY) {
        throw mY = GY, oY
      }
      return dY = wY, lY
    }
    let zY = qY;

    function iY() {
      return (zY === qY ? 0 : 3) + dY
    }

    function uY() {
      const YY = iY();
      return zY = qY, YY
    }

    function OY(YY) {
      zY = YY >= 3 ? gY : qY, dY = YY % 3
    }
    const WY = Function.prototype.toString,
      tY = Object.getOwnPropertyDescriptor,
      EY = Object.prototype.hasOwnProperty,
      UY = RegExp.prototype.exec,
      NY = TextEncoder.prototype.encodeInto,
      IY = String.prototype.startsWith,
      sY = Number.prototype.toString,
      nY = WeakMap.prototype.get,
      MY = WeakMap.prototype.set,
      aY = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      XY = new TextEncoder,
      TY = new Uint8Array(1024),
      RY = 9999999,
      SY = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      JY = new WeakMap;

    function kY(YY) {
      if ("function" !== typeof YY) return "#a0.0";
      const QY = zY(nY, JY, [YY]);
      if (void 0 !== QY) return QY;
      const bY = zY(WY, YY, []),
        lY = bY.length > RY ? RY : bY.length,
        HY = `#${function(YY,QY){const bY=zY(UY,aY,[QY]);if(null===bY)return"s";const lY=bY[1];if("ProxyObject"===lY)return"p";if(""!==lY)return zY(IY,lY,["bound "])?"b":"n";try{const QY=tY(YY,"name"),bY=void 0!==QY&&zY(EY,QY,["value"])?QY.value:void 0;return"string"===typeof bY&&zY(IY,bY,["bound "])?"b":"p"}catch{return"p"}}(YY,bY)}${lY}.${function(YY){const{written:QY}=zY(NY,XY,[YY,TY]);let bY=2166136261;for(let lY=0;lY<QY;lY++)bY=(bY^TY[lY])>>>0,bY=bY+(bY<<1)+(bY<<4)+(bY<<7)+(bY<<8)+(bY<<24)>>>0;return zY(sY,bY,[36])}(bY)}`;
      return zY(MY, JY, [YY, HY]), HY
    }
    var YQ = bY(3242);

    function QQ(YY, QY) {
      return "load" === QY ? `wb:${YY}` : `wb:${YY}:${QY}`
    }

    function bQ(YY) {
      if (YY.length < 2 || "w" !== YY[0] || "b" !== YY[1]) return null;
      if (2 === YY.length) return "load";
      if (3 === YY.length || ":" !== YY[2]) return null;
      let QY = 3;
      for (; QY < YY.length && ":" !== YY[QY];) QY++;
      return QY === YY.length ? "load" : lQ(YY, QY + 1, "ahead") ? "ahead" : lQ(YY, QY + 1, "reload") ? "reload" : "optional"
    }

    function lQ(YY, QY, bY) {
      if (YY.length - QY !== bY.length) return !1;
      for (let lY = 0; lY < bY.length; lY++)
        if (YY[QY + lY] !== bY[lY]) return !1;
      return !0
    }

    function HQ(YY) {
      return "load" === bQ(YY)
    }
    const vQ = Function.prototype.toString,
      qQ = Object.getOwnPropertyDescriptor,
      BQ = RegExp.prototype.exec,
      VQ = Object.prototype.hasOwnProperty,
      yQ = Set.prototype.has,
      pQ = WeakMap.prototype.get,
      ZQ = WeakMap.prototype.set,
      fQ = Reflect.get,
      CQ = Object.getPrototypeOf,
      oQ = Date.now,
      FQ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function xQ(YY, QY, bY) {
      return {
        code: YY,
        holder: QY,
        key: bY,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${bY}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function KQ() {
      return FQ
    }
    const eQ = FQ?.Instance.prototype,
      DQ = FQ?.Memory.prototype;

    function GQ() {
      return DQ
    }
    let AQ, LQ;
    try {
      const YY = globalThis.crypto,
        QY = YY?.subtle;
      AQ = YY ? CQ(YY) : void 0, LQ = QY ? CQ(QY) : void 0
    } catch {}

    function mQ(YY, QY) {
      for (let bY = YY; void 0 !== bY && null !== bY; bY = CQ(bY)) {
        const YY = qQ(bY, QY);
        if (YY) return YY
      }
    }
    const PQ = [xQ("in", KQ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), xQ("is", KQ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), xQ("co", KQ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), xQ("cs", KQ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), xQ("mo", KQ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), xQ("it", KQ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), xQ("me", KQ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), xQ("ex", (function() {
      return eQ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), xQ("bu", GQ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), xQ("gr", GQ, "grow", {
      tier: "punished"
    }), xQ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), xQ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), xQ("su", (function() {
      return AQ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), xQ("dg", (function() {
      return LQ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function rQ(YY) {
      let QY;
      try {
        const bY = fQ(globalThis, YY);
        QY = "function" === typeof bY ? bY.prototype : void 0
      } catch {}
      return () => QY
    }

    function jQ(YY, QY, bY) {
      return bY.map((bY => xQ(YY, QY, bY)))
    }
    const cQ = xQ("rx", rQ("HTMLCanvasElement"), "getContext"),
      hQ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      wQ = {
        webgpu: [...jQ("gd", rQ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...jQ("gq", rQ("GPUQueue"), ["submit", "writeBuffer"]), ...jQ("ge", rQ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...jQ("gp", rQ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), cQ],
        webgl: [...jQ("g2", rQ("WebGL2RenderingContext"), [...hQ, "drawArraysInstanced", "drawElementsInstanced"]), cQ],
        webgl1: [...jQ("g1", rQ("WebGLRenderingContext"), hQ), cQ]
      };
    let dQ = [];
    const gQ = new WeakMap;

    function zQ(YY, QY) {
      const bY = uY();
      try {
        zY(ZQ, gQ, [YY, QY])
      } finally {
        OY(bY)
      }
    }

    function iQ(YY) {
      try {
        const QY = Zb(YY),
          bY = zY(pQ, gQ, [QY]);
        return kQ(bY, YY) ? uQ(YY, !0) : `${uQ(YY,!1)}${kY(bY??QY)}`
      } catch {
        return `${uQ(YY,!1)}${kY(void 0)}`
      }
    }

    function uQ(YY, QY) {
      let {
        code: bY,
        key: lY
      } = YY;
      return `wh:${bY}${QY?"-dbg":""}:${lY}`
    }

    function OQ(YY) {
      return Object.values(wQ).flatMap((QY => QY.map((QY => uQ(QY, YY)))))
    }
    const WQ = new Set(OQ(!0)),
      tQ = new Set([...OQ(!1), ...WQ]),
      EQ = uQ(cQ, !1);

    function UQ(YY) {
      dQ = wQ[YY]
    }

    function NQ(YY) {
      return zY(yQ, tQ, [YY])
    }

    function IQ(YY) {
      return new Set(PQ.filter((QY => QY.tier === YY)).map((YY => `wh:${YY.code}`)))
    }
    const sQ = IQ("punished"),
      nQ = !1,
      MQ = new Set(YQ.d),
      aQ = IQ("weighted");

    function XQ(YY) {
      return zY(yQ, aQ, [YY])
    }

    function TQ(YY) {
      return zY(yQ, MQ, [YY])
    }

    function RQ(YY) {
      return HQ(YY) || zY(yQ, sQ, [YY])
    }

    function SQ(YY) {
      const QY = uY();
      try {
        return HQ(YY) || nQ && RQ(YY)
      } finally {
        OY(QY)
      }
    }

    function JQ(YY, QY) {
      let {
        isGetter: bY
      } = QY;
      const lY = qQ(YY, bY ? "get" : "value");
      return void 0 === lY ? void 0 : lY.value
    }

    function kQ(YY, QY) {
      let {
        isConstructor: bY,
        native: lY
      } = QY;
      return "function" === typeof YY && (!(!bY && zY(VQ, YY, ["prototype"])) && null !== zY(BQ, lY, [zY(vQ, YY, [])]))
    }

    function Yb(YY, QY) {
      return kQ(YY, xQ("", (() => {}), QY, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Qb = null,
      bb = null;
    const lb = {
      __proto__: null
    };
    let Hb = 0,
      vb = null;
    const qb = 24,
      Bb = 2e4;

    function Vb() {
      try {
        return globalThis.WebAssembly === FQ
      } catch {
        return !1
      }
    }

    function yb(YY) {
      try {
        return function(YY) {
          const {
            holder: QY,
            key: bY,
            onNamespace: lY,
            inSecureContext: HY
          } = YY, vY = QY(), qY = mQ(vY, bY);
          if (!qY) return !(HY && !0 === globalThis.isSecureContext);
          const BY = JQ(qY, YY);
          if (!kQ(BY, YY)) return !1;
          if (lY) {
            const QY = globalThis.WebAssembly;
            if (QY !== vY && null !== QY && ("object" === typeof QY || "function" === typeof QY)) {
              const lY = fQ(QY, bY);
              return lY === BY || void 0 === lY || kQ(lY, YY)
            }
          }
          return !0
        }(YY)
      } catch {
        return !1
      }
    }

    function pb(YY) {
      const QY = `wh:${YY.code}`;
      if ("punished" === YY.tier) return QY;
      try {
        return `${QY}${kY(Zb(YY))}`
      } catch {
        return `${QY}${kY(void 0)}`
      }
    }

    function Zb(YY) {
      const QY = mQ(YY.holder(), YY.key),
        bY = void 0 === QY ? void 0 : JQ(QY, YY);
      return YY.onNamespace && !Vb() && kQ(bY, YY) ? fQ(globalThis.WebAssembly, YY.key) : bY
    }

    function fb(YY) {
      if (RQ(YY)) return 5;
      const QY = function(YY) {
        const QY = zY(UY, SY, [YY]);
        return null === QY ? YY : QY[1]
      }(YY);
      return XQ(QY) ? 4 : TQ(YY) ? 3 : NQ(QY) ? function(YY) {
        return zY(yQ, WQ, [YY])
      }(QY) ? -1 : QY === EQ ? 0 : 1 : 2
    }

    function Cb() {
      const YY = function() {
        const YY = iY();
        return mY === eY || mY === DY ? (zY = gY, dY = hY) : zY = qY, YY
      }();
      try {
        if (null === Qb || !RQ(Qb)) {
          const YY = function() {
            if (void 0 === FQ) return null;
            let YY = Vb() ? null : "wh:wa";
            const QY = QY => {
              null !== QY && (null === YY || fb(QY) > fb(YY)) && (YY = QY)
            };
            for (let bY = 0; bY < PQ.length; bY++) {
              const YY = PQ[bY];
              void 0 === YY || yb(YY) || QY(pb(YY))
            }
            QY((0, YQ.m)());
            for (let bY = 0; bY < dQ.length; bY++) {
              const YY = dQ[bY];
              void 0 === YY || yb(YY) || QY(iQ(YY))
            }
            return YY
          }();
          (null === Qb || null !== YY && fb(YY) > fb(Qb)) && (Qb = YY)
        }
      } finally {
        OY(YY)
      }
    }

    function ob(YY, QY) {
      if ("load" === QY) return void(bb ??= QQ(YY, QY));
      const bY = QQ(YY, QY);
      for (let lY = 0; lY < Hb; lY++)
        if (lb[lY] === bY) return;
      Hb < qb && (lb[Hb++] = bY)
    }

    function Fb() {
      let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== bb) return bb;
      if (YY && Cb(), null !== Qb) return Qb;
      if (void 0 === FQ) return "wn:unsupported";
      const QY = (0, lY.m)();
      return null === QY ? function(YY) {
        if (0 === Hb) return null;
        if (YY || null === vb) {
          let YY = 0;
          try {
            YY = (oQ() / Bb | 0) % Hb
          } catch {}
          vb = lb[YY] ?? lb[0]
        }
        return vb
      }(YY) : `wn:${QY}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);