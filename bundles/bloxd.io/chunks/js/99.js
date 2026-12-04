export const id = 99;
export const ids = [99];
export const modules = {
  6362: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => Uc,
      d: () => GI,
      e: () => gc,
      h: () => cI,
      k: () => Nc,
      n: () => Wc,
      p: () => yc,
      s: () => nc,
      v: () => Cc,
      x: () => rI,
      y: () => oI,
      z: () => Zc,
      D: () => Xc
    });
    var KF = IF(2727);
    const sF = Function.prototype.toString,
      AF = RegExp.prototype.exec,
      uF = Reflect.apply,
      iF = Function.prototype.call,
      bF = Function.prototype.apply,
      oF = Function.prototype.bind,
      rF = Object.defineProperty,
      GF = Uint8Array;
    let kF, QF;
    try {
      kF = globalThis.crypto, QF = void 0 === kF || null === kF ? void 0 : kF.getRandomValues
    } catch {}
    const YF = "bloxdBindApply";
    let zF;
    try {
      const FF = iF;
      rF(FF, YF, {
        __proto__: null,
        value: oF,
        configurable: !0
      });
      try {
        zF = FF[YF](bF)
      } finally {
        delete FF[YF]
      }
    } catch {}
    const BF = 16,
      JF = 256,
      SF = 0,
      VF = 1,
      tF = 2,
      RF = 3;
    let pF, fF = SF,
      MF = uF,
      eF = 0;

    function DF(FF, cF) {
      return FF === `function ${cF}() { [native code] }` || FF === `function ${cF}() {\n    [native code]\n}`
    }
    const LF = 0,
      CF = 1,
      xF = 2;
    let aF = LF;

    function qF(FF, cF, IF) {
      if (aF === xF && fF === VF && ! function() {
          const FF = pF;
          return eF >= JF && (MF(QF, kF, [FF]), eF = 0), FF[eF++] < 256 / BF
        }()) return function(FF, cF, IF) {
        return MF(FF, cF, IF ?? 0)
      }(...arguments);
      if (aF === LF || fF === tF) return uF(FF, cF, IF);
      let KF;
      aF = LF;
      try {
        fF === SF && (fF = RF, fF = function() {
          const FF = uF(sF, uF, []);
          if (DF(FF, "apply")) return tF;
          if (null === uF(AF, /\(\.\.\.arguments\)/, [FF]) && null === uF(AF, /^function\s*\(\.\.\.[\w$]+\)/, [FF])) return tF;
          if ("function" !== typeof zF || "function" !== typeof iF || "function" !== typeof bF || "function" !== typeof oF || "function" !== typeof rF || "function" !== typeof QF || "function" !== typeof GF || !DF(uF(sF, iF, []), "call") || !DF(uF(sF, bF, []), "apply") || !DF(uF(sF, oF, []), "bind") || !DF(uF(sF, rF, []), "defineProperty") || !DF(uF(sF, QF, []), "getRandomValues") || !DF(uF(sF, GF, []), "Uint8Array")) return tF;
          const cF = zF,
            IF = {},
            KF = function(FF) {
              return this === IF && FF === IF
            };
          try {
            if (!0 !== cF(KF, IF, [IF])) return tF;
            const FF = new GF(JF);
            cF(QF, kF, [FF]), pF = FF
          } catch {
            return tF
          }
          return MF = cF, VF
        }()), KF = uF(FF, cF, IF)
      } catch (YF) {
        throw fF = tF, YF
      }
      return aF = xF, KF
    }
    let PF = uF;

    function TF() {
      return (PF === uF ? 0 : 3) + aF
    }

    function dF() {
      const FF = TF();
      return PF = uF, FF
    }

    function XF(FF) {
      PF = FF >= 3 ? qF : uF, aF = FF % 3
    }
    const yF = Function.prototype.toString,
      lF = Object.getOwnPropertyDescriptor,
      HF = Object.prototype.hasOwnProperty,
      OF = RegExp.prototype.exec,
      UF = TextEncoder.prototype.encodeInto,
      hF = String.prototype.startsWith,
      mF = Number.prototype.toString,
      nF = WeakMap.prototype.get,
      ZF = WeakMap.prototype.set,
      jF = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      NF = new TextEncoder,
      wF = new Uint8Array(1024),
      EF = 9999999,
      gF = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      WF = new WeakMap;

    function vF(FF) {
      if ("function" !== typeof FF) return "#a0.0";
      const cF = PF(nF, WF, [FF]);
      if (void 0 !== cF) return cF;
      const IF = PF(yF, FF, []),
        KF = IF.length > EF ? EF : IF.length,
        sF = `#${function(FF,cF){const IF=PF(OF,jF,[cF]);if(null===IF)return"s";const KF=IF[1];if("ProxyObject"===KF)return"p";if(""!==KF)return PF(hF,KF,["bound "])?"b":"n";try{const cF=lF(FF,"name"),IF=void 0!==cF&&PF(HF,cF,["value"])?cF.value:void 0;return"string"===typeof IF&&PF(hF,IF,["bound "])?"b":"p"}catch{return"p"}}(FF,IF)}${KF}.${function(FF){const{written:cF}=PF(UF,NF,[FF,wF]);let IF=2166136261;for(let KF=0;KF<cF;KF++)IF=(IF^wF[KF])>>>0,IF=IF+(IF<<1)+(IF<<4)+(IF<<7)+(IF<<8)+(IF<<24)>>>0;return PF(mF,IF,[36])}(IF)}`;
      return PF(ZF, WF, [FF, sF]), sF
    }

    function Fc(FF) {
      const cF = PF(OF, gF, [FF]);
      return null === cF ? FF : cF[1]
    }
    var cc = IF(2745);
    const Ic = Function.prototype.toString,
      Kc = Object.getOwnPropertyDescriptor,
      sc = RegExp.prototype.exec,
      Ac = Object.prototype.hasOwnProperty,
      uc = Set.prototype.has,
      ic = WeakMap.prototype.get,
      bc = WeakMap.prototype.set,
      oc = Reflect.get,
      rc = Object.getPrototypeOf,
      Gc = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function kc(FF, cF, IF) {
      return {
        code: FF,
        holder: cF,
        key: IF,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${IF}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Qc() {
      return Gc
    }
    const Yc = Gc?.Instance.prototype,
      zc = Gc?.Memory.prototype;

    function Bc() {
      return zc
    }
    let Jc, Sc;
    try {
      const FF = globalThis.crypto,
        cF = FF?.subtle;
      Jc = FF ? rc(FF) : void 0, Sc = cF ? rc(cF) : void 0
    } catch {}

    function Vc(FF, cF) {
      for (let IF = FF; void 0 !== IF && null !== IF; IF = rc(IF)) {
        const FF = Kc(IF, cF);
        if (FF) return FF
      }
    }
    const tc = [kc("in", Qc, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), kc("is", Qc, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), kc("co", Qc, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), kc("cs", Qc, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), kc("mo", Qc, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kc("it", Qc, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kc("me", Qc, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kc("ex", (function() {
      return Yc
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), kc("bu", Bc, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), kc("gr", Bc, "grow", {
      tier: "punished"
    }), kc("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), kc("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), kc("su", (function() {
      return Jc
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), kc("dg", (function() {
      return Sc
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Rc(FF) {
      let cF;
      try {
        const IF = oc(globalThis, FF);
        cF = "function" === typeof IF ? IF.prototype : void 0
      } catch {}
      return () => cF
    }

    function pc(FF, cF, IF) {
      return IF.map((IF => kc(FF, cF, IF)))
    }
    const fc = kc("rx", Rc("HTMLCanvasElement"), "getContext"),
      Mc = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      ec = {
        webgpu: [...pc("gd", Rc("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...pc("gq", Rc("GPUQueue"), ["submit", "writeBuffer"]), ...pc("ge", Rc("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...pc("gp", Rc("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), fc],
        webgl: [...pc("g2", Rc("WebGL2RenderingContext"), [...Mc, "drawArraysInstanced", "drawElementsInstanced"]), fc],
        webgl1: [...pc("g1", Rc("WebGLRenderingContext"), Mc), fc]
      };
    let Dc = [];
    const Lc = new WeakMap;

    function Cc(FF, cF) {
      const IF = dF();
      try {
        PF(bc, Lc, [FF, cF])
      } finally {
        XF(IF)
      }
    }

    function xc(FF) {
      try {
        const cF = iI(FF),
          IF = PF(ic, Lc, [cF]);
        return FI(IF, FF) ? ac(FF, !0) : `${ac(FF,!1)}${vF(IF??cF)}`
      } catch {
        return `${ac(FF,!1)}${vF(void 0)}`
      }
    }

    function ac(FF, cF) {
      let {
        code: IF,
        key: KF
      } = FF;
      return `wh:${IF}${cF?"-dbg":""}:${KF}`
    }

    function qc(FF) {
      return Object.values(ec).flatMap((cF => cF.map((cF => ac(cF, FF)))))
    }
    const Pc = new Set(qc(!0)),
      Tc = new Set([...qc(!1), ...Pc]),
      dc = ac(fc, !1);

    function Xc(FF) {
      Dc = ec[FF]
    }

    function yc(FF) {
      const cF = dF();
      try {
        return lc(FF) || lc(Fc(FF))
      } finally {
        XF(cF)
      }
    }

    function lc(FF) {
      return PF(uc, Tc, [FF])
    }

    function Hc(FF) {
      return new Set(tc.filter((cF => cF.tier === FF)).map((FF => `wh:${FF.code}`)))
    }
    const Oc = Hc("punished"),
      Uc = !1,
      hc = new Set(cc.b),
      mc = Hc("weighted");

    function nc(FF) {
      const cF = dF();
      try {
        return jc(Fc(FF))
      } finally {
        XF(cF)
      }
    }

    function Zc(FF) {
      const cF = dF();
      try {
        return Fc(FF)
      } finally {
        XF(cF)
      }
    }

    function jc(FF) {
      return PF(uc, mc, [FF])
    }

    function Nc(FF) {
      const cF = dF();
      try {
        return wc(FF)
      } finally {
        XF(cF)
      }
    }

    function wc(FF) {
      return PF(uc, hc, [FF])
    }

    function Ec(FF) {
      return "wb" === FF || PF(uc, Oc, [FF])
    }

    function gc(FF) {
      const cF = dF();
      try {
        return Ec(FF) || wc(FF)
      } finally {
        XF(cF)
      }
    }

    function Wc(FF) {
      const cF = dF();
      try {
        return "wb" === FF || Uc && Ec(FF)
      } finally {
        XF(cF)
      }
    }

    function vc(FF, cF) {
      let {
        isGetter: IF
      } = cF;
      const KF = Kc(FF, IF ? "get" : "value");
      return void 0 === KF ? void 0 : KF.value
    }

    function FI(FF, cF) {
      let {
        isConstructor: IF,
        native: KF
      } = cF;
      return "function" === typeof FF && (!(!IF && PF(Ac, FF, ["prototype"])) && null !== PF(sc, KF, [PF(Ic, FF, [])]))
    }

    function cI(FF, cF) {
      return FI(FF, kc("", (() => {}), cF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let II = null,
      KI = !1;

    function sI() {
      try {
        return globalThis.WebAssembly === Gc
      } catch {
        return !1
      }
    }

    function AI(FF) {
      try {
        return function(FF) {
          const {
            holder: cF,
            key: IF,
            onNamespace: KF,
            inSecureContext: sF
          } = FF, AF = cF(), uF = Vc(AF, IF);
          if (!uF) return !(sF && !0 === globalThis.isSecureContext);
          const iF = vc(uF, FF);
          if (!FI(iF, FF)) return !1;
          if (KF) {
            const cF = globalThis.WebAssembly;
            if (cF !== AF && null !== cF && ("object" === typeof cF || "function" === typeof cF)) {
              const KF = oc(cF, IF);
              return KF === iF || void 0 === KF || FI(KF, FF)
            }
          }
          return !0
        }(FF)
      } catch {
        return !1
      }
    }

    function uI(FF) {
      const cF = `wh:${FF.code}`;
      if ("punished" === FF.tier) return cF;
      try {
        return `${cF}${vF(iI(FF))}`
      } catch {
        return `${cF}${vF(void 0)}`
      }
    }

    function iI(FF) {
      const cF = Vc(FF.holder(), FF.key),
        IF = void 0 === cF ? void 0 : vc(cF, FF);
      return FF.onNamespace && !sI() && FI(IF, FF) ? oc(globalThis.WebAssembly, FF.key) : IF
    }

    function bI(FF) {
      if (Ec(FF)) return 5;
      const cF = Fc(FF);
      return jc(cF) ? 4 : wc(FF) ? 3 : lc(cF) ? function(FF) {
        return PF(uc, Pc, [FF])
      }(cF) ? -1 : cF === dc ? 0 : 1 : 2
    }

    function oI() {
      const FF = function() {
        const FF = TF();
        return fF === SF || fF === VF ? (PF = qF, aF = CF) : PF = uF, FF
      }();
      try {
        if (null === II || !Ec(II)) {
          const FF = function() {
            if (void 0 === Gc) return null;
            let FF = sI() ? null : "wh:wa";
            const cF = cF => {
              null !== cF && (null === FF || bI(cF) > bI(FF)) && (FF = cF)
            };
            for (let IF = 0; IF < tc.length; IF++) {
              const FF = tc[IF];
              void 0 === FF || AI(FF) || cF(uI(FF))
            }
            cF((0, cc.h)());
            for (let IF = 0; IF < Dc.length; IF++) {
              const FF = Dc[IF];
              void 0 === FF || AI(FF) || cF(xc(FF))
            }
            return FF
          }();
          (null === II || null !== FF && bI(FF) > bI(II)) && (II = FF)
        }
      } finally {
        XF(FF)
      }
    }

    function rI() {
      KI = !0
    }

    function GI() {
      if (KI) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && oI(), null !== II) return II;
      if (void 0 === Gc) return "wn:unsupported";
      const FF = (0, KF.p)();
      return null === FF ? null : `wn:${FF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);