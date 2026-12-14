export const id = 104;
export const ids = [104];
export const modules = {
  7086: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => RN,
      i: () => wN,
      j: () => Qw,
      m: () => iw,
      p: () => FN,
      t: () => BN,
      v: () => aw
    });
    var dT = NT(3207);
    const yT = Function.prototype.toString,
      rT = RegExp.prototype.exec,
      xT = Reflect.apply,
      YT = Function.prototype.call,
      GT = Function.prototype.apply,
      oT = Function.prototype.bind,
      VT = Object.defineProperty,
      hT = Uint8Array;
    let mT, WT;
    try {
      mT = globalThis.crypto, WT = void 0 === mT || null === mT ? void 0 : mT.getRandomValues
    } catch {}
    const BT = "bloxdBindApply";
    let FT;
    try {
      const TT = YT;
      VT(TT, BT, {
        __proto__: null,
        value: oT,
        configurable: !0
      });
      try {
        FT = TT[BT](GT)
      } finally {
        delete TT[BT]
      }
    } catch {}
    const RT = 16,
      ST = 256,
      AT = 0,
      DT = 1,
      MT = 2,
      uT = 3;
    let fT, kT = AT,
      XT = xT,
      UT = 0;

    function lT(TT, wT) {
      return TT === `function ${wT}() { [native code] }` || TT === `function ${wT}() {\n    [native code]\n}`
    }
    const bT = 0,
      gT = 1,
      eT = 2;
    let LT = bT;

    function ET(TT, wT, NT) {
      if (LT === eT && kT === DT && ! function() {
          const TT = fT;
          return UT >= ST && (XT(WT, mT, [TT]), UT = 0), TT[UT++] < 256 / RT
        }()) return function(TT, wT, NT) {
        return XT(TT, wT, NT ?? 0)
      }(...arguments);
      if (LT === bT || kT === MT) return xT(TT, wT, NT);
      let dT;
      LT = bT;
      try {
        kT === AT && (kT = uT, kT = function() {
          const TT = xT(yT, xT, []);
          if (lT(TT, "apply")) return MT;
          if (null === xT(rT, /\(\.\.\.arguments\)/, [TT]) && null === xT(rT, /^function\s*\(\.\.\.[\w$]+\)/, [TT])) return MT;
          if ("function" !== typeof FT || "function" !== typeof YT || "function" !== typeof GT || "function" !== typeof oT || "function" !== typeof VT || "function" !== typeof WT || "function" !== typeof hT || !lT(xT(yT, YT, []), "call") || !lT(xT(yT, GT, []), "apply") || !lT(xT(yT, oT, []), "bind") || !lT(xT(yT, VT, []), "defineProperty") || !lT(xT(yT, WT, []), "getRandomValues") || !lT(xT(yT, hT, []), "Uint8Array")) return MT;
          const wT = FT,
            NT = {},
            dT = function(TT) {
              return this === NT && TT === NT
            };
          try {
            if (!0 !== wT(dT, NT, [NT])) return MT;
            const TT = new hT(ST);
            wT(WT, mT, [TT]), fT = TT
          } catch {
            return MT
          }
          return XT = wT, DT
        }()), dT = xT(TT, wT, NT)
      } catch (BT) {
        throw kT = MT, BT
      }
      return LT = eT, dT
    }
    let iT = xT;

    function cT() {
      return (iT === xT ? 0 : 3) + LT
    }

    function KT() {
      const TT = cT();
      return iT = xT, TT
    }

    function jT(TT) {
      iT = TT >= 3 ? ET : xT, LT = TT % 3
    }
    const PT = Function.prototype.toString,
      qT = Object.getOwnPropertyDescriptor,
      zT = Object.prototype.hasOwnProperty,
      sT = RegExp.prototype.exec,
      aT = TextEncoder.prototype.encodeInto,
      pT = String.prototype.startsWith,
      nT = Number.prototype.toString,
      vT = WeakMap.prototype.get,
      JT = WeakMap.prototype.set,
      OT = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      CT = new TextEncoder,
      ZT = new Uint8Array(1024),
      IT = 9999999,
      tT = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      QT = new WeakMap;

    function HT(TT) {
      if ("function" !== typeof TT) return "#a0.0";
      const wT = iT(vT, QT, [TT]);
      if (void 0 !== wT) return wT;
      const NT = iT(PT, TT, []),
        dT = NT.length > IT ? IT : NT.length,
        yT = `#${function(TT,wT){const NT=iT(sT,OT,[wT]);if(null===NT)return"s";const dT=NT[1];if("ProxyObject"===dT)return"p";if(""!==dT)return iT(pT,dT,["bound "])?"b":"n";try{const wT=qT(TT,"name"),NT=void 0!==wT&&iT(zT,wT,["value"])?wT.value:void 0;return"string"===typeof NT&&iT(pT,NT,["bound "])?"b":"p"}catch{return"p"}}(TT,NT)}${dT}.${function(TT){const{written:wT}=iT(aT,CT,[TT,ZT]);let NT=2166136261;for(let dT=0;dT<wT;dT++)NT=(NT^ZT[dT])>>>0,NT=NT+(NT<<1)+(NT<<4)+(NT<<7)+(NT<<8)+(NT<<24)>>>0;return iT(nT,NT,[36])}(NT)}`;
      return iT(JT, QT, [TT, yT]), yT
    }
    var Tw = NT(3226);

    function ww(TT, wT) {
      return "load" === wT ? `wb:${TT}` : `wb:${TT}:${wT}`
    }

    function Nw(TT) {
      if (TT.length < 2 || "w" !== TT[0] || "b" !== TT[1]) return null;
      if (2 === TT.length) return "load";
      if (3 === TT.length || ":" !== TT[2]) return null;
      let wT = 3;
      for (; wT < TT.length && ":" !== TT[wT];) wT++;
      return wT === TT.length ? "load" : dw(TT, wT + 1, "ahead") ? "ahead" : dw(TT, wT + 1, "reload") ? "reload" : "optional"
    }

    function dw(TT, wT, NT) {
      if (TT.length - wT !== NT.length) return !1;
      for (let dT = 0; dT < NT.length; dT++)
        if (TT[wT + dT] !== NT[dT]) return !1;
      return !0
    }

    function yw(TT) {
      return "load" === Nw(TT)
    }
    const rw = Function.prototype.toString,
      xw = Object.getOwnPropertyDescriptor,
      Yw = RegExp.prototype.exec,
      Gw = Object.prototype.hasOwnProperty,
      ow = Set.prototype.has,
      Vw = WeakMap.prototype.get,
      hw = WeakMap.prototype.set,
      mw = Reflect.get,
      Ww = Object.getPrototypeOf,
      Bw = Date.now,
      Fw = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Rw(TT, wT, NT) {
      return {
        code: TT,
        holder: wT,
        key: NT,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${NT}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Sw() {
      return Fw
    }
    const Aw = Fw?.Instance.prototype,
      Dw = Fw?.Memory.prototype;

    function Mw() {
      return Dw
    }
    let uw, fw;
    try {
      const TT = globalThis.crypto,
        wT = TT?.subtle;
      uw = TT ? Ww(TT) : void 0, fw = wT ? Ww(wT) : void 0
    } catch {}

    function kw(TT, wT) {
      for (let NT = TT; void 0 !== NT && null !== NT; NT = Ww(NT)) {
        const TT = xw(NT, wT);
        if (TT) return TT
      }
    }
    const Xw = [Rw("in", Sw, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("is", Sw, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("co", Sw, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("cs", Sw, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("mo", Sw, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Rw("it", Sw, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Rw("me", Sw, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Rw("ex", (function() {
      return Aw
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Rw("bu", Mw, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Rw("gr", Mw, "grow", {
      tier: "punished"
    }), Rw("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Rw("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Rw("su", (function() {
      return uw
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Rw("dg", (function() {
      return fw
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Uw(TT) {
      let wT;
      try {
        const NT = mw(globalThis, TT);
        wT = "function" === typeof NT ? NT.prototype : void 0
      } catch {}
      return () => wT
    }

    function lw(TT, wT, NT) {
      return NT.map((NT => Rw(TT, wT, NT)))
    }
    const bw = Rw("rx", Uw("HTMLCanvasElement"), "getContext"),
      gw = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      ew = {
        webgpu: [...lw("gd", Uw("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...lw("gq", Uw("GPUQueue"), ["submit", "writeBuffer"]), ...lw("ge", Uw("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...lw("gp", Uw("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), bw],
        webgl: [...lw("g2", Uw("WebGL2RenderingContext"), [...gw, "drawArraysInstanced", "drawElementsInstanced"]), bw],
        webgl1: [...lw("g1", Uw("WebGLRenderingContext"), gw), bw]
      };
    let Lw = [];
    const Ew = new WeakMap;

    function iw(TT, wT) {
      const NT = KT();
      try {
        iT(hw, Ew, [TT, wT])
      } finally {
        jT(NT)
      }
    }

    function Kw(TT) {
      try {
        const wT = mN(TT),
          NT = iT(Vw, Ew, [wT]);
        return TN(NT, TT) ? jw(TT, !0) : `${jw(TT,!1)}${HT(NT??wT)}`
      } catch {
        return `${jw(TT,!1)}${HT(void 0)}`
      }
    }

    function jw(TT, wT) {
      let {
        code: NT,
        key: dT
      } = TT;
      return `wh:${NT}${wT?"-dbg":""}:${dT}`
    }

    function Pw(TT) {
      return Object.values(ew).flatMap((wT => wT.map((wT => jw(wT, TT)))))
    }
    const qw = new Set(Pw(!0)),
      zw = new Set([...Pw(!1), ...qw]),
      sw = jw(bw, !1);

    function aw(TT) {
      Lw = ew[TT]
    }

    function pw(TT) {
      return iT(ow, zw, [TT])
    }

    function nw(TT) {
      return new Set(Xw.filter((wT => wT.tier === TT)).map((TT => `wh:${TT.code}`)))
    }
    const vw = nw("punished"),
      Jw = !1,
      Ow = new Set(Tw.d),
      Cw = nw("weighted");

    function Zw(TT) {
      return iT(ow, Cw, [TT])
    }

    function Iw(TT) {
      return iT(ow, Ow, [TT])
    }

    function tw(TT) {
      return yw(TT) || iT(ow, vw, [TT])
    }

    function Qw(TT) {
      const wT = KT();
      try {
        return yw(TT) || Jw && tw(TT)
      } finally {
        jT(wT)
      }
    }

    function Hw(TT, wT) {
      let {
        isGetter: NT
      } = wT;
      const dT = xw(TT, NT ? "get" : "value");
      return void 0 === dT ? void 0 : dT.value
    }

    function TN(TT, wT) {
      let {
        isConstructor: NT,
        native: dT
      } = wT;
      return "function" === typeof TT && (!(!NT && iT(Gw, TT, ["prototype"])) && null !== iT(Yw, dT, [iT(rw, TT, [])]))
    }

    function wN(TT, wT) {
      return TN(TT, Rw("", (() => {}), wT, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let NN = null,
      dN = null;
    const yN = {
      __proto__: null
    };
    let rN = 0,
      xN = null;
    const YN = 24,
      GN = 2e4;

    function oN() {
      try {
        return globalThis.WebAssembly === Fw
      } catch {
        return !1
      }
    }

    function VN(TT) {
      try {
        return function(TT) {
          const {
            holder: wT,
            key: NT,
            onNamespace: dT,
            inSecureContext: yT
          } = TT, rT = wT(), xT = kw(rT, NT);
          if (!xT) return !(yT && !0 === globalThis.isSecureContext);
          const YT = Hw(xT, TT);
          if (!TN(YT, TT)) return !1;
          if (dT) {
            const wT = globalThis.WebAssembly;
            if (wT !== rT && null !== wT && ("object" === typeof wT || "function" === typeof wT)) {
              const dT = mw(wT, NT);
              return dT === YT || void 0 === dT || TN(dT, TT)
            }
          }
          return !0
        }(TT)
      } catch {
        return !1
      }
    }

    function hN(TT) {
      const wT = `wh:${TT.code}`;
      if ("punished" === TT.tier) return wT;
      try {
        return `${wT}${HT(mN(TT))}`
      } catch {
        return `${wT}${HT(void 0)}`
      }
    }

    function mN(TT) {
      const wT = kw(TT.holder(), TT.key),
        NT = void 0 === wT ? void 0 : Hw(wT, TT);
      return TT.onNamespace && !oN() && TN(NT, TT) ? mw(globalThis.WebAssembly, TT.key) : NT
    }

    function WN(TT) {
      if (tw(TT)) return 5;
      const wT = function(TT) {
        const wT = iT(sT, tT, [TT]);
        return null === wT ? TT : wT[1]
      }(TT);
      return Zw(wT) ? 4 : Iw(TT) ? 3 : pw(wT) ? function(TT) {
        return iT(ow, qw, [TT])
      }(wT) ? -1 : wT === sw ? 0 : 1 : 2
    }

    function BN() {
      const TT = function() {
        const TT = cT();
        return kT === AT || kT === DT ? (iT = ET, LT = gT) : iT = xT, TT
      }();
      try {
        if (null === NN || !tw(NN)) {
          const TT = function() {
            if (void 0 === Fw) return null;
            let TT = oN() ? null : "wh:wa";
            const wT = wT => {
              null !== wT && (null === TT || WN(wT) > WN(TT)) && (TT = wT)
            };
            for (let NT = 0; NT < Xw.length; NT++) {
              const TT = Xw[NT];
              void 0 === TT || VN(TT) || wT(hN(TT))
            }
            wT((0, Tw.k)());
            for (let NT = 0; NT < Lw.length; NT++) {
              const TT = Lw[NT];
              void 0 === TT || VN(TT) || wT(Kw(TT))
            }
            return TT
          }();
          (null === NN || null !== TT && WN(TT) > WN(NN)) && (NN = TT)
        }
      } finally {
        jT(TT)
      }
    }

    function FN(TT, wT) {
      if ("load" === wT) return void(dN ??= ww(TT, wT));
      const NT = ww(TT, wT);
      for (let dT = 0; dT < rN; dT++)
        if (yN[dT] === NT) return;
      rN < YN && (yN[rN++] = NT)
    }

    function RN() {
      let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== dN) return dN;
      if (TT && BN(), null !== NN) return NN;
      if (void 0 === Fw) return "wn:unsupported";
      const wT = (0, dT.s)();
      return null === wT ? function(TT) {
        if (0 === rN) return null;
        if (TT || null === xN) {
          let TT = 0;
          try {
            TT = (Bw() / GN | 0) % rN
          } catch {}
          xN = yN[TT] ?? yN[0]
        }
        return xN
      }(TT) : `wn:${wT}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);