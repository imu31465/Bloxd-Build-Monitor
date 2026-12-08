export const id = 101;
export const ids = [101];
export const modules = {
  6695: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      f: () => GP,
      g: () => lP,
      k: () => fP,
      l: () => sP
    });
    var AP = RP(6697);

    function fP(PP, JP) {
      return "load" === JP ? `wb:${PP}` : `wb:${PP}:${JP}`
    }

    function sP(PP) {
      if (PP.length < 2 || "w" !== PP[0] || "b" !== PP[1]) return null;
      if (2 === PP.length) return "load";
      if (3 === PP.length || ":" !== PP[2]) return null;
      let JP = 3;
      for (; JP < PP.length && ":" !== PP[JP];) JP++;
      return JP === PP.length ? "load" : SP(PP, JP + 1, "ahead") ? "ahead" : SP(PP, JP + 1, "reload") ? "reload" : "optional"
    }

    function SP(PP, JP, RP) {
      if (PP.length - JP !== RP.length) return !1;
      for (let AP = 0; AP < RP.length; AP++)
        if (PP[JP + AP] !== RP[AP]) return !1;
      return !0
    }

    function GP(PP) {
      if (null === sP(PP) || 2 === PP.length) return null;
      const JP = PP.indexOf(":", 3),
        RP = -1 === JP ? PP.slice(3) : PP.slice(3, JP);
      return Object.prototype.hasOwnProperty.call(AP.d, RP) ? RP : "other"
    }

    function lP(PP) {
      const JP = "bloxd_wasm_";
      return "bloxd_wasm" === PP ? "core" : PP.startsWith(JP) ? PP.slice(11) : PP
    }

    function wP(PP) {
      return "load" === sP(PP)
    }
  },
  6697: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    const AP = {
      bloxd_wasm: () => "c9b29bb8051f92b671f7034d5c522e04a6e028eb1f1731a7ed200b7f5f8ed8a1",
      bloxd_wasm_client: () => "83f5b7b13745d576e1c494a92feba90187f2aabcb3f19007298c6c3781713cdb",
      bloxd_wasm_workers: () => "b418c70f677b9af77d72d17ec14ddf4d04324b9ac55723904833c9a7d1a52d72",
      bloxd_wasm_models: () => "ade2593cbc057db217b1cfeaa849b0147a7032addecf707e15bb39699124e986",
      bloxd_wasm_webgpu: () => "795a4a9f0504d0a1da9655e39cbb0e396e8dcb58be8a203f6303c62731fb6bc9",
      bloxd_wasm_webgl: () => "770485a895076e155dc13419bc6c818063663a6cd94e22cd762012eaee791213",
      bloxd_wasm_webgl1: () => "fe0540a7df6f2dd02c1dba96fcd8a365b6db05bf3406f2ab729f864ce778b3d4",
      bloxd_wasm_replay: () => "a4bd71eef0a1083decce27d1fee9939a63b17b6750b4ee50e88e54d61177247d",
      bloxd_wasm_recorder: () => "c01c0340af824738605d830a08d9310e99678828aa440dc91802a8d2ed26d5f9",
      bloxd_wasm_anim: () => "6dfc9ad20a6207878f7bfcda380aa992e4fca2c5af5418d54501dc8ffd352cdc",
      bloxd_wasm_textures: () => "e90b06c08a8f6daa2f9e633a938239af785b7b109fc43ffed0ee6044e6ee72f2",
      bloxd_wasm_shader_pack: () => "14c387cb64e52f8f80e4900ad0f6d49db48b0b6a50ad3a0e1ba8eaaef826c26d"
    }
  },
  6693: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => BJ,
      e: () => LR,
      i: () => uJ,
      m: () => AR,
      q: () => bJ,
      s: () => PR,
      w: () => qJ,
      x: () => MJ,
      z: () => OJ,
      B: () => xR,
      F: () => pR,
      I: () => UJ,
      J: () => kJ
    });
    var AP = RP(3038);
    const fP = Function.prototype.toString,
      sP = RegExp.prototype.exec,
      SP = Reflect.apply,
      GP = Function.prototype.call,
      lP = Function.prototype.apply,
      wP = Function.prototype.bind,
      IP = Object.defineProperty,
      gP = Uint8Array;
    let jP, vP;
    try {
      jP = globalThis.crypto, vP = void 0 === jP || null === jP ? void 0 : jP.getRandomValues
    } catch {}
    const yP = "bloxdBindApply";
    let zP;
    try {
      const PP = GP;
      IP(PP, yP, {
        __proto__: null,
        value: wP,
        configurable: !0
      });
      try {
        zP = PP[yP](lP)
      } finally {
        delete PP[yP]
      }
    } catch {}
    const pP = 16,
      xP = 256,
      LP = 0,
      HP = 1,
      ZP = 2,
      nP = 3;
    let DP, TP = LP,
      hP = SP,
      aP = 0;

    function YP(PP, JP) {
      return PP === `function ${JP}() { [native code] }` || PP === `function ${JP}() {\n    [native code]\n}`
    }
    const iP = 0,
      WP = 1,
      mP = 2;
    let OP = iP;

    function rP(PP, JP, RP) {
      if (OP === mP && TP === HP && ! function() {
          const PP = DP;
          return aP >= xP && (hP(vP, jP, [PP]), aP = 0), PP[aP++] < 256 / pP
        }()) return function(PP, JP, RP) {
        return hP(PP, JP, RP ?? 0)
      }(...arguments);
      if (OP === iP || TP === ZP) return SP(PP, JP, RP);
      let AP;
      OP = iP;
      try {
        TP === LP && (TP = nP, TP = function() {
          const PP = SP(fP, SP, []);
          if (YP(PP, "apply")) return ZP;
          if (null === SP(sP, /\(\.\.\.arguments\)/, [PP]) && null === SP(sP, /^function\s*\(\.\.\.[\w$]+\)/, [PP])) return ZP;
          if ("function" !== typeof zP || "function" !== typeof GP || "function" !== typeof lP || "function" !== typeof wP || "function" !== typeof IP || "function" !== typeof vP || "function" !== typeof gP || !YP(SP(fP, GP, []), "call") || !YP(SP(fP, lP, []), "apply") || !YP(SP(fP, wP, []), "bind") || !YP(SP(fP, IP, []), "defineProperty") || !YP(SP(fP, vP, []), "getRandomValues") || !YP(SP(fP, gP, []), "Uint8Array")) return ZP;
          const JP = zP,
            RP = {},
            AP = function(PP) {
              return this === RP && PP === RP
            };
          try {
            if (!0 !== JP(AP, RP, [RP])) return ZP;
            const PP = new gP(xP);
            JP(vP, jP, [PP]), DP = PP
          } catch {
            return ZP
          }
          return hP = JP, HP
        }()), AP = SP(PP, JP, RP)
      } catch (yP) {
        throw TP = ZP, yP
      }
      return OP = mP, AP
    }
    let XP = SP;

    function oP() {
      return (XP === SP ? 0 : 3) + OP
    }

    function NP() {
      const PP = oP();
      return XP = SP, PP
    }

    function cP(PP) {
      XP = PP >= 3 ? rP : SP, OP = PP % 3
    }
    const FP = Function.prototype.toString,
      kP = Object.getOwnPropertyDescriptor,
      qP = Object.prototype.hasOwnProperty,
      eP = RegExp.prototype.exec,
      dP = TextEncoder.prototype.encodeInto,
      KP = String.prototype.startsWith,
      BP = Number.prototype.toString,
      QP = WeakMap.prototype.get,
      CP = WeakMap.prototype.set,
      MP = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      UP = new TextEncoder,
      tP = new Uint8Array(1024),
      bP = 9999999,
      VP = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      EP = new WeakMap;

    function uP(PP) {
      if ("function" !== typeof PP) return "#a0.0";
      const JP = XP(QP, EP, [PP]);
      if (void 0 !== JP) return JP;
      const RP = XP(FP, PP, []),
        AP = RP.length > bP ? bP : RP.length,
        fP = `#${function(PP,JP){const RP=XP(eP,MP,[JP]);if(null===RP)return"s";const AP=RP[1];if("ProxyObject"===AP)return"p";if(""!==AP)return XP(KP,AP,["bound "])?"b":"n";try{const JP=kP(PP,"name"),RP=void 0!==JP&&XP(qP,JP,["value"])?JP.value:void 0;return"string"===typeof RP&&XP(KP,RP,["bound "])?"b":"p"}catch{return"p"}}(PP,RP)}${AP}.${function(PP){const{written:JP}=XP(dP,UP,[PP,tP]);let RP=2166136261;for(let AP=0;AP<JP;AP++)RP=(RP^tP[AP])>>>0,RP=RP+(RP<<1)+(RP<<4)+(RP<<7)+(RP<<8)+(RP<<24)>>>0;return XP(BP,RP,[36])}(RP)}`;
      return XP(CP, EP, [PP, fP]), fP
    }

    function PJ(PP) {
      const JP = XP(eP, VP, [PP]);
      return null === JP ? PP : JP[1]
    }
    var JJ = RP(3053),
      RJ = RP(6695);
    const AJ = Function.prototype.toString,
      fJ = Object.getOwnPropertyDescriptor,
      sJ = RegExp.prototype.exec,
      SJ = Object.prototype.hasOwnProperty,
      GJ = Set.prototype.has,
      lJ = WeakMap.prototype.get,
      wJ = WeakMap.prototype.set,
      IJ = Reflect.get,
      gJ = Object.getPrototypeOf,
      jJ = Date.now,
      vJ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function yJ(PP, JP, RP) {
      return {
        code: PP,
        holder: JP,
        key: RP,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${RP}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function zJ() {
      return vJ
    }
    const pJ = vJ?.Instance.prototype,
      xJ = vJ?.Memory.prototype;

    function LJ() {
      return xJ
    }
    let HJ, ZJ;
    try {
      const PP = globalThis.crypto,
        JP = PP?.subtle;
      HJ = PP ? gJ(PP) : void 0, ZJ = JP ? gJ(JP) : void 0
    } catch {}

    function nJ(PP, JP) {
      for (let RP = PP; void 0 !== RP && null !== RP; RP = gJ(RP)) {
        const PP = fJ(RP, JP);
        if (PP) return PP
      }
    }
    const DJ = [yJ("in", zJ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), yJ("is", zJ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), yJ("co", zJ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), yJ("cs", zJ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), yJ("mo", zJ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), yJ("it", zJ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), yJ("me", zJ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), yJ("ex", (function() {
      return pJ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), yJ("bu", LJ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), yJ("gr", LJ, "grow", {
      tier: "punished"
    }), yJ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), yJ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), yJ("su", (function() {
      return HJ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), yJ("dg", (function() {
      return ZJ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function TJ(PP) {
      let JP;
      try {
        const RP = IJ(globalThis, PP);
        JP = "function" === typeof RP ? RP.prototype : void 0
      } catch {}
      return () => JP
    }

    function hJ(PP, JP, RP) {
      return RP.map((RP => yJ(PP, JP, RP)))
    }
    const aJ = yJ("rx", TJ("HTMLCanvasElement"), "getContext"),
      YJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      iJ = {
        webgpu: [...hJ("gd", TJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...hJ("gq", TJ("GPUQueue"), ["submit", "writeBuffer"]), ...hJ("ge", TJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...hJ("gp", TJ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), aJ],
        webgl: [...hJ("g2", TJ("WebGL2RenderingContext"), [...YJ, "drawArraysInstanced", "drawElementsInstanced"]), aJ],
        webgl1: [...hJ("g1", TJ("WebGLRenderingContext"), YJ), aJ]
      };
    let WJ = [];
    const mJ = new WeakMap;

    function OJ(PP, JP) {
      const RP = NP();
      try {
        XP(wJ, mJ, [PP, JP])
      } finally {
        cP(RP)
      }
    }

    function rJ(PP) {
      try {
        const JP = yR(PP),
          RP = XP(lJ, mJ, [JP]);
        return RR(RP, PP) ? XJ(PP, !0) : `${XJ(PP,!1)}${uP(RP??JP)}`
      } catch {
        return `${XJ(PP,!1)}${uP(void 0)}`
      }
    }

    function XJ(PP, JP) {
      let {
        code: RP,
        key: AP
      } = PP;
      return `wh:${RP}${JP?"-dbg":""}:${AP}`
    }

    function oJ(PP) {
      return Object.values(iJ).flatMap((JP => JP.map((JP => XJ(JP, PP)))))
    }
    const NJ = new Set(oJ(!0)),
      cJ = new Set([...oJ(!1), ...NJ]),
      FJ = XJ(aJ, !1);

    function kJ(PP) {
      WJ = iJ[PP]
    }

    function qJ(PP) {
      const JP = NP();
      try {
        return eJ(PP) || eJ(PJ(PP))
      } finally {
        cP(JP)
      }
    }

    function eJ(PP) {
      return XP(GJ, cJ, [PP])
    }

    function dJ(PP) {
      return new Set(DJ.filter((JP => JP.tier === PP)).map((PP => `wh:${PP.code}`)))
    }
    const KJ = dJ("punished"),
      BJ = !1,
      QJ = new Set(JJ.c),
      CJ = dJ("weighted");

    function MJ(PP) {
      const JP = NP();
      try {
        return tJ(PJ(PP))
      } finally {
        cP(JP)
      }
    }

    function UJ(PP) {
      const JP = NP();
      try {
        return PJ(PP)
      } finally {
        cP(JP)
      }
    }

    function tJ(PP) {
      return XP(GJ, CJ, [PP])
    }

    function bJ(PP) {
      const JP = NP();
      try {
        return VJ(PP)
      } finally {
        cP(JP)
      }
    }

    function VJ(PP) {
      return XP(GJ, QJ, [PP])
    }

    function EJ(PP) {
      return (0, RJ.c)(PP) || XP(GJ, KJ, [PP])
    }

    function uJ(PP) {
      const JP = NP();
      try {
        return EJ(PP) || VJ(PP)
      } finally {
        cP(JP)
      }
    }

    function PR(PP) {
      const JP = NP();
      try {
        return (0, RJ.c)(PP) || BJ && EJ(PP)
      } finally {
        cP(JP)
      }
    }

    function JR(PP, JP) {
      let {
        isGetter: RP
      } = JP;
      const AP = fJ(PP, RP ? "get" : "value");
      return void 0 === AP ? void 0 : AP.value
    }

    function RR(PP, JP) {
      let {
        isConstructor: RP,
        native: AP
      } = JP;
      return "function" === typeof PP && (!(!RP && XP(SJ, PP, ["prototype"])) && null !== XP(sJ, AP, [XP(AJ, PP, [])]))
    }

    function AR(PP, JP) {
      return RR(PP, yJ("", (() => {}), JP, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let fR = null,
      sR = null;
    const SR = {
      __proto__: null
    };
    let GR = 0,
      lR = null;
    const wR = 24,
      IR = 2e4;

    function gR() {
      try {
        return globalThis.WebAssembly === vJ
      } catch {
        return !1
      }
    }

    function jR(PP) {
      try {
        return function(PP) {
          const {
            holder: JP,
            key: RP,
            onNamespace: AP,
            inSecureContext: fP
          } = PP, sP = JP(), SP = nJ(sP, RP);
          if (!SP) return !(fP && !0 === globalThis.isSecureContext);
          const GP = JR(SP, PP);
          if (!RR(GP, PP)) return !1;
          if (AP) {
            const JP = globalThis.WebAssembly;
            if (JP !== sP && null !== JP && ("object" === typeof JP || "function" === typeof JP)) {
              const AP = IJ(JP, RP);
              return AP === GP || void 0 === AP || RR(AP, PP)
            }
          }
          return !0
        }(PP)
      } catch {
        return !1
      }
    }

    function vR(PP) {
      const JP = `wh:${PP.code}`;
      if ("punished" === PP.tier) return JP;
      try {
        return `${JP}${uP(yR(PP))}`
      } catch {
        return `${JP}${uP(void 0)}`
      }
    }

    function yR(PP) {
      const JP = nJ(PP.holder(), PP.key),
        RP = void 0 === JP ? void 0 : JR(JP, PP);
      return PP.onNamespace && !gR() && RR(RP, PP) ? IJ(globalThis.WebAssembly, PP.key) : RP
    }

    function zR(PP) {
      if (EJ(PP)) return 5;
      const JP = PJ(PP);
      return tJ(JP) ? 4 : VJ(PP) ? 3 : eJ(JP) ? function(PP) {
        return XP(GJ, NJ, [PP])
      }(JP) ? -1 : JP === FJ ? 0 : 1 : 2
    }

    function pR() {
      const PP = function() {
        const PP = oP();
        return TP === LP || TP === HP ? (XP = rP, OP = WP) : XP = SP, PP
      }();
      try {
        if (null === fR || !EJ(fR)) {
          const PP = function() {
            if (void 0 === vJ) return null;
            let PP = gR() ? null : "wh:wa";
            const JP = JP => {
              null !== JP && (null === PP || zR(JP) > zR(PP)) && (PP = JP)
            };
            for (let RP = 0; RP < DJ.length; RP++) {
              const PP = DJ[RP];
              void 0 === PP || jR(PP) || JP(vR(PP))
            }
            JP((0, JJ.m)());
            for (let RP = 0; RP < WJ.length; RP++) {
              const PP = WJ[RP];
              void 0 === PP || jR(PP) || JP(rJ(PP))
            }
            return PP
          }();
          (null === fR || null !== PP && zR(PP) > zR(fR)) && (fR = PP)
        }
      } finally {
        cP(PP)
      }
    }

    function xR(PP, JP) {
      if ("load" === JP) return void(sR ??= (0, RJ.k)(PP, JP));
      const RP = (0, RJ.k)(PP, JP);
      for (let AP = 0; AP < GR; AP++)
        if (SR[AP] === RP) return;
      GR < wR && (SR[GR++] = RP)
    }

    function LR() {
      let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== sR) return sR;
      if (PP && pR(), null !== fR) return fR;
      if (void 0 === vJ) return "wn:unsupported";
      const JP = (0, AP.o)();
      return null === JP ? function(PP) {
        if (0 === GR) return null;
        if (PP || null === lR) {
          let PP = 0;
          try {
            PP = (jJ() / IR | 0) % GR
          } catch {}
          lR = SR[PP] ?? SR[0]
        }
        return lR
      }(PP) : `wn:${JP}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);