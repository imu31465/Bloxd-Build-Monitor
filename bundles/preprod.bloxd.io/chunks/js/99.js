export const id = 99;
export const ids = [99];
export const modules = {
  6460: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => mj,
      g: () => Nd,
      h: () => Dj,
      i: () => xd,
      l: () => Mj,
      p: () => sd,
      q: () => zj,
      s: () => kj,
      t: () => Hj,
      w: () => qd,
      z: () => Ed,
      D: () => Pj,
      F: () => Aj
    });
    var fs = xs(2822);
    const Bs = Function.prototype.toString,
      Gs = RegExp.prototype.exec,
      Ys = Reflect.apply,
      Xs = Function.prototype.call,
      rs = Function.prototype.apply,
      Es = Function.prototype.bind,
      qs = Object.defineProperty,
      Ns = Uint8Array;
    let Ks, ws;
    try {
      Ks = globalThis.crypto, ws = void 0 === Ks || null === Ks ? void 0 : Ks.getRandomValues
    } catch {}
    const Ls = "bloxdBindApply";
    let Vs;
    try {
      const ss = Xs;
      qs(ss, Ls, {
        __proto__: null,
        value: Es,
        configurable: !0
      });
      try {
        Vs = ss[Ls](rs)
      } finally {
        delete ss[Ls]
      }
    } catch {}
    const Fs = 16,
      is = 256,
      Os = 0,
      ps = 1,
      us = 2,
      gs = 3;
    let es, Rs = Os,
      Ss = Ys,
      bs = 0;

    function Ws(ss, ds) {
      return ss === `function ${ds}() { [native code] }` || ss === `function ${ds}() {\n    [native code]\n}`
    }
    const cs = 0,
      Hs = 1,
      vs = 2;
    let Us = cs;

    function Ts(ss, ds, xs) {
      if (Us === vs && Rs === ps && ! function() {
          const ss = es;
          return bs >= is && (Ss(ws, Ks, [ss]), bs = 0), ss[bs++] < 256 / Fs
        }()) return function(ss, ds, xs) {
        return Ss(ss, ds, xs ?? 0)
      }(...arguments);
      if (Us === cs || Rs === us) return Ys(ss, ds, xs);
      let fs;
      Us = cs;
      try {
        Rs === Os && (Rs = gs, Rs = function() {
          const ss = Ys(Bs, Ys, []);
          if (Ws(ss, "apply")) return us;
          if (null === Ys(Gs, /\(\.\.\.arguments\)/, [ss]) && null === Ys(Gs, /^function\s*\(\.\.\.[\w$]+\)/, [ss])) return us;
          if ("function" !== typeof Vs || "function" !== typeof Xs || "function" !== typeof rs || "function" !== typeof Es || "function" !== typeof qs || "function" !== typeof ws || "function" !== typeof Ns || !Ws(Ys(Bs, Xs, []), "call") || !Ws(Ys(Bs, rs, []), "apply") || !Ws(Ys(Bs, Es, []), "bind") || !Ws(Ys(Bs, qs, []), "defineProperty") || !Ws(Ys(Bs, ws, []), "getRandomValues") || !Ws(Ys(Bs, Ns, []), "Uint8Array")) return us;
          const ds = Vs,
            xs = {},
            fs = function(ss) {
              return this === xs && ss === xs
            };
          try {
            if (!0 !== ds(fs, xs, [xs])) return us;
            const ss = new Ns(is);
            ds(ws, Ks, [ss]), es = ss
          } catch {
            return us
          }
          return Ss = ds, ps
        }()), fs = Ys(ss, ds, xs)
      } catch (Ls) {
        throw Rs = us, Ls
      }
      return Us = vs, fs
    }
    let ys = Ys;

    function Zs() {
      return (ys === Ys ? 0 : 3) + Us
    }

    function Cs() {
      const ss = Zs();
      return ys = Ys, ss
    }

    function As(ss) {
      ys = ss >= 3 ? Ts : Ys, Us = ss % 3
    }
    const zs = Function.prototype.toString,
      as = Object.getOwnPropertyDescriptor,
      ls = Object.prototype.hasOwnProperty,
      os = RegExp.prototype.exec,
      ms = TextEncoder.prototype.encodeInto,
      Is = String.prototype.startsWith,
      Qs = Number.prototype.toString,
      ks = WeakMap.prototype.get,
      Ps = WeakMap.prototype.set,
      ns = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Ms = new TextEncoder,
      ts = new Uint8Array(1024),
      hs = 9999999,
      Ds = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      sj = new WeakMap;

    function jj(ss) {
      if ("function" !== typeof ss) return "#a0.0";
      const ds = ys(ks, sj, [ss]);
      if (void 0 !== ds) return ds;
      const xs = ys(zs, ss, []),
        fs = xs.length > hs ? hs : xs.length,
        Bs = `#${function(ss,ds){const xs=ys(os,ns,[ds]);if(null===xs)return"s";const fs=xs[1];if("ProxyObject"===fs)return"p";if(""!==fs)return ys(Is,fs,["bound "])?"b":"n";try{const ds=as(ss,"name"),xs=void 0!==ds&&ys(ls,ds,["value"])?ds.value:void 0;return"string"===typeof xs&&ys(Is,xs,["bound "])?"b":"p"}catch{return"p"}}(ss,xs)}${fs}.${function(ss){const{written:ds}=ys(ms,Ms,[ss,ts]);let xs=2166136261;for(let fs=0;fs<ds;fs++)xs=(xs^ts[fs])>>>0,xs=xs+(xs<<1)+(xs<<4)+(xs<<7)+(xs<<8)+(xs<<24)>>>0;return ys(Qs,xs,[36])}(xs)}`;
      return ys(Ps, sj, [ss, Bs]), Bs
    }

    function dj(ss) {
      const ds = ys(os, Ds, [ss]);
      return null === ds ? ss : ds[1]
    }
    var xj = xs(2839);
    const fj = Function.prototype.toString,
      Jj = Object.getOwnPropertyDescriptor,
      Bj = RegExp.prototype.exec,
      Gj = Object.prototype.hasOwnProperty,
      Yj = Set.prototype.has,
      Xj = WeakMap.prototype.get,
      rj = WeakMap.prototype.set,
      Ej = Reflect.get,
      qj = Object.getPrototypeOf,
      Nj = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Kj(ss, ds, xs) {
      return {
        code: ss,
        holder: ds,
        key: xs,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${xs}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function wj() {
      return Nj
    }
    const Lj = Nj?.Instance.prototype,
      Vj = Nj?.Memory.prototype;

    function Fj() {
      return Vj
    }
    let ij, Oj;
    try {
      const ss = globalThis.crypto,
        ds = ss?.subtle;
      ij = ss ? qj(ss) : void 0, Oj = ds ? qj(ds) : void 0
    } catch {}

    function pj(ss, ds) {
      for (let xs = ss; void 0 !== xs && null !== xs; xs = qj(xs)) {
        const ss = Jj(xs, ds);
        if (ss) return ss
      }
    }
    const uj = [Kj("in", wj, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Kj("is", wj, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Kj("co", wj, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Kj("cs", wj, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Kj("mo", wj, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Kj("it", wj, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Kj("me", wj, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Kj("ex", (function() {
      return Lj
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Kj("bu", Fj, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Kj("gr", Fj, "grow", {
      tier: "punished"
    }), Kj("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Kj("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Kj("su", (function() {
      return ij
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Kj("dg", (function() {
      return Oj
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function gj(ss) {
      let ds;
      try {
        const xs = Ej(globalThis, ss);
        ds = "function" === typeof xs ? xs.prototype : void 0
      } catch {}
      return () => ds
    }

    function ej(ss, ds, xs) {
      return xs.map((xs => Kj(ss, ds, xs)))
    }
    const Rj = Kj("rx", gj("HTMLCanvasElement"), "getContext"),
      Sj = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      bj = {
        webgpu: [...ej("gd", gj("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...ej("gq", gj("GPUQueue"), ["submit", "writeBuffer"]), ...ej("ge", gj("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...ej("gp", gj("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Rj],
        webgl: [...ej("g2", gj("WebGL2RenderingContext"), [...Sj, "drawArraysInstanced", "drawElementsInstanced"]), Rj],
        webgl1: [...ej("g1", gj("WebGLRenderingContext"), Sj), Rj]
      };
    let Wj = [];
    const cj = new WeakMap;

    function Hj(ss, ds) {
      const xs = Cs();
      try {
        ys(rj, cj, [ss, ds])
      } finally {
        As(xs)
      }
    }

    function vj(ss) {
      try {
        const ds = Xd(ss),
          xs = ys(Xj, cj, [ds]);
        return dd(xs, ss) ? Uj(ss, !0) : `${Uj(ss,!1)}${jj(xs??ds)}`
      } catch {
        return `${Uj(ss,!1)}${jj(void 0)}`
      }
    }

    function Uj(ss, ds) {
      let {
        code: xs,
        key: fs
      } = ss;
      return `wh:${xs}${ds?"-dbg":""}:${fs}`
    }

    function Tj(ss) {
      return Object.values(bj).flatMap((ds => ds.map((ds => Uj(ds, ss)))))
    }
    const yj = new Set(Tj(!0)),
      Zj = new Set([...Tj(!1), ...yj]),
      Cj = Uj(Rj, !1);

    function Aj(ss) {
      Wj = bj[ss]
    }

    function zj(ss) {
      const ds = Cs();
      try {
        return aj(ss) || aj(dj(ss))
      } finally {
        As(ds)
      }
    }

    function aj(ss) {
      return ys(Yj, Zj, [ss])
    }

    function lj(ss) {
      return new Set(uj.filter((ds => ds.tier === ss)).map((ss => `wh:${ss.code}`)))
    }
    const oj = lj("punished"),
      mj = !1,
      Ij = new Set(xj.c),
      Qj = lj("weighted");

    function kj(ss) {
      const ds = Cs();
      try {
        return nj(dj(ss))
      } finally {
        As(ds)
      }
    }

    function Pj(ss) {
      const ds = Cs();
      try {
        return dj(ss)
      } finally {
        As(ds)
      }
    }

    function nj(ss) {
      return ys(Yj, Qj, [ss])
    }

    function Mj(ss) {
      const ds = Cs();
      try {
        return tj(ss)
      } finally {
        As(ds)
      }
    }

    function tj(ss) {
      return ys(Yj, Ij, [ss])
    }

    function hj(ss) {
      return "wb" === ss || ys(Yj, oj, [ss])
    }

    function Dj(ss) {
      const ds = Cs();
      try {
        return hj(ss) || tj(ss)
      } finally {
        As(ds)
      }
    }

    function sd(ss) {
      const ds = Cs();
      try {
        return "wb" === ss || mj && hj(ss)
      } finally {
        As(ds)
      }
    }

    function jd(ss, ds) {
      let {
        isGetter: xs
      } = ds;
      const fs = Jj(ss, xs ? "get" : "value");
      return void 0 === fs ? void 0 : fs.value
    }

    function dd(ss, ds) {
      let {
        isConstructor: xs,
        native: fs
      } = ds;
      return "function" === typeof ss && (!(!xs && ys(Gj, ss, ["prototype"])) && null !== ys(Bj, fs, [ys(fj, ss, [])]))
    }

    function xd(ss, ds) {
      return dd(ss, Kj("", (() => {}), ds, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let fd = null,
      Jd = !1;

    function Bd() {
      try {
        return globalThis.WebAssembly === Nj
      } catch {
        return !1
      }
    }

    function Gd(ss) {
      try {
        return function(ss) {
          const {
            holder: ds,
            key: xs,
            onNamespace: fs,
            inSecureContext: Bs
          } = ss, Gs = ds(), Ys = pj(Gs, xs);
          if (!Ys) return !(Bs && !0 === globalThis.isSecureContext);
          const Xs = jd(Ys, ss);
          if (!dd(Xs, ss)) return !1;
          if (fs) {
            const ds = globalThis.WebAssembly;
            if (ds !== Gs && null !== ds && ("object" === typeof ds || "function" === typeof ds)) {
              const fs = Ej(ds, xs);
              return fs === Xs || void 0 === fs || dd(fs, ss)
            }
          }
          return !0
        }(ss)
      } catch {
        return !1
      }
    }

    function Yd(ss) {
      const ds = `wh:${ss.code}`;
      if ("punished" === ss.tier) return ds;
      try {
        return `${ds}${jj(Xd(ss))}`
      } catch {
        return `${ds}${jj(void 0)}`
      }
    }

    function Xd(ss) {
      const ds = pj(ss.holder(), ss.key),
        xs = void 0 === ds ? void 0 : jd(ds, ss);
      return ss.onNamespace && !Bd() && dd(xs, ss) ? Ej(globalThis.WebAssembly, ss.key) : xs
    }

    function rd(ss) {
      if (hj(ss)) return 5;
      const ds = dj(ss);
      return nj(ds) ? 4 : tj(ss) ? 3 : aj(ds) ? function(ss) {
        return ys(Yj, yj, [ss])
      }(ds) ? -1 : ds === Cj ? 0 : 1 : 2
    }

    function Ed() {
      const ss = function() {
        const ss = Zs();
        return Rs === Os || Rs === ps ? (ys = Ts, Us = Hs) : ys = Ys, ss
      }();
      try {
        if (null === fd || !hj(fd)) {
          const ss = function() {
            if (void 0 === Nj) return null;
            let ss = Bd() ? null : "wh:wa";
            const ds = ds => {
              null !== ds && (null === ss || rd(ds) > rd(ss)) && (ss = ds)
            };
            for (let xs = 0; xs < uj.length; xs++) {
              const ss = uj[xs];
              void 0 === ss || Gd(ss) || ds(Yd(ss))
            }
            ds((0, xj.q)());
            for (let xs = 0; xs < Wj.length; xs++) {
              const ss = Wj[xs];
              void 0 === ss || Gd(ss) || ds(vj(ss))
            }
            return ss
          }();
          (null === fd || null !== ss && rd(ss) > rd(fd)) && (fd = ss)
        }
      } finally {
        As(ss)
      }
    }

    function qd() {
      Jd = !0
    }

    function Nd() {
      if (Jd) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Ed(), null !== fd) return fd;
      if (void 0 === Nj) return "wn:unsupported";
      const ss = (0, fs.p)();
      return null === ss ? null : `wn:${ss}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);