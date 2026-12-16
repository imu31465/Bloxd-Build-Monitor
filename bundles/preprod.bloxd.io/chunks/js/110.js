export const id = 110;
export const ids = [110];
export const modules = {
  7672: (II, JI, iI) => {
    iI.d(JI, {
      c: () => Li,
      f: () => Ii,
      j: () => vJ,
      k: () => WJ,
      o: () => Di,
      q: () => Pi,
      r: () => SJ
    });
    var pI = iI(3453);
    const rI = Function.prototype.toString,
      mI = RegExp.prototype.exec,
      EI = Reflect.apply,
      gI = Function.prototype.call,
      wI = Function.prototype.apply,
      MI = Function.prototype.bind,
      uI = Object.defineProperty,
      xI = Uint8Array;
    let kI, eI;
    try {
      kI = globalThis.crypto, eI = void 0 === kI || null === kI ? void 0 : kI.getRandomValues
    } catch {}
    const PI = "bloxdBindApply";
    let DI;
    try {
      const II = gI;
      uI(II, PI, {
        __proto__: null,
        value: MI,
        configurable: !0
      });
      try {
        DI = II[PI](wI)
      } finally {
        delete II[PI]
      }
    } catch {}
    const LI = 16,
      XI = 256,
      HI = 0,
      qI = 1,
      hI = 2,
      ZI = 3;
    let KI, yI = HI,
      cI = EI,
      nI = 0;

    function CI(II, JI) {
      return II === `function ${JI}() { [native code] }` || II === `function ${JI}() {\n    [native code]\n}`
    }
    const FI = 0,
      NI = 1,
      AI = 2;
    let VI = FI;

    function bI(II, JI, iI) {
      if (VI === AI && yI === qI && ! function() {
          const II = KI;
          return nI >= XI && (cI(eI, kI, [II]), nI = 0), II[nI++] < 256 / LI
        }()) return function(II, JI, iI) {
        return cI(II, JI, iI ?? 0)
      }(...arguments);
      if (VI === FI || yI === hI) return EI(II, JI, iI);
      let pI;
      VI = FI;
      try {
        yI === HI && (yI = ZI, yI = function() {
          const II = EI(rI, EI, []);
          if (CI(II, "apply")) return hI;
          if (null === EI(mI, /\(\.\.\.arguments\)/, [II]) && null === EI(mI, /^function\s*\(\.\.\.[\w$]+\)/, [II])) return hI;
          if ("function" !== typeof DI || "function" !== typeof gI || "function" !== typeof wI || "function" !== typeof MI || "function" !== typeof uI || "function" !== typeof eI || "function" !== typeof xI || !CI(EI(rI, gI, []), "call") || !CI(EI(rI, wI, []), "apply") || !CI(EI(rI, MI, []), "bind") || !CI(EI(rI, uI, []), "defineProperty") || !CI(EI(rI, eI, []), "getRandomValues") || !CI(EI(rI, xI, []), "Uint8Array")) return hI;
          const JI = DI,
            iI = {},
            pI = function(II) {
              return this === iI && II === iI
            };
          try {
            if (!0 !== JI(pI, iI, [iI])) return hI;
            const II = new xI(XI);
            JI(eI, kI, [II]), KI = II
          } catch {
            return hI
          }
          return cI = JI, qI
        }()), pI = EI(II, JI, iI)
      } catch (PI) {
        throw yI = hI, PI
      }
      return VI = AI, pI
    }
    let WI = EI;

    function GI() {
      return (WI === EI ? 0 : 3) + VI
    }

    function jI() {
      const II = GI();
      return WI = EI, II
    }

    function oI(II) {
      WI = II >= 3 ? bI : EI, VI = II % 3
    }
    const fI = Function.prototype.toString,
      sI = Object.getOwnPropertyDescriptor,
      tI = Object.prototype.hasOwnProperty,
      SI = RegExp.prototype.exec,
      TI = TextEncoder.prototype.encodeInto,
      dI = String.prototype.startsWith,
      aI = Number.prototype.toString,
      OI = WeakMap.prototype.get,
      YI = WeakMap.prototype.set,
      RI = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      QI = new TextEncoder,
      UI = new Uint8Array(1024),
      lI = 9999999,
      vI = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      zI = new WeakMap;

    function BI(II) {
      if ("function" !== typeof II) return "#a0.0";
      const JI = WI(OI, zI, [II]);
      if (void 0 !== JI) return JI;
      const iI = WI(fI, II, []),
        pI = iI.length > lI ? lI : iI.length,
        rI = `#${function(II,JI){const iI=WI(SI,RI,[JI]);if(null===iI)return"s";const pI=iI[1];if("ProxyObject"===pI)return"p";if(""!==pI)return WI(dI,pI,["bound "])?"b":"n";try{const JI=sI(II,"name"),iI=void 0!==JI&&WI(tI,JI,["value"])?JI.value:void 0;return"string"===typeof iI&&WI(dI,iI,["bound "])?"b":"p"}catch{return"p"}}(II,iI)}${pI}.${function(II){const{written:JI}=WI(TI,QI,[II,UI]);let iI=2166136261;for(let pI=0;pI<JI;pI++)iI=(iI^UI[pI])>>>0,iI=iI+(iI<<1)+(iI<<4)+(iI<<7)+(iI<<8)+(iI<<24)>>>0;return WI(aI,iI,[36])}(iI)}`;
      return WI(YI, zI, [II, rI]), rI
    }
    var IJ = iI(3472);

    function JJ(II, JI) {
      return "load" === JI ? `wb:${II}` : `wb:${II}:${JI}`
    }

    function iJ(II) {
      if (II.length < 2 || "w" !== II[0] || "b" !== II[1]) return null;
      if (2 === II.length) return "load";
      if (3 === II.length || ":" !== II[2]) return null;
      let JI = 3;
      for (; JI < II.length && ":" !== II[JI];) JI++;
      return JI === II.length ? "load" : pJ(II, JI + 1, "ahead") ? "ahead" : pJ(II, JI + 1, "reload") ? "reload" : "optional"
    }

    function pJ(II, JI, iI) {
      if (II.length - JI !== iI.length) return !1;
      for (let pI = 0; pI < iI.length; pI++)
        if (II[JI + pI] !== iI[pI]) return !1;
      return !0
    }

    function rJ(II) {
      return "load" === iJ(II)
    }
    const mJ = Function.prototype.toString,
      EJ = Object.getOwnPropertyDescriptor,
      gJ = RegExp.prototype.exec,
      wJ = Object.prototype.hasOwnProperty,
      MJ = Set.prototype.has,
      uJ = WeakMap.prototype.get,
      xJ = WeakMap.prototype.set,
      kJ = Reflect.get,
      eJ = Object.getPrototypeOf,
      PJ = Date.now,
      DJ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function LJ(II, JI, iI) {
      return {
        code: II,
        holder: JI,
        key: iI,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${iI}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function XJ() {
      return DJ
    }
    const HJ = DJ?.Instance.prototype,
      qJ = DJ?.Memory.prototype;

    function hJ() {
      return qJ
    }
    let ZJ, KJ;
    try {
      const II = globalThis.crypto,
        JI = II?.subtle;
      ZJ = II ? eJ(II) : void 0, KJ = JI ? eJ(JI) : void 0
    } catch {}

    function yJ(II, JI) {
      for (let iI = II; void 0 !== iI && null !== iI; iI = eJ(iI)) {
        const II = EJ(iI, JI);
        if (II) return II
      }
    }
    const cJ = [LJ("in", XJ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), LJ("is", XJ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), LJ("co", XJ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), LJ("cs", XJ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), LJ("mo", XJ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), LJ("it", XJ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), LJ("me", XJ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), LJ("ex", (function() {
      return HJ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), LJ("bu", hJ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), LJ("gr", hJ, "grow", {
      tier: "punished"
    }), LJ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), LJ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), LJ("su", (function() {
      return ZJ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), LJ("dg", (function() {
      return KJ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function nJ(II) {
      let JI;
      try {
        const iI = kJ(globalThis, II);
        JI = "function" === typeof iI ? iI.prototype : void 0
      } catch {}
      return () => JI
    }

    function CJ(II, JI, iI) {
      return iI.map((iI => LJ(II, JI, iI)))
    }
    const FJ = LJ("rx", nJ("HTMLCanvasElement"), "getContext"),
      NJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      AJ = {
        webgpu: [...CJ("gd", nJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CJ("gq", nJ("GPUQueue"), ["submit", "writeBuffer"]), ...CJ("ge", nJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CJ("gp", nJ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), FJ],
        webgl: [...CJ("g2", nJ("WebGL2RenderingContext"), [...NJ, "drawArraysInstanced", "drawElementsInstanced"]), FJ],
        webgl1: [...CJ("g1", nJ("WebGLRenderingContext"), NJ), FJ]
      };
    let VJ = [];
    const bJ = new WeakMap;

    function WJ(II, JI) {
      const iI = jI();
      try {
        WI(xJ, bJ, [II, JI])
      } finally {
        oI(iI)
      }
    }

    function GJ(II) {
      try {
        const JI = ki(II),
          iI = WI(uJ, bJ, [JI]);
        return BJ(iI, II) ? jJ(II, !0) : `${jJ(II,!1)}${BI(iI??JI)}`
      } catch {
        return `${jJ(II,!1)}${BI(void 0)}`
      }
    }

    function jJ(II, JI) {
      let {
        code: iI,
        key: pI
      } = II;
      return `wh:${iI}${JI?"-dbg":""}:${pI}`
    }

    function oJ(II) {
      return Object.values(AJ).flatMap((JI => JI.map((JI => jJ(JI, II)))))
    }
    const fJ = new Set(oJ(!0)),
      sJ = new Set([...oJ(!1), ...fJ]),
      tJ = jJ(FJ, !1);

    function SJ(II) {
      VJ = AJ[II]
    }

    function TJ(II) {
      return WI(MJ, sJ, [II])
    }

    function dJ(II) {
      return new Set(cJ.filter((JI => JI.tier === II)).map((II => `wh:${II.code}`)))
    }
    const aJ = dJ("punished"),
      OJ = !1,
      YJ = new Set(IJ.c),
      RJ = dJ("weighted");

    function QJ(II) {
      return WI(MJ, RJ, [II])
    }

    function UJ(II) {
      return WI(MJ, YJ, [II])
    }

    function lJ(II) {
      return rJ(II) || WI(MJ, aJ, [II])
    }

    function vJ(II) {
      const JI = jI();
      try {
        return rJ(II) || OJ && lJ(II)
      } finally {
        oI(JI)
      }
    }

    function zJ(II, JI) {
      let {
        isGetter: iI
      } = JI;
      const pI = EJ(II, iI ? "get" : "value");
      return void 0 === pI ? void 0 : pI.value
    }

    function BJ(II, JI) {
      let {
        isConstructor: iI,
        native: pI
      } = JI;
      return "function" === typeof II && (!(!iI && WI(wJ, II, ["prototype"])) && null !== WI(gJ, pI, [WI(mJ, II, [])]))
    }

    function Ii(II, JI) {
      return BJ(II, LJ("", (() => {}), JI, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Ji = null,
      ii = null;
    const ri = {
      __proto__: null
    };
    let mi = 0,
      Ei = null;
    const gi = 24,
      wi = 2e4;

    function Mi() {
      try {
        return globalThis.WebAssembly === DJ
      } catch {
        return !1
      }
    }

    function ui(II) {
      try {
        return function(II) {
          const {
            holder: JI,
            key: iI,
            onNamespace: pI,
            inSecureContext: rI
          } = II, mI = JI(), EI = yJ(mI, iI);
          if (!EI) return !(rI && !0 === globalThis.isSecureContext);
          const gI = zJ(EI, II);
          if (!BJ(gI, II)) return !1;
          if (pI) {
            const JI = globalThis.WebAssembly;
            if (JI !== mI && null !== JI && ("object" === typeof JI || "function" === typeof JI)) {
              const pI = kJ(JI, iI);
              return pI === gI || void 0 === pI || BJ(pI, II)
            }
          }
          return !0
        }(II)
      } catch {
        return !1
      }
    }

    function xi(II) {
      const JI = `wh:${II.code}`;
      if ("punished" === II.tier) return JI;
      try {
        return `${JI}${BI(ki(II))}`
      } catch {
        return `${JI}${BI(void 0)}`
      }
    }

    function ki(II) {
      const JI = yJ(II.holder(), II.key),
        iI = void 0 === JI ? void 0 : zJ(JI, II);
      return II.onNamespace && !Mi() && BJ(iI, II) ? kJ(globalThis.WebAssembly, II.key) : iI
    }

    function ei(II) {
      if (lJ(II)) return 5;
      const JI = function(II) {
        const JI = WI(SI, vI, [II]);
        return null === JI ? II : JI[1]
      }(II);
      return QJ(JI) ? 4 : UJ(II) ? 3 : TJ(JI) ? function(II) {
        return WI(MJ, fJ, [II])
      }(JI) ? -1 : JI === tJ ? 0 : 1 : 2
    }

    function Pi() {
      const II = function() {
        const II = GI();
        return yI === HI || yI === qI ? (WI = bI, VI = NI) : WI = EI, II
      }();
      try {
        if (null === Ji || !lJ(Ji)) {
          const II = function() {
            if (void 0 === DJ) return null;
            let II = Mi() ? null : "wh:wa";
            const JI = JI => {
              null !== JI && (null === II || ei(JI) > ei(II)) && (II = JI)
            };
            for (let iI = 0; iI < cJ.length; iI++) {
              const II = cJ[iI];
              void 0 === II || ui(II) || JI(xi(II))
            }
            JI((0, IJ.p)());
            for (let iI = 0; iI < VJ.length; iI++) {
              const II = VJ[iI];
              void 0 === II || ui(II) || JI(GJ(II))
            }
            return II
          }();
          (null === Ji || null !== II && ei(II) > ei(Ji)) && (Ji = II)
        }
      } finally {
        oI(II)
      }
    }

    function Di(II, JI) {
      if ("load" === JI) return void(ii ??= JJ(II, JI));
      const iI = JJ(II, JI);
      for (let pI = 0; pI < mi; pI++)
        if (ri[pI] === iI) return;
      mi < gi && (ri[mi++] = iI)
    }

    function Li() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== ii) return ii;
      if (II && Pi(), null !== Ji) return Ji;
      if (void 0 === DJ) return "wn:unsupported";
      const JI = (0, pI.q)();
      return null === JI ? function(II) {
        if (0 === mi) return null;
        if (II || null === Ei) {
          let II = 0;
          try {
            II = (PJ() / wi | 0) % mi
          } catch {}
          Ei = ri[II] ?? ri[0]
        }
        return Ei
      }(II) : `wn:${JI}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);