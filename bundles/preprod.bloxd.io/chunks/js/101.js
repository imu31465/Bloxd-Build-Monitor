export const id = 101;
export const ids = [101];
export const modules = {
  6984: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      d: () => Ut,
      e: () => Gt,
      g: () => Rt,
      i: () => At
    });
    var Lt = ht(6987);

    function Rt(tt, pt) {
      return "load" === pt ? `wb:${tt}` : `wb:${tt}:${pt}`
    }

    function At(tt) {
      if (tt.length < 2 || "w" !== tt[0] || "b" !== tt[1]) return null;
      if (2 === tt.length) return "load";
      if (3 === tt.length || ":" !== tt[2]) return null;
      let pt = 3;
      for (; pt < tt.length && ":" !== tt[pt];) pt++;
      return pt === tt.length ? "load" : bt(tt, pt + 1, "ahead") ? "ahead" : bt(tt, pt + 1, "reload") ? "reload" : "optional"
    }

    function bt(tt, pt, ht) {
      if (tt.length - pt !== ht.length) return !1;
      for (let Lt = 0; Lt < ht.length; Lt++)
        if (tt[pt + Lt] !== ht[Lt]) return !1;
      return !0
    }

    function Ut(tt) {
      if (null === At(tt) || 2 === tt.length) return null;
      const pt = tt.indexOf(":", 3),
        ht = -1 === pt ? tt.slice(3) : tt.slice(3, pt);
      return Object.prototype.hasOwnProperty.call(Lt.d, ht) ? ht : "other"
    }

    function Gt(tt) {
      const pt = "bloxd_wasm_";
      return "bloxd_wasm" === tt ? "core" : tt.startsWith(pt) ? tt.slice(11) : tt
    }

    function et(tt) {
      return "load" === At(tt)
    }
  },
  6987: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = {
      bloxd_wasm: () => "225bd9691c4f0000bee20e1f072c1cd7d2ba5fce6d1e5d0cabdc4d089292fd86",
      bloxd_wasm_client: () => "b3eaf28fbb84e7c133ad30c3068868c7a4c57ee4c62621991716f67bc1bba44a",
      bloxd_wasm_workers: () => "96458438027bc679d70b5fda056b34ee268d22ad08982cd9e53e8c7b5f31d234",
      bloxd_wasm_models: () => "d3737ea47e4cafeb664bf7f032b9391cf66c02415f0abe2860a58bc8dd124d24",
      bloxd_wasm_webgpu: () => "8f821cb4edafb50b67335f96d474e82f26cc24057c0eb208124b122758b8de03",
      bloxd_wasm_webgl: () => "909d93795a5f6b14ecfceb6cf738267914a7c075d301ef91e123944746394663",
      bloxd_wasm_webgl1: () => "6db6720d8ca37747f10415043179727a7fd51fe610666ac263f6cd26810e77de",
      bloxd_wasm_replay: () => "7cd581c4dc076f58848984af5f04100c0fdaac1be1ae1974c25af9be981f0bd2",
      bloxd_wasm_recorder: () => "450acad6044f31c6fc8af5dd43f6ae15f0b7686dd7ba9ddea09597de8b5ef0e6",
      bloxd_wasm_anim: () => "8df57feb1062abe55b2286080801b00856e56dea9d5a8838327373bf0604422f",
      bloxd_wasm_textures: () => "4c18f809a6ba2a122083b8c758789aeb74c6fb2e6faa18101907a100a06681f6",
      bloxd_wasm_shader_pack: () => "abea048b51e02784de4d9a991524d74bcbc0d789de18be9047945e4afdeea4ee"
    }
  },
  6975: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Hp,
      f: () => Ih,
      g: () => ph,
      j: () => Ah,
      m: () => Sp,
      o: () => hh,
      q: () => yp,
      s: () => zp,
      v: () => dp,
      y: () => oh,
      A: () => qh,
      C: () => ap,
      G: () => Zp
    });
    var Lt = ht(3042);
    const Rt = Function.prototype.toString,
      At = RegExp.prototype.exec,
      bt = Reflect.apply,
      Ut = Function.prototype.call,
      Gt = Function.prototype.apply,
      et = Function.prototype.bind,
      kt = Object.defineProperty,
      mt = Uint8Array;
    let Tt, Ot;
    try {
      Tt = globalThis.crypto, Ot = void 0 === Tt || null === Tt ? void 0 : Tt.getRandomValues
    } catch {}
    const rt = "bloxdBindApply";
    let ft;
    try {
      const tt = Ut;
      kt(tt, rt, {
        __proto__: null,
        value: et,
        configurable: !0
      });
      try {
        ft = tt[rt](Gt)
      } finally {
        delete tt[rt]
      }
    } catch {}
    const Kt = 16,
      it = 256,
      qt = 0,
      ot = 1,
      It = 2,
      Qt = 3;
    let Yt, Bt = qt,
      Dt = bt,
      Mt = 0;

    function Ct(tt, pt) {
      return tt === `function ${pt}() { [native code] }` || tt === `function ${pt}() {\n    [native code]\n}`
    }
    const jt = 0,
      lt = 1,
      Xt = 2;
    let st = jt;

    function dt(tt, pt, ht) {
      if (st === Xt && Bt === ot && ! function() {
          const tt = Yt;
          return Mt >= it && (Dt(Ot, Tt, [tt]), Mt = 0), tt[Mt++] < 256 / Kt
        }()) return function(tt, pt, ht) {
        return Dt(tt, pt, ht ?? 0)
      }(...arguments);
      if (st === jt || Bt === It) return bt(tt, pt, ht);
      let Lt;
      st = jt;
      try {
        Bt === qt && (Bt = Qt, Bt = function() {
          const tt = bt(Rt, bt, []);
          if (Ct(tt, "apply")) return It;
          if (null === bt(At, /\(\.\.\.arguments\)/, [tt]) && null === bt(At, /^function\s*\(\.\.\.[\w$]+\)/, [tt])) return It;
          if ("function" !== typeof ft || "function" !== typeof Ut || "function" !== typeof Gt || "function" !== typeof et || "function" !== typeof kt || "function" !== typeof Ot || "function" !== typeof mt || !Ct(bt(Rt, Ut, []), "call") || !Ct(bt(Rt, Gt, []), "apply") || !Ct(bt(Rt, et, []), "bind") || !Ct(bt(Rt, kt, []), "defineProperty") || !Ct(bt(Rt, Ot, []), "getRandomValues") || !Ct(bt(Rt, mt, []), "Uint8Array")) return It;
          const pt = ft,
            ht = {},
            Lt = function(tt) {
              return this === ht && tt === ht
            };
          try {
            if (!0 !== pt(Lt, ht, [ht])) return It;
            const tt = new mt(it);
            pt(Ot, Tt, [tt]), Yt = tt
          } catch {
            return It
          }
          return Dt = pt, ot
        }()), Lt = bt(tt, pt, ht)
      } catch (rt) {
        throw Bt = It, rt
      }
      return st = Xt, Lt
    }
    let Wt = bt;

    function ut() {
      return (Wt === bt ? 0 : 3) + st
    }

    function Pt() {
      const tt = ut();
      return Wt = bt, tt
    }

    function gt(tt) {
      Wt = tt >= 3 ? dt : bt, st = tt % 3
    }
    const Ft = Function.prototype.toString,
      nt = Object.getOwnPropertyDescriptor,
      vt = Object.prototype.hasOwnProperty,
      Zt = RegExp.prototype.exec,
      yt = TextEncoder.prototype.encodeInto,
      Nt = String.prototype.startsWith,
      wt = Number.prototype.toString,
      xt = WeakMap.prototype.get,
      Ht = WeakMap.prototype.set,
      Vt = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      ct = new TextEncoder,
      zt = new Uint8Array(1024),
      Et = 9999999,
      St = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Jt = new WeakMap;

    function tp(tt) {
      if ("function" !== typeof tt) return "#a0.0";
      const pt = Wt(xt, Jt, [tt]);
      if (void 0 !== pt) return pt;
      const ht = Wt(Ft, tt, []),
        Lt = ht.length > Et ? Et : ht.length,
        Rt = `#${function(tt,pt){const ht=Wt(Zt,Vt,[pt]);if(null===ht)return"s";const Lt=ht[1];if("ProxyObject"===Lt)return"p";if(""!==Lt)return Wt(Nt,Lt,["bound "])?"b":"n";try{const pt=nt(tt,"name"),ht=void 0!==pt&&Wt(vt,pt,["value"])?pt.value:void 0;return"string"===typeof ht&&Wt(Nt,ht,["bound "])?"b":"p"}catch{return"p"}}(tt,ht)}${Lt}.${function(tt){const{written:pt}=Wt(yt,ct,[tt,zt]);let ht=2166136261;for(let Lt=0;Lt<pt;Lt++)ht=(ht^zt[Lt])>>>0,ht=ht+(ht<<1)+(ht<<4)+(ht<<7)+(ht<<8)+(ht<<24)>>>0;return Wt(wt,ht,[36])}(ht)}`;
      return Wt(Ht, Jt, [tt, Rt]), Rt
    }

    function pp(tt) {
      const pt = Wt(Zt, St, [tt]);
      return null === pt ? tt : pt[1]
    }
    var hp = ht(3063),
      Lp = ht(6984);
    const Rp = Function.prototype.toString,
      Ap = Object.getOwnPropertyDescriptor,
      bp = RegExp.prototype.exec,
      Up = Object.prototype.hasOwnProperty,
      Gp = Set.prototype.has,
      ep = WeakMap.prototype.get,
      kp = WeakMap.prototype.set,
      mp = Reflect.get,
      Tp = Object.getPrototypeOf,
      Op = Date.now,
      rp = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function fp(tt, pt, ht) {
      return {
        code: tt,
        holder: pt,
        key: ht,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${ht}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Kp() {
      return rp
    }
    const ip = rp?.Instance.prototype,
      qp = rp?.Memory.prototype;

    function op() {
      return qp
    }
    let Ip, Qp;
    try {
      const tt = globalThis.crypto,
        pt = tt?.subtle;
      Ip = tt ? Tp(tt) : void 0, Qp = pt ? Tp(pt) : void 0
    } catch {}

    function Yp(tt, pt) {
      for (let ht = tt; void 0 !== ht && null !== ht; ht = Tp(ht)) {
        const tt = Ap(ht, pt);
        if (tt) return tt
      }
    }
    const Bp = [fp("in", Kp, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), fp("is", Kp, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fp("co", Kp, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), fp("cs", Kp, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fp("mo", Kp, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fp("it", Kp, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fp("me", Kp, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fp("ex", (function() {
      return ip
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), fp("bu", op, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), fp("gr", op, "grow", {
      tier: "punished"
    }), fp("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), fp("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fp("su", (function() {
      return Ip
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fp("dg", (function() {
      return Qp
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Dp(tt) {
      let pt;
      try {
        const ht = mp(globalThis, tt);
        pt = "function" === typeof ht ? ht.prototype : void 0
      } catch {}
      return () => pt
    }

    function Mp(tt, pt, ht) {
      return ht.map((ht => fp(tt, pt, ht)))
    }
    const Cp = fp("rx", Dp("HTMLCanvasElement"), "getContext"),
      jp = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      lp = {
        webgpu: [...Mp("gd", Dp("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Mp("gq", Dp("GPUQueue"), ["submit", "writeBuffer"]), ...Mp("ge", Dp("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Mp("gp", Dp("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Cp],
        webgl: [...Mp("g2", Dp("WebGL2RenderingContext"), [...jp, "drawArraysInstanced", "drawElementsInstanced"]), Cp],
        webgl1: [...Mp("g1", Dp("WebGLRenderingContext"), jp), Cp]
      };
    let Xp = [];
    const sp = new WeakMap;

    function dp(tt, pt) {
      const ht = Pt();
      try {
        Wt(kp, sp, [tt, pt])
      } finally {
        gt(ht)
      }
    }

    function Wp(tt) {
      try {
        const pt = Kh(tt),
          ht = Wt(ep, sp, [pt]);
        return Rh(ht, tt) ? Pp(tt, !0) : `${Pp(tt,!1)}${tp(ht??pt)}`
      } catch {
        return `${Pp(tt,!1)}${tp(void 0)}`
      }
    }

    function Pp(tt, pt) {
      let {
        code: ht,
        key: Lt
      } = tt;
      return `wh:${ht}${pt?"-dbg":""}:${Lt}`
    }

    function gp(tt) {
      return Object.values(lp).flatMap((pt => pt.map((pt => Pp(pt, tt)))))
    }
    const Fp = new Set(gp(!0)),
      np = new Set([...gp(!1), ...Fp]),
      vp = Pp(Cp, !1);

    function Zp(tt) {
      Xp = lp[tt]
    }

    function yp(tt) {
      const pt = Pt();
      try {
        return Np(tt) || Np(pp(tt))
      } finally {
        gt(pt)
      }
    }

    function Np(tt) {
      return Wt(Gp, np, [tt])
    }

    function wp(tt) {
      return new Set(Bp.filter((pt => pt.tier === tt)).map((tt => `wh:${tt.code}`)))
    }
    const xp = wp("punished"),
      Hp = !1,
      Vp = new Set(hp.b),
      cp = wp("weighted");

    function zp(tt) {
      const pt = Pt();
      try {
        return Ep(pp(tt))
      } finally {
        gt(pt)
      }
    }

    function ap(tt) {
      const pt = Pt();
      try {
        return pp(tt)
      } finally {
        gt(pt)
      }
    }

    function Ep(tt) {
      return Wt(Gp, cp, [tt])
    }

    function Sp(tt) {
      const pt = Pt();
      try {
        return Jp(tt)
      } finally {
        gt(pt)
      }
    }

    function Jp(tt) {
      return Wt(Gp, Vp, [tt])
    }

    function th(tt) {
      return (0, Lp.c)(tt) || Wt(Gp, xp, [tt])
    }

    function ph(tt) {
      const pt = Pt();
      try {
        return th(tt) || Jp(tt)
      } finally {
        gt(pt)
      }
    }

    function hh(tt) {
      const pt = Pt();
      try {
        return (0, Lp.c)(tt) || Hp && th(tt)
      } finally {
        gt(pt)
      }
    }

    function Lh(tt, pt) {
      let {
        isGetter: ht
      } = pt;
      const Lt = Ap(tt, ht ? "get" : "value");
      return void 0 === Lt ? void 0 : Lt.value
    }

    function Rh(tt, pt) {
      let {
        isConstructor: ht,
        native: Lt
      } = pt;
      return "function" === typeof tt && (!(!ht && Wt(Up, tt, ["prototype"])) && null !== Wt(bp, Lt, [Wt(Rp, tt, [])]))
    }

    function Ah(tt, pt) {
      return Rh(tt, fp("", (() => {}), pt, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let bh = null,
      Uh = null;
    const Gh = {
      __proto__: null
    };
    let eh = 0,
      kh = null;
    const mh = 24,
      Th = 2e4;

    function Oh() {
      try {
        return globalThis.WebAssembly === rp
      } catch {
        return !1
      }
    }

    function rh(tt) {
      try {
        return function(tt) {
          const {
            holder: pt,
            key: ht,
            onNamespace: Lt,
            inSecureContext: Rt
          } = tt, At = pt(), bt = Yp(At, ht);
          if (!bt) return !(Rt && !0 === globalThis.isSecureContext);
          const Ut = Lh(bt, tt);
          if (!Rh(Ut, tt)) return !1;
          if (Lt) {
            const pt = globalThis.WebAssembly;
            if (pt !== At && null !== pt && ("object" === typeof pt || "function" === typeof pt)) {
              const Lt = mp(pt, ht);
              return Lt === Ut || void 0 === Lt || Rh(Lt, tt)
            }
          }
          return !0
        }(tt)
      } catch {
        return !1
      }
    }

    function fh(tt) {
      const pt = `wh:${tt.code}`;
      if ("punished" === tt.tier) return pt;
      try {
        return `${pt}${tp(Kh(tt))}`
      } catch {
        return `${pt}${tp(void 0)}`
      }
    }

    function Kh(tt) {
      const pt = Yp(tt.holder(), tt.key),
        ht = void 0 === pt ? void 0 : Lh(pt, tt);
      return tt.onNamespace && !Oh() && Rh(ht, tt) ? mp(globalThis.WebAssembly, tt.key) : ht
    }

    function ih(tt) {
      if (th(tt)) return 5;
      const pt = pp(tt);
      return Ep(pt) ? 4 : Jp(tt) ? 3 : Np(pt) ? function(tt) {
        return Wt(Gp, Fp, [tt])
      }(pt) ? -1 : pt === vp ? 0 : 1 : 2
    }

    function qh() {
      const tt = function() {
        const tt = ut();
        return Bt === qt || Bt === ot ? (Wt = dt, st = lt) : Wt = bt, tt
      }();
      try {
        if (null === bh || !th(bh)) {
          const tt = function() {
            if (void 0 === rp) return null;
            let tt = Oh() ? null : "wh:wa";
            const pt = pt => {
              null !== pt && (null === tt || ih(pt) > ih(tt)) && (tt = pt)
            };
            for (let ht = 0; ht < Bp.length; ht++) {
              const tt = Bp[ht];
              void 0 === tt || rh(tt) || pt(fh(tt))
            }
            pt((0, hp.m)());
            for (let ht = 0; ht < Xp.length; ht++) {
              const tt = Xp[ht];
              void 0 === tt || rh(tt) || pt(Wp(tt))
            }
            return tt
          }();
          (null === bh || null !== tt && ih(tt) > ih(bh)) && (bh = tt)
        }
      } finally {
        gt(tt)
      }
    }

    function oh(tt, pt) {
      if ("load" === pt) return void(Uh ??= (0, Lp.g)(tt, pt));
      const ht = (0, Lp.g)(tt, pt);
      for (let Lt = 0; Lt < eh; Lt++)
        if (Gh[Lt] === ht) return;
      eh < mh && (Gh[eh++] = ht)
    }

    function Ih() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== Uh) return Uh;
      if (tt && qh(), null !== bh) return bh;
      if (void 0 === rp) return "wn:unsupported";
      const pt = (0, Lt.k)();
      return null === pt ? function(tt) {
        if (0 === eh) return null;
        if (tt || null === kh) {
          let tt = 0;
          try {
            tt = (Op() / Th | 0) % eh
          } catch {}
          kh = Gh[tt] ?? Gh[0]
        }
        return kh
      }(tt) : `wn:${pt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);