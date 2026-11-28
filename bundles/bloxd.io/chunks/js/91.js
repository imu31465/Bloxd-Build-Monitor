export const id = 91;
export const ids = [91];
export const modules = {
  5560: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => lZ,
      f: () => hc,
      g: () => UZ,
      h: () => Zc,
      l: () => mZ,
      m: () => TZ,
      o: () => YZ,
      q: () => DZ,
      s: () => vZ,
      v: () => ic,
      y: () => Fc,
      C: () => BZ,
      G: () => MZ
    });
    var eJ = cJ(2407);
    const sJ = Function.prototype.toString,
      nJ = RegExp.prototype.exec,
      WJ = Reflect.apply,
      PJ = Function.prototype.call,
      xJ = Function.prototype.apply,
      FJ = Function.prototype.bind,
      iJ = Object.defineProperty,
      hJ = Uint8Array;
    let SJ, RJ;
    try {
      SJ = globalThis.crypto, RJ = void 0 === SJ || null === SJ ? void 0 : SJ.getRandomValues
    } catch {}
    const CJ = "bloxdBindApply";
    let tJ;
    try {
      const JJ = PJ;
      iJ(JJ, CJ, {
        __proto__: null,
        value: FJ,
        configurable: !0
      });
      try {
        tJ = JJ[CJ](xJ)
      } finally {
        delete JJ[CJ]
      }
    } catch {}
    const gJ = 16,
      pJ = 256,
      qJ = 0,
      jJ = 1,
      IJ = 2,
      wJ = 3;
    let LJ, AJ = qJ,
      bJ = WJ,
      EJ = 0;

    function HJ(JJ, ZJ) {
      return JJ === `function ${ZJ}() { [native code] }` || JJ === `function ${ZJ}() {\n    [native code]\n}`
    }
    const aJ = 0,
      vJ = 1,
      zJ = 2;
    let QJ = aJ;

    function VJ(JJ, ZJ, cJ) {
      if (QJ === zJ && AJ === jJ && ! function() {
          const JJ = LJ;
          return EJ >= pJ && (bJ(RJ, SJ, [JJ]), EJ = 0), JJ[EJ++] < 256 / gJ
        }()) return function(JJ, ZJ, cJ) {
        return bJ(JJ, ZJ, cJ ?? 0)
      }(...arguments);
      if (QJ === aJ || AJ === IJ) return WJ(JJ, ZJ, cJ);
      let eJ;
      QJ = aJ;
      try {
        AJ === qJ && (AJ = wJ, AJ = function() {
          const JJ = WJ(sJ, WJ, []);
          if (HJ(JJ, "apply")) return IJ;
          if (null === WJ(nJ, /\(\.\.\.arguments\)/, [JJ]) && null === WJ(nJ, /^function\s*\(\.\.\.[\w$]+\)/, [JJ])) return IJ;
          if ("function" !== typeof tJ || "function" !== typeof PJ || "function" !== typeof xJ || "function" !== typeof FJ || "function" !== typeof iJ || "function" !== typeof RJ || "function" !== typeof hJ || !HJ(WJ(sJ, PJ, []), "call") || !HJ(WJ(sJ, xJ, []), "apply") || !HJ(WJ(sJ, FJ, []), "bind") || !HJ(WJ(sJ, iJ, []), "defineProperty") || !HJ(WJ(sJ, RJ, []), "getRandomValues") || !HJ(WJ(sJ, hJ, []), "Uint8Array")) return IJ;
          const ZJ = tJ,
            cJ = {},
            eJ = function(JJ) {
              return this === cJ && JJ === cJ
            };
          try {
            if (!0 !== ZJ(eJ, cJ, [cJ])) return IJ;
            const JJ = new hJ(pJ);
            ZJ(RJ, SJ, [JJ]), LJ = JJ
          } catch {
            return IJ
          }
          return bJ = ZJ, jJ
        }()), eJ = WJ(JJ, ZJ, cJ)
      } catch (CJ) {
        throw AJ = IJ, CJ
      }
      return QJ = zJ, eJ
    }
    let GJ = WJ;

    function kJ() {
      return (GJ === WJ ? 0 : 3) + QJ
    }

    function dJ() {
      const JJ = kJ();
      return GJ = WJ, JJ
    }

    function MJ(JJ) {
      GJ = JJ >= 3 ? VJ : WJ, QJ = JJ % 3
    }
    const YJ = Function.prototype.toString,
      uJ = Object.getOwnPropertyDescriptor,
      OJ = Object.prototype.hasOwnProperty,
      KJ = RegExp.prototype.exec,
      lJ = TextEncoder.prototype.encodeInto,
      NJ = String.prototype.startsWith,
      yJ = Number.prototype.toString,
      DJ = WeakMap.prototype.get,
      BJ = WeakMap.prototype.set,
      rJ = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      mJ = new TextEncoder,
      fJ = new Uint8Array(1024),
      XJ = 9999999,
      UJ = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      TJ = new WeakMap;

    function oJ(JJ) {
      if ("function" !== typeof JJ) return "#a0.0";
      const ZJ = GJ(DJ, TJ, [JJ]);
      if (void 0 !== ZJ) return ZJ;
      const cJ = GJ(YJ, JJ, []),
        eJ = cJ.length > XJ ? XJ : cJ.length,
        sJ = `#${function(JJ,ZJ){const cJ=GJ(KJ,rJ,[ZJ]);if(null===cJ)return"s";const eJ=cJ[1];if("ProxyObject"===eJ)return"p";if(""!==eJ)return GJ(NJ,eJ,["bound "])?"b":"n";try{const ZJ=uJ(JJ,"name"),cJ=void 0!==ZJ&&GJ(OJ,ZJ,["value"])?ZJ.value:void 0;return"string"===typeof cJ&&GJ(NJ,cJ,["bound "])?"b":"p"}catch{return"p"}}(JJ,cJ)}${eJ}.${function(JJ){const{written:ZJ}=GJ(lJ,mJ,[JJ,fJ]);let cJ=2166136261;for(let eJ=0;eJ<ZJ;eJ++)cJ=(cJ^fJ[eJ])>>>0,cJ=cJ+(cJ<<1)+(cJ<<4)+(cJ<<7)+(cJ<<8)+(cJ<<24)>>>0;return GJ(yJ,cJ,[36])}(cJ)}`;
      return GJ(BJ, TJ, [JJ, sJ]), sJ
    }

    function JZ(JJ) {
      const ZJ = GJ(KJ, UJ, [JJ]);
      return null === ZJ ? JJ : ZJ[1]
    }
    var ZZ = cJ(2426);
    const cZ = Function.prototype.toString,
      eZ = Object.getOwnPropertyDescriptor,
      sZ = RegExp.prototype.exec,
      nZ = Object.prototype.hasOwnProperty,
      WZ = Set.prototype.has,
      PZ = WeakMap.prototype.get,
      xZ = WeakMap.prototype.set,
      FZ = Reflect.get,
      iZ = Object.getPrototypeOf,
      hZ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function SZ(JJ, ZJ, cJ) {
      return {
        code: JJ,
        holder: ZJ,
        key: cJ,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${cJ}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function RZ() {
      return hZ
    }
    const CZ = hZ?.Instance.prototype,
      tZ = hZ?.Memory.prototype;

    function gZ() {
      return tZ
    }
    let pZ, qZ;
    try {
      const JJ = globalThis.crypto,
        ZJ = JJ?.subtle;
      pZ = JJ ? iZ(JJ) : void 0, qZ = ZJ ? iZ(ZJ) : void 0
    } catch {}

    function jZ(JJ, ZJ) {
      for (let cJ = JJ; void 0 !== cJ && null !== cJ; cJ = iZ(cJ)) {
        const JJ = eZ(cJ, ZJ);
        if (JJ) return JJ
      }
    }
    const IZ = [SZ("in", RZ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), SZ("is", RZ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), SZ("co", RZ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), SZ("cs", RZ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), SZ("mo", RZ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), SZ("it", RZ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), SZ("me", RZ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), SZ("ex", (function() {
      return CZ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), SZ("bu", gZ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), SZ("gr", gZ, "grow", {
      tier: "punished"
    }), SZ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), SZ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), SZ("su", (function() {
      return pZ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), SZ("dg", (function() {
      return qZ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function wZ(JJ) {
      let ZJ;
      try {
        const cJ = FZ(globalThis, JJ);
        ZJ = "function" === typeof cJ ? cJ.prototype : void 0
      } catch {}
      return () => ZJ
    }

    function LZ(JJ, ZJ, cJ) {
      return cJ.map((cJ => SZ(JJ, ZJ, cJ)))
    }
    const AZ = SZ("rx", wZ("HTMLCanvasElement"), "getContext"),
      bZ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      EZ = {
        webgpu: [...LZ("gd", wZ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...LZ("gq", wZ("GPUQueue"), ["submit", "writeBuffer"]), ...LZ("ge", wZ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...LZ("gp", wZ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), AZ],
        webgl: [...LZ("g2", wZ("WebGL2RenderingContext"), [...bZ, "drawArraysInstanced", "drawElementsInstanced"]), AZ],
        webgl1: [...LZ("g1", wZ("WebGLRenderingContext"), bZ), AZ]
      };
    let HZ = [];
    const aZ = new WeakMap;

    function vZ(JJ, ZJ) {
      const cJ = dJ();
      try {
        GJ(xZ, aZ, [JJ, ZJ])
      } finally {
        MJ(cJ)
      }
    }

    function zZ(JJ) {
      try {
        const ZJ = Pc(JJ),
          cJ = GJ(PZ, aZ, [ZJ]);
        return Jc(cJ, JJ) ? QZ(JJ, !0) : `${QZ(JJ,!1)}${oJ(cJ??ZJ)}`
      } catch {
        return `${QZ(JJ,!1)}${oJ(void 0)}`
      }
    }

    function QZ(JJ, ZJ) {
      let {
        code: cJ,
        key: eJ
      } = JJ;
      return `wh:${cJ}${ZJ?"-dbg":""}:${eJ}`
    }

    function VZ(JJ) {
      return Object.values(EZ).flatMap((ZJ => ZJ.map((ZJ => QZ(ZJ, JJ)))))
    }
    const GZ = new Set(VZ(!0)),
      kZ = new Set([...VZ(!1), ...GZ]),
      dZ = QZ(AZ, !1);

    function MZ(JJ) {
      HZ = EZ[JJ]
    }

    function YZ(JJ) {
      const ZJ = dJ();
      try {
        return uZ(JJ) || uZ(JZ(JJ))
      } finally {
        MJ(ZJ)
      }
    }

    function uZ(JJ) {
      return GJ(WZ, kZ, [JJ])
    }

    function OZ(JJ) {
      return new Set(IZ.filter((ZJ => ZJ.tier === JJ)).map((JJ => `wh:${JJ.code}`)))
    }
    const KZ = OZ("punished"),
      lZ = !1,
      NZ = new Set(ZZ.e),
      yZ = OZ("weighted");

    function DZ(JJ) {
      const ZJ = dJ();
      try {
        return rZ(JZ(JJ))
      } finally {
        MJ(ZJ)
      }
    }

    function BZ(JJ) {
      const ZJ = dJ();
      try {
        return JZ(JJ)
      } finally {
        MJ(ZJ)
      }
    }

    function rZ(JJ) {
      return GJ(WZ, yZ, [JJ])
    }

    function mZ(JJ) {
      const ZJ = dJ();
      try {
        return fZ(JJ)
      } finally {
        MJ(ZJ)
      }
    }

    function fZ(JJ) {
      return GJ(WZ, NZ, [JJ])
    }

    function XZ(JJ) {
      return "wb" === JJ || GJ(WZ, KZ, [JJ])
    }

    function UZ(JJ) {
      const ZJ = dJ();
      try {
        return XZ(JJ) || fZ(JJ)
      } finally {
        MJ(ZJ)
      }
    }

    function TZ(JJ) {
      const ZJ = dJ();
      try {
        return "wb" === JJ || lZ && XZ(JJ)
      } finally {
        MJ(ZJ)
      }
    }

    function oZ(JJ, ZJ) {
      let {
        isGetter: cJ
      } = ZJ;
      const eJ = eZ(JJ, cJ ? "get" : "value");
      return void 0 === eJ ? void 0 : eJ.value
    }

    function Jc(JJ, ZJ) {
      let {
        isConstructor: cJ,
        native: eJ
      } = ZJ;
      return "function" === typeof JJ && (!(!cJ && GJ(nZ, JJ, ["prototype"])) && null !== GJ(sZ, eJ, [GJ(cZ, JJ, [])]))
    }

    function Zc(JJ, ZJ) {
      return Jc(JJ, SZ("", (() => {}), ZJ, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let cc = null,
      ec = !1;

    function sc() {
      try {
        return globalThis.WebAssembly === hZ
      } catch {
        return !1
      }
    }

    function nc(JJ) {
      try {
        return function(JJ) {
          const {
            holder: ZJ,
            key: cJ,
            onNamespace: eJ,
            inSecureContext: sJ
          } = JJ, nJ = ZJ(), WJ = jZ(nJ, cJ);
          if (!WJ) return !(sJ && !0 === globalThis.isSecureContext);
          const PJ = oZ(WJ, JJ);
          if (!Jc(PJ, JJ)) return !1;
          if (eJ) {
            const ZJ = globalThis.WebAssembly;
            if (ZJ !== nJ && null !== ZJ && ("object" === typeof ZJ || "function" === typeof ZJ)) {
              const eJ = FZ(ZJ, cJ);
              return eJ === PJ || void 0 === eJ || Jc(eJ, JJ)
            }
          }
          return !0
        }(JJ)
      } catch {
        return !1
      }
    }

    function Wc(JJ) {
      const ZJ = `wh:${JJ.code}`;
      if ("punished" === JJ.tier) return ZJ;
      try {
        return `${ZJ}${oJ(Pc(JJ))}`
      } catch {
        return `${ZJ}${oJ(void 0)}`
      }
    }

    function Pc(JJ) {
      const ZJ = jZ(JJ.holder(), JJ.key),
        cJ = void 0 === ZJ ? void 0 : oZ(ZJ, JJ);
      return JJ.onNamespace && !sc() && Jc(cJ, JJ) ? FZ(globalThis.WebAssembly, JJ.key) : cJ
    }

    function xc(JJ) {
      if (XZ(JJ)) return 5;
      const ZJ = JZ(JJ);
      return rZ(ZJ) ? 4 : fZ(JJ) ? 3 : uZ(ZJ) ? function(JJ) {
        return GJ(WZ, GZ, [JJ])
      }(ZJ) ? -1 : ZJ === dZ ? 0 : 1 : 2
    }

    function Fc() {
      const JJ = function() {
        const JJ = kJ();
        return AJ === qJ || AJ === jJ ? (GJ = VJ, QJ = vJ) : GJ = WJ, JJ
      }();
      try {
        if (null === cc || !XZ(cc)) {
          const JJ = function() {
            if (void 0 === hZ) return null;
            let JJ = sc() ? null : "wh:wa";
            const ZJ = ZJ => {
              null !== ZJ && (null === JJ || xc(ZJ) > xc(JJ)) && (JJ = ZJ)
            };
            for (let cJ = 0; cJ < IZ.length; cJ++) {
              const JJ = IZ[cJ];
              void 0 === JJ || nc(JJ) || ZJ(Wc(JJ))
            }
            ZJ((0, ZZ.m)());
            for (let cJ = 0; cJ < HZ.length; cJ++) {
              const JJ = HZ[cJ];
              void 0 === JJ || nc(JJ) || ZJ(zZ(JJ))
            }
            return JJ
          }();
          (null === cc || null !== JJ && xc(JJ) > xc(cc)) && (cc = JJ)
        }
      } finally {
        MJ(JJ)
      }
    }

    function ic() {
      ec = !0
    }

    function hc() {
      if (ec) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Fc(), null !== cc) return cc;
      if (void 0 === hZ) return "wn:unsupported";
      const JJ = (0, eJ.o)();
      return null === JJ ? null : `wn:${JJ}`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);