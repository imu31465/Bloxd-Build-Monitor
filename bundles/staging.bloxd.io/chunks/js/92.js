export const id = 92;
export const ids = [92];
export const modules = {
  5802: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => zQ,
      g: () => Bf,
      i: () => SQ,
      j: () => Tf,
      m: () => RQ,
      q: () => sf,
      u: () => mQ,
      w: () => bQ,
      x: () => tQ,
      y: () => af,
      C: () => Hf,
      D: () => WQ,
      G: () => qQ
    });
    var Ts = fs(2454);
    const ws = Function.prototype.toString,
      Ds = RegExp.prototype.exec,
      Ks = Reflect.apply,
      ls = Function.prototype.call,
      Fs = Function.prototype.apply,
      vs = Function.prototype.bind,
      Us = Object.defineProperty,
      Hs = Uint8Array;
    let as, Bs;
    try {
      as = globalThis.crypto, Bs = void 0 === as || null === as ? void 0 : as.getRandomValues
    } catch {}
    const Os = "bloxdBindApply";
    let As;
    try {
      const ss = ls;
      Us(ss, Os, {
        __proto__: null,
        value: vs,
        configurable: !0
      });
      try {
        As = ss[Os](Fs)
      } finally {
        delete ss[Os]
      }
    } catch {}
    const Ms = 16,
      ys = 256,
      es = 0,
      ns = 1,
      Ns = 2,
      cs = 3;
    let Gs, Cs = es,
      ks = Ks,
      hs = 0;

    function Zs(ss, Qs) {
      return ss === `function ${Qs}() { [native code] }` || ss === `function ${Qs}() {\n    [native code]\n}`
    }
    const Ls = 0,
      ds = 1,
      ts = 2;
    let rs = Ls;

    function us(ss, Qs, fs) {
      if (rs === ts && Cs === ns && ! function() {
          const ss = Gs;
          return hs >= ys && (ks(Bs, as, [ss]), hs = 0), ss[hs++] < 256 / Ms
        }()) return function(ss, Qs, fs) {
        return ks(ss, Qs, fs ?? 0)
      }(...arguments);
      if (rs === Ls || Cs === Ns) return Ks(ss, Qs, fs);
      let Ts;
      rs = Ls;
      try {
        Cs === es && (Cs = cs, Cs = function() {
          const ss = Ks(ws, Ks, []);
          if (Zs(ss, "apply")) return Ns;
          if (null === Ks(Ds, /\(\.\.\.arguments\)/, [ss]) && null === Ks(Ds, /^function\s*\(\.\.\.[\w$]+\)/, [ss])) return Ns;
          if ("function" !== typeof As || "function" !== typeof ls || "function" !== typeof Fs || "function" !== typeof vs || "function" !== typeof Us || "function" !== typeof Bs || "function" !== typeof Hs || !Zs(Ks(ws, ls, []), "call") || !Zs(Ks(ws, Fs, []), "apply") || !Zs(Ks(ws, vs, []), "bind") || !Zs(Ks(ws, Us, []), "defineProperty") || !Zs(Ks(ws, Bs, []), "getRandomValues") || !Zs(Ks(ws, Hs, []), "Uint8Array")) return Ns;
          const Qs = As,
            fs = {},
            Ts = function(ss) {
              return this === fs && ss === fs
            };
          try {
            if (!0 !== Qs(Ts, fs, [fs])) return Ns;
            const ss = new Hs(ys);
            Qs(Bs, as, [ss]), Gs = ss
          } catch {
            return Ns
          }
          return ks = Qs, ns
        }()), Ts = Ks(ss, Qs, fs)
      } catch (Os) {
        throw Cs = Ns, Os
      }
      return rs = ts, Ts
    }
    let Is = Ks;

    function ps() {
      return (Is === Ks ? 0 : 3) + rs
    }

    function xs() {
      const ss = ps();
      return Is = Ks, ss
    }

    function qs(ss) {
      Is = ss >= 3 ? us : Ks, rs = ss % 3
    }
    const ms = Function.prototype.toString,
      is = Object.getOwnPropertyDescriptor,
      Vs = Object.prototype.hasOwnProperty,
      Es = RegExp.prototype.exec,
      zs = TextEncoder.prototype.encodeInto,
      Ys = String.prototype.startsWith,
      gs = Number.prototype.toString,
      bs = WeakMap.prototype.get,
      Ws = WeakMap.prototype.set,
      Xs = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Rs = new TextEncoder,
      Ps = new Uint8Array(1024),
      os = 9999999,
      Ss = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      sQ = new WeakMap;

    function QQ(ss) {
      if ("function" !== typeof ss) return "#a0.0";
      const Qs = Is(bs, sQ, [ss]);
      if (void 0 !== Qs) return Qs;
      const fs = Is(ms, ss, []),
        Ts = fs.length > os ? os : fs.length,
        ws = `#${function(ss,Qs){const fs=Is(Es,Xs,[Qs]);if(null===fs)return"s";const Ts=fs[1];if("ProxyObject"===Ts)return"p";if(""!==Ts)return Is(Ys,Ts,["bound "])?"b":"n";try{const Qs=is(ss,"name"),fs=void 0!==Qs&&Is(Vs,Qs,["value"])?Qs.value:void 0;return"string"===typeof fs&&Is(Ys,fs,["bound "])?"b":"p"}catch{return"p"}}(ss,fs)}${Ts}.${function(ss){const{written:Qs}=Is(zs,Rs,[ss,Ps]);let fs=2166136261;for(let Ts=0;Ts<Qs;Ts++)fs=(fs^Ps[Ts])>>>0,fs=fs+(fs<<1)+(fs<<4)+(fs<<7)+(fs<<8)+(fs<<24)>>>0;return Is(gs,fs,[36])}(fs)}`;
      return Is(Ws, sQ, [ss, ws]), ws
    }

    function fQ(ss) {
      const Qs = Is(Es, Ss, [ss]);
      return null === Qs ? ss : Qs[1]
    }
    var TQ = fs(2471);
    const wQ = Function.prototype.toString,
      DQ = Object.getOwnPropertyDescriptor,
      KQ = RegExp.prototype.exec,
      lQ = Object.prototype.hasOwnProperty,
      FQ = Set.prototype.has,
      vQ = WeakMap.prototype.get,
      UQ = WeakMap.prototype.set,
      HQ = Reflect.get,
      aQ = Object.getPrototypeOf,
      BQ = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function OQ(ss, Qs, fs) {
      return {
        code: ss,
        holder: Qs,
        key: fs,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${fs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function AQ() {
      return BQ
    }
    const MQ = BQ?.Instance.prototype,
      yQ = BQ?.Memory.prototype;

    function eQ() {
      return yQ
    }
    let nQ, NQ;
    try {
      const ss = globalThis.crypto,
        Qs = ss?.subtle;
      nQ = ss ? aQ(ss) : void 0, NQ = Qs ? aQ(Qs) : void 0
    } catch {}

    function cQ(ss, Qs) {
      for (let fs = ss; void 0 !== fs && null !== fs; fs = aQ(fs)) {
        const ss = DQ(fs, Qs);
        if (ss) return ss
      }
    }
    const GQ = [OQ("in", AQ, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), OQ("is", AQ, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), OQ("co", AQ, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), OQ("cs", AQ, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), OQ("mo", AQ, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), OQ("it", AQ, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), OQ("me", AQ, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), OQ("ex", (function() {
      return MQ
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), OQ("bu", eQ, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), OQ("gr", eQ, "grow", {
      tier: "punished"
    }), OQ("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), OQ("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), OQ("su", (function() {
      return nQ
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), OQ("dg", (function() {
      return NQ
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function jQ(ss) {
      let Qs;
      try {
        const fs = HQ(globalThis, ss);
        Qs = "function" === typeof fs ? fs.prototype : void 0
      } catch {}
      return () => Qs
    }

    function CQ(ss, Qs, fs) {
      return fs.map((fs => OQ(ss, Qs, fs)))
    }
    const kQ = OQ("rx", jQ("HTMLCanvasElement"), "getContext"),
      hQ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      ZQ = {
        webgpu: [...CQ("gd", jQ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CQ("gq", jQ("GPUQueue"), ["submit", "writeBuffer"]), ...CQ("ge", jQ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CQ("gp", jQ("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), kQ],
        webgl: [...CQ("g2", jQ("WebGL2RenderingContext"), [...hQ, "drawArraysInstanced", "drawElementsInstanced"]), kQ],
        webgl1: [...CQ("g1", jQ("WebGLRenderingContext"), hQ), kQ]
      };
    let LQ = [];
    const dQ = new WeakMap;

    function tQ(ss, Qs) {
      const fs = xs();
      try {
        Is(UQ, dQ, [ss, Qs])
      } finally {
        qs(fs)
      }
    }

    function JQ(ss) {
      try {
        const Qs = vf(ss),
          fs = Is(vQ, dQ, [Qs]);
        return ff(fs, ss) ? rQ(ss, !0) : `${rQ(ss,!1)}${QQ(fs??Qs)}`
      } catch {
        return `${rQ(ss,!1)}${QQ(void 0)}`
      }
    }

    function rQ(ss, Qs) {
      let {
        code: fs,
        key: Ts
      } = ss;
      return `wh:${fs}${Qs?"-dbg":""}:${Ts}`
    }

    function uQ(ss) {
      return Object.values(ZQ).flatMap((Qs => Qs.map((Qs => rQ(Qs, ss)))))
    }
    const IQ = new Set(uQ(!0)),
      pQ = new Set([...uQ(!1), ...IQ]),
      xQ = rQ(kQ, !1);

    function qQ(ss) {
      LQ = ZQ[ss]
    }

    function mQ(ss) {
      const Qs = xs();
      try {
        return iQ(ss) || iQ(fQ(ss))
      } finally {
        qs(Qs)
      }
    }

    function iQ(ss) {
      return Is(FQ, pQ, [ss])
    }

    function VQ(ss) {
      return new Set(GQ.filter((Qs => Qs.tier === ss)).map((ss => `wh:${ss.code}`)))
    }
    const EQ = VQ("punished"),
      zQ = !1,
      YQ = new Set(TQ.e),
      gQ = VQ("weighted");

    function bQ(ss) {
      const Qs = xs();
      try {
        return XQ(fQ(ss))
      } finally {
        qs(Qs)
      }
    }

    function WQ(ss) {
      const Qs = xs();
      try {
        return fQ(ss)
      } finally {
        qs(Qs)
      }
    }

    function XQ(ss) {
      return Is(FQ, gQ, [ss])
    }

    function RQ(ss) {
      const Qs = xs();
      try {
        return PQ(ss)
      } finally {
        qs(Qs)
      }
    }

    function PQ(ss) {
      return Is(FQ, YQ, [ss])
    }

    function oQ(ss) {
      return "wb" === ss || Is(FQ, EQ, [ss])
    }

    function SQ(ss) {
      const Qs = xs();
      try {
        return oQ(ss) || PQ(ss)
      } finally {
        qs(Qs)
      }
    }

    function sf(ss) {
      const Qs = xs();
      try {
        return "wb" === ss || zQ && oQ(ss)
      } finally {
        qs(Qs)
      }
    }

    function Qf(ss, Qs) {
      let {
        isGetter: fs
      } = Qs;
      const Ts = DQ(ss, fs ? "get" : "value");
      return void 0 === Ts ? void 0 : Ts.value
    }

    function ff(ss, Qs) {
      let {
        isConstructor: fs,
        native: Ts
      } = Qs;
      return "function" === typeof ss && (!(!fs && Is(lQ, ss, ["prototype"])) && null !== Is(KQ, Ts, [Is(wQ, ss, [])]))
    }

    function Tf(ss, Qs) {
      return ff(ss, OQ("", (() => {}), Qs, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let wf = null,
      Df = !1;

    function Kf() {
      try {
        return globalThis.WebAssembly === BQ
      } catch {
        return !1
      }
    }

    function lf(ss) {
      try {
        return function(ss) {
          const {
            holder: Qs,
            key: fs,
            onNamespace: Ts,
            inSecureContext: ws
          } = ss, Ds = Qs(), Ks = cQ(Ds, fs);
          if (!Ks) return !(ws && !0 === globalThis.isSecureContext);
          const ls = Qf(Ks, ss);
          if (!ff(ls, ss)) return !1;
          if (Ts) {
            const Qs = globalThis.WebAssembly;
            if (Qs !== Ds && null !== Qs && ("object" === typeof Qs || "function" === typeof Qs)) {
              const Ts = HQ(Qs, fs);
              return Ts === ls || void 0 === Ts || ff(Ts, ss)
            }
          }
          return !0
        }(ss)
      } catch {
        return !1
      }
    }

    function Ff(ss) {
      const Qs = `wh:${ss.code}`;
      if ("punished" === ss.tier) return Qs;
      try {
        return `${Qs}${QQ(vf(ss))}`
      } catch {
        return `${Qs}${QQ(void 0)}`
      }
    }

    function vf(ss) {
      const Qs = cQ(ss.holder(), ss.key),
        fs = void 0 === Qs ? void 0 : Qf(Qs, ss);
      return ss.onNamespace && !Kf() && ff(fs, ss) ? HQ(globalThis.WebAssembly, ss.key) : fs
    }

    function Uf(ss) {
      if (oQ(ss)) return 5;
      const Qs = fQ(ss);
      return XQ(Qs) ? 4 : PQ(ss) ? 3 : iQ(Qs) ? function(ss) {
        return Is(FQ, IQ, [ss])
      }(Qs) ? -1 : Qs === xQ ? 0 : 1 : 2
    }

    function Hf() {
      const ss = function() {
        const ss = ps();
        return Cs === es || Cs === ns ? (Is = us, rs = ds) : Is = Ks, ss
      }();
      try {
        if (null === wf || !oQ(wf)) {
          const ss = function() {
            if (void 0 === BQ) return null;
            let ss = Kf() ? null : "wh:wa";
            const Qs = Qs => {
              null !== Qs && (null === ss || Uf(Qs) > Uf(ss)) && (ss = Qs)
            };
            for (let fs = 0; fs < GQ.length; fs++) {
              const ss = GQ[fs];
              void 0 === ss || lf(ss) || Qs(Ff(ss))
            }
            Qs((0, TQ.n)());
            for (let fs = 0; fs < LQ.length; fs++) {
              const ss = LQ[fs];
              void 0 === ss || lf(ss) || Qs(JQ(ss))
            }
            return ss
          }();
          (null === wf || null !== ss && Uf(ss) > Uf(wf)) && (wf = ss)
        }
      } finally {
        qs(ss)
      }
    }

    function af() {
      Df = !0
    }

    function Bf() {
      if (Df) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Hf(), null !== wf) return wf;
      if (void 0 === BQ) return "wn:unsupported";
      const ss = (0, Ts.t)();
      return null === ss ? null : `wn:${ss}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);