export const id = 110;
export const ids = [110];
export const modules = {
  7592: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ZU,
      d: () => PU,
      f: () => NP,
      i: () => SP,
      m: () => EU,
      n: () => hU,
      o: () => yP
    });
    var Fw = Uw(3392);
    const Dw = Function.prototype.toString,
      uw = RegExp.prototype.exec,
      jw = Reflect.apply,
      pw = Function.prototype.call,
      ow = Function.prototype.apply,
      Lw = Function.prototype.bind,
      Kw = Object.defineProperty,
      tw = Uint8Array;
    let ew, Qw;
    try {
      ew = globalThis.crypto, Qw = void 0 === ew || null === ew ? void 0 : ew.getRandomValues
    } catch {}
    const hw = "bloxdBindApply";
    let Ew;
    try {
      const ww = pw;
      Kw(ww, hw, {
        __proto__: null,
        value: Lw,
        configurable: !0
      });
      try {
        Ew = ww[hw](ow)
      } finally {
        delete ww[hw]
      }
    } catch {}
    const Zw = 16,
      gw = 256,
      Ww = 0,
      nw = 1,
      sw = 2,
      aw = 3;
    let Aw, lw = Ww,
      dw = jw,
      Hw = 0;

    function qw(ww, Pw) {
      return ww === `function ${Pw}() { [native code] }` || ww === `function ${Pw}() {\n    [native code]\n}`
    }
    const Mw = 0,
      mw = 1,
      fw = 2;
    let Bw = Mw;

    function zw(ww, Pw, Uw) {
      if (Bw === fw && lw === nw && ! function() {
          const ww = Aw;
          return Hw >= gw && (dw(Qw, ew, [ww]), Hw = 0), ww[Hw++] < 256 / Zw
        }()) return function(ww, Pw, Uw) {
        return dw(ww, Pw, Uw ?? 0)
      }(...arguments);
      if (Bw === Mw || lw === sw) return jw(ww, Pw, Uw);
      let Fw;
      Bw = Mw;
      try {
        lw === Ww && (lw = aw, lw = function() {
          const ww = jw(Dw, jw, []);
          if (qw(ww, "apply")) return sw;
          if (null === jw(uw, /\(\.\.\.arguments\)/, [ww]) && null === jw(uw, /^function\s*\(\.\.\.[\w$]+\)/, [ww])) return sw;
          if ("function" !== typeof Ew || "function" !== typeof pw || "function" !== typeof ow || "function" !== typeof Lw || "function" !== typeof Kw || "function" !== typeof Qw || "function" !== typeof tw || !qw(jw(Dw, pw, []), "call") || !qw(jw(Dw, ow, []), "apply") || !qw(jw(Dw, Lw, []), "bind") || !qw(jw(Dw, Kw, []), "defineProperty") || !qw(jw(Dw, Qw, []), "getRandomValues") || !qw(jw(Dw, tw, []), "Uint8Array")) return sw;
          const Pw = Ew,
            Uw = {},
            Fw = function(ww) {
              return this === Uw && ww === Uw
            };
          try {
            if (!0 !== Pw(Fw, Uw, [Uw])) return sw;
            const ww = new tw(gw);
            Pw(Qw, ew, [ww]), Aw = ww
          } catch {
            return sw
          }
          return dw = Pw, nw
        }()), Fw = jw(ww, Pw, Uw)
      } catch (hw) {
        throw lw = sw, hw
      }
      return Bw = fw, Fw
    }
    let Yw = jw;

    function Sw() {
      return (Yw === jw ? 0 : 3) + Bw
    }

    function iw() {
      const ww = Sw();
      return Yw = jw, ww
    }

    function kw(ww) {
      Yw = ww >= 3 ? zw : jw, Bw = ww % 3
    }
    const xw = Function.prototype.toString,
      Gw = Object.getOwnPropertyDescriptor,
      vw = Object.prototype.hasOwnProperty,
      Cw = RegExp.prototype.exec,
      yw = TextEncoder.prototype.encodeInto,
      Rw = String.prototype.startsWith,
      Ow = Number.prototype.toString,
      Tw = WeakMap.prototype.get,
      Jw = WeakMap.prototype.set,
      Vw = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      rw = new TextEncoder,
      Iw = new Uint8Array(1024),
      Xw = 9999999,
      Nw = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      bw = new WeakMap;

    function wP(ww) {
      if ("function" !== typeof ww) return "#a0.0";
      const Pw = Yw(Tw, bw, [ww]);
      if (void 0 !== Pw) return Pw;
      const Uw = Yw(xw, ww, []),
        Fw = Uw.length > Xw ? Xw : Uw.length,
        Dw = `#${function(ww,Pw){const Uw=Yw(Cw,Vw,[Pw]);if(null===Uw)return"s";const Fw=Uw[1];if("ProxyObject"===Fw)return"p";if(""!==Fw)return Yw(Rw,Fw,["bound "])?"b":"n";try{const Pw=Gw(ww,"name"),Uw=void 0!==Pw&&Yw(vw,Pw,["value"])?Pw.value:void 0;return"string"===typeof Uw&&Yw(Rw,Uw,["bound "])?"b":"p"}catch{return"p"}}(ww,Uw)}${Fw}.${function(ww){const{written:Pw}=Yw(yw,rw,[ww,Iw]);let Uw=2166136261;for(let Fw=0;Fw<Pw;Fw++)Uw=(Uw^Iw[Fw])>>>0,Uw=Uw+(Uw<<1)+(Uw<<4)+(Uw<<7)+(Uw<<8)+(Uw<<24)>>>0;return Yw(Ow,Uw,[36])}(Uw)}`;
      return Yw(Jw, bw, [ww, Dw]), Dw
    }
    var PP = Uw(3406);

    function UP(ww, Pw) {
      return "load" === Pw ? `wb:${ww}` : `wb:${ww}:${Pw}`
    }

    function FP(ww) {
      if (ww.length < 2 || "w" !== ww[0] || "b" !== ww[1]) return null;
      if (2 === ww.length) return "load";
      if (3 === ww.length || ":" !== ww[2]) return null;
      let Pw = 3;
      for (; Pw < ww.length && ":" !== ww[Pw];) Pw++;
      return Pw === ww.length ? "load" : DP(ww, Pw + 1, "ahead") ? "ahead" : DP(ww, Pw + 1, "reload") ? "reload" : "optional"
    }

    function DP(ww, Pw, Uw) {
      if (ww.length - Pw !== Uw.length) return !1;
      for (let Fw = 0; Fw < Uw.length; Fw++)
        if (ww[Pw + Fw] !== Uw[Fw]) return !1;
      return !0
    }

    function uP(ww) {
      return "load" === FP(ww)
    }
    const jP = Function.prototype.toString,
      pP = Object.getOwnPropertyDescriptor,
      oP = RegExp.prototype.exec,
      LP = Object.prototype.hasOwnProperty,
      KP = Set.prototype.has,
      tP = WeakMap.prototype.get,
      eP = WeakMap.prototype.set,
      QP = Reflect.get,
      hP = Object.getPrototypeOf,
      EP = Date.now,
      ZP = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function gP(ww, Pw, Uw) {
      return {
        code: ww,
        holder: Pw,
        key: Uw,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Uw}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function WP() {
      return ZP
    }
    const nP = ZP?.Instance.prototype,
      sP = ZP?.Memory.prototype;

    function aP() {
      return sP
    }
    let AP, lP;
    try {
      const ww = globalThis.crypto,
        Pw = ww?.subtle;
      AP = ww ? hP(ww) : void 0, lP = Pw ? hP(Pw) : void 0
    } catch {}

    function dP(ww, Pw) {
      for (let Uw = ww; void 0 !== Uw && null !== Uw; Uw = hP(Uw)) {
        const ww = pP(Uw, Pw);
        if (ww) return ww
      }
    }
    const HP = [gP("in", WP, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), gP("is", WP, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), gP("co", WP, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), gP("cs", WP, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), gP("mo", WP, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gP("it", WP, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gP("me", WP, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gP("ex", (function() {
      return nP
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), gP("bu", aP, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), gP("gr", aP, "grow", {
      tier: "punished"
    }), gP("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), gP("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), gP("su", (function() {
      return AP
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), gP("dg", (function() {
      return lP
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function qP(ww) {
      let Pw;
      try {
        const Uw = QP(globalThis, ww);
        Pw = "function" === typeof Uw ? Uw.prototype : void 0
      } catch {}
      return () => Pw
    }

    function MP(ww, Pw, Uw) {
      return Uw.map((Uw => gP(ww, Pw, Uw)))
    }
    const mP = gP("rx", qP("HTMLCanvasElement"), "getContext"),
      fP = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      BP = {
        webgpu: [...MP("gd", qP("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...MP("gq", qP("GPUQueue"), ["submit", "writeBuffer"]), ...MP("ge", qP("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...MP("gp", qP("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), mP],
        webgl: [...MP("g2", qP("WebGL2RenderingContext"), [...fP, "drawArraysInstanced", "drawElementsInstanced"]), mP],
        webgl1: [...MP("g1", qP("WebGLRenderingContext"), fP), mP]
      };
    let zP = [];
    const YP = new WeakMap;

    function SP(ww, Pw) {
      const Uw = iw();
      try {
        Yw(eP, YP, [ww, Pw])
      } finally {
        kw(Uw)
      }
    }

    function iP(ww) {
      try {
        const Pw = eU(ww),
          Uw = Yw(tP, YP, [Pw]);
        return wU(Uw, ww) ? kP(ww, !0) : `${kP(ww,!1)}${wP(Uw??Pw)}`
      } catch {
        return `${kP(ww,!1)}${wP(void 0)}`
      }
    }

    function kP(ww, Pw) {
      let {
        code: Uw,
        key: Fw
      } = ww;
      return `wh:${Uw}${Pw?"-dbg":""}:${Fw}`
    }

    function xP(ww) {
      return Object.values(BP).flatMap((Pw => Pw.map((Pw => kP(Pw, ww)))))
    }
    const GP = new Set(xP(!0)),
      vP = new Set([...xP(!1), ...GP]),
      CP = kP(mP, !1);

    function yP(ww) {
      zP = BP[ww]
    }

    function RP(ww) {
      return Yw(KP, vP, [ww])
    }

    function OP(ww) {
      return new Set(HP.filter((Pw => Pw.tier === ww)).map((ww => `wh:${ww.code}`)))
    }
    const cP = OP("punished"),
      TP = !1,
      JP = new Set(PP.b),
      VP = OP("weighted");

    function rP(ww) {
      return Yw(KP, VP, [ww])
    }

    function IP(ww) {
      return Yw(KP, JP, [ww])
    }

    function XP(ww) {
      return uP(ww) || Yw(KP, cP, [ww])
    }

    function NP(ww) {
      const Pw = iw();
      try {
        return uP(ww) || TP && XP(ww)
      } finally {
        kw(Pw)
      }
    }

    function bP(ww, Pw) {
      let {
        isGetter: Uw
      } = Pw;
      const Fw = pP(ww, Uw ? "get" : "value");
      return void 0 === Fw ? void 0 : Fw.value
    }

    function wU(ww, Pw) {
      let {
        isConstructor: Uw,
        native: Fw
      } = Pw;
      return "function" === typeof ww && (!(!Uw && Yw(LP, ww, ["prototype"])) && null !== Yw(oP, Fw, [Yw(jP, ww, [])]))
    }

    function PU(ww, Pw) {
      return wU(ww, gP("", (() => {}), Pw, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let UU = null,
      FU = null;
    const DU = {
      __proto__: null
    };
    let uU = 0,
      jU = null;
    const pU = 24,
      oU = 2e4;

    function LU() {
      try {
        return globalThis.WebAssembly === ZP
      } catch {
        return !1
      }
    }

    function KU(ww) {
      try {
        return function(ww) {
          const {
            holder: Pw,
            key: Uw,
            onNamespace: Fw,
            inSecureContext: Dw
          } = ww, uw = Pw(), jw = dP(uw, Uw);
          if (!jw) return !(Dw && !0 === globalThis.isSecureContext);
          const pw = bP(jw, ww);
          if (!wU(pw, ww)) return !1;
          if (Fw) {
            const Pw = globalThis.WebAssembly;
            if (Pw !== uw && null !== Pw && ("object" === typeof Pw || "function" === typeof Pw)) {
              const Fw = QP(Pw, Uw);
              return Fw === pw || void 0 === Fw || wU(Fw, ww)
            }
          }
          return !0
        }(ww)
      } catch {
        return !1
      }
    }

    function tU(ww) {
      const Pw = `wh:${ww.code}`;
      if ("punished" === ww.tier) return Pw;
      try {
        return `${Pw}${wP(eU(ww))}`
      } catch {
        return `${Pw}${wP(void 0)}`
      }
    }

    function eU(ww) {
      const Pw = dP(ww.holder(), ww.key),
        Uw = void 0 === Pw ? void 0 : bP(Pw, ww);
      return ww.onNamespace && !LU() && wU(Uw, ww) ? QP(globalThis.WebAssembly, ww.key) : Uw
    }

    function QU(ww) {
      if (XP(ww)) return 5;
      const Pw = function(ww) {
        const Pw = Yw(Cw, Nw, [ww]);
        return null === Pw ? ww : Pw[1]
      }(ww);
      return rP(Pw) ? 4 : IP(ww) ? 3 : RP(Pw) ? function(ww) {
        return Yw(KP, GP, [ww])
      }(Pw) ? -1 : Pw === CP ? 0 : 1 : 2
    }

    function hU() {
      const ww = function() {
        const ww = Sw();
        return lw === Ww || lw === nw ? (Yw = zw, Bw = mw) : Yw = jw, ww
      }();
      try {
        if (null === UU || !XP(UU)) {
          const ww = function() {
            if (void 0 === ZP) return null;
            let ww = LU() ? null : "wh:wa";
            const Pw = Pw => {
              null !== Pw && (null === ww || QU(Pw) > QU(ww)) && (ww = Pw)
            };
            for (let Uw = 0; Uw < HP.length; Uw++) {
              const ww = HP[Uw];
              void 0 === ww || KU(ww) || Pw(tU(ww))
            }
            Pw((0, PP.k)());
            for (let Uw = 0; Uw < zP.length; Uw++) {
              const ww = zP[Uw];
              void 0 === ww || KU(ww) || Pw(iP(ww))
            }
            return ww
          }();
          (null === UU || null !== ww && QU(ww) > QU(UU)) && (UU = ww)
        }
      } finally {
        kw(ww)
      }
    }

    function EU(ww, Pw) {
      if ("load" === Pw) return void(FU ??= UP(ww, Pw));
      const Uw = UP(ww, Pw);
      for (let Fw = 0; Fw < uU; Fw++)
        if (DU[Fw] === Uw) return;
      uU < pU && (DU[uU++] = Uw)
    }

    function ZU() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== FU) return FU;
      if (ww && hU(), null !== UU) return UU;
      if (void 0 === ZP) return "wn:unsupported";
      const Pw = (0, Fw.p)();
      return null === Pw ? function(ww) {
        if (0 === uU) return null;
        if (ww || null === jU) {
          let ww = 0;
          try {
            ww = (EP() / oU | 0) % uU
          } catch {}
          jU = DU[ww] ?? DU[0]
        }
        return jU
      }(ww) : `wn:${Pw}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);