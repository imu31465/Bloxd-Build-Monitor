export const id = 91;
export const ids = [91];
export const modules = {
  5438: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => lR,
      f: () => dC,
      i: () => ER,
      j: () => RC,
      m: () => sR,
      o: () => tR,
      q: () => mR,
      r: () => IR,
      u: () => BR,
      x: () => cC,
      B: () => LC,
      C: () => wR,
      D: () => kR
    });
    var fX = CX(2471);
    const aX = Function.prototype.toString,
      nX = RegExp.prototype.exec,
      AX = Reflect.apply,
      oX = Function.prototype.call,
      iX = Function.prototype.apply,
      LX = Function.prototype.bind,
      cX = Object.defineProperty,
      dX = Uint8Array;
    let hX, PX;
    try {
      hX = globalThis.crypto, PX = void 0 === hX || null === hX ? void 0 : hX.getRandomValues
    } catch {}
    const GX = "bloxdBindApply";
    let NX;
    try {
      const XX = oX;
      cX(XX, GX, {
        __proto__: null,
        value: LX,
        configurable: !0
      });
      try {
        NX = XX[GX](iX)
      } finally {
        delete XX[GX]
      }
    } catch {}
    const eX = 16,
      bX = 256,
      QX = 0,
      TX = 1,
      uX = 2,
      jX = 3;
    let SX, zX = QX,
      WX = AX,
      ZX = 0;

    function JX(XX, RX) {
      return XX === `function ${RX}() { [native code] }` || XX === `function ${RX}() {\n    [native code]\n}`
    }
    const pX = 0,
      BX = 1,
      VX = 2;
    let MX = pX;

    function UX(XX, RX, CX) {
      if (MX === VX && zX === TX && ! function() {
          const XX = SX;
          return ZX >= bX && (WX(PX, hX, [XX]), ZX = 0), XX[ZX++] < 256 / eX
        }()) return function(XX, RX, CX) {
        return WX(XX, RX, CX ?? 0)
      }(...arguments);
      if (MX === pX || zX === uX) return AX(XX, RX, CX);
      let fX;
      MX = pX;
      try {
        zX === QX && (zX = jX, zX = function() {
          const XX = AX(aX, AX, []);
          if (JX(XX, "apply")) return uX;
          if (null === AX(nX, /\(\.\.\.arguments\)/, [XX]) && null === AX(nX, /^function\s*\(\.\.\.[\w$]+\)/, [XX])) return uX;
          if ("function" !== typeof NX || "function" !== typeof oX || "function" !== typeof iX || "function" !== typeof LX || "function" !== typeof cX || "function" !== typeof PX || "function" !== typeof dX || !JX(AX(aX, oX, []), "call") || !JX(AX(aX, iX, []), "apply") || !JX(AX(aX, LX, []), "bind") || !JX(AX(aX, cX, []), "defineProperty") || !JX(AX(aX, PX, []), "getRandomValues") || !JX(AX(aX, dX, []), "Uint8Array")) return uX;
          const RX = NX,
            CX = {},
            fX = function(XX) {
              return this === CX && XX === CX
            };
          try {
            if (!0 !== RX(fX, CX, [CX])) return uX;
            const XX = new dX(bX);
            RX(PX, hX, [XX]), SX = XX
          } catch {
            return uX
          }
          return WX = RX, TX
        }()), fX = AX(XX, RX, CX)
      } catch (GX) {
        throw zX = uX, GX
      }
      return MX = VX, fX
    }
    let FX = AX;

    function xX() {
      return (FX === AX ? 0 : 3) + MX
    }

    function yX() {
      const XX = xX();
      return FX = AX, XX
    }

    function kX(XX) {
      FX = XX >= 3 ? UX : AX, MX = XX % 3
    }
    const mX = Function.prototype.toString,
      vX = Object.getOwnPropertyDescriptor,
      KX = Object.prototype.hasOwnProperty,
      qX = RegExp.prototype.exec,
      lX = TextEncoder.prototype.encodeInto,
      YX = String.prototype.startsWith,
      DX = Number.prototype.toString,
      IX = WeakMap.prototype.get,
      wX = WeakMap.prototype.set,
      HX = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      sX = new TextEncoder,
      OX = new Uint8Array(1024),
      gX = 9999999,
      EX = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      tX = new WeakMap;

    function rX(XX) {
      if ("function" !== typeof XX) return "#a0.0";
      const RX = FX(IX, tX, [XX]);
      if (void 0 !== RX) return RX;
      const CX = FX(mX, XX, []),
        fX = CX.length > gX ? gX : CX.length,
        aX = `#${function(XX,RX){const CX=FX(qX,HX,[RX]);if(null===CX)return"s";const fX=CX[1];if("ProxyObject"===fX)return"p";if(""!==fX)return FX(YX,fX,["bound "])?"b":"n";try{const RX=vX(XX,"name"),CX=void 0!==RX&&FX(KX,RX,["value"])?RX.value:void 0;return"string"===typeof CX&&FX(YX,CX,["bound "])?"b":"p"}catch{return"p"}}(XX,CX)}${fX}.${function(XX){const{written:RX}=FX(lX,sX,[XX,OX]);let CX=2166136261;for(let fX=0;fX<RX;fX++)CX=(CX^OX[fX])>>>0,CX=CX+(CX<<1)+(CX<<4)+(CX<<7)+(CX<<8)+(CX<<24)>>>0;return FX(DX,CX,[36])}(CX)}`;
      return FX(wX, tX, [XX, aX]), aX
    }

    function XR(XX) {
      const RX = FX(qX, EX, [XX]);
      return null === RX ? XX : RX[1]
    }
    var RR = CX(2486);
    const CR = Function.prototype.toString,
      fR = Object.getOwnPropertyDescriptor,
      aR = RegExp.prototype.exec,
      nR = Object.prototype.hasOwnProperty,
      AR = Set.prototype.has,
      oR = WeakMap.prototype.get,
      iR = WeakMap.prototype.set,
      LR = Reflect.get,
      cR = Object.getPrototypeOf,
      dR = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function hR(XX, RX, CX) {
      return {
        code: XX,
        holder: RX,
        key: CX,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${CX}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function PR() {
      return dR
    }
    const GR = dR?.Instance.prototype,
      NR = dR?.Memory.prototype;

    function eR() {
      return NR
    }
    let bR, QR;
    try {
      const XX = globalThis.crypto,
        RX = XX?.subtle;
      bR = XX ? cR(XX) : void 0, QR = RX ? cR(RX) : void 0
    } catch {}

    function TR(XX, RX) {
      for (let CX = XX; void 0 !== CX && null !== CX; CX = cR(CX)) {
        const XX = fR(CX, RX);
        if (XX) return XX
      }
    }
    const uR = [hR("in", PR, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), hR("is", PR, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), hR("co", PR, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), hR("cs", PR, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), hR("mo", PR, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), hR("it", PR, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), hR("me", PR, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), hR("ex", (function() {
      return GR
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), hR("bu", eR, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), hR("gr", eR, "grow", {
      tier: "punished"
    }), hR("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), hR("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), hR("su", (function() {
      return bR
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), hR("dg", (function() {
      return QR
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function jR(XX) {
      let RX;
      try {
        const CX = LR(globalThis, XX);
        RX = "function" === typeof CX ? CX.prototype : void 0
      } catch {}
      return () => RX
    }

    function SR(XX, RX, CX) {
      return CX.map((CX => hR(XX, RX, CX)))
    }
    const zR = hR("rx", jR("HTMLCanvasElement"), "getContext"),
      WR = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      ZR = {
        webgpu: [...SR("gd", jR("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...SR("gq", jR("GPUQueue"), ["submit", "writeBuffer"]), ...SR("ge", jR("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...SR("gp", jR("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), zR],
        webgl: [...SR("g2", jR("WebGL2RenderingContext"), [...WR, "drawArraysInstanced", "drawElementsInstanced"]), zR],
        webgl1: [...SR("g1", jR("WebGLRenderingContext"), WR), zR]
      };
    let JR = [];
    const pR = new WeakMap;

    function BR(XX, RX) {
      const CX = yX();
      try {
        FX(iR, pR, [XX, RX])
      } finally {
        kX(CX)
      }
    }

    function VR(XX) {
      try {
        const RX = oC(XX),
          CX = FX(oR, pR, [RX]);
        return XC(CX, XX) ? MR(XX, !0) : `${MR(XX,!1)}${rX(CX??RX)}`
      } catch {
        return `${MR(XX,!1)}${rX(void 0)}`
      }
    }

    function MR(XX, RX) {
      let {
        code: CX,
        key: fX
      } = XX;
      return `wh:${CX}${RX?"-dbg":""}:${fX}`
    }

    function UR(XX) {
      return Object.values(ZR).flatMap((RX => RX.map((RX => MR(RX, XX)))))
    }
    const FR = new Set(UR(!0)),
      xR = new Set([...UR(!1), ...FR]),
      yR = MR(zR, !1);

    function kR(XX) {
      JR = ZR[XX]
    }

    function mR(XX) {
      const RX = yX();
      try {
        return vR(XX) || vR(XR(XX))
      } finally {
        kX(RX)
      }
    }

    function vR(XX) {
      return FX(AR, xR, [XX])
    }

    function KR(XX) {
      return new Set(uR.filter((RX => RX.tier === XX)).map((XX => `wh:${XX.code}`)))
    }
    const qR = KR("punished"),
      lR = !1,
      YR = new Set(RR.c),
      DR = KR("weighted");

    function IR(XX) {
      const RX = yX();
      try {
        return HR(XR(XX))
      } finally {
        kX(RX)
      }
    }

    function wR(XX) {
      const RX = yX();
      try {
        return XR(XX)
      } finally {
        kX(RX)
      }
    }

    function HR(XX) {
      return FX(AR, DR, [XX])
    }

    function sR(XX) {
      const RX = yX();
      try {
        return OR(XX)
      } finally {
        kX(RX)
      }
    }

    function OR(XX) {
      return FX(AR, YR, [XX])
    }

    function gR(XX) {
      return "wb" === XX || FX(AR, qR, [XX])
    }

    function ER(XX) {
      const RX = yX();
      try {
        return gR(XX) || OR(XX)
      } finally {
        kX(RX)
      }
    }

    function tR(XX) {
      const RX = yX();
      try {
        return "wb" === XX || lR && gR(XX)
      } finally {
        kX(RX)
      }
    }

    function rR(XX, RX) {
      let {
        isGetter: CX
      } = RX;
      const fX = fR(XX, CX ? "get" : "value");
      return void 0 === fX ? void 0 : fX.value
    }

    function XC(XX, RX) {
      let {
        isConstructor: CX,
        native: fX
      } = RX;
      return "function" === typeof XX && (!(!CX && FX(nR, XX, ["prototype"])) && null !== FX(aR, fX, [FX(CR, XX, [])]))
    }

    function RC(XX, RX) {
      return XC(XX, hR("", (() => {}), RX, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let CC = null,
      fC = !1;

    function aC() {
      try {
        return globalThis.WebAssembly === dR
      } catch {
        return !1
      }
    }

    function nC(XX) {
      try {
        return function(XX) {
          const {
            holder: RX,
            key: CX,
            onNamespace: fX,
            inSecureContext: aX
          } = XX, nX = RX(), AX = TR(nX, CX);
          if (!AX) return !(aX && !0 === globalThis.isSecureContext);
          const oX = rR(AX, XX);
          if (!XC(oX, XX)) return !1;
          if (fX) {
            const RX = globalThis.WebAssembly;
            if (RX !== nX && null !== RX && ("object" === typeof RX || "function" === typeof RX)) {
              const fX = LR(RX, CX);
              return fX === oX || void 0 === fX || XC(fX, XX)
            }
          }
          return !0
        }(XX)
      } catch {
        return !1
      }
    }

    function AC(XX) {
      const RX = `wh:${XX.code}`;
      if ("punished" === XX.tier) return RX;
      try {
        return `${RX}${rX(oC(XX))}`
      } catch {
        return `${RX}${rX(void 0)}`
      }
    }

    function oC(XX) {
      const RX = TR(XX.holder(), XX.key),
        CX = void 0 === RX ? void 0 : rR(RX, XX);
      return XX.onNamespace && !aC() && XC(CX, XX) ? LR(globalThis.WebAssembly, XX.key) : CX
    }

    function iC(XX) {
      if (gR(XX)) return 5;
      const RX = XR(XX);
      return HR(RX) ? 4 : OR(XX) ? 3 : vR(RX) ? function(XX) {
        return FX(AR, FR, [XX])
      }(RX) ? -1 : RX === yR ? 0 : 1 : 2
    }

    function LC() {
      const XX = function() {
        const XX = xX();
        return zX === QX || zX === TX ? (FX = UX, MX = BX) : FX = AX, XX
      }();
      try {
        if (null === CC || !gR(CC)) {
          const XX = function() {
            if (void 0 === dR) return null;
            let XX = aC() ? null : "wh:wa";
            const RX = RX => {
              null !== RX && (null === XX || iC(RX) > iC(XX)) && (XX = RX)
            };
            for (let CX = 0; CX < uR.length; CX++) {
              const XX = uR[CX];
              void 0 === XX || nC(XX) || RX(AC(XX))
            }
            RX((0, RR.m)());
            for (let CX = 0; CX < JR.length; CX++) {
              const XX = JR[CX];
              void 0 === XX || nC(XX) || RX(VR(XX))
            }
            return XX
          }();
          (null === CC || null !== XX && iC(XX) > iC(CC)) && (CC = XX)
        }
      } finally {
        kX(XX)
      }
    }

    function cC() {
      fC = !0
    }

    function dC() {
      if (fC) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && LC(), null !== CC) return CC;
      if (void 0 === dR) return "wn:unsupported";
      const XX = (0, fX.s)();
      return null === XX ? null : `wn:${XX}`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);