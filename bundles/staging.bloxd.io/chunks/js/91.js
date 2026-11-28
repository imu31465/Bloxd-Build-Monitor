export const id = 91;
export const ids = [91];
export const modules = {
  5479: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => uj,
      i: () => Vb,
      k: () => wj,
      m: () => bb,
      p: () => Lj,
      q: () => Aj,
      u: () => xj,
      v: () => Ej,
      y: () => Mj,
      C: () => Jb,
      F: () => Cb,
      J: () => Fj,
      L: () => Gj
    });
    var dt = bt(2395);
    const qt = Function.prototype.toString,
      Kt = RegExp.prototype.exec,
      Wt = Reflect.apply,
      Dt = Function.prototype.call,
      Qt = Function.prototype.apply,
      Ct = Function.prototype.bind,
      Jt = Object.defineProperty,
      Vt = Uint8Array;
    let pt, It;
    try {
      pt = globalThis.crypto, It = void 0 === pt || null === pt ? void 0 : pt.getRandomValues
    } catch {}
    const Tt = "bloxdBindApply";
    let nt;
    try {
      const tt = Dt;
      Jt(tt, Tt, {
        __proto__: null,
        value: Ct,
        configurable: !0
      });
      try {
        nt = tt[Tt](Qt)
      } finally {
        delete tt[Tt]
      }
    } catch {}
    const ot = 16,
      rt = 256,
      it = 0,
      Rt = 1,
      zt = 2,
      lt = 3;
    let Bt, Yt = it,
      Nt = Wt,
      vt = 0;

    function Ot(tt, jt) {
      return tt === `function ${jt}() { [native code] }` || tt === `function ${jt}() {\n    [native code]\n}`
    }
    const St = 0,
      Mt = 1,
      Ht = 2;
    let ct = St;

    function st(tt, jt, bt) {
      if (ct === Ht && Yt === Rt && ! function() {
          const tt = Bt;
          return vt >= rt && (Nt(It, pt, [tt]), vt = 0), tt[vt++] < 256 / ot
        }()) return function(tt, jt, bt) {
        return Nt(tt, jt, bt ?? 0)
      }(...arguments);
      if (ct === St || Yt === zt) return Wt(tt, jt, bt);
      let dt;
      ct = St;
      try {
        Yt === it && (Yt = lt, Yt = function() {
          const tt = Wt(qt, Wt, []);
          if (Ot(tt, "apply")) return zt;
          if (null === Wt(Kt, /\(\.\.\.arguments\)/, [tt]) && null === Wt(Kt, /^function\s*\(\.\.\.[\w$]+\)/, [tt])) return zt;
          if ("function" !== typeof nt || "function" !== typeof Dt || "function" !== typeof Qt || "function" !== typeof Ct || "function" !== typeof Jt || "function" !== typeof It || "function" !== typeof Vt || !Ot(Wt(qt, Dt, []), "call") || !Ot(Wt(qt, Qt, []), "apply") || !Ot(Wt(qt, Ct, []), "bind") || !Ot(Wt(qt, Jt, []), "defineProperty") || !Ot(Wt(qt, It, []), "getRandomValues") || !Ot(Wt(qt, Vt, []), "Uint8Array")) return zt;
          const jt = nt,
            bt = {},
            dt = function(tt) {
              return this === bt && tt === bt
            };
          try {
            if (!0 !== jt(dt, bt, [bt])) return zt;
            const tt = new Vt(rt);
            jt(It, pt, [tt]), Bt = tt
          } catch {
            return zt
          }
          return Nt = jt, Rt
        }()), dt = Wt(tt, jt, bt)
      } catch (Tt) {
        throw Yt = zt, Tt
      }
      return ct = Ht, dt
    }
    let mt = Wt;

    function et() {
      return (mt === Wt ? 0 : 3) + ct
    }

    function Ut() {
      const tt = et();
      return mt = Wt, tt
    }

    function Gt(tt) {
      mt = tt >= 3 ? st : Wt, ct = tt % 3
    }
    const xt = Function.prototype.toString,
      ht = Object.getOwnPropertyDescriptor,
      Zt = Object.prototype.hasOwnProperty,
      Pt = RegExp.prototype.exec,
      ut = TextEncoder.prototype.encodeInto,
      gt = String.prototype.startsWith,
      Xt = Number.prototype.toString,
      Et = WeakMap.prototype.get,
      Ft = WeakMap.prototype.set,
      yt = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Lt = new TextEncoder,
      kt = new Uint8Array(1024),
      ft = 9999999,
      wt = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      At = new WeakMap;

    function tj(tt) {
      if ("function" !== typeof tt) return "#a0.0";
      const jt = mt(Et, At, [tt]);
      if (void 0 !== jt) return jt;
      const bt = mt(xt, tt, []),
        dt = bt.length > ft ? ft : bt.length,
        qt = `#${function(tt,jt){const bt=mt(Pt,yt,[jt]);if(null===bt)return"s";const dt=bt[1];if("ProxyObject"===dt)return"p";if(""!==dt)return mt(gt,dt,["bound "])?"b":"n";try{const jt=ht(tt,"name"),bt=void 0!==jt&&mt(Zt,jt,["value"])?jt.value:void 0;return"string"===typeof bt&&mt(gt,bt,["bound "])?"b":"p"}catch{return"p"}}(tt,bt)}${dt}.${function(tt){const{written:jt}=mt(ut,Lt,[tt,kt]);let bt=2166136261;for(let dt=0;dt<jt;dt++)bt=(bt^kt[dt])>>>0,bt=bt+(bt<<1)+(bt<<4)+(bt<<7)+(bt<<8)+(bt<<24)>>>0;return mt(Xt,bt,[36])}(bt)}`;
      return mt(Ft, At, [tt, qt]), qt
    }

    function jj(tt) {
      const jt = mt(Pt, wt, [tt]);
      return null === jt ? tt : jt[1]
    }
    var bj = bt(2421);
    const dj = Function.prototype.toString,
      qj = Object.getOwnPropertyDescriptor,
      Kj = RegExp.prototype.exec,
      Wj = Object.prototype.hasOwnProperty,
      Dj = Set.prototype.has,
      aj = WeakMap.prototype.get,
      Qj = WeakMap.prototype.set,
      Cj = Reflect.get,
      Jj = Object.getPrototypeOf,
      Vj = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function pj(tt, jt, bt) {
      return {
        code: tt,
        holder: jt,
        key: bt,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${bt}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Ij() {
      return Vj
    }
    const Tj = Vj?.Instance.prototype,
      nj = Vj?.Memory.prototype;

    function oj() {
      return nj
    }
    let rj, ij;
    try {
      const tt = globalThis.crypto,
        jt = tt?.subtle;
      rj = tt ? Jj(tt) : void 0, ij = jt ? Jj(jt) : void 0
    } catch {}

    function Rj(tt, jt) {
      for (let bt = tt; void 0 !== bt && null !== bt; bt = Jj(bt)) {
        const tt = qj(bt, jt);
        if (tt) return tt
      }
    }
    const zj = [pj("in", Ij, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), pj("is", Ij, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), pj("co", Ij, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), pj("cs", Ij, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), pj("mo", Ij, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), pj("it", Ij, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), pj("me", Ij, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), pj("ex", (function() {
      return Tj
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), pj("bu", oj, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), pj("gr", oj, "grow", {
      tier: "punished"
    }), pj("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), pj("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), pj("su", (function() {
      return rj
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), pj("dg", (function() {
      return ij
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function lj(tt) {
      let jt;
      try {
        const bt = Cj(globalThis, tt);
        jt = "function" === typeof bt ? bt.prototype : void 0
      } catch {}
      return () => jt
    }

    function Bj(tt, jt, bt) {
      return bt.map((bt => pj(tt, jt, bt)))
    }
    const Yj = pj("rx", lj("HTMLCanvasElement"), "getContext"),
      Nj = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      vj = {
        webgpu: [...Bj("gd", lj("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Bj("gq", lj("GPUQueue"), ["submit", "writeBuffer"]), ...Bj("ge", lj("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Bj("gp", lj("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Yj],
        webgl: [...Bj("g2", lj("WebGL2RenderingContext"), [...Nj, "drawArraysInstanced", "drawElementsInstanced"]), Yj],
        webgl1: [...Bj("g1", lj("WebGLRenderingContext"), Nj), Yj]
      };
    let Oj = [];
    const Sj = new WeakMap;

    function Mj(tt, jt) {
      const bt = Ut();
      try {
        mt(Qj, Sj, [tt, jt])
      } finally {
        Gt(bt)
      }
    }

    function Hj(tt) {
      try {
        const jt = ab(tt),
          bt = mt(aj, Sj, [jt]);
        return jb(bt, tt) ? cj(tt, !0) : `${cj(tt,!1)}${tj(bt??jt)}`
      } catch {
        return `${cj(tt,!1)}${tj(void 0)}`
      }
    }

    function cj(tt, jt) {
      let {
        code: bt,
        key: dt
      } = tt;
      return `wh:${bt}${jt?"-dbg":""}:${dt}`
    }

    function sj(tt) {
      return Object.values(vj).flatMap((jt => jt.map((jt => cj(jt, tt)))))
    }
    const mj = new Set(sj(!0)),
      ej = new Set([...sj(!1), ...mj]),
      Uj = cj(Yj, !1);

    function Gj(tt) {
      Oj = vj[tt]
    }

    function xj(tt) {
      const jt = Ut();
      try {
        return hj(tt) || hj(jj(tt))
      } finally {
        Gt(jt)
      }
    }

    function hj(tt) {
      return mt(Dj, ej, [tt])
    }

    function Zj(tt) {
      return new Set(zj.filter((jt => jt.tier === tt)).map((tt => `wh:${tt.code}`)))
    }
    const Pj = Zj("punished"),
      uj = !1,
      gj = new Set(bj.c),
      Xj = Zj("weighted");

    function Ej(tt) {
      const jt = Ut();
      try {
        return yj(jj(tt))
      } finally {
        Gt(jt)
      }
    }

    function Fj(tt) {
      const jt = Ut();
      try {
        return jj(tt)
      } finally {
        Gt(jt)
      }
    }

    function yj(tt) {
      return mt(Dj, Xj, [tt])
    }

    function Lj(tt) {
      const jt = Ut();
      try {
        return kj(tt)
      } finally {
        Gt(jt)
      }
    }

    function kj(tt) {
      return mt(Dj, gj, [tt])
    }

    function fj(tt) {
      return "wb" === tt || mt(Dj, Pj, [tt])
    }

    function wj(tt) {
      const jt = Ut();
      try {
        return fj(tt) || kj(tt)
      } finally {
        Gt(jt)
      }
    }

    function Aj(tt) {
      const jt = Ut();
      try {
        return "wb" === tt || uj && fj(tt)
      } finally {
        Gt(jt)
      }
    }

    function tb(tt, jt) {
      let {
        isGetter: bt
      } = jt;
      const dt = qj(tt, bt ? "get" : "value");
      return void 0 === dt ? void 0 : dt.value
    }

    function jb(tt, jt) {
      let {
        isConstructor: bt,
        native: dt
      } = jt;
      return "function" === typeof tt && (!(!bt && mt(Wj, tt, ["prototype"])) && null !== mt(Kj, dt, [mt(dj, tt, [])]))
    }

    function bb(tt, jt) {
      return jb(tt, pj("", (() => {}), jt, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let db = null,
      qb = !1;

    function Kb() {
      try {
        return globalThis.WebAssembly === Vj
      } catch {
        return !1
      }
    }

    function Wb(tt) {
      try {
        return function(tt) {
          const {
            holder: jt,
            key: bt,
            onNamespace: dt,
            inSecureContext: qt
          } = tt, Kt = jt(), Wt = Rj(Kt, bt);
          if (!Wt) return !(qt && !0 === globalThis.isSecureContext);
          const Dt = tb(Wt, tt);
          if (!jb(Dt, tt)) return !1;
          if (dt) {
            const jt = globalThis.WebAssembly;
            if (jt !== Kt && null !== jt && ("object" === typeof jt || "function" === typeof jt)) {
              const dt = Cj(jt, bt);
              return dt === Dt || void 0 === dt || jb(dt, tt)
            }
          }
          return !0
        }(tt)
      } catch {
        return !1
      }
    }

    function Db(tt) {
      const jt = `wh:${tt.code}`;
      if ("punished" === tt.tier) return jt;
      try {
        return `${jt}${tj(ab(tt))}`
      } catch {
        return `${jt}${tj(void 0)}`
      }
    }

    function ab(tt) {
      const jt = Rj(tt.holder(), tt.key),
        bt = void 0 === jt ? void 0 : tb(jt, tt);
      return tt.onNamespace && !Kb() && jb(bt, tt) ? Cj(globalThis.WebAssembly, tt.key) : bt
    }

    function Qb(tt) {
      if (fj(tt)) return 5;
      const jt = jj(tt);
      return yj(jt) ? 4 : kj(tt) ? 3 : hj(jt) ? function(tt) {
        return mt(Dj, mj, [tt])
      }(jt) ? -1 : jt === Uj ? 0 : 1 : 2
    }

    function Cb() {
      const tt = function() {
        const tt = et();
        return Yt === it || Yt === Rt ? (mt = st, ct = Mt) : mt = Wt, tt
      }();
      try {
        if (null === db || !fj(db)) {
          const tt = function() {
            if (void 0 === Vj) return null;
            let tt = Kb() ? null : "wh:wa";
            const jt = jt => {
              null !== jt && (null === tt || Qb(jt) > Qb(tt)) && (tt = jt)
            };
            for (let bt = 0; bt < zj.length; bt++) {
              const tt = zj[bt];
              void 0 === tt || Wb(tt) || jt(Db(tt))
            }
            jt((0, bj.l)());
            for (let bt = 0; bt < Oj.length; bt++) {
              const tt = Oj[bt];
              void 0 === tt || Wb(tt) || jt(Hj(tt))
            }
            return tt
          }();
          (null === db || null !== tt && Qb(tt) > Qb(db)) && (db = tt)
        }
      } finally {
        Gt(tt)
      }
    }

    function Jb() {
      qb = !0
    }

    function Vb() {
      if (qb) return "wb";
      if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && Cb(), null !== db) return db;
      if (void 0 === Vj) return "wn:unsupported";
      const tt = (0, dt.s)();
      return null === tt ? null : `wn:${tt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);