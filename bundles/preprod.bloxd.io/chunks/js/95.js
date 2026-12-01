export const id = 95;
export const ids = [95];
export const modules = {
  5933: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => Aj,
      h: () => qp,
      j: () => kj,
      l: () => jp,
      n: () => cj,
      o: () => Pj,
      p: () => Ej,
      t: () => Gj,
      u: () => Ij,
      y: () => Cp,
      C: () => zp,
      F: () => Sj,
      J: () => Vj
    });
    var HF = pF(2530);
    const oF = Function.prototype.toString,
      vF = RegExp.prototype.exec,
      WF = Reflect.apply,
      tF = Function.prototype.call,
      KF = Function.prototype.apply,
      zF = Function.prototype.bind,
      CF = Object.defineProperty,
      qF = Uint8Array;
    let gF, iF;
    try {
      gF = globalThis.crypto, iF = void 0 === gF || null === gF ? void 0 : gF.getRandomValues
    } catch {}
    const lF = "bloxdBindApply";
    let sF;
    try {
      const FF = tF;
      CF(FF, lF, {
        __proto__: null,
        value: zF,
        configurable: !0
      });
      try {
        sF = FF[lF](KF)
      } finally {
        delete FF[lF]
      }
    } catch {}
    const ZF = 16,
      yF = 256,
      JF = 0,
      RF = 1,
      DF = 2,
      hF = 3;
    let bF, OF = JF,
      YF = WF,
      XF = 0;

    function QF(FF, jF) {
      return FF === `function ${jF}() { [native code] }` || FF === `function ${jF}() {\n    [native code]\n}`
    }
    const mF = 0,
      IF = 1,
      MF = 2;
    let TF = mF;

    function LF(FF, jF, pF) {
      if (TF === MF && OF === RF && ! function() {
          const FF = bF;
          return XF >= yF && (YF(iF, gF, [FF]), XF = 0), FF[XF++] < 256 / ZF
        }()) return function(FF, jF, pF) {
        return YF(FF, jF, pF ?? 0)
      }(...arguments);
      if (TF === mF || OF === DF) return WF(FF, jF, pF);
      let HF;
      TF = mF;
      try {
        OF === JF && (OF = hF, OF = function() {
          const FF = WF(oF, WF, []);
          if (QF(FF, "apply")) return DF;
          if (null === WF(vF, /\(\.\.\.arguments\)/, [FF]) && null === WF(vF, /^function\s*\(\.\.\.[\w$]+\)/, [FF])) return DF;
          if ("function" !== typeof sF || "function" !== typeof tF || "function" !== typeof KF || "function" !== typeof zF || "function" !== typeof CF || "function" !== typeof iF || "function" !== typeof qF || !QF(WF(oF, tF, []), "call") || !QF(WF(oF, KF, []), "apply") || !QF(WF(oF, zF, []), "bind") || !QF(WF(oF, CF, []), "defineProperty") || !QF(WF(oF, iF, []), "getRandomValues") || !QF(WF(oF, qF, []), "Uint8Array")) return DF;
          const jF = sF,
            pF = {},
            HF = function(FF) {
              return this === pF && FF === pF
            };
          try {
            if (!0 !== jF(HF, pF, [pF])) return DF;
            const FF = new qF(yF);
            jF(iF, gF, [FF]), bF = FF
          } catch {
            return DF
          }
          return YF = jF, RF
        }()), HF = WF(FF, jF, pF)
      } catch (lF) {
        throw OF = DF, lF
      }
      return TF = MF, HF
    }
    let xF = WF;

    function fF() {
      return (xF === WF ? 0 : 3) + TF
    }

    function aF() {
      const FF = fF();
      return xF = WF, FF
    }

    function VF(FF) {
      xF = FF >= 3 ? LF : WF, TF = FF % 3
    }
    const EF = Function.prototype.toString,
      dF = Object.getOwnPropertyDescriptor,
      nF = Object.prototype.hasOwnProperty,
      BF = RegExp.prototype.exec,
      AF = TextEncoder.prototype.encodeInto,
      UF = String.prototype.startsWith,
      eF = Number.prototype.toString,
      GF = WeakMap.prototype.get,
      SF = WeakMap.prototype.set,
      wF = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      cF = new TextEncoder,
      uF = new Uint8Array(1024),
      rF = 9999999,
      kF = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      PF = new WeakMap;

    function NF(FF) {
      if ("function" !== typeof FF) return "#a0.0";
      const jF = xF(GF, PF, [FF]);
      if (void 0 !== jF) return jF;
      const pF = xF(EF, FF, []),
        HF = pF.length > rF ? rF : pF.length,
        oF = `#${function(FF,jF){const pF=xF(BF,wF,[jF]);if(null===pF)return"s";const HF=pF[1];if("ProxyObject"===HF)return"p";if(""!==HF)return xF(UF,HF,["bound "])?"b":"n";try{const jF=dF(FF,"name"),pF=void 0!==jF&&xF(nF,jF,["value"])?jF.value:void 0;return"string"===typeof pF&&xF(UF,pF,["bound "])?"b":"p"}catch{return"p"}}(FF,pF)}${HF}.${function(FF){const{written:jF}=xF(AF,cF,[FF,uF]);let pF=2166136261;for(let HF=0;HF<jF;HF++)pF=(pF^uF[HF])>>>0,pF=pF+(pF<<1)+(pF<<4)+(pF<<7)+(pF<<8)+(pF<<24)>>>0;return xF(eF,pF,[36])}(pF)}`;
      return xF(SF, PF, [FF, oF]), oF
    }

    function Fj(FF) {
      const jF = xF(BF, kF, [FF]);
      return null === jF ? FF : jF[1]
    }
    var jj = pF(2539);
    const pj = Function.prototype.toString,
      Hj = Object.getOwnPropertyDescriptor,
      oj = RegExp.prototype.exec,
      vj = Object.prototype.hasOwnProperty,
      Wj = Set.prototype.has,
      tj = WeakMap.prototype.get,
      Kj = WeakMap.prototype.set,
      zj = Reflect.get,
      Cj = Object.getPrototypeOf,
      qj = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function gj(FF, jF, pF) {
      return {
        code: FF,
        holder: jF,
        key: pF,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${pF}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function ij() {
      return qj
    }
    const lj = qj?.Instance.prototype,
      sj = qj?.Memory.prototype;

    function Zj() {
      return sj
    }
    let yj, Jj;
    try {
      const FF = globalThis.crypto,
        jF = FF?.subtle;
      yj = FF ? Cj(FF) : void 0, Jj = jF ? Cj(jF) : void 0
    } catch {}

    function Rj(FF, jF) {
      for (let pF = FF; void 0 !== pF && null !== pF; pF = Cj(pF)) {
        const FF = Hj(pF, jF);
        if (FF) return FF
      }
    }
    const Dj = [gj("in", ij, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), gj("is", ij, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), gj("co", ij, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), gj("cs", ij, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), gj("mo", ij, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gj("it", ij, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gj("me", ij, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gj("ex", (function() {
      return lj
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), gj("bu", Zj, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), gj("gr", Zj, "grow", {
      tier: "punished"
    }), gj("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), gj("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), gj("su", (function() {
      return yj
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), gj("dg", (function() {
      return Jj
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function hj(FF) {
      let jF;
      try {
        const pF = zj(globalThis, FF);
        jF = "function" === typeof pF ? pF.prototype : void 0
      } catch {}
      return () => jF
    }

    function bj(FF, jF, pF) {
      return pF.map((pF => gj(FF, jF, pF)))
    }
    const Oj = gj("rx", hj("HTMLCanvasElement"), "getContext"),
      Yj = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Xj = {
        webgpu: [...bj("gd", hj("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...bj("gq", hj("GPUQueue"), ["submit", "writeBuffer"]), ...bj("ge", hj("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...bj("gp", hj("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Oj],
        webgl: [...bj("g2", hj("WebGL2RenderingContext"), [...Yj, "drawArraysInstanced", "drawElementsInstanced"]), Oj],
        webgl1: [...bj("g1", hj("WebGLRenderingContext"), Yj), Oj]
      };
    let Qj = [];
    const mj = new WeakMap;

    function Ij(FF, jF) {
      const pF = aF();
      try {
        xF(Kj, mj, [FF, jF])
      } finally {
        VF(pF)
      }
    }

    function Mj(FF) {
      try {
        const jF = tp(FF),
          pF = xF(tj, mj, [jF]);
        return Fp(pF, FF) ? Tj(FF, !0) : `${Tj(FF,!1)}${NF(pF??jF)}`
      } catch {
        return `${Tj(FF,!1)}${NF(void 0)}`
      }
    }

    function Tj(FF, jF) {
      let {
        code: pF,
        key: HF
      } = FF;
      return `wh:${pF}${jF?"-dbg":""}:${HF}`
    }

    function Lj(FF) {
      return Object.values(Xj).flatMap((jF => jF.map((jF => Tj(jF, FF)))))
    }
    const xj = new Set(Lj(!0)),
      fj = new Set([...Lj(!1), ...xj]),
      aj = Tj(Oj, !1);

    function Vj(FF) {
      Qj = Xj[FF]
    }

    function Ej(FF) {
      const jF = aF();
      try {
        return dj(FF) || dj(Fj(FF))
      } finally {
        VF(jF)
      }
    }

    function dj(FF) {
      return xF(Wj, fj, [FF])
    }

    function nj(FF) {
      return new Set(Dj.filter((jF => jF.tier === FF)).map((FF => `wh:${FF.code}`)))
    }
    const Bj = nj("punished"),
      Aj = !1,
      Uj = new Set(jj.c),
      ej = nj("weighted");

    function Gj(FF) {
      const jF = aF();
      try {
        return wj(Fj(FF))
      } finally {
        VF(jF)
      }
    }

    function Sj(FF) {
      const jF = aF();
      try {
        return Fj(FF)
      } finally {
        VF(jF)
      }
    }

    function wj(FF) {
      return xF(Wj, ej, [FF])
    }

    function cj(FF) {
      const jF = aF();
      try {
        return uj(FF)
      } finally {
        VF(jF)
      }
    }

    function uj(FF) {
      return xF(Wj, Uj, [FF])
    }

    function rj(FF) {
      return "wb" === FF || xF(Wj, Bj, [FF])
    }

    function kj(FF) {
      const jF = aF();
      try {
        return rj(FF) || uj(FF)
      } finally {
        VF(jF)
      }
    }

    function Pj(FF) {
      const jF = aF();
      try {
        return "wb" === FF || Aj && rj(FF)
      } finally {
        VF(jF)
      }
    }

    function Nj(FF, jF) {
      let {
        isGetter: pF
      } = jF;
      const HF = Hj(FF, pF ? "get" : "value");
      return void 0 === HF ? void 0 : HF.value
    }

    function Fp(FF, jF) {
      let {
        isConstructor: pF,
        native: HF
      } = jF;
      return "function" === typeof FF && (!(!pF && xF(vj, FF, ["prototype"])) && null !== xF(oj, HF, [xF(pj, FF, [])]))
    }

    function jp(FF, jF) {
      return Fp(FF, gj("", (() => {}), jF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let pp = null,
      Hp = !1;

    function op() {
      try {
        return globalThis.WebAssembly === qj
      } catch {
        return !1
      }
    }

    function vp(FF) {
      try {
        return function(FF) {
          const {
            holder: jF,
            key: pF,
            onNamespace: HF,
            inSecureContext: oF
          } = FF, vF = jF(), WF = Rj(vF, pF);
          if (!WF) return !(oF && !0 === globalThis.isSecureContext);
          const tF = Nj(WF, FF);
          if (!Fp(tF, FF)) return !1;
          if (HF) {
            const jF = globalThis.WebAssembly;
            if (jF !== vF && null !== jF && ("object" === typeof jF || "function" === typeof jF)) {
              const HF = zj(jF, pF);
              return HF === tF || void 0 === HF || Fp(HF, FF)
            }
          }
          return !0
        }(FF)
      } catch {
        return !1
      }
    }

    function Wp(FF) {
      const jF = `wh:${FF.code}`;
      if ("punished" === FF.tier) return jF;
      try {
        return `${jF}${NF(tp(FF))}`
      } catch {
        return `${jF}${NF(void 0)}`
      }
    }

    function tp(FF) {
      const jF = Rj(FF.holder(), FF.key),
        pF = void 0 === jF ? void 0 : Nj(jF, FF);
      return FF.onNamespace && !op() && Fp(pF, FF) ? zj(globalThis.WebAssembly, FF.key) : pF
    }

    function Kp(FF) {
      if (rj(FF)) return 5;
      const jF = Fj(FF);
      return wj(jF) ? 4 : uj(FF) ? 3 : dj(jF) ? function(FF) {
        return xF(Wj, xj, [FF])
      }(jF) ? -1 : jF === aj ? 0 : 1 : 2
    }

    function zp() {
      const FF = function() {
        const FF = fF();
        return OF === JF || OF === RF ? (xF = LF, TF = IF) : xF = WF, FF
      }();
      try {
        if (null === pp || !rj(pp)) {
          const FF = function() {
            if (void 0 === qj) return null;
            let FF = op() ? null : "wh:wa";
            const jF = jF => {
              null !== jF && (null === FF || Kp(jF) > Kp(FF)) && (FF = jF)
            };
            for (let pF = 0; pF < Dj.length; pF++) {
              const FF = Dj[pF];
              void 0 === FF || vp(FF) || jF(Wp(FF))
            }
            jF((0, jj.n)());
            for (let pF = 0; pF < Qj.length; pF++) {
              const FF = Qj[pF];
              void 0 === FF || vp(FF) || jF(Mj(FF))
            }
            return FF
          }();
          (null === pp || null !== FF && Kp(FF) > Kp(pp)) && (pp = FF)
        }
      } finally {
        VF(FF)
      }
    }

    function Cp() {
      Hp = !0
    }

    function qp() {
      if (Hp) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && zp(), null !== pp) return pp;
      if (void 0 === qj) return "wn:unsupported";
      const FF = (0, HF.p)();
      return null === FF ? null : `wn:${FF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);