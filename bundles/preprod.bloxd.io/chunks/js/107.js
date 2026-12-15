export const id = 107;
export const ids = [107];
export const modules = {
  7353: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => hF,
      e: () => DF,
      i: () => wJ,
      l: () => mJ,
      n: () => yF,
      p: () => eF,
      t: () => RJ
    });
    var kD = FD(3289);
    const sD = Function.prototype.toString,
      UD = RegExp.prototype.exec,
      xD = Reflect.apply,
      dD = Function.prototype.call,
      uD = Function.prototype.apply,
      pD = Function.prototype.bind,
      zD = Object.defineProperty,
      jD = Uint8Array;
    let tD, eD;
    try {
      tD = globalThis.crypto, eD = void 0 === tD || null === tD ? void 0 : tD.getRandomValues
    } catch {}
    const yD = "bloxdBindApply";
    let hD;
    try {
      const DD = dD;
      zD(DD, yD, {
        __proto__: null,
        value: pD,
        configurable: !0
      });
      try {
        hD = DD[yD](uD)
      } finally {
        delete DD[yD]
      }
    } catch {}
    const rD = 16,
      GD = 256,
      BD = 0,
      LD = 1,
      SD = 2,
      fD = 3;
    let nD, qD = BD,
      ID = xD,
      cD = 0;

    function CD(DD, JD) {
      return DD === `function ${JD}() { [native code] }` || DD === `function ${JD}() {\n    [native code]\n}`
    }
    const ZD = 0,
      VD = 1,
      bD = 2;
    let TD = ZD;

    function iD(DD, JD, FD) {
      if (TD === bD && qD === LD && ! function() {
          const DD = nD;
          return cD >= GD && (ID(eD, tD, [DD]), cD = 0), DD[cD++] < 256 / rD
        }()) return function(DD, JD, FD) {
        return ID(DD, JD, FD ?? 0)
      }(...arguments);
      if (TD === ZD || qD === SD) return xD(DD, JD, FD);
      let kD;
      TD = ZD;
      try {
        qD === BD && (qD = fD, qD = function() {
          const DD = xD(sD, xD, []);
          if (CD(DD, "apply")) return SD;
          if (null === xD(UD, /\(\.\.\.arguments\)/, [DD]) && null === xD(UD, /^function\s*\(\.\.\.[\w$]+\)/, [DD])) return SD;
          if ("function" !== typeof hD || "function" !== typeof dD || "function" !== typeof uD || "function" !== typeof pD || "function" !== typeof zD || "function" !== typeof eD || "function" !== typeof jD || !CD(xD(sD, dD, []), "call") || !CD(xD(sD, uD, []), "apply") || !CD(xD(sD, pD, []), "bind") || !CD(xD(sD, zD, []), "defineProperty") || !CD(xD(sD, eD, []), "getRandomValues") || !CD(xD(sD, jD, []), "Uint8Array")) return SD;
          const JD = hD,
            FD = {},
            kD = function(DD) {
              return this === FD && DD === FD
            };
          try {
            if (!0 !== JD(kD, FD, [FD])) return SD;
            const DD = new jD(GD);
            JD(eD, tD, [DD]), nD = DD
          } catch {
            return SD
          }
          return ID = JD, LD
        }()), kD = xD(DD, JD, FD)
      } catch (yD) {
        throw qD = SD, yD
      }
      return TD = bD, kD
    }
    let mD = xD;

    function KD() {
      return (mD === xD ? 0 : 3) + TD
    }

    function ED() {
      const DD = KD();
      return mD = xD, DD
    }

    function YD(DD) {
      mD = DD >= 3 ? iD : xD, TD = DD % 3
    }
    const MD = Function.prototype.toString,
      ND = Object.getOwnPropertyDescriptor,
      aD = Object.prototype.hasOwnProperty,
      RD = RegExp.prototype.exec,
      HD = TextEncoder.prototype.encodeInto,
      oD = String.prototype.startsWith,
      gD = Number.prototype.toString,
      vD = WeakMap.prototype.get,
      PD = WeakMap.prototype.set,
      lD = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      OD = new TextEncoder,
      QD = new Uint8Array(1024),
      XD = 9999999,
      wD = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      WD = new WeakMap;

    function AD(DD) {
      if ("function" !== typeof DD) return "#a0.0";
      const JD = mD(vD, WD, [DD]);
      if (void 0 !== JD) return JD;
      const FD = mD(MD, DD, []),
        kD = FD.length > XD ? XD : FD.length,
        sD = `#${function(DD,JD){const FD=mD(RD,lD,[JD]);if(null===FD)return"s";const kD=FD[1];if("ProxyObject"===kD)return"p";if(""!==kD)return mD(oD,kD,["bound "])?"b":"n";try{const JD=ND(DD,"name"),FD=void 0!==JD&&mD(aD,JD,["value"])?JD.value:void 0;return"string"===typeof FD&&mD(oD,FD,["bound "])?"b":"p"}catch{return"p"}}(DD,FD)}${kD}.${function(DD){const{written:JD}=mD(HD,OD,[DD,QD]);let FD=2166136261;for(let kD=0;kD<JD;kD++)FD=(FD^QD[kD])>>>0,FD=FD+(FD<<1)+(FD<<4)+(FD<<7)+(FD<<8)+(FD<<24)>>>0;return mD(gD,FD,[36])}(FD)}`;
      return mD(PD, WD, [DD, sD]), sD
    }
    var DJ = FD(3313);

    function JJ(DD, JD) {
      return "load" === JD ? `wb:${DD}` : `wb:${DD}:${JD}`
    }

    function FJ(DD) {
      if (DD.length < 2 || "w" !== DD[0] || "b" !== DD[1]) return null;
      if (2 === DD.length) return "load";
      if (3 === DD.length || ":" !== DD[2]) return null;
      let JD = 3;
      for (; JD < DD.length && ":" !== DD[JD];) JD++;
      return JD === DD.length ? "load" : kJ(DD, JD + 1, "ahead") ? "ahead" : kJ(DD, JD + 1, "reload") ? "reload" : "optional"
    }

    function kJ(DD, JD, FD) {
      if (DD.length - JD !== FD.length) return !1;
      for (let kD = 0; kD < FD.length; kD++)
        if (DD[JD + kD] !== FD[kD]) return !1;
      return !0
    }

    function sJ(DD) {
      return "load" === FJ(DD)
    }
    const UJ = Function.prototype.toString,
      xJ = Object.getOwnPropertyDescriptor,
      dJ = RegExp.prototype.exec,
      uJ = Object.prototype.hasOwnProperty,
      pJ = Set.prototype.has,
      zJ = WeakMap.prototype.get,
      jJ = WeakMap.prototype.set,
      tJ = Reflect.get,
      eJ = Object.getPrototypeOf,
      yJ = Date.now,
      hJ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function rJ(DD, JD, FD) {
      return {
        code: DD,
        holder: JD,
        key: FD,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${FD}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function GJ() {
      return hJ
    }
    const BJ = hJ?.Instance.prototype,
      LJ = hJ?.Memory.prototype;

    function SJ() {
      return LJ
    }
    let fJ, nJ;
    try {
      const DD = globalThis.crypto,
        JD = DD?.subtle;
      fJ = DD ? eJ(DD) : void 0, nJ = JD ? eJ(JD) : void 0
    } catch {}

    function qJ(DD, JD) {
      for (let FD = DD; void 0 !== FD && null !== FD; FD = eJ(FD)) {
        const DD = xJ(FD, JD);
        if (DD) return DD
      }
    }
    const IJ = [rJ("in", GJ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), rJ("is", GJ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), rJ("co", GJ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), rJ("cs", GJ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), rJ("mo", GJ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), rJ("it", GJ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), rJ("me", GJ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), rJ("ex", (function() {
      return BJ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), rJ("bu", SJ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), rJ("gr", SJ, "grow", {
      tier: "punished"
    }), rJ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), rJ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), rJ("su", (function() {
      return fJ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), rJ("dg", (function() {
      return nJ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function cJ(DD) {
      let JD;
      try {
        const FD = tJ(globalThis, DD);
        JD = "function" === typeof FD ? FD.prototype : void 0
      } catch {}
      return () => JD
    }

    function CJ(DD, JD, FD) {
      return FD.map((FD => rJ(DD, JD, FD)))
    }
    const ZJ = rJ("rx", cJ("HTMLCanvasElement"), "getContext"),
      VJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      bJ = {
        webgpu: [...CJ("gd", cJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CJ("gq", cJ("GPUQueue"), ["submit", "writeBuffer"]), ...CJ("ge", cJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CJ("gp", cJ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), ZJ],
        webgl: [...CJ("g2", cJ("WebGL2RenderingContext"), [...VJ, "drawArraysInstanced", "drawElementsInstanced"]), ZJ],
        webgl1: [...CJ("g1", cJ("WebGLRenderingContext"), VJ), ZJ]
      };
    let TJ = [];
    const iJ = new WeakMap;

    function mJ(DD, JD) {
      const FD = ED();
      try {
        mD(jJ, iJ, [DD, JD])
      } finally {
        YD(FD)
      }
    }

    function KJ(DD) {
      try {
        const JD = jF(DD),
          FD = mD(zJ, iJ, [JD]);
        return AJ(FD, DD) ? EJ(DD, !0) : `${EJ(DD,!1)}${AD(FD??JD)}`
      } catch {
        return `${EJ(DD,!1)}${AD(void 0)}`
      }
    }

    function EJ(DD, JD) {
      let {
        code: FD,
        key: kD
      } = DD;
      return `wh:${FD}${JD?"-dbg":""}:${kD}`
    }

    function YJ(DD) {
      return Object.values(bJ).flatMap((JD => JD.map((JD => EJ(JD, DD)))))
    }
    const MJ = new Set(YJ(!0)),
      NJ = new Set([...YJ(!1), ...MJ]),
      aJ = EJ(ZJ, !1);

    function RJ(DD) {
      TJ = bJ[DD]
    }

    function HJ(DD) {
      return mD(pJ, NJ, [DD])
    }

    function oJ(DD) {
      return new Set(IJ.filter((JD => JD.tier === DD)).map((DD => `wh:${DD.code}`)))
    }
    const gJ = oJ("punished"),
      vJ = !1,
      PJ = new Set(DJ.c),
      lJ = oJ("weighted");

    function OJ(DD) {
      return mD(pJ, lJ, [DD])
    }

    function QJ(DD) {
      return mD(pJ, PJ, [DD])
    }

    function XJ(DD) {
      return sJ(DD) || mD(pJ, gJ, [DD])
    }

    function wJ(DD) {
      const JD = ED();
      try {
        return sJ(DD) || vJ && XJ(DD)
      } finally {
        YD(JD)
      }
    }

    function WJ(DD, JD) {
      let {
        isGetter: FD
      } = JD;
      const kD = xJ(DD, FD ? "get" : "value");
      return void 0 === kD ? void 0 : kD.value
    }

    function AJ(DD, JD) {
      let {
        isConstructor: FD,
        native: kD
      } = JD;
      return "function" === typeof DD && (!(!FD && mD(uJ, DD, ["prototype"])) && null !== mD(dJ, kD, [mD(UJ, DD, [])]))
    }

    function DF(DD, JD) {
      return AJ(DD, rJ("", (() => {}), JD, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let JF = null,
      FF = null;
    const kF = {
      __proto__: null
    };
    let sF = 0,
      UF = null;
    const xF = 24,
      dF = 2e4;

    function uF() {
      try {
        return globalThis.WebAssembly === hJ
      } catch {
        return !1
      }
    }

    function pF(DD) {
      try {
        return function(DD) {
          const {
            holder: JD,
            key: FD,
            onNamespace: kD,
            inSecureContext: sD
          } = DD, UD = JD(), xD = qJ(UD, FD);
          if (!xD) return !(sD && !0 === globalThis.isSecureContext);
          const dD = WJ(xD, DD);
          if (!AJ(dD, DD)) return !1;
          if (kD) {
            const JD = globalThis.WebAssembly;
            if (JD !== UD && null !== JD && ("object" === typeof JD || "function" === typeof JD)) {
              const kD = tJ(JD, FD);
              return kD === dD || void 0 === kD || AJ(kD, DD)
            }
          }
          return !0
        }(DD)
      } catch {
        return !1
      }
    }

    function zF(DD) {
      const JD = `wh:${DD.code}`;
      if ("punished" === DD.tier) return JD;
      try {
        return `${JD}${AD(jF(DD))}`
      } catch {
        return `${JD}${AD(void 0)}`
      }
    }

    function jF(DD) {
      const JD = qJ(DD.holder(), DD.key),
        FD = void 0 === JD ? void 0 : WJ(JD, DD);
      return DD.onNamespace && !uF() && AJ(FD, DD) ? tJ(globalThis.WebAssembly, DD.key) : FD
    }

    function tF(DD) {
      if (XJ(DD)) return 5;
      const JD = function(DD) {
        const JD = mD(RD, wD, [DD]);
        return null === JD ? DD : JD[1]
      }(DD);
      return OJ(JD) ? 4 : QJ(DD) ? 3 : HJ(JD) ? function(DD) {
        return mD(pJ, MJ, [DD])
      }(JD) ? -1 : JD === aJ ? 0 : 1 : 2
    }

    function eF() {
      const DD = function() {
        const DD = KD();
        return qD === BD || qD === LD ? (mD = iD, TD = VD) : mD = xD, DD
      }();
      try {
        if (null === JF || !XJ(JF)) {
          const DD = function() {
            if (void 0 === hJ) return null;
            let DD = uF() ? null : "wh:wa";
            const JD = JD => {
              null !== JD && (null === DD || tF(JD) > tF(DD)) && (DD = JD)
            };
            for (let FD = 0; FD < IJ.length; FD++) {
              const DD = IJ[FD];
              void 0 === DD || pF(DD) || JD(zF(DD))
            }
            JD((0, DJ.q)());
            for (let FD = 0; FD < TJ.length; FD++) {
              const DD = TJ[FD];
              void 0 === DD || pF(DD) || JD(KJ(DD))
            }
            return DD
          }();
          (null === JF || null !== DD && tF(DD) > tF(JF)) && (JF = DD)
        }
      } finally {
        YD(DD)
      }
    }

    function yF(DD, JD) {
      if ("load" === JD) return void(FF ??= JJ(DD, JD));
      const FD = JJ(DD, JD);
      for (let kD = 0; kD < sF; kD++)
        if (kF[kD] === FD) return;
      sF < xF && (kF[sF++] = FD)
    }

    function hF() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== FF) return FF;
      if (DD && eF(), null !== JF) return JF;
      if (void 0 === hJ) return "wn:unsupported";
      const JD = (0, kD.q)();
      return null === JD ? function(DD) {
        if (0 === sF) return null;
        if (DD || null === UF) {
          let DD = 0;
          try {
            DD = (yJ() / dF | 0) % sF
          } catch {}
          UF = kF[DD] ?? kF[0]
        }
        return UF
      }(DD) : `wn:${JD}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);