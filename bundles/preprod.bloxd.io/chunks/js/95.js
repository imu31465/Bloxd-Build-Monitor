export const id = 95;
export const ids = [95];
export const modules = {
  6085: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => hX,
      h: () => cP,
      j: () => xX,
      n: () => XP,
      r: () => MX,
      s: () => HX,
      v: () => DX,
      y: () => JX,
      C: () => rX,
      G: () => ZP,
      J: () => jP,
      L: () => NX,
      P: () => vX
    });
    var tV = PV(2732);
    const pV = Function.prototype.toString,
      fV = RegExp.prototype.exec,
      IV = Reflect.apply,
      SV = Function.prototype.call,
      gV = Function.prototype.apply,
      jV = Function.prototype.bind,
      ZV = Object.defineProperty,
      cV = Uint8Array;
    let bV, kV;
    try {
      bV = globalThis.crypto, kV = void 0 === bV || null === bV ? void 0 : bV.getRandomValues
    } catch {}
    const LV = "bloxdBindApply";
    let TV;
    try {
      const VV = SV;
      ZV(VV, LV, {
        __proto__: null,
        value: jV,
        configurable: !0
      });
      try {
        TV = VV[LV](gV)
      } finally {
        delete VV[LV]
      }
    } catch {}
    const wV = 16,
      nV = 256,
      eV = 0,
      sV = 1,
      YV = 2,
      UV = 3;
    let CV, lV = eV,
      EV = IV,
      OV = 0;

    function FV(VV, XV) {
      return VV === `function ${XV}() { [native code] }` || VV === `function ${XV}() {\n    [native code]\n}`
    }
    const KV = 0,
      rV = 1,
      WV = 2;
    let dV = KV;

    function aV(VV, XV, PV) {
      if (dV === WV && lV === sV && ! function() {
          const VV = CV;
          return OV >= nV && (EV(kV, bV, [VV]), OV = 0), VV[OV++] < 256 / wV
        }()) return function(VV, XV, PV) {
        return EV(VV, XV, PV ?? 0)
      }(...arguments);
      if (dV === KV || lV === YV) return IV(VV, XV, PV);
      let tV;
      dV = KV;
      try {
        lV === eV && (lV = UV, lV = function() {
          const VV = IV(pV, IV, []);
          if (FV(VV, "apply")) return YV;
          if (null === IV(fV, /\(\.\.\.arguments\)/, [VV]) && null === IV(fV, /^function\s*\(\.\.\.[\w$]+\)/, [VV])) return YV;
          if ("function" !== typeof TV || "function" !== typeof SV || "function" !== typeof gV || "function" !== typeof jV || "function" !== typeof ZV || "function" !== typeof kV || "function" !== typeof cV || !FV(IV(pV, SV, []), "call") || !FV(IV(pV, gV, []), "apply") || !FV(IV(pV, jV, []), "bind") || !FV(IV(pV, ZV, []), "defineProperty") || !FV(IV(pV, kV, []), "getRandomValues") || !FV(IV(pV, cV, []), "Uint8Array")) return YV;
          const XV = TV,
            PV = {},
            tV = function(VV) {
              return this === PV && VV === PV
            };
          try {
            if (!0 !== XV(tV, PV, [PV])) return YV;
            const VV = new cV(nV);
            XV(kV, bV, [VV]), CV = VV
          } catch {
            return YV
          }
          return EV = XV, sV
        }()), tV = IV(VV, XV, PV)
      } catch (LV) {
        throw lV = YV, LV
      }
      return dV = WV, tV
    }
    let iV = IV;

    function zV() {
      return (iV === IV ? 0 : 3) + dV
    }

    function uV() {
      const VV = zV();
      return iV = IV, VV
    }

    function vV(VV) {
      iV = VV >= 3 ? aV : IV, dV = VV % 3
    }
    const DV = Function.prototype.toString,
      BV = Object.getOwnPropertyDescriptor,
      QV = Object.prototype.hasOwnProperty,
      oV = RegExp.prototype.exec,
      hV = TextEncoder.prototype.encodeInto,
      qV = String.prototype.startsWith,
      GV = Number.prototype.toString,
      JV = WeakMap.prototype.get,
      NV = WeakMap.prototype.set,
      RV = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      MV = new TextEncoder,
      AV = new Uint8Array(1024),
      yV = 9999999,
      xV = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      HV = new WeakMap;

    function mV(VV) {
      if ("function" !== typeof VV) return "#a0.0";
      const XV = iV(JV, HV, [VV]);
      if (void 0 !== XV) return XV;
      const PV = iV(DV, VV, []),
        tV = PV.length > yV ? yV : PV.length,
        pV = `#${function(VV,XV){const PV=iV(oV,RV,[XV]);if(null===PV)return"s";const tV=PV[1];if("ProxyObject"===tV)return"p";if(""!==tV)return iV(qV,tV,["bound "])?"b":"n";try{const XV=BV(VV,"name"),PV=void 0!==XV&&iV(QV,XV,["value"])?XV.value:void 0;return"string"===typeof PV&&iV(qV,PV,["bound "])?"b":"p"}catch{return"p"}}(VV,PV)}${tV}.${function(VV){const{written:XV}=iV(hV,MV,[VV,AV]);let PV=2166136261;for(let tV=0;tV<XV;tV++)PV=(PV^AV[tV])>>>0,PV=PV+(PV<<1)+(PV<<4)+(PV<<7)+(PV<<8)+(PV<<24)>>>0;return iV(GV,PV,[36])}(PV)}`;
      return iV(NV, HV, [VV, pV]), pV
    }

    function VX(VV) {
      const XV = iV(oV, xV, [VV]);
      return null === XV ? VV : XV[1]
    }
    var XX = PV(2750);
    const PX = Function.prototype.toString,
      tX = Object.getOwnPropertyDescriptor,
      pX = RegExp.prototype.exec,
      fX = Object.prototype.hasOwnProperty,
      IX = Set.prototype.has,
      SX = WeakMap.prototype.get,
      gX = WeakMap.prototype.set,
      jX = Reflect.get,
      ZX = Object.getPrototypeOf,
      cX = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function bX(VV, XV, PV) {
      return {
        code: VV,
        holder: XV,
        key: PV,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${PV}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function kX() {
      return cX
    }
    const LX = cX?.Instance.prototype,
      TX = cX?.Memory.prototype;

    function wX() {
      return TX
    }
    let nX, eX;
    try {
      const VV = globalThis.crypto,
        XV = VV?.subtle;
      nX = VV ? ZX(VV) : void 0, eX = XV ? ZX(XV) : void 0
    } catch {}

    function sX(VV, XV) {
      for (let PV = VV; void 0 !== PV && null !== PV; PV = ZX(PV)) {
        const VV = tX(PV, XV);
        if (VV) return VV
      }
    }
    const YX = [bX("in", kX, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), bX("is", kX, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), bX("co", kX, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), bX("cs", kX, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), bX("mo", kX, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), bX("it", kX, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), bX("me", kX, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), bX("ex", (function() {
      return LX
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), bX("bu", wX, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), bX("gr", wX, "grow", {
      tier: "punished"
    }), bX("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), bX("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), bX("su", (function() {
      return nX
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), bX("dg", (function() {
      return eX
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function UX(VV) {
      let XV;
      try {
        const PV = jX(globalThis, VV);
        XV = "function" === typeof PV ? PV.prototype : void 0
      } catch {}
      return () => XV
    }

    function CX(VV, XV, PV) {
      return PV.map((PV => bX(VV, XV, PV)))
    }
    const lX = bX("rx", UX("HTMLCanvasElement"), "getContext"),
      EX = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      OX = {
        webgpu: [...CX("gd", UX("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CX("gq", UX("GPUQueue"), ["submit", "writeBuffer"]), ...CX("ge", UX("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CX("gp", UX("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), lX],
        webgl: [...CX("g2", UX("WebGL2RenderingContext"), [...EX, "drawArraysInstanced", "drawElementsInstanced"]), lX],
        webgl1: [...CX("g1", UX("WebGLRenderingContext"), EX), lX]
      };
    let FX = [];
    const KX = new WeakMap;

    function rX(VV, XV) {
      const PV = uV();
      try {
        iV(gX, KX, [VV, XV])
      } finally {
        vV(PV)
      }
    }

    function WX(VV) {
      try {
        const XV = SP(VV),
          PV = iV(SX, KX, [XV]);
        return VP(PV, VV) ? dX(VV, !0) : `${dX(VV,!1)}${mV(PV??XV)}`
      } catch {
        return `${dX(VV,!1)}${mV(void 0)}`
      }
    }

    function dX(VV, XV) {
      let {
        code: PV,
        key: tV
      } = VV;
      return `wh:${PV}${XV?"-dbg":""}:${tV}`
    }

    function aX(VV) {
      return Object.values(OX).flatMap((XV => XV.map((XV => dX(XV, VV)))))
    }
    const iX = new Set(aX(!0)),
      zX = new Set([...aX(!1), ...iX]),
      uX = dX(lX, !1);

    function vX(VV) {
      FX = OX[VV]
    }

    function DX(VV) {
      const XV = uV();
      try {
        return BX(VV) || BX(VX(VV))
      } finally {
        vV(XV)
      }
    }

    function BX(VV) {
      return iV(IX, zX, [VV])
    }

    function QX(VV) {
      return new Set(YX.filter((XV => XV.tier === VV)).map((VV => `wh:${VV.code}`)))
    }
    const oX = QX("punished"),
      hX = !1,
      qX = new Set(XX.b),
      GX = QX("weighted");

    function JX(VV) {
      const XV = uV();
      try {
        return RX(VX(VV))
      } finally {
        vV(XV)
      }
    }

    function NX(VV) {
      const XV = uV();
      try {
        return VX(VV)
      } finally {
        vV(XV)
      }
    }

    function RX(VV) {
      return iV(IX, GX, [VV])
    }

    function MX(VV) {
      const XV = uV();
      try {
        return AX(VV)
      } finally {
        vV(XV)
      }
    }

    function AX(VV) {
      return iV(IX, qX, [VV])
    }

    function yX(VV) {
      return "wb" === VV || iV(IX, oX, [VV])
    }

    function xX(VV) {
      const XV = uV();
      try {
        return yX(VV) || AX(VV)
      } finally {
        vV(XV)
      }
    }

    function HX(VV) {
      const XV = uV();
      try {
        return "wb" === VV || hX && yX(VV)
      } finally {
        vV(XV)
      }
    }

    function mX(VV, XV) {
      let {
        isGetter: PV
      } = XV;
      const tV = tX(VV, PV ? "get" : "value");
      return void 0 === tV ? void 0 : tV.value
    }

    function VP(VV, XV) {
      let {
        isConstructor: PV,
        native: tV
      } = XV;
      return "function" === typeof VV && (!(!PV && iV(fX, VV, ["prototype"])) && null !== iV(pX, tV, [iV(PX, VV, [])]))
    }

    function XP(VV, XV) {
      return VP(VV, bX("", (() => {}), XV, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let PP = null,
      tP = !1;

    function pP() {
      try {
        return globalThis.WebAssembly === cX
      } catch {
        return !1
      }
    }

    function fP(VV) {
      try {
        return function(VV) {
          const {
            holder: XV,
            key: PV,
            onNamespace: tV,
            inSecureContext: pV
          } = VV, fV = XV(), IV = sX(fV, PV);
          if (!IV) return !(pV && !0 === globalThis.isSecureContext);
          const SV = mX(IV, VV);
          if (!VP(SV, VV)) return !1;
          if (tV) {
            const XV = globalThis.WebAssembly;
            if (XV !== fV && null !== XV && ("object" === typeof XV || "function" === typeof XV)) {
              const tV = jX(XV, PV);
              return tV === SV || void 0 === tV || VP(tV, VV)
            }
          }
          return !0
        }(VV)
      } catch {
        return !1
      }
    }

    function IP(VV) {
      const XV = `wh:${VV.code}`;
      if ("punished" === VV.tier) return XV;
      try {
        return `${XV}${mV(SP(VV))}`
      } catch {
        return `${XV}${mV(void 0)}`
      }
    }

    function SP(VV) {
      const XV = sX(VV.holder(), VV.key),
        PV = void 0 === XV ? void 0 : mX(XV, VV);
      return VV.onNamespace && !pP() && VP(PV, VV) ? jX(globalThis.WebAssembly, VV.key) : PV
    }

    function gP(VV) {
      if (yX(VV)) return 5;
      const XV = VX(VV);
      return RX(XV) ? 4 : AX(VV) ? 3 : BX(XV) ? function(VV) {
        return iV(IX, iX, [VV])
      }(XV) ? -1 : XV === uX ? 0 : 1 : 2
    }

    function jP() {
      const VV = function() {
        const VV = zV();
        return lV === eV || lV === sV ? (iV = aV, dV = rV) : iV = IV, VV
      }();
      try {
        if (null === PP || !yX(PP)) {
          const VV = function() {
            if (void 0 === cX) return null;
            let VV = pP() ? null : "wh:wa";
            const XV = XV => {
              null !== XV && (null === VV || gP(XV) > gP(VV)) && (VV = XV)
            };
            for (let PV = 0; PV < YX.length; PV++) {
              const VV = YX[PV];
              void 0 === VV || fP(VV) || XV(IP(VV))
            }
            XV((0, XX.j)());
            for (let PV = 0; PV < FX.length; PV++) {
              const VV = FX[PV];
              void 0 === VV || fP(VV) || XV(WX(VV))
            }
            return VV
          }();
          (null === PP || null !== VV && gP(VV) > gP(PP)) && (PP = VV)
        }
      } finally {
        vV(VV)
      }
    }

    function ZP() {
      tP = !0
    }

    function cP() {
      if (tP) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && jP(), null !== PP) return PP;
      if (void 0 === cX) return "wn:unsupported";
      const VV = (0, tV.p)();
      return null === VV ? null : `wn:${VV}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);