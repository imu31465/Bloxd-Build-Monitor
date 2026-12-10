export const id = 104;
export const ids = [104];
export const modules = {
  6818: (ff, tf, If) => {
    If.d(tf, {
      b: () => wI,
      d: () => bI,
      e: () => fI,
      i: () => Pt,
      j: () => CI,
      n: () => oI,
      o: () => Zt
    });
    var bf = If(3087);
    const ef = Function.prototype.toString,
      Lf = RegExp.prototype.exec,
      nf = Reflect.apply,
      Ef = Function.prototype.call,
      af = Function.prototype.apply,
      df = Function.prototype.bind,
      sf = Object.defineProperty,
      Df = Uint8Array;
    let zf, uf;
    try {
      zf = globalThis.crypto, uf = void 0 === zf || null === zf ? void 0 : zf.getRandomValues
    } catch {}
    const Xf = "bloxdBindApply";
    let of;
    try {
      const ff = Ef;
      sf(ff, Xf, {
        __proto__: null,
        value: df,
        configurable: !0
      });
      try {
        of = ff[Xf](af)
      } finally {
        delete ff[Xf]
      }
    } catch {}
    const Cf = 16,
      wf = 256,
      Uf = 0,
      Jf = 1,
      rf = 2,
      Tf = 3;
    let Of, kf = Uf,
      Kf = nf,
      lf = 0;

    function Bf(ff, tf) {
      return ff === `function ${tf}() { [native code] }` || ff === `function ${tf}() {\n    [native code]\n}`
    }
    const Qf = 0,
      Yf = 1,
      Af = 2;
    let Sf = Qf;

    function Vf(ff, tf, If) {
      if (Sf === Af && kf === Jf && ! function() {
          const ff = Of;
          return lf >= wf && (Kf(uf, zf, [ff]), lf = 0), ff[lf++] < 256 / Cf
        }()) return function(ff, tf, If) {
        return Kf(ff, tf, If ?? 0)
      }(...arguments);
      if (Sf === Qf || kf === rf) return nf(ff, tf, If);
      let bf;
      Sf = Qf;
      try {
        kf === Uf && (kf = Tf, kf = function() {
          const ff = nf(ef, nf, []);
          if (Bf(ff, "apply")) return rf;
          if (null === nf(Lf, /\(\.\.\.arguments\)/, [ff]) && null === nf(Lf, /^function\s*\(\.\.\.[\w$]+\)/, [ff])) return rf;
          if ("function" !== typeof of || "function" !== typeof Ef || "function" !== typeof af || "function" !== typeof df || "function" !== typeof sf || "function" !== typeof uf || "function" !== typeof Df || !Bf(nf(ef, Ef, []), "call") || !Bf(nf(ef, af, []), "apply") || !Bf(nf(ef, df, []), "bind") || !Bf(nf(ef, sf, []), "defineProperty") || !Bf(nf(ef, uf, []), "getRandomValues") || !Bf(nf(ef, Df, []), "Uint8Array")) return rf;
          const tf = of,
            If = {},
            bf = function(ff) {
              return this === If && ff === If
            };
          try {
            if (!0 !== tf(bf, If, [If])) return rf;
            const ff = new Df(wf);
            tf(uf, zf, [ff]), Of = ff
          } catch {
            return rf
          }
          return Kf = tf, Jf
        }()), bf = nf(ff, tf, If)
      } catch (Xf) {
        throw kf = rf, Xf
      }
      return Sf = Af, bf
    }
    let jf = nf;

    function Rf() {
      return (jf === nf ? 0 : 3) + Sf
    }

    function Pf() {
      const ff = Rf();
      return jf = nf, ff
    }

    function yf(ff) {
      jf = ff >= 3 ? Vf : nf, Sf = ff % 3
    }
    const mf = Function.prototype.toString,
      hf = Object.getOwnPropertyDescriptor,
      vf = Object.prototype.hasOwnProperty,
      Nf = RegExp.prototype.exec,
      Gf = TextEncoder.prototype.encodeInto,
      Zf = String.prototype.startsWith,
      xf = Number.prototype.toString,
      Mf = WeakMap.prototype.get,
      Wf = WeakMap.prototype.set,
      qf = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      gf = new TextEncoder,
      pf = new Uint8Array(1024),
      Ff = 9999999,
      Hf = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      ft = new WeakMap;

    function tt(ff) {
      if ("function" !== typeof ff) return "#a0.0";
      const tf = jf(Mf, ft, [ff]);
      if (void 0 !== tf) return tf;
      const If = jf(mf, ff, []),
        bf = If.length > Ff ? Ff : If.length,
        ef = `#${function(ff,tf){const If=jf(Nf,qf,[tf]);if(null===If)return"s";const bf=If[1];if("ProxyObject"===bf)return"p";if(""!==bf)return jf(Zf,bf,["bound "])?"b":"n";try{const tf=hf(ff,"name"),If=void 0!==tf&&jf(vf,tf,["value"])?tf.value:void 0;return"string"===typeof If&&jf(Zf,If,["bound "])?"b":"p"}catch{return"p"}}(ff,If)}${bf}.${function(ff){const{written:tf}=jf(Gf,gf,[ff,pf]);let If=2166136261;for(let bf=0;bf<tf;bf++)If=(If^pf[bf])>>>0,If=If+(If<<1)+(If<<4)+(If<<7)+(If<<8)+(If<<24)>>>0;return jf(xf,If,[36])}(If)}`;
      return jf(Wf, ft, [ff, ef]), ef
    }
    var It = If(3101);

    function bt(ff, tf) {
      return "load" === tf ? `wb:${ff}` : `wb:${ff}:${tf}`
    }

    function et(ff) {
      if (ff.length < 2 || "w" !== ff[0] || "b" !== ff[1]) return null;
      if (2 === ff.length) return "load";
      if (3 === ff.length || ":" !== ff[2]) return null;
      let tf = 3;
      for (; tf < ff.length && ":" !== ff[tf];) tf++;
      return tf === ff.length ? "load" : Lt(ff, tf + 1, "ahead") ? "ahead" : Lt(ff, tf + 1, "reload") ? "reload" : "optional"
    }

    function Lt(ff, tf, If) {
      if (ff.length - tf !== If.length) return !1;
      for (let bf = 0; bf < If.length; bf++)
        if (ff[tf + bf] !== If[bf]) return !1;
      return !0
    }

    function nt(ff) {
      return "load" === et(ff)
    }
    const Et = Function.prototype.toString,
      dt = Object.getOwnPropertyDescriptor,
      ct = RegExp.prototype.exec,
      st = Object.prototype.hasOwnProperty,
      Dt = Set.prototype.has,
      zt = WeakMap.prototype.get,
      ut = WeakMap.prototype.set,
      Xt = Reflect.get,
      ot = Object.getPrototypeOf,
      Ct = Date.now,
      wt = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Ut(ff, tf, If) {
      return {
        code: ff,
        holder: tf,
        key: If,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${If}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Jt() {
      return wt
    }
    const rt = wt?.Instance.prototype,
      Tt = wt?.Memory.prototype;

    function Ot() {
      return Tt
    }
    let kt, Kt;
    try {
      const ff = globalThis.crypto,
        tf = ff?.subtle;
      kt = ff ? ot(ff) : void 0, Kt = tf ? ot(tf) : void 0
    } catch {}

    function lt(ff, tf) {
      for (let If = ff; void 0 !== If && null !== If; If = ot(If)) {
        const ff = dt(If, tf);
        if (ff) return ff
      }
    }
    const Bt = [Ut("in", Jt, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Ut("is", Jt, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Ut("co", Jt, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Ut("cs", Jt, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Ut("mo", Jt, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Ut("it", Jt, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Ut("me", Jt, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Ut("ex", (function() {
      return rt
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Ut("bu", Ot, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Ut("gr", Ot, "grow", {
      tier: "punished"
    }), Ut("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Ut("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Ut("su", (function() {
      return kt
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Ut("dg", (function() {
      return Kt
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Qt(ff) {
      let tf;
      try {
        const If = Xt(globalThis, ff);
        tf = "function" === typeof If ? If.prototype : void 0
      } catch {}
      return () => tf
    }

    function Yt(ff, tf, If) {
      return If.map((If => Ut(ff, tf, If)))
    }
    const At = Ut("rx", Qt("HTMLCanvasElement"), "getContext"),
      St = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Vt = {
        webgpu: [...Yt("gd", Qt("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Yt("gq", Qt("GPUQueue"), ["submit", "writeBuffer"]), ...Yt("ge", Qt("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Yt("gp", Qt("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), At],
        webgl: [...Yt("g2", Qt("WebGL2RenderingContext"), [...St, "drawArraysInstanced", "drawElementsInstanced"]), At],
        webgl1: [...Yt("g1", Qt("WebGLRenderingContext"), St), At]
      };
    let jt = [];
    const Rt = new WeakMap;

    function Pt(ff, tf) {
      const If = Pf();
      try {
        jf(ut, Rt, [ff, tf])
      } finally {
        yf(If)
      }
    }

    function yt(ff) {
      try {
        const tf = uI(ff),
          If = jf(zt, Rt, [tf]);
        return II(If, ff) ? mt(ff, !0) : `${mt(ff,!1)}${tt(If??tf)}`
      } catch {
        return `${mt(ff,!1)}${tt(void 0)}`
      }
    }

    function mt(ff, tf) {
      let {
        code: If,
        key: bf
      } = ff;
      return `wh:${If}${tf?"-dbg":""}:${bf}`
    }

    function ht(ff) {
      return Object.values(Vt).flatMap((tf => tf.map((tf => mt(tf, ff)))))
    }
    const vt = new Set(ht(!0)),
      Nt = new Set([...ht(!1), ...vt]),
      Gt = mt(At, !1);

    function Zt(ff) {
      jt = Vt[ff]
    }

    function xt(ff) {
      return jf(Dt, Nt, [ff])
    }

    function it(ff) {
      return new Set(Bt.filter((tf => tf.tier === ff)).map((ff => `wh:${ff.code}`)))
    }
    const Mt = it("punished"),
      Wt = !1,
      qt = new Set(It.d),
      gt = it("weighted");

    function pt(ff) {
      return jf(Dt, gt, [ff])
    }

    function Ft(ff) {
      return jf(Dt, qt, [ff])
    }

    function Ht(ff) {
      return nt(ff) || jf(Dt, Mt, [ff])
    }

    function fI(ff) {
      const tf = Pf();
      try {
        return nt(ff) || Wt && Ht(ff)
      } finally {
        yf(tf)
      }
    }

    function tI(ff, tf) {
      let {
        isGetter: If
      } = tf;
      const bf = dt(ff, If ? "get" : "value");
      return void 0 === bf ? void 0 : bf.value
    }

    function II(ff, tf) {
      let {
        isConstructor: If,
        native: bf
      } = tf;
      return "function" === typeof ff && (!(!If && jf(st, ff, ["prototype"])) && null !== jf(ct, bf, [jf(Et, ff, [])]))
    }

    function bI(ff, tf) {
      return II(ff, Ut("", (() => {}), tf, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let eI = null,
      LI = null;
    const nI = {
      __proto__: null
    };
    let EI = 0,
      aI = null;
    const dI = 24,
      cI = 2e4;

    function sI() {
      try {
        return globalThis.WebAssembly === wt
      } catch {
        return !1
      }
    }

    function DI(ff) {
      try {
        return function(ff) {
          const {
            holder: tf,
            key: If,
            onNamespace: bf,
            inSecureContext: ef
          } = ff, Lf = tf(), nf = lt(Lf, If);
          if (!nf) return !(ef && !0 === globalThis.isSecureContext);
          const Ef = tI(nf, ff);
          if (!II(Ef, ff)) return !1;
          if (bf) {
            const tf = globalThis.WebAssembly;
            if (tf !== Lf && null !== tf && ("object" === typeof tf || "function" === typeof tf)) {
              const bf = Xt(tf, If);
              return bf === Ef || void 0 === bf || II(bf, ff)
            }
          }
          return !0
        }(ff)
      } catch {
        return !1
      }
    }

    function zI(ff) {
      const tf = `wh:${ff.code}`;
      if ("punished" === ff.tier) return tf;
      try {
        return `${tf}${tt(uI(ff))}`
      } catch {
        return `${tf}${tt(void 0)}`
      }
    }

    function uI(ff) {
      const tf = lt(ff.holder(), ff.key),
        If = void 0 === tf ? void 0 : tI(tf, ff);
      return ff.onNamespace && !sI() && II(If, ff) ? Xt(globalThis.WebAssembly, ff.key) : If
    }

    function XI(ff) {
      if (Ht(ff)) return 5;
      const tf = function(ff) {
        const tf = jf(Nf, Hf, [ff]);
        return null === tf ? ff : tf[1]
      }(ff);
      return pt(tf) ? 4 : Ft(ff) ? 3 : xt(tf) ? function(ff) {
        return jf(Dt, vt, [ff])
      }(tf) ? -1 : tf === Gt ? 0 : 1 : 2
    }

    function oI() {
      const ff = function() {
        const ff = Rf();
        return kf === Uf || kf === Jf ? (jf = Vf, Sf = Yf) : jf = nf, ff
      }();
      try {
        if (null === eI || !Ht(eI)) {
          const ff = function() {
            if (void 0 === wt) return null;
            let ff = sI() ? null : "wh:wa";
            const tf = tf => {
              null !== tf && (null === ff || XI(tf) > XI(ff)) && (ff = tf)
            };
            for (let If = 0; If < Bt.length; If++) {
              const ff = Bt[If];
              void 0 === ff || DI(ff) || tf(zI(ff))
            }
            tf((0, It.n)());
            for (let If = 0; If < jt.length; If++) {
              const ff = jt[If];
              void 0 === ff || DI(ff) || tf(yt(ff))
            }
            return ff
          }();
          (null === eI || null !== ff && XI(ff) > XI(eI)) && (eI = ff)
        }
      } finally {
        yf(ff)
      }
    }

    function CI(ff, tf) {
      if ("load" === tf) return void(LI ??= bt(ff, tf));
      const If = bt(ff, tf);
      for (let bf = 0; bf < EI; bf++)
        if (nI[bf] === If) return;
      EI < dI && (nI[EI++] = If)
    }

    function wI() {
      let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== LI) return LI;
      if (ff && oI(), null !== eI) return eI;
      if (void 0 === wt) return "wn:unsupported";
      const tf = (0, bf.n)();
      return null === tf ? function(ff) {
        if (0 === EI) return null;
        if (ff || null === aI) {
          let ff = 0;
          try {
            ff = (Ct() / cI | 0) % EI
          } catch {}
          aI = nI[ff] ?? nI[0]
        }
        return aI
      }(ff) : `wn:${tf}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);