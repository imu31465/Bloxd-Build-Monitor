export const id = 99;
export const ids = [99];
export const modules = {
  6280: (II, RI, sI) => {
    sI.d(RI, {
      d: () => tR,
      g: () => As,
      i: () => PR,
      l: () => Rs,
      p: () => NR,
      q: () => yR,
      t: () => mR,
      x: () => UR,
      A: () => dR,
      B: () => ls,
      E: () => Os,
      I: () => GR,
      J: () => iR
    });
    var WI = sI(2868);
    const QI = Function.prototype.toString,
      TI = RegExp.prototype.exec,
      eI = Reflect.apply,
      gI = Function.prototype.call,
      MI = Function.prototype.apply,
      OI = Function.prototype.bind,
      lI = Object.defineProperty,
      AI = Uint8Array;
    let cI, zI;
    try {
      cI = globalThis.crypto, zI = void 0 === cI || null === cI ? void 0 : cI.getRandomValues
    } catch {}
    const JI = "bloxdBindApply";
    let qI;
    try {
      const II = gI;
      lI(II, JI, {
        __proto__: null,
        value: OI,
        configurable: !0
      });
      try {
        qI = II[JI](MI)
      } finally {
        delete II[JI]
      }
    } catch {}
    const XI = 16,
      wI = 256,
      EI = 0,
      kI = 1,
      bI = 2,
      xI = 3;
    let SI, HI = EI,
      pI = eI,
      vI = 0;

    function KI(II, RI) {
      return II === `function ${RI}() { [native code] }` || II === `function ${RI}() {\n    [native code]\n}`
    }
    const rI = 0,
      dI = 1,
      jI = 2;
    let nI = rI;

    function ZI(II, RI, sI) {
      if (nI === jI && HI === kI && ! function() {
          const II = SI;
          return vI >= wI && (pI(zI, cI, [II]), vI = 0), II[vI++] < 256 / XI
        }()) return function(II, RI, sI) {
        return pI(II, RI, sI ?? 0)
      }(...arguments);
      if (nI === rI || HI === bI) return eI(II, RI, sI);
      let WI;
      nI = rI;
      try {
        HI === EI && (HI = xI, HI = function() {
          const II = eI(QI, eI, []);
          if (KI(II, "apply")) return bI;
          if (null === eI(TI, /\(\.\.\.arguments\)/, [II]) && null === eI(TI, /^function\s*\(\.\.\.[\w$]+\)/, [II])) return bI;
          if ("function" !== typeof qI || "function" !== typeof gI || "function" !== typeof MI || "function" !== typeof OI || "function" !== typeof lI || "function" !== typeof zI || "function" !== typeof AI || !KI(eI(QI, gI, []), "call") || !KI(eI(QI, MI, []), "apply") || !KI(eI(QI, OI, []), "bind") || !KI(eI(QI, lI, []), "defineProperty") || !KI(eI(QI, zI, []), "getRandomValues") || !KI(eI(QI, AI, []), "Uint8Array")) return bI;
          const RI = qI,
            sI = {},
            WI = function(II) {
              return this === sI && II === sI
            };
          try {
            if (!0 !== RI(WI, sI, [sI])) return bI;
            const II = new AI(wI);
            RI(zI, cI, [II]), SI = II
          } catch {
            return bI
          }
          return pI = RI, kI
        }()), WI = eI(II, RI, sI)
      } catch (JI) {
        throw HI = bI, JI
      }
      return nI = jI, WI
    }
    let LI = eI;

    function CI() {
      return (LI === eI ? 0 : 3) + nI
    }

    function FI() {
      const II = CI();
      return LI = eI, II
    }

    function iI(II) {
      LI = II >= 3 ? ZI : eI, nI = II % 3
    }
    const mI = Function.prototype.toString,
      VI = Object.getOwnPropertyDescriptor,
      DI = Object.prototype.hasOwnProperty,
      BI = RegExp.prototype.exec,
      tI = TextEncoder.prototype.encodeInto,
      fI = String.prototype.startsWith,
      YI = Number.prototype.toString,
      UI = WeakMap.prototype.get,
      GI = WeakMap.prototype.set,
      uI = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      NI = new TextEncoder,
      aI = new Uint8Array(1024),
      oI = 9999999,
      PI = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      yI = new WeakMap;

    function hI(II) {
      if ("function" !== typeof II) return "#a0.0";
      const RI = LI(UI, yI, [II]);
      if (void 0 !== RI) return RI;
      const sI = LI(mI, II, []),
        WI = sI.length > oI ? oI : sI.length,
        QI = `#${function(II,RI){const sI=LI(BI,uI,[RI]);if(null===sI)return"s";const WI=sI[1];if("ProxyObject"===WI)return"p";if(""!==WI)return LI(fI,WI,["bound "])?"b":"n";try{const RI=VI(II,"name"),sI=void 0!==RI&&LI(DI,RI,["value"])?RI.value:void 0;return"string"===typeof sI&&LI(fI,sI,["bound "])?"b":"p"}catch{return"p"}}(II,sI)}${WI}.${function(II){const{written:RI}=LI(tI,NI,[II,aI]);let sI=2166136261;for(let WI=0;WI<RI;WI++)sI=(sI^aI[WI])>>>0,sI=sI+(sI<<1)+(sI<<4)+(sI<<7)+(sI<<8)+(sI<<24)>>>0;return LI(YI,sI,[36])}(sI)}`;
      return LI(GI, yI, [II, QI]), QI
    }

    function IR(II) {
      const RI = LI(BI, PI, [II]);
      return null === RI ? II : RI[1]
    }
    var RR = sI(2882);
    const sR = Function.prototype.toString,
      WR = Object.getOwnPropertyDescriptor,
      QR = RegExp.prototype.exec,
      TR = Object.prototype.hasOwnProperty,
      eR = Set.prototype.has,
      gR = WeakMap.prototype.get,
      MR = WeakMap.prototype.set,
      OR = Reflect.get,
      lR = Object.getPrototypeOf,
      AR = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function cR(II, RI, sI) {
      return {
        code: II,
        holder: RI,
        key: sI,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${sI}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function zR() {
      return AR
    }
    const JR = AR?.Instance.prototype,
      qR = AR?.Memory.prototype;

    function XR() {
      return qR
    }
    let wR, ER;
    try {
      const II = globalThis.crypto,
        RI = II?.subtle;
      wR = II ? lR(II) : void 0, ER = RI ? lR(RI) : void 0
    } catch {}

    function kR(II, RI) {
      for (let sI = II; void 0 !== sI && null !== sI; sI = lR(sI)) {
        const II = WR(sI, RI);
        if (II) return II
      }
    }
    const bR = [cR("in", zR, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), cR("is", zR, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), cR("co", zR, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), cR("cs", zR, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), cR("mo", zR, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), cR("it", zR, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), cR("me", zR, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), cR("ex", (function() {
      return JR
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), cR("bu", XR, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), cR("gr", XR, "grow", {
      tier: "punished"
    }), cR("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), cR("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), cR("su", (function() {
      return wR
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), cR("dg", (function() {
      return ER
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function xR(II) {
      let RI;
      try {
        const sI = OR(globalThis, II);
        RI = "function" === typeof sI ? sI.prototype : void 0
      } catch {}
      return () => RI
    }

    function SR(II, RI, sI) {
      return sI.map((sI => cR(II, RI, sI)))
    }
    const HR = cR("rx", xR("HTMLCanvasElement"), "getContext"),
      pR = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      vR = {
        webgpu: [...SR("gd", xR("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...SR("gq", xR("GPUQueue"), ["submit", "writeBuffer"]), ...SR("ge", xR("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...SR("gp", xR("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), HR],
        webgl: [...SR("g2", xR("WebGL2RenderingContext"), [...pR, "drawArraysInstanced", "drawElementsInstanced"]), HR],
        webgl1: [...SR("g1", xR("WebGLRenderingContext"), pR), HR]
      };
    let KR = [];
    const rR = new WeakMap;

    function dR(II, RI) {
      const sI = FI();
      try {
        LI(MR, rR, [II, RI])
      } finally {
        iI(sI)
      }
    }

    function jR(II) {
      try {
        const RI = gs(II),
          sI = LI(gR, rR, [RI]);
        return Is(sI, II) ? nR(II, !0) : `${nR(II,!1)}${hI(sI??RI)}`
      } catch {
        return `${nR(II,!1)}${hI(void 0)}`
      }
    }

    function nR(II, RI) {
      let {
        code: sI,
        key: WI
      } = II;
      return `wh:${sI}${RI?"-dbg":""}:${WI}`
    }

    function ZR(II) {
      return Object.values(vR).flatMap((RI => RI.map((RI => nR(RI, II)))))
    }
    const LR = new Set(ZR(!0)),
      CR = new Set([...ZR(!1), ...LR]),
      FR = nR(HR, !1);

    function iR(II) {
      KR = vR[II]
    }

    function mR(II) {
      const RI = FI();
      try {
        return VR(II) || VR(IR(II))
      } finally {
        iI(RI)
      }
    }

    function VR(II) {
      return LI(eR, CR, [II])
    }

    function DR(II) {
      return new Set(bR.filter((RI => RI.tier === II)).map((II => `wh:${II.code}`)))
    }
    const BR = DR("punished"),
      tR = !1,
      fR = new Set(RR.d),
      YR = DR("weighted");

    function UR(II) {
      const RI = FI();
      try {
        return uR(IR(II))
      } finally {
        iI(RI)
      }
    }

    function GR(II) {
      const RI = FI();
      try {
        return IR(II)
      } finally {
        iI(RI)
      }
    }

    function uR(II) {
      return LI(eR, YR, [II])
    }

    function NR(II) {
      const RI = FI();
      try {
        return aR(II)
      } finally {
        iI(RI)
      }
    }

    function aR(II) {
      return LI(eR, fR, [II])
    }

    function oR(II) {
      return "wb" === II || LI(eR, BR, [II])
    }

    function PR(II) {
      const RI = FI();
      try {
        return oR(II) || aR(II)
      } finally {
        iI(RI)
      }
    }

    function yR(II) {
      const RI = FI();
      try {
        return "wb" === II || tR && oR(II)
      } finally {
        iI(RI)
      }
    }

    function hR(II, RI) {
      let {
        isGetter: sI
      } = RI;
      const WI = WR(II, sI ? "get" : "value");
      return void 0 === WI ? void 0 : WI.value
    }

    function Is(II, RI) {
      let {
        isConstructor: sI,
        native: WI
      } = RI;
      return "function" === typeof II && (!(!sI && LI(TR, II, ["prototype"])) && null !== LI(QR, WI, [LI(sR, II, [])]))
    }

    function Rs(II, RI) {
      return Is(II, cR("", (() => {}), RI, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let ss = null,
      Ws = !1;

    function Qs() {
      try {
        return globalThis.WebAssembly === AR
      } catch {
        return !1
      }
    }

    function Ts(II) {
      try {
        return function(II) {
          const {
            holder: RI,
            key: sI,
            onNamespace: WI,
            inSecureContext: QI
          } = II, TI = RI(), eI = kR(TI, sI);
          if (!eI) return !(QI && !0 === globalThis.isSecureContext);
          const gI = hR(eI, II);
          if (!Is(gI, II)) return !1;
          if (WI) {
            const RI = globalThis.WebAssembly;
            if (RI !== TI && null !== RI && ("object" === typeof RI || "function" === typeof RI)) {
              const WI = OR(RI, sI);
              return WI === gI || void 0 === WI || Is(WI, II)
            }
          }
          return !0
        }(II)
      } catch {
        return !1
      }
    }

    function es(II) {
      const RI = `wh:${II.code}`;
      if ("punished" === II.tier) return RI;
      try {
        return `${RI}${hI(gs(II))}`
      } catch {
        return `${RI}${hI(void 0)}`
      }
    }

    function gs(II) {
      const RI = kR(II.holder(), II.key),
        sI = void 0 === RI ? void 0 : hR(RI, II);
      return II.onNamespace && !Qs() && Is(sI, II) ? OR(globalThis.WebAssembly, II.key) : sI
    }

    function Ms(II) {
      if (oR(II)) return 5;
      const RI = IR(II);
      return uR(RI) ? 4 : aR(II) ? 3 : VR(RI) ? function(II) {
        return LI(eR, LR, [II])
      }(RI) ? -1 : RI === FR ? 0 : 1 : 2
    }

    function Os() {
      const II = function() {
        const II = CI();
        return HI === EI || HI === kI ? (LI = ZI, nI = dI) : LI = eI, II
      }();
      try {
        if (null === ss || !oR(ss)) {
          const II = function() {
            if (void 0 === AR) return null;
            let II = Qs() ? null : "wh:wa";
            const RI = RI => {
              null !== RI && (null === II || Ms(RI) > Ms(II)) && (II = RI)
            };
            for (let sI = 0; sI < bR.length; sI++) {
              const II = bR[sI];
              void 0 === II || Ts(II) || RI(es(II))
            }
            RI((0, RR.p)());
            for (let sI = 0; sI < KR.length; sI++) {
              const II = KR[sI];
              void 0 === II || Ts(II) || RI(jR(II))
            }
            return II
          }();
          (null === ss || null !== II && Ms(II) > Ms(ss)) && (ss = II)
        }
      } finally {
        iI(II)
      }
    }

    function ls() {
      Ws = !0
    }

    function As() {
      if (Ws) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Os(), null !== ss) return ss;
      if (void 0 === AR) return "wn:unsupported";
      const II = (0, WI.m)();
      return null === II ? null : `wn:${II}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);