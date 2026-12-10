export const id = 101;
export const ids = [101];
export const modules = {
  6905: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os,
      c: () => Ks,
      g: () => bs,
      j: () => ns,
      k: () => cs
    });
    var us = Gs(6909);

    function ns(ss, ws) {
      return "load" === ws ? `wb:${ss}` : `wb:${ss}:${ws}`
    }

    function cs(ss) {
      if (ss.length < 2 || "w" !== ss[0] || "b" !== ss[1]) return null;
      if (2 === ss.length) return "load";
      if (3 === ss.length || ":" !== ss[2]) return null;
      let ws = 3;
      for (; ws < ss.length && ":" !== ss[ws];) ws++;
      return ws === ss.length ? "load" : Es(ss, ws + 1, "ahead") ? "ahead" : Es(ss, ws + 1, "reload") ? "reload" : "optional"
    }

    function Es(ss, ws, Gs) {
      if (ss.length - ws !== Gs.length) return !1;
      for (let us = 0; us < Gs.length; us++)
        if (ss[ws + us] !== Gs[us]) return !1;
      return !0
    }

    function Ks(ss) {
      if (null === cs(ss) || 2 === ss.length) return null;
      const ws = ss.indexOf(":", 3),
        Gs = -1 === ws ? ss.slice(3) : ss.slice(3, ws);
      return Object.prototype.hasOwnProperty.call(us.b, Gs) ? Gs : "other"
    }

    function bs(ss) {
      const ws = "bloxd_wasm_";
      return "bloxd_wasm" === ss ? "core" : ss.startsWith(ws) ? ss.slice(11) : ss
    }

    function os(ss) {
      return "load" === cs(ss)
    }
  },
  6909: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    const us = {
      bloxd_wasm: () => "9a04b7f6ca817878dba524e14ebf3f86da5b88e7142b1ea6704ac178373d7bdc",
      bloxd_wasm_client: () => "b8b9070b0fecf96a0710ac385073147110aad52d427c4641f86284f6a4ffd452",
      bloxd_wasm_workers: () => "d88e047787fa3c36c4832a66da84abf024d780459bfd123d09688cb98bad4ee6",
      bloxd_wasm_models: () => "07a53f599733333e028a4dccfc3c5bd4cb317147ac48cf34a08569767b29ad79",
      bloxd_wasm_webgpu: () => "a92df0eeda071d8ac8c51924eb6dd527db327aa56e3769d15335ff1e6d3335df",
      bloxd_wasm_webgl: () => "56bdf0f76c4e67a0e49a99e0d39dea6f1304a688a2d2d81289c957b46d479863",
      bloxd_wasm_webgl1: () => "0d4cf8ca57d26c6ae1b75e44dbc5334464b261e26de15fddb122d7d3ec96b2ae",
      bloxd_wasm_replay: () => "027ba95470b2d200927a0092a4ae197f971043dd626939618f93fbc49266bf53",
      bloxd_wasm_recorder: () => "fcb4c986ebfdfb7a0f846036845c972c30691a5187c1bc0f07a2acc91e5f3148",
      bloxd_wasm_anim: () => "c76bd5d2dca283f326f82ebbf1a281ef4aebfc1b071ff6acda25877cd503f2fa",
      bloxd_wasm_textures: () => "3044672eccffdda7c098bac78af7da84f9a39cfda1baf255deae6464c36f0d88",
      bloxd_wasm_shader_pack: () => "b01caf3f66713d2385971a0fea8e8de4f0b6eefe39b0abf8c2fa6c6c1eb7e036"
    }
  },
  6900: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => aw,
      g: () => CG,
      i: () => GG,
      m: () => EG,
      q: () => iw,
      u: () => uG,
      x: () => Lw,
      B: () => Xw,
      F: () => Hw,
      I: () => lG,
      K: () => MG,
      N: () => Aw,
      O: () => Vw
    });
    var us = Gs(3018);
    const ns = Function.prototype.toString,
      cs = RegExp.prototype.exec,
      Es = Reflect.apply,
      Ks = Function.prototype.call,
      bs = Function.prototype.apply,
      os = Function.prototype.bind,
      Zs = Object.defineProperty,
      Us = Uint8Array;
    let Ps, xs;
    try {
      Ps = globalThis.crypto, xs = void 0 === Ps || null === Ps ? void 0 : Ps.getRandomValues
    } catch {}
    const qs = "bloxdBindApply";
    let ks;
    try {
      const ss = Ks;
      Zs(ss, qs, {
        __proto__: null,
        value: os,
        configurable: !0
      });
      try {
        ks = ss[qs](bs)
      } finally {
        delete ss[qs]
      }
    } catch {}
    const Qs = 16,
      Ms = 256,
      ls = 0,
      Cs = 1,
      ms = 2,
      gs = 3;
    let rs, Ds = ls,
      ys = Es,
      Fs = 0;

    function zs(ss, ws) {
      return ss === `function ${ws}() { [native code] }` || ss === `function ${ws}() {\n    [native code]\n}`
    }
    const Os = 0,
      Is = 1,
      es = 2;
    let Bs = Os;

    function Hs(ss, ws, Gs) {
      if (Bs === es && Ds === Cs && ! function() {
          const ss = rs;
          return Fs >= Ms && (ys(xs, Ps, [ss]), Fs = 0), ss[Fs++] < 256 / Qs
        }()) return function(ss, ws, Gs) {
        return ys(ss, ws, Gs ?? 0)
      }(...arguments);
      if (Bs === Os || Ds === ms) return Es(ss, ws, Gs);
      let us;
      Bs = Os;
      try {
        Ds === ls && (Ds = gs, Ds = function() {
          const ss = Es(ns, Es, []);
          if (zs(ss, "apply")) return ms;
          if (null === Es(cs, /\(\.\.\.arguments\)/, [ss]) && null === Es(cs, /^function\s*\(\.\.\.[\w$]+\)/, [ss])) return ms;
          if ("function" !== typeof ks || "function" !== typeof Ks || "function" !== typeof bs || "function" !== typeof os || "function" !== typeof Zs || "function" !== typeof xs || "function" !== typeof Us || !zs(Es(ns, Ks, []), "call") || !zs(Es(ns, bs, []), "apply") || !zs(Es(ns, os, []), "bind") || !zs(Es(ns, Zs, []), "defineProperty") || !zs(Es(ns, xs, []), "getRandomValues") || !zs(Es(ns, Us, []), "Uint8Array")) return ms;
          const ws = ks,
            Gs = {},
            us = function(ss) {
              return this === Gs && ss === Gs
            };
          try {
            if (!0 !== ws(us, Gs, [Gs])) return ms;
            const ss = new Us(Ms);
            ws(xs, Ps, [ss]), rs = ss
          } catch {
            return ms
          }
          return ys = ws, Cs
        }()), us = Es(ss, ws, Gs)
      } catch (qs) {
        throw Ds = ms, qs
      }
      return Bs = es, us
    }
    let Ts = Es;

    function hs() {
      return (Ts === Es ? 0 : 3) + Bs
    }

    function Ss() {
      const ss = hs();
      return Ts = Es, ss
    }

    function ts(ss) {
      Ts = ss >= 3 ? Hs : Es, Bs = ss % 3
    }
    const Rs = Function.prototype.toString,
      Ws = Object.getOwnPropertyDescriptor,
      Vs = Object.prototype.hasOwnProperty,
      Ls = RegExp.prototype.exec,
      ps = TextEncoder.prototype.encodeInto,
      vs = String.prototype.startsWith,
      Ys = Number.prototype.toString,
      as = WeakMap.prototype.get,
      fs = WeakMap.prototype.set,
      Ns = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Xs = new TextEncoder,
      As = new Uint8Array(1024),
      ds = 9999999,
      is = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      sw = new WeakMap;

    function ww(ss) {
      if ("function" !== typeof ss) return "#a0.0";
      const ws = Ts(as, sw, [ss]);
      if (void 0 !== ws) return ws;
      const Gs = Ts(Rs, ss, []),
        us = Gs.length > ds ? ds : Gs.length,
        ns = `#${function(ss,ws){const Gs=Ts(Ls,Ns,[ws]);if(null===Gs)return"s";const us=Gs[1];if("ProxyObject"===us)return"p";if(""!==us)return Ts(vs,us,["bound "])?"b":"n";try{const ws=Ws(ss,"name"),Gs=void 0!==ws&&Ts(Vs,ws,["value"])?ws.value:void 0;return"string"===typeof Gs&&Ts(vs,Gs,["bound "])?"b":"p"}catch{return"p"}}(ss,Gs)}${us}.${function(ss){const{written:ws}=Ts(ps,Xs,[ss,As]);let Gs=2166136261;for(let us=0;us<ws;us++)Gs=(Gs^As[us])>>>0,Gs=Gs+(Gs<<1)+(Gs<<4)+(Gs<<7)+(Gs<<8)+(Gs<<24)>>>0;return Ts(Ys,Gs,[36])}(Gs)}`;
      return Ts(fs, sw, [ss, ns]), ns
    }

    function Gw(ss) {
      const ws = Ts(Ls, is, [ss]);
      return null === ws ? ss : ws[1]
    }
    var uw = Gs(3036),
      nw = Gs(6905);
    const Ew = Function.prototype.toString,
      Jw = Object.getOwnPropertyDescriptor,
      Kw = RegExp.prototype.exec,
      jw = Object.prototype.hasOwnProperty,
      bw = Set.prototype.has,
      ow = WeakMap.prototype.get,
      Zw = WeakMap.prototype.set,
      Uw = Reflect.get,
      Pw = Object.getPrototypeOf,
      xw = Date.now,
      qw = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function kw(ss, ws, Gs) {
      return {
        code: ss,
        holder: ws,
        key: Gs,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Gs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Qw() {
      return qw
    }
    const Mw = qw?.Instance.prototype,
      lw = qw?.Memory.prototype;

    function Cw() {
      return lw
    }
    let mw, gw;
    try {
      const ss = globalThis.crypto,
        ws = ss?.subtle;
      mw = ss ? Pw(ss) : void 0, gw = ws ? Pw(ws) : void 0
    } catch {}

    function rw(ss, ws) {
      for (let Gs = ss; void 0 !== Gs && null !== Gs; Gs = Pw(Gs)) {
        const ss = Jw(Gs, ws);
        if (ss) return ss
      }
    }
    const Dw = [kw("in", Qw, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), kw("is", Qw, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), kw("co", Qw, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), kw("cs", Qw, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), kw("mo", Qw, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kw("it", Qw, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kw("me", Qw, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), kw("ex", (function() {
      return Mw
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), kw("bu", Cw, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), kw("gr", Cw, "grow", {
      tier: "punished"
    }), kw("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), kw("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), kw("su", (function() {
      return mw
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), kw("dg", (function() {
      return gw
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function yw(ss) {
      let ws;
      try {
        const Gs = Uw(globalThis, ss);
        ws = "function" === typeof Gs ? Gs.prototype : void 0
      } catch {}
      return () => ws
    }

    function Fw(ss, ws, Gs) {
      return Gs.map((Gs => kw(ss, ws, Gs)))
    }
    const zw = kw("rx", yw("HTMLCanvasElement"), "getContext"),
      Ow = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Iw = {
        webgpu: [...Fw("gd", yw("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Fw("gq", yw("GPUQueue"), ["submit", "writeBuffer"]), ...Fw("ge", yw("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Fw("gp", yw("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), zw],
        webgl: [...Fw("g2", yw("WebGL2RenderingContext"), [...Ow, "drawArraysInstanced", "drawElementsInstanced"]), zw],
        webgl1: [...Fw("g1", yw("WebGLRenderingContext"), Ow), zw]
      };
    let ew = [];
    const Bw = new WeakMap;

    function Hw(ss, ws) {
      const Gs = Ss();
      try {
        Ts(Zw, Bw, [ss, ws])
      } finally {
        ts(Gs)
      }
    }

    function Tw(ss) {
      try {
        const ws = kG(ss),
          Gs = Ts(ow, Bw, [ws]);
        return cG(Gs, ss) ? hw(ss, !0) : `${hw(ss,!1)}${ww(Gs??ws)}`
      } catch {
        return `${hw(ss,!1)}${ww(void 0)}`
      }
    }

    function hw(ss, ws) {
      let {
        code: Gs,
        key: us
      } = ss;
      return `wh:${Gs}${ws?"-dbg":""}:${us}`
    }

    function Sw(ss) {
      return Object.values(Iw).flatMap((ws => ws.map((ws => hw(ws, ss)))))
    }
    const tw = new Set(Sw(!0)),
      Rw = new Set([...Sw(!1), ...tw]),
      Ww = hw(zw, !1);

    function Vw(ss) {
      ew = Iw[ss]
    }

    function Lw(ss) {
      const ws = Ss();
      try {
        return pw(ss) || pw(Gw(ss))
      } finally {
        ts(ws)
      }
    }

    function pw(ss) {
      return Ts(bw, Rw, [ss])
    }

    function vw(ss) {
      return new Set(Dw.filter((ws => ws.tier === ss)).map((ss => `wh:${ss.code}`)))
    }
    const Yw = vw("punished"),
      aw = !1,
      fw = new Set(uw.d),
      Nw = vw("weighted");

    function Xw(ss) {
      const ws = Ss();
      try {
        return dw(Gw(ss))
      } finally {
        ts(ws)
      }
    }

    function Aw(ss) {
      const ws = Ss();
      try {
        return Gw(ss)
      } finally {
        ts(ws)
      }
    }

    function dw(ss) {
      return Ts(bw, Nw, [ss])
    }

    function iw(ss) {
      const ws = Ss();
      try {
        return sG(ss)
      } finally {
        ts(ws)
      }
    }

    function sG(ss) {
      return Ts(bw, fw, [ss])
    }

    function wG(ss) {
      return (0, nw.b)(ss) || Ts(bw, Yw, [ss])
    }

    function GG(ss) {
      const ws = Ss();
      try {
        return wG(ss) || sG(ss)
      } finally {
        ts(ws)
      }
    }

    function uG(ss) {
      const ws = Ss();
      try {
        return (0, nw.b)(ss) || aw && wG(ss)
      } finally {
        ts(ws)
      }
    }

    function nG(ss, ws) {
      let {
        isGetter: Gs
      } = ws;
      const us = Jw(ss, Gs ? "get" : "value");
      return void 0 === us ? void 0 : us.value
    }

    function cG(ss, ws) {
      let {
        isConstructor: Gs,
        native: us
      } = ws;
      return "function" === typeof ss && (!(!Gs && Ts(jw, ss, ["prototype"])) && null !== Ts(Kw, us, [Ts(Ew, ss, [])]))
    }

    function EG(ss, ws) {
      return cG(ss, kw("", (() => {}), ws, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let JG = null,
      KG = null;
    const jG = {
      __proto__: null
    };
    let bG = 0,
      oG = null;
    const ZG = 24,
      UG = 2e4;

    function PG() {
      try {
        return globalThis.WebAssembly === qw
      } catch {
        return !1
      }
    }

    function xG(ss) {
      try {
        return function(ss) {
          const {
            holder: ws,
            key: Gs,
            onNamespace: us,
            inSecureContext: ns
          } = ss, cs = ws(), Es = rw(cs, Gs);
          if (!Es) return !(ns && !0 === globalThis.isSecureContext);
          const Ks = nG(Es, ss);
          if (!cG(Ks, ss)) return !1;
          if (us) {
            const ws = globalThis.WebAssembly;
            if (ws !== cs && null !== ws && ("object" === typeof ws || "function" === typeof ws)) {
              const us = Uw(ws, Gs);
              return us === Ks || void 0 === us || cG(us, ss)
            }
          }
          return !0
        }(ss)
      } catch {
        return !1
      }
    }

    function qG(ss) {
      const ws = `wh:${ss.code}`;
      if ("punished" === ss.tier) return ws;
      try {
        return `${ws}${ww(kG(ss))}`
      } catch {
        return `${ws}${ww(void 0)}`
      }
    }

    function kG(ss) {
      const ws = rw(ss.holder(), ss.key),
        Gs = void 0 === ws ? void 0 : nG(ws, ss);
      return ss.onNamespace && !PG() && cG(Gs, ss) ? Uw(globalThis.WebAssembly, ss.key) : Gs
    }

    function QG(ss) {
      if (wG(ss)) return 5;
      const ws = Gw(ss);
      return dw(ws) ? 4 : sG(ss) ? 3 : pw(ws) ? function(ss) {
        return Ts(bw, tw, [ss])
      }(ws) ? -1 : ws === Ww ? 0 : 1 : 2
    }

    function MG() {
      const ss = function() {
        const ss = hs();
        return Ds === ls || Ds === Cs ? (Ts = Hs, Bs = Is) : Ts = Es, ss
      }();
      try {
        if (null === JG || !wG(JG)) {
          const ss = function() {
            if (void 0 === qw) return null;
            let ss = PG() ? null : "wh:wa";
            const ws = ws => {
              null !== ws && (null === ss || QG(ws) > QG(ss)) && (ss = ws)
            };
            for (let Gs = 0; Gs < Dw.length; Gs++) {
              const ss = Dw[Gs];
              void 0 === ss || xG(ss) || ws(qG(ss))
            }
            ws((0, uw.m)());
            for (let Gs = 0; Gs < ew.length; Gs++) {
              const ss = ew[Gs];
              void 0 === ss || xG(ss) || ws(Tw(ss))
            }
            return ss
          }();
          (null === JG || null !== ss && QG(ss) > QG(JG)) && (JG = ss)
        }
      } finally {
        ts(ss)
      }
    }

    function lG(ss, ws) {
      if ("load" === ws) return void(KG ??= (0, nw.j)(ss, ws));
      const Gs = (0, nw.j)(ss, ws);
      for (let us = 0; us < bG; us++)
        if (jG[us] === Gs) return;
      bG < ZG && (jG[bG++] = Gs)
    }

    function CG() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== KG) return KG;
      if (ss && MG(), null !== JG) return JG;
      if (void 0 === qw) return "wn:unsupported";
      const ws = (0, us.m)();
      return null === ws ? function(ss) {
        if (0 === bG) return null;
        if (ss || null === oG) {
          let ss = 0;
          try {
            ss = (xw() / UG | 0) % bG
          } catch {}
          oG = jG[ss] ?? jG[0]
        }
        return oG
      }(ss) : `wn:${ws}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);