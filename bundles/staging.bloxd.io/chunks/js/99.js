export const id = 99;
export const ids = [99];
export const modules = {
  6511: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ZC,
      i: () => qt,
      l: () => jC,
      m: () => kt,
      n: () => eC,
      q: () => st,
      t: () => yC,
      x: () => IC,
      B: () => BC,
      F: () => Dt,
      J: () => xt,
      N: () => YC,
      P: () => UC
    });
    var ks = ts(2822);
    const os = Function.prototype.toString,
      Es = RegExp.prototype.exec,
      Ps = Reflect.apply,
      Os = Function.prototype.call,
      zs = Function.prototype.apply,
      hs = Function.prototype.bind,
      ps = Object.defineProperty,
      xs = Uint8Array;
    let Ds, qs;
    try {
      Ds = globalThis.crypto, qs = void 0 === Ds || null === Ds ? void 0 : Ds.getRandomValues
    } catch {}
    const fs = "bloxdBindApply";
    let Hs;
    try {
      const ss = Os;
      ps(ss, fs, {
        __proto__: null,
        value: hs,
        configurable: !0
      });
      try {
        Hs = ss[fs](zs)
      } finally {
        delete ss[fs]
      }
    } catch {}
    const Ts = 16,
      Ms = 256,
      ws = 0,
      Xs = 1,
      As = 2,
      Ss = 3;
    let us, ns = ws,
      vs = Ps,
      ls = 0;

    function Vs(ss, Cs) {
      return ss === `function ${Cs}() { [native code] }` || ss === `function ${Cs}() {\n    [native code]\n}`
    }
    const Gs = 0,
      as = 1,
      Fs = 2;
    let Bs = Gs;

    function bs(ss, Cs, ts) {
      if (Bs === Fs && ns === Xs && ! function() {
          const ss = us;
          return ls >= Ms && (vs(qs, Ds, [ss]), ls = 0), ss[ls++] < 256 / Ts
        }()) return function(ss, Cs, ts) {
        return vs(ss, Cs, ts ?? 0)
      }(...arguments);
      if (Bs === Gs || ns === As) return Ps(ss, Cs, ts);
      let ks;
      Bs = Gs;
      try {
        ns === ws && (ns = Ss, ns = function() {
          const ss = Ps(os, Ps, []);
          if (Vs(ss, "apply")) return As;
          if (null === Ps(Es, /\(\.\.\.arguments\)/, [ss]) && null === Ps(Es, /^function\s*\(\.\.\.[\w$]+\)/, [ss])) return As;
          if ("function" !== typeof Hs || "function" !== typeof Os || "function" !== typeof zs || "function" !== typeof hs || "function" !== typeof ps || "function" !== typeof qs || "function" !== typeof xs || !Vs(Ps(os, Os, []), "call") || !Vs(Ps(os, zs, []), "apply") || !Vs(Ps(os, hs, []), "bind") || !Vs(Ps(os, ps, []), "defineProperty") || !Vs(Ps(os, qs, []), "getRandomValues") || !Vs(Ps(os, xs, []), "Uint8Array")) return As;
          const Cs = Hs,
            ts = {},
            ks = function(ss) {
              return this === ts && ss === ts
            };
          try {
            if (!0 !== Cs(ks, ts, [ts])) return As;
            const ss = new xs(Ms);
            Cs(qs, Ds, [ss]), us = ss
          } catch {
            return As
          }
          return vs = Cs, Xs
        }()), ks = Ps(ss, Cs, ts)
      } catch (fs) {
        throw ns = As, fs
      }
      return Bs = Fs, ks
    }
    let cs = Ps;

    function Ks() {
      return (cs === Ps ? 0 : 3) + Bs
    }

    function Rs() {
      const ss = Ks();
      return cs = Ps, ss
    }

    function Ls(ss) {
      cs = ss >= 3 ? bs : Ps, Bs = ss % 3
    }
    const gs = Function.prototype.toString,
      Us = Object.getOwnPropertyDescriptor,
      ys = Object.prototype.hasOwnProperty,
      Ws = RegExp.prototype.exec,
      is = TextEncoder.prototype.encodeInto,
      rs = String.prototype.startsWith,
      Zs = Number.prototype.toString,
      Qs = WeakMap.prototype.get,
      Is = WeakMap.prototype.set,
      Ys = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      ds = new TextEncoder,
      es = new Uint8Array(1024),
      Ns = 9999999,
      ms = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      sC = new WeakMap;

    function CC(ss) {
      if ("function" !== typeof ss) return "#a0.0";
      const Cs = cs(Qs, sC, [ss]);
      if (void 0 !== Cs) return Cs;
      const ts = cs(gs, ss, []),
        ks = ts.length > Ns ? Ns : ts.length,
        os = `#${function(ss,Cs){const ts=cs(Ws,Ys,[Cs]);if(null===ts)return"s";const ks=ts[1];if("ProxyObject"===ks)return"p";if(""!==ks)return cs(rs,ks,["bound "])?"b":"n";try{const Cs=Us(ss,"name"),ts=void 0!==Cs&&cs(ys,Cs,["value"])?Cs.value:void 0;return"string"===typeof ts&&cs(rs,ts,["bound "])?"b":"p"}catch{return"p"}}(ss,ts)}${ks}.${function(ss){const{written:Cs}=cs(is,ds,[ss,es]);let ts=2166136261;for(let ks=0;ks<Cs;ks++)ts=(ts^es[ks])>>>0,ts=ts+(ts<<1)+(ts<<4)+(ts<<7)+(ts<<8)+(ts<<24)>>>0;return cs(Zs,ts,[36])}(ts)}`;
      return cs(Is, sC, [ss, os]), os
    }

    function tC(ss) {
      const Cs = cs(Ws, ms, [ss]);
      return null === Cs ? ss : Cs[1]
    }
    var kC = ts(2843);
    const oC = Function.prototype.toString,
      EC = Object.getOwnPropertyDescriptor,
      PC = RegExp.prototype.exec,
      OC = Object.prototype.hasOwnProperty,
      zC = Set.prototype.has,
      hC = WeakMap.prototype.get,
      pC = WeakMap.prototype.set,
      xC = Reflect.get,
      DC = Object.getPrototypeOf,
      qC = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function fC(ss, Cs, ts) {
      return {
        code: ss,
        holder: Cs,
        key: ts,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${ts}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function HC() {
      return qC
    }
    const TC = qC?.Instance.prototype,
      MC = qC?.Memory.prototype;

    function wC() {
      return MC
    }
    let XC, AC;
    try {
      const ss = globalThis.crypto,
        Cs = ss?.subtle;
      XC = ss ? DC(ss) : void 0, AC = Cs ? DC(Cs) : void 0
    } catch {}

    function SC(ss, Cs) {
      for (let ts = ss; void 0 !== ts && null !== ts; ts = DC(ts)) {
        const ss = EC(ts, Cs);
        if (ss) return ss
      }
    }
    const uC = [fC("in", HC, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), fC("is", HC, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fC("co", HC, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), fC("cs", HC, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fC("mo", HC, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fC("it", HC, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fC("me", HC, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fC("ex", (function() {
      return TC
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), fC("bu", wC, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), fC("gr", wC, "grow", {
      tier: "punished"
    }), fC("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), fC("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fC("su", (function() {
      return XC
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fC("dg", (function() {
      return AC
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function nC(ss) {
      let Cs;
      try {
        const ts = xC(globalThis, ss);
        Cs = "function" === typeof ts ? ts.prototype : void 0
      } catch {}
      return () => Cs
    }

    function vC(ss, Cs, ts) {
      return ts.map((ts => fC(ss, Cs, ts)))
    }
    const lC = fC("rx", nC("HTMLCanvasElement"), "getContext"),
      VC = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      GC = {
        webgpu: [...vC("gd", nC("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...vC("gq", nC("GPUQueue"), ["submit", "writeBuffer"]), ...vC("ge", nC("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...vC("gp", nC("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), lC],
        webgl: [...vC("g2", nC("WebGL2RenderingContext"), [...VC, "drawArraysInstanced", "drawElementsInstanced"]), lC],
        webgl1: [...vC("g1", nC("WebGLRenderingContext"), VC), lC]
      };
    let aC = [];
    const FC = new WeakMap;

    function BC(ss, Cs) {
      const ts = Rs();
      try {
        cs(pC, FC, [ss, Cs])
      } finally {
        Ls(ts)
      }
    }

    function bC(ss) {
      try {
        const Cs = ht(ss),
          ts = cs(hC, FC, [Cs]);
        return tt(ts, ss) ? cC(ss, !0) : `${cC(ss,!1)}${CC(ts??Cs)}`
      } catch {
        return `${cC(ss,!1)}${CC(void 0)}`
      }
    }

    function cC(ss, Cs) {
      let {
        code: ts,
        key: ks
      } = ss;
      return `wh:${ts}${Cs?"-dbg":""}:${ks}`
    }

    function KC(ss) {
      return Object.values(GC).flatMap((Cs => Cs.map((Cs => cC(Cs, ss)))))
    }
    const RC = new Set(KC(!0)),
      LC = new Set([...KC(!1), ...RC]),
      gC = cC(lC, !1);

    function UC(ss) {
      aC = GC[ss]
    }

    function yC(ss) {
      const Cs = Rs();
      try {
        return WC(ss) || WC(tC(ss))
      } finally {
        Ls(Cs)
      }
    }

    function WC(ss) {
      return cs(zC, LC, [ss])
    }

    function iC(ss) {
      return new Set(uC.filter((Cs => Cs.tier === ss)).map((ss => `wh:${ss.code}`)))
    }
    const rC = iC("punished"),
      ZC = !1,
      QC = new Set(kC.d),
      JC = iC("weighted");

    function IC(ss) {
      const Cs = Rs();
      try {
        return dC(tC(ss))
      } finally {
        Ls(Cs)
      }
    }

    function YC(ss) {
      const Cs = Rs();
      try {
        return tC(ss)
      } finally {
        Ls(Cs)
      }
    }

    function dC(ss) {
      return cs(zC, JC, [ss])
    }

    function eC(ss) {
      const Cs = Rs();
      try {
        return NC(ss)
      } finally {
        Ls(Cs)
      }
    }

    function NC(ss) {
      return cs(zC, QC, [ss])
    }

    function mC(ss) {
      return "wb" === ss || cs(zC, rC, [ss])
    }

    function jC(ss) {
      const Cs = Rs();
      try {
        return mC(ss) || NC(ss)
      } finally {
        Ls(Cs)
      }
    }

    function st(ss) {
      const Cs = Rs();
      try {
        return "wb" === ss || ZC && mC(ss)
      } finally {
        Ls(Cs)
      }
    }

    function Ct(ss, Cs) {
      let {
        isGetter: ts
      } = Cs;
      const ks = EC(ss, ts ? "get" : "value");
      return void 0 === ks ? void 0 : ks.value
    }

    function tt(ss, Cs) {
      let {
        isConstructor: ts,
        native: ks
      } = Cs;
      return "function" === typeof ss && (!(!ts && cs(OC, ss, ["prototype"])) && null !== cs(PC, ks, [cs(oC, ss, [])]))
    }

    function kt(ss, Cs) {
      return tt(ss, fC("", (() => {}), Cs, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let ot = null,
      Et = !1;

    function Pt() {
      try {
        return globalThis.WebAssembly === qC
      } catch {
        return !1
      }
    }

    function Ot(ss) {
      try {
        return function(ss) {
          const {
            holder: Cs,
            key: ts,
            onNamespace: ks,
            inSecureContext: os
          } = ss, Es = Cs(), Ps = SC(Es, ts);
          if (!Ps) return !(os && !0 === globalThis.isSecureContext);
          const Os = Ct(Ps, ss);
          if (!tt(Os, ss)) return !1;
          if (ks) {
            const Cs = globalThis.WebAssembly;
            if (Cs !== Es && null !== Cs && ("object" === typeof Cs || "function" === typeof Cs)) {
              const ks = xC(Cs, ts);
              return ks === Os || void 0 === ks || tt(ks, ss)
            }
          }
          return !0
        }(ss)
      } catch {
        return !1
      }
    }

    function zt(ss) {
      const Cs = `wh:${ss.code}`;
      if ("punished" === ss.tier) return Cs;
      try {
        return `${Cs}${CC(ht(ss))}`
      } catch {
        return `${Cs}${CC(void 0)}`
      }
    }

    function ht(ss) {
      const Cs = SC(ss.holder(), ss.key),
        ts = void 0 === Cs ? void 0 : Ct(Cs, ss);
      return ss.onNamespace && !Pt() && tt(ts, ss) ? xC(globalThis.WebAssembly, ss.key) : ts
    }

    function pt(ss) {
      if (mC(ss)) return 5;
      const Cs = tC(ss);
      return dC(Cs) ? 4 : NC(ss) ? 3 : WC(Cs) ? function(ss) {
        return cs(zC, RC, [ss])
      }(Cs) ? -1 : Cs === gC ? 0 : 1 : 2
    }

    function xt() {
      const ss = function() {
        const ss = Ks();
        return ns === ws || ns === Xs ? (cs = bs, Bs = as) : cs = Ps, ss
      }();
      try {
        if (null === ot || !mC(ot)) {
          const ss = function() {
            if (void 0 === qC) return null;
            let ss = Pt() ? null : "wh:wa";
            const Cs = Cs => {
              null !== Cs && (null === ss || pt(Cs) > pt(ss)) && (ss = Cs)
            };
            for (let ts = 0; ts < uC.length; ts++) {
              const ss = uC[ts];
              void 0 === ss || Ot(ss) || Cs(zt(ss))
            }
            Cs((0, kC.n)());
            for (let ts = 0; ts < aC.length; ts++) {
              const ss = aC[ts];
              void 0 === ss || Ot(ss) || Cs(bC(ss))
            }
            return ss
          }();
          (null === ot || null !== ss && pt(ss) > pt(ot)) && (ot = ss)
        }
      } finally {
        Ls(ss)
      }
    }

    function Dt() {
      Et = !0
    }

    function qt() {
      if (Et) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && xt(), null !== ot) return ot;
      if (void 0 === qC) return "wn:unsupported";
      const ss = (0, ks.s)();
      return null === ss ? null : `wn:${ss}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);