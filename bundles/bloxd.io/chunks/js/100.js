export const id = 100;
export const ids = [100];
export const modules = {
  6663: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      d: () => Fx,
      e: () => fx,
      h: () => Px,
      i: () => Ux
    });
    var Zx = gx(6668);

    function Px(xx, px) {
      return "load" === px ? `wb:${xx}` : `wb:${xx}:${px}`
    }

    function Ux(xx) {
      if (xx.length < 2 || "w" !== xx[0] || "b" !== xx[1]) return null;
      if (2 === xx.length) return "load";
      if (3 === xx.length || ":" !== xx[2]) return null;
      let px = 3;
      for (; px < xx.length && ":" !== xx[px];) px++;
      return px === xx.length ? "load" : bx(xx, px + 1, "ahead") ? "ahead" : bx(xx, px + 1, "reload") ? "reload" : "optional"
    }

    function bx(xx, px, gx) {
      if (xx.length - px !== gx.length) return !1;
      for (let Zx = 0; Zx < gx.length; Zx++)
        if (xx[px + Zx] !== gx[Zx]) return !1;
      return !0
    }

    function Fx(xx) {
      if (null === Ux(xx) || 2 === xx.length) return null;
      const px = xx.indexOf(":", 3),
        gx = -1 === px ? xx.slice(3) : xx.slice(3, px);
      return Object.prototype.hasOwnProperty.call(Zx.d, gx) ? gx : "other"
    }

    function fx(xx) {
      const px = "bloxd_wasm_";
      return "bloxd_wasm" === xx ? "core" : xx.startsWith(px) ? xx.slice(11) : xx
    }

    function zx(xx) {
      return "load" === Ux(xx)
    }
  },
  6668: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    const Zx = {
      bloxd_wasm: () => "502d5b50ce12361c56afcd12d2352a527de968713dd1e8aae45e46cbe5920335",
      bloxd_wasm_client: () => "d71de7e2a4894b4b84dca602f413ee9e2640a00366ff1475d5e8b1df5b2c73ad",
      bloxd_wasm_workers: () => "5966fb8188b0d1bccd97ca3dbbb1e3a118e31ba97391264a19484afbbb31dda3",
      bloxd_wasm_models: () => "2b1ce208f6e74c377e1a01cdc5388d1f864c8e62af878394ef23fbc783dab929",
      bloxd_wasm_webgpu: () => "66f3d9eaef063afda6c439c28991fc9688164d32d521c5db30d8ad21af9c1427",
      bloxd_wasm_webgl: () => "1e3f53d98d014c22f0d20bf0f1338e71b54a367ca1a1a3364678966902e8b072",
      bloxd_wasm_webgl1: () => "74a81381f5e78f444b0f1c377b48c8d6806dcdc539bbfa616b74a75fe932560c",
      bloxd_wasm_replay: () => "7fe0473b4dee9cf16fe5407b4e8432b1096e679a5e8adc5aee6267342e0de036",
      bloxd_wasm_recorder: () => "00fb1e69b62b2e6c0241177f9f4f2ddc8fee515d0907d8ecc8cb3424edb3d485",
      bloxd_wasm_anim: () => "724c38602ee39068e530ccfdd074b0f76f5907a12694bbe71b064ebbd75dd96a",
      bloxd_wasm_textures: () => "59f351b0c058a1cf45a93ffb487d97c29ae9587a82baf6926e1a6b543c710c56",
      bloxd_wasm_shader_pack: () => "d023e619f4e1aea26d62a6454ec46b43798c55d0055177f90b6ce8c7b6cf0e34"
    }
  },
  6661: (xx, px, gx) => {
    gx.d(px, {
      c: () => Gp,
      d: () => dg,
      g: () => xg,
      i: () => Pg,
      l: () => jp,
      o: () => pg,
      s: () => tp,
      v: () => rp,
      z: () => ep,
      C: () => vg,
      E: () => cg,
      H: () => mp,
      J: () => Wp
    });
    var Zx = gx(3027);
    const Px = Function.prototype.toString,
      Ux = RegExp.prototype.exec,
      bx = Reflect.apply,
      Fx = Function.prototype.call,
      fx = Function.prototype.apply,
      zx = Function.prototype.bind,
      kx = Object.defineProperty,
      sx = Uint8Array;
    let ax, wx;
    try {
      ax = globalThis.crypto, wx = void 0 === ax || null === ax ? void 0 : ax.getRandomValues
    } catch {}
    const Nx = "bloxdBindApply";
    let lx;
    try {
      const xx = Fx;
      kx(xx, Nx, {
        __proto__: null,
        value: zx,
        configurable: !0
      });
      try {
        lx = xx[Nx](fx)
      } finally {
        delete xx[Nx]
      }
    } catch {}
    const Ix = 16,
      cx = 256,
      vx = 0,
      dx = 1,
      Yx = 2,
      qx = 3;
    let hx, nx = vx,
      ox = bx,
      Lx = 0;

    function Tx(xx, px) {
      return xx === `function ${px}() { [native code] }` || xx === `function ${px}() {\n    [native code]\n}`
    }
    const Cx = 0,
      Hx = 1,
      Bx = 2;
    let ex = Cx;

    function Xx(xx, px, gx) {
      if (ex === Bx && nx === dx && ! function() {
          const xx = hx;
          return Lx >= cx && (ox(wx, ax, [xx]), Lx = 0), xx[Lx++] < 256 / Ix
        }()) return function(xx, px, gx) {
        return ox(xx, px, gx ?? 0)
      }(...arguments);
      if (ex === Cx || nx === Yx) return bx(xx, px, gx);
      let Zx;
      ex = Cx;
      try {
        nx === vx && (nx = qx, nx = function() {
          const xx = bx(Px, bx, []);
          if (Tx(xx, "apply")) return Yx;
          if (null === bx(Ux, /\(\.\.\.arguments\)/, [xx]) && null === bx(Ux, /^function\s*\(\.\.\.[\w$]+\)/, [xx])) return Yx;
          if ("function" !== typeof lx || "function" !== typeof Fx || "function" !== typeof fx || "function" !== typeof zx || "function" !== typeof kx || "function" !== typeof wx || "function" !== typeof sx || !Tx(bx(Px, Fx, []), "call") || !Tx(bx(Px, fx, []), "apply") || !Tx(bx(Px, zx, []), "bind") || !Tx(bx(Px, kx, []), "defineProperty") || !Tx(bx(Px, wx, []), "getRandomValues") || !Tx(bx(Px, sx, []), "Uint8Array")) return Yx;
          const px = lx,
            gx = {},
            Zx = function(xx) {
              return this === gx && xx === gx
            };
          try {
            if (!0 !== px(Zx, gx, [gx])) return Yx;
            const xx = new sx(cx);
            px(wx, ax, [xx]), hx = xx
          } catch {
            return Yx
          }
          return ox = px, dx
        }()), Zx = bx(xx, px, gx)
      } catch (Nx) {
        throw nx = Yx, Nx
      }
      return ex = Bx, Zx
    }
    let yx = bx;

    function Dx() {
      return (yx === bx ? 0 : 3) + ex
    }

    function Jx() {
      const xx = Dx();
      return yx = bx, xx
    }

    function Qx(xx) {
      yx = xx >= 3 ? Xx : bx, ex = xx % 3
    }
    const Kx = Function.prototype.toString,
      Wx = Object.getOwnPropertyDescriptor,
      tx = Object.prototype.hasOwnProperty,
      Ox = RegExp.prototype.exec,
      Vx = TextEncoder.prototype.encodeInto,
      Mx = String.prototype.startsWith,
      Gx = Number.prototype.toString,
      Sx = WeakMap.prototype.get,
      ux = WeakMap.prototype.set,
      ix = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      rx = new TextEncoder,
      mx = new Uint8Array(1024),
      Ex = 9999999,
      jx = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Rx = new WeakMap;

    function Ax(xx) {
      if ("function" !== typeof xx) return "#a0.0";
      const px = yx(Sx, Rx, [xx]);
      if (void 0 !== px) return px;
      const gx = yx(Kx, xx, []),
        Zx = gx.length > Ex ? Ex : gx.length,
        Px = `#${function(xx,px){const gx=yx(Ox,ix,[px]);if(null===gx)return"s";const Zx=gx[1];if("ProxyObject"===Zx)return"p";if(""!==Zx)return yx(Mx,Zx,["bound "])?"b":"n";try{const px=Wx(xx,"name"),gx=void 0!==px&&yx(tx,px,["value"])?px.value:void 0;return"string"===typeof gx&&yx(Mx,gx,["bound "])?"b":"p"}catch{return"p"}}(xx,gx)}${Zx}.${function(xx){const{written:px}=yx(Vx,rx,[xx,mx]);let gx=2166136261;for(let Zx=0;Zx<px;Zx++)gx=(gx^mx[Zx])>>>0,gx=gx+(gx<<1)+(gx<<4)+(gx<<7)+(gx<<8)+(gx<<24)>>>0;return yx(Gx,gx,[36])}(gx)}`;
      return yx(ux, Rx, [xx, Px]), Px
    }

    function xp(xx) {
      const px = yx(Ox, jx, [xx]);
      return null === px ? xx : px[1]
    }
    var pp = gx(3038),
      gp = gx(6663);
    const Zp = Function.prototype.toString,
      Pp = Object.getOwnPropertyDescriptor,
      Up = RegExp.prototype.exec,
      bp = Object.prototype.hasOwnProperty,
      Fp = Set.prototype.has,
      fp = WeakMap.prototype.get,
      zp = WeakMap.prototype.set,
      kp = Reflect.get,
      sp = Object.getPrototypeOf,
      ap = Date.now,
      wp = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Np(xx, px, gx) {
      return {
        code: xx,
        holder: px,
        key: gx,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${gx}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function lp() {
      return wp
    }
    const Ip = wp?.Instance.prototype,
      cp = wp?.Memory.prototype;

    function vp() {
      return cp
    }
    let dp, Yp;
    try {
      const xx = globalThis.crypto,
        px = xx?.subtle;
      dp = xx ? sp(xx) : void 0, Yp = px ? sp(px) : void 0
    } catch {}

    function qp(xx, px) {
      for (let gx = xx; void 0 !== gx && null !== gx; gx = sp(gx)) {
        const xx = Pp(gx, px);
        if (xx) return xx
      }
    }
    const hp = [Np("in", lp, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Np("is", lp, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Np("co", lp, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Np("cs", lp, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Np("mo", lp, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Np("it", lp, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Np("me", lp, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Np("ex", (function() {
      return Ip
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Np("bu", vp, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Np("gr", vp, "grow", {
      tier: "punished"
    }), Np("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Np("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Np("su", (function() {
      return dp
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Np("dg", (function() {
      return Yp
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function np(xx) {
      let px;
      try {
        const gx = kp(globalThis, xx);
        px = "function" === typeof gx ? gx.prototype : void 0
      } catch {}
      return () => px
    }

    function op(xx, px, gx) {
      return gx.map((gx => Np(xx, px, gx)))
    }
    const Lp = Np("rx", np("HTMLCanvasElement"), "getContext"),
      Tp = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Cp = {
        webgpu: [...op("gd", np("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...op("gq", np("GPUQueue"), ["submit", "writeBuffer"]), ...op("ge", np("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...op("gp", np("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Lp],
        webgl: [...op("g2", np("WebGL2RenderingContext"), [...Tp, "drawArraysInstanced", "drawElementsInstanced"]), Lp],
        webgl1: [...op("g1", np("WebGLRenderingContext"), Tp), Lp]
      };
    let Hp = [];
    const Bp = new WeakMap;

    function ep(xx, px) {
      const gx = Jx();
      try {
        yx(zp, Bp, [xx, px])
      } finally {
        Qx(gx)
      }
    }

    function Xp(xx) {
      try {
        const px = lg(xx),
          gx = yx(fp, Bp, [px]);
        return Zg(gx, xx) ? yp(xx, !0) : `${yp(xx,!1)}${Ax(gx??px)}`
      } catch {
        return `${yp(xx,!1)}${Ax(void 0)}`
      }
    }

    function yp(xx, px) {
      let {
        code: gx,
        key: Zx
      } = xx;
      return `wh:${gx}${px?"-dbg":""}:${Zx}`
    }

    function Dp(xx) {
      return Object.values(Cp).flatMap((px => px.map((px => yp(px, xx)))))
    }
    const Jp = new Set(Dp(!0)),
      Qp = new Set([...Dp(!1), ...Jp]),
      Kp = yp(Lp, !1);

    function Wp(xx) {
      Hp = Cp[xx]
    }

    function tp(xx) {
      const px = Jx();
      try {
        return Op(xx) || Op(xp(xx))
      } finally {
        Qx(px)
      }
    }

    function Op(xx) {
      return yx(Fp, Qp, [xx])
    }

    function Vp(xx) {
      return new Set(hp.filter((px => px.tier === xx)).map((xx => `wh:${xx.code}`)))
    }
    const Mp = Vp("punished"),
      Gp = !1,
      Sp = new Set(pp.c),
      ip = Vp("weighted");

    function rp(xx) {
      const px = Jx();
      try {
        return Ep(xp(xx))
      } finally {
        Qx(px)
      }
    }

    function mp(xx) {
      const px = Jx();
      try {
        return xp(xx)
      } finally {
        Qx(px)
      }
    }

    function Ep(xx) {
      return yx(Fp, ip, [xx])
    }

    function jp(xx) {
      const px = Jx();
      try {
        return Rp(xx)
      } finally {
        Qx(px)
      }
    }

    function Rp(xx) {
      return yx(Fp, Sp, [xx])
    }

    function Ap(xx) {
      return (0, gp.b)(xx) || yx(Fp, Mp, [xx])
    }

    function xg(xx) {
      const px = Jx();
      try {
        return Ap(xx) || Rp(xx)
      } finally {
        Qx(px)
      }
    }

    function pg(xx) {
      const px = Jx();
      try {
        return (0, gp.b)(xx) || Gp && Ap(xx)
      } finally {
        Qx(px)
      }
    }

    function gg(xx, px) {
      let {
        isGetter: gx
      } = px;
      const Zx = Pp(xx, gx ? "get" : "value");
      return void 0 === Zx ? void 0 : Zx.value
    }

    function Zg(xx, px) {
      let {
        isConstructor: gx,
        native: Zx
      } = px;
      return "function" === typeof xx && (!(!gx && yx(bp, xx, ["prototype"])) && null !== yx(Up, Zx, [yx(Zp, xx, [])]))
    }

    function Pg(xx, px) {
      return Zg(xx, Np("", (() => {}), px, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Ug = null,
      bg = null;
    const Fg = {
      __proto__: null
    };
    let fg = 0,
      zg = null;
    const kg = 24,
      sg = 2e4;

    function ag() {
      try {
        return globalThis.WebAssembly === wp
      } catch {
        return !1
      }
    }

    function wg(xx) {
      try {
        return function(xx) {
          const {
            holder: px,
            key: gx,
            onNamespace: Zx,
            inSecureContext: Px
          } = xx, Ux = px(), bx = qp(Ux, gx);
          if (!bx) return !(Px && !0 === globalThis.isSecureContext);
          const Fx = gg(bx, xx);
          if (!Zg(Fx, xx)) return !1;
          if (Zx) {
            const px = globalThis.WebAssembly;
            if (px !== Ux && null !== px && ("object" === typeof px || "function" === typeof px)) {
              const Zx = kp(px, gx);
              return Zx === Fx || void 0 === Zx || Zg(Zx, xx)
            }
          }
          return !0
        }(xx)
      } catch {
        return !1
      }
    }

    function Ng(xx) {
      const px = `wh:${xx.code}`;
      if ("punished" === xx.tier) return px;
      try {
        return `${px}${Ax(lg(xx))}`
      } catch {
        return `${px}${Ax(void 0)}`
      }
    }

    function lg(xx) {
      const px = qp(xx.holder(), xx.key),
        gx = void 0 === px ? void 0 : gg(px, xx);
      return xx.onNamespace && !ag() && Zg(gx, xx) ? kp(globalThis.WebAssembly, xx.key) : gx
    }

    function Ig(xx) {
      if (Ap(xx)) return 5;
      const px = xp(xx);
      return Ep(px) ? 4 : Rp(xx) ? 3 : Op(px) ? function(xx) {
        return yx(Fp, Jp, [xx])
      }(px) ? -1 : px === Kp ? 0 : 1 : 2
    }

    function cg() {
      const xx = function() {
        const xx = Dx();
        return nx === vx || nx === dx ? (yx = Xx, ex = Hx) : yx = bx, xx
      }();
      try {
        if (null === Ug || !Ap(Ug)) {
          const xx = function() {
            if (void 0 === wp) return null;
            let xx = ag() ? null : "wh:wa";
            const px = px => {
              null !== px && (null === xx || Ig(px) > Ig(xx)) && (xx = px)
            };
            for (let gx = 0; gx < hp.length; gx++) {
              const xx = hp[gx];
              void 0 === xx || wg(xx) || px(Ng(xx))
            }
            px((0, pp.o)());
            for (let gx = 0; gx < Hp.length; gx++) {
              const xx = Hp[gx];
              void 0 === xx || wg(xx) || px(Xp(xx))
            }
            return xx
          }();
          (null === Ug || null !== xx && Ig(xx) > Ig(Ug)) && (Ug = xx)
        }
      } finally {
        Qx(xx)
      }
    }

    function vg(xx, px) {
      if ("load" === px) return void(bg ??= (0, gp.h)(xx, px));
      const gx = (0, gp.h)(xx, px);
      for (let Zx = 0; Zx < fg; Zx++)
        if (Fg[Zx] === gx) return;
      fg < kg && (Fg[fg++] = gx)
    }

    function dg() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== bg) return bg;
      if (xx && cg(), null !== Ug) return Ug;
      if (void 0 === wp) return "wn:unsupported";
      const px = (0, Zx.m)();
      return null === px ? function(xx) {
        if (0 === fg) return null;
        if (xx || null === zg) {
          let xx = 0;
          try {
            xx = (ap() / sg | 0) % fg
          } catch {}
          zg = Fg[xx] ?? Fg[0]
        }
        return zg
      }(xx) : `wn:${px}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);