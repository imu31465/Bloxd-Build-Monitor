export const id = 99;
export const ids = [99];
export const modules = {
  6364: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => CM,
      g: () => oq,
      h: () => mM,
      i: () => Pq,
      l: () => wM,
      n: () => sq,
      p: () => AM,
      s: () => NM,
      t: () => KM,
      v: () => dq,
      z: () => Xq,
      B: () => uM,
      C: () => lM
    });
    var Ps = qs(2794);
    const as = Function.prototype.toString,
      Ys = RegExp.prototype.exec,
      bs = Reflect.apply,
      gs = Function.prototype.call,
      vs = Function.prototype.apply,
      Fs = Function.prototype.bind,
      zs = Object.defineProperty,
      Xs = Uint8Array;
    let ds, os;
    try {
      ds = globalThis.crypto, os = void 0 === ds || null === ds ? void 0 : ds.getRandomValues
    } catch {}
    const Bs = "bloxdBindApply";
    let Os;
    try {
      const ss = gs;
      zs(ss, Bs, {
        __proto__: null,
        value: Fs,
        configurable: !0
      });
      try {
        Os = ss[Bs](vs)
      } finally {
        delete ss[Bs]
      }
    } catch {}
    const is = 16,
      Ds = 256,
      ts = 0,
      Gs = 1,
      Zs = 2,
      Us = 3;
    let Qs, Ws = ts,
      Es = bs,
      cs = 0;

    function Ss(ss, Ms) {
      return ss === `function ${Ms}() { [native code] }` || ss === `function ${Ms}() {\n    [native code]\n}`
    }
    const ps = 0,
      Hs = 1,
      Ks = 2;
    let ns = ps;

    function Is(ss, Ms, qs) {
      if (ns === Ks && Ws === Gs && ! function() {
          const ss = Qs;
          return cs >= Ds && (Es(os, ds, [ss]), cs = 0), ss[cs++] < 256 / is
        }()) return function(ss, Ms, qs) {
        return Es(ss, Ms, qs ?? 0)
      }(...arguments);
      if (ns === ps || Ws === Zs) return bs(ss, Ms, qs);
      let Ps;
      ns = ps;
      try {
        Ws === ts && (Ws = Us, Ws = function() {
          const ss = bs(as, bs, []);
          if (Ss(ss, "apply")) return Zs;
          if (null === bs(Ys, /\(\.\.\.arguments\)/, [ss]) && null === bs(Ys, /^function\s*\(\.\.\.[\w$]+\)/, [ss])) return Zs;
          if ("function" !== typeof Os || "function" !== typeof gs || "function" !== typeof vs || "function" !== typeof Fs || "function" !== typeof zs || "function" !== typeof os || "function" !== typeof Xs || !Ss(bs(as, gs, []), "call") || !Ss(bs(as, vs, []), "apply") || !Ss(bs(as, Fs, []), "bind") || !Ss(bs(as, zs, []), "defineProperty") || !Ss(bs(as, os, []), "getRandomValues") || !Ss(bs(as, Xs, []), "Uint8Array")) return Zs;
          const Ms = Os,
            qs = {},
            Ps = function(ss) {
              return this === qs && ss === qs
            };
          try {
            if (!0 !== Ms(Ps, qs, [qs])) return Zs;
            const ss = new Xs(Ds);
            Ms(os, ds, [ss]), Qs = ss
          } catch {
            return Zs
          }
          return Es = Ms, Gs
        }()), Ps = bs(ss, Ms, qs)
      } catch (Bs) {
        throw Ws = Zs, Bs
      }
      return ns = Ks, Ps
    }
    let ks = bs;

    function xs() {
      return (ks === bs ? 0 : 3) + ns
    }

    function Ls() {
      const ss = xs();
      return ks = bs, ss
    }

    function Ts(ss) {
      ks = ss >= 3 ? Is : bs, ns = ss % 3
    }
    const ls = Function.prototype.toString,
      As = Object.getOwnPropertyDescriptor,
      fs = Object.prototype.hasOwnProperty,
      Rs = RegExp.prototype.exec,
      ys = TextEncoder.prototype.encodeInto,
      Cs = String.prototype.startsWith,
      es = Number.prototype.toString,
      hs = WeakMap.prototype.get,
      Ns = WeakMap.prototype.set,
      us = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Vs = new TextEncoder,
      ws = new Uint8Array(1024),
      rs = 9999999,
      ms = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      sM = new WeakMap;

    function MM(ss) {
      if ("function" !== typeof ss) return "#a0.0";
      const Ms = ks(hs, sM, [ss]);
      if (void 0 !== Ms) return Ms;
      const qs = ks(ls, ss, []),
        Ps = qs.length > rs ? rs : qs.length,
        as = `#${function(ss,Ms){const qs=ks(Rs,us,[Ms]);if(null===qs)return"s";const Ps=qs[1];if("ProxyObject"===Ps)return"p";if(""!==Ps)return ks(Cs,Ps,["bound "])?"b":"n";try{const Ms=As(ss,"name"),qs=void 0!==Ms&&ks(fs,Ms,["value"])?Ms.value:void 0;return"string"===typeof qs&&ks(Cs,qs,["bound "])?"b":"p"}catch{return"p"}}(ss,qs)}${Ps}.${function(ss){const{written:Ms}=ks(ys,Vs,[ss,ws]);let qs=2166136261;for(let Ps=0;Ps<Ms;Ps++)qs=(qs^ws[Ps])>>>0,qs=qs+(qs<<1)+(qs<<4)+(qs<<7)+(qs<<8)+(qs<<24)>>>0;return ks(es,qs,[36])}(qs)}`;
      return ks(Ns, sM, [ss, as]), as
    }

    function qM(ss) {
      const Ms = ks(Rs, ms, [ss]);
      return null === Ms ? ss : Ms[1]
    }
    var PM = qs(2808);
    const aM = Function.prototype.toString,
      YM = Object.getOwnPropertyDescriptor,
      bM = RegExp.prototype.exec,
      gM = Object.prototype.hasOwnProperty,
      vM = Set.prototype.has,
      FM = WeakMap.prototype.get,
      zM = WeakMap.prototype.set,
      XM = Reflect.get,
      dM = Object.getPrototypeOf,
      oM = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function BM(ss, Ms, qs) {
      return {
        code: ss,
        holder: Ms,
        key: qs,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${qs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function OM() {
      return oM
    }
    const JM = oM?.Instance.prototype,
      iM = oM?.Memory.prototype;

    function DM() {
      return iM
    }
    let tM, GM;
    try {
      const ss = globalThis.crypto,
        Ms = ss?.subtle;
      tM = ss ? dM(ss) : void 0, GM = Ms ? dM(Ms) : void 0
    } catch {}

    function ZM(ss, Ms) {
      for (let qs = ss; void 0 !== qs && null !== qs; qs = dM(qs)) {
        const ss = YM(qs, Ms);
        if (ss) return ss
      }
    }
    const UM = [BM("in", OM, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), BM("is", OM, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), BM("co", OM, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), BM("cs", OM, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), BM("mo", OM, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), BM("it", OM, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), BM("me", OM, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), BM("ex", (function() {
      return JM
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), BM("bu", DM, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), BM("gr", DM, "grow", {
      tier: "punished"
    }), BM("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), BM("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), BM("su", (function() {
      return tM
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), BM("dg", (function() {
      return GM
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function QM(ss) {
      let Ms;
      try {
        const qs = XM(globalThis, ss);
        Ms = "function" === typeof qs ? qs.prototype : void 0
      } catch {}
      return () => Ms
    }

    function WM(ss, Ms, qs) {
      return qs.map((qs => BM(ss, Ms, qs)))
    }
    const EM = BM("rx", QM("HTMLCanvasElement"), "getContext"),
      cM = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      SM = {
        webgpu: [...WM("gd", QM("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...WM("gq", QM("GPUQueue"), ["submit", "writeBuffer"]), ...WM("ge", QM("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...WM("gp", QM("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), EM],
        webgl: [...WM("g2", QM("WebGL2RenderingContext"), [...cM, "drawArraysInstanced", "drawElementsInstanced"]), EM],
        webgl1: [...WM("g1", QM("WebGLRenderingContext"), cM), EM]
      };
    let pM = [];
    const HM = new WeakMap;

    function KM(ss, Ms) {
      const qs = Ls();
      try {
        ks(zM, HM, [ss, Ms])
      } finally {
        Ts(qs)
      }
    }

    function nM(ss) {
      try {
        const Ms = Fq(ss),
          qs = ks(FM, HM, [Ms]);
        return qq(qs, ss) ? IM(ss, !0) : `${IM(ss,!1)}${MM(qs??Ms)}`
      } catch {
        return `${IM(ss,!1)}${MM(void 0)}`
      }
    }

    function IM(ss, Ms) {
      let {
        code: qs,
        key: Ps
      } = ss;
      return `wh:${qs}${Ms?"-dbg":""}:${Ps}`
    }

    function kM(ss) {
      return Object.values(SM).flatMap((Ms => Ms.map((Ms => IM(Ms, ss)))))
    }
    const xM = new Set(kM(!0)),
      LM = new Set([...kM(!1), ...xM]),
      TM = IM(EM, !1);

    function lM(ss) {
      pM = SM[ss]
    }

    function AM(ss) {
      const Ms = Ls();
      try {
        return fM(ss) || fM(qM(ss))
      } finally {
        Ts(Ms)
      }
    }

    function fM(ss) {
      return ks(vM, LM, [ss])
    }

    function RM(ss) {
      return new Set(UM.filter((Ms => Ms.tier === ss)).map((ss => `wh:${ss.code}`)))
    }
    const yM = RM("punished"),
      CM = !1,
      eM = new Set(PM.d),
      hM = RM("weighted");

    function NM(ss) {
      const Ms = Ls();
      try {
        return VM(qM(ss))
      } finally {
        Ts(Ms)
      }
    }

    function uM(ss) {
      const Ms = Ls();
      try {
        return qM(ss)
      } finally {
        Ts(Ms)
      }
    }

    function VM(ss) {
      return ks(vM, hM, [ss])
    }

    function wM(ss) {
      const Ms = Ls();
      try {
        return rM(ss)
      } finally {
        Ts(Ms)
      }
    }

    function rM(ss) {
      return ks(vM, eM, [ss])
    }

    function jM(ss) {
      return "wb" === ss || ks(vM, yM, [ss])
    }

    function mM(ss) {
      const Ms = Ls();
      try {
        return jM(ss) || rM(ss)
      } finally {
        Ts(Ms)
      }
    }

    function sq(ss) {
      const Ms = Ls();
      try {
        return "wb" === ss || CM && jM(ss)
      } finally {
        Ts(Ms)
      }
    }

    function Mq(ss, Ms) {
      let {
        isGetter: qs
      } = Ms;
      const Ps = YM(ss, qs ? "get" : "value");
      return void 0 === Ps ? void 0 : Ps.value
    }

    function qq(ss, Ms) {
      let {
        isConstructor: qs,
        native: Ps
      } = Ms;
      return "function" === typeof ss && (!(!qs && ks(gM, ss, ["prototype"])) && null !== ks(bM, Ps, [ks(aM, ss, [])]))
    }

    function Pq(ss, Ms) {
      return qq(ss, BM("", (() => {}), Ms, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let aq = null,
      Yq = !1;

    function bq() {
      try {
        return globalThis.WebAssembly === oM
      } catch {
        return !1
      }
    }

    function gq(ss) {
      try {
        return function(ss) {
          const {
            holder: Ms,
            key: qs,
            onNamespace: Ps,
            inSecureContext: as
          } = ss, Ys = Ms(), bs = ZM(Ys, qs);
          if (!bs) return !(as && !0 === globalThis.isSecureContext);
          const gs = Mq(bs, ss);
          if (!qq(gs, ss)) return !1;
          if (Ps) {
            const Ms = globalThis.WebAssembly;
            if (Ms !== Ys && null !== Ms && ("object" === typeof Ms || "function" === typeof Ms)) {
              const Ps = XM(Ms, qs);
              return Ps === gs || void 0 === Ps || qq(Ps, ss)
            }
          }
          return !0
        }(ss)
      } catch {
        return !1
      }
    }

    function vq(ss) {
      const Ms = `wh:${ss.code}`;
      if ("punished" === ss.tier) return Ms;
      try {
        return `${Ms}${MM(Fq(ss))}`
      } catch {
        return `${Ms}${MM(void 0)}`
      }
    }

    function Fq(ss) {
      const Ms = ZM(ss.holder(), ss.key),
        qs = void 0 === Ms ? void 0 : Mq(Ms, ss);
      return ss.onNamespace && !bq() && qq(qs, ss) ? XM(globalThis.WebAssembly, ss.key) : qs
    }

    function zq(ss) {
      if (jM(ss)) return 5;
      const Ms = qM(ss);
      return VM(Ms) ? 4 : rM(ss) ? 3 : fM(Ms) ? function(ss) {
        return ks(vM, xM, [ss])
      }(Ms) ? -1 : Ms === TM ? 0 : 1 : 2
    }

    function Xq() {
      const ss = function() {
        const ss = xs();
        return Ws === ts || Ws === Gs ? (ks = Is, ns = Hs) : ks = bs, ss
      }();
      try {
        if (null === aq || !jM(aq)) {
          const ss = function() {
            if (void 0 === oM) return null;
            let ss = bq() ? null : "wh:wa";
            const Ms = Ms => {
              null !== Ms && (null === ss || zq(Ms) > zq(ss)) && (ss = Ms)
            };
            for (let qs = 0; qs < UM.length; qs++) {
              const ss = UM[qs];
              void 0 === ss || gq(ss) || Ms(vq(ss))
            }
            Ms((0, PM.q)());
            for (let qs = 0; qs < pM.length; qs++) {
              const ss = pM[qs];
              void 0 === ss || gq(ss) || Ms(nM(ss))
            }
            return ss
          }();
          (null === aq || null !== ss && zq(ss) > zq(aq)) && (aq = ss)
        }
      } finally {
        Ts(ss)
      }
    }

    function dq() {
      Yq = !0
    }

    function oq() {
      if (Yq) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Xq(), null !== aq) return aq;
      if (void 0 === oM) return "wn:unsupported";
      const ss = (0, Ps.t)();
      return null === ss ? null : `wn:${ss}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);