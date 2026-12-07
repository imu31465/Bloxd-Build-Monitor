export const id = 163;
export const ids = [163];
export const modules = {
  8695: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      loadPageShaderPackCompiler: () => Np
    });
    var Zx = {};
    gx.r(Zx), gx.d(Zx, {
      Ubx: () => Px,
      oV: () => Ux,
      default: () => ux,
      bbx: () => bx,
      Fbx: () => Fx,
      initSync: () => Sx,
      Ks: () => fx,
      fbx: () => zx,
      zbx: () => kx,
      kbx: () => sx,
      pB: () => ax,
      sbx: () => wx,
      JV: () => Nx,
      abx: () => lx
    });
    class Px {
      static __wrap(xx) {
        const px = Object.create(Px.prototype);
        return px.__wbg_ptr = xx, cx.register(px, px.__wbg_ptr, px), px
      }
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, cx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        Vx.YUI8(xx, 0)
      }
      get wbx() {
        let xx, px;
        try {
          const gx = Vx.YOpt(this.__wbg_ptr);
          return xx = gx[0], px = gx[1], nx(gx[0], gx[1])
        } finally {
          Vx.V1Dj(xx, px, 1)
        }
      }
      get features() {
        const xx = Vx.UJtt(this.__wbg_ptr);
        var px = dx(xx[0], xx[1]);
        return Vx.V1Dj(xx[0], 4 * xx[1], 4), px
      }
      get hooks() {
        const xx = Vx.Stsj(this.__wbg_ptr);
        var px = Yx(xx[0], xx[1]).slice();
        return Vx.V1Dj(xx[0], 1 * xx[1], 1), px
      }
      mapValidationMessage(xx, px, gx, Zx, Px) {
        let Ux, bx;
        try {
          const zx = Vx.tXa8(this.__wbg_ptr, xx, px, gx, vx(Zx), vx(Px));
          var Fx = zx[0],
            fx = zx[1];
          if (zx[3]) throw Fx = 0, fx = 0, Dx(zx[2]);
          return Ux = Fx, bx = fx, nx(Fx, fx)
        } finally {
          Vx.V1Dj(Ux, bx, 1)
        }
      }
      get moduleCodes() {
        const xx = Vx.sLYU(this.__wbg_ptr);
        var px = dx(xx[0], xx[1]);
        return Vx.V1Dj(xx[0], 4 * xx[1], 4), px
      }
      get Nbx() {
        let xx, px;
        try {
          const gx = Vx.pk43(this.__wbg_ptr);
          return xx = gx[0], px = gx[1], nx(gx[0], gx[1])
        } finally {
          Vx.V1Dj(xx, px, 1)
        }
      }
      get reads() {
        const xx = Vx.M90c(this.__wbg_ptr);
        var px = dx(xx[0], xx[1]);
        return Vx.V1Dj(xx[0], 4 * xx[1], 4), px
      }
      get validationModuleCodes() {
        const xx = Vx.k8pW(this.__wbg_ptr);
        var px = dx(xx[0], xx[1]);
        return Vx.V1Dj(xx[0], 4 * xx[1], 4), px
      }
      get validationModuleKeys() {
        const xx = Vx.cDty(this.__wbg_ptr);
        var px = Yx(xx[0], xx[1]).slice();
        return Vx.V1Dj(xx[0], 1 * xx[1], 1), px
      }
      get variantFlags() {
        const xx = Vx.vTmE(this.__wbg_ptr);
        var px, gx, Zx = (px = xx[0], gx = xx[1], px >>>= 0, (null !== ox && 0 !== ox.byteLength || (ox = new Uint16Array(Vx.memory.buffer)), ox).subarray(px / 2, px / 2 + gx)).slice();
        return Vx.V1Dj(xx[0], 2 * xx[1], 2), Zx
      }
      get lbx() {
        let xx, px;
        try {
          const gx = Vx.K1NT(this.__wbg_ptr);
          return xx = gx[0], px = gx[1], nx(gx[0], gx[1])
        } finally {
          Vx.V1Dj(xx, px, 1)
        }
      }
    }

    function Ux(xx, px, gx, Zx, Ux, bx, Fx) {
      const fx = yx(xx, Vx.HwJw),
        zx = Mx,
        kx = yx(px, Vx.HwJw),
        sx = Mx,
        ax = yx(gx, Vx.HwJw),
        wx = Mx,
        Nx = Xx(Zx, Vx.HwJw),
        lx = Mx,
        Ix = yx(Ux, Vx.HwJw),
        cx = Mx,
        vx = yx(bx, Vx.HwJw),
        dx = Mx,
        Yx = yx(Fx, Vx.HwJw),
        qx = Mx,
        hx = Vx.PNQq(fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx);
      if (hx[2]) throw Dx(hx[1]);
      return Px.__wrap(hx[0])
    }

    function bx() {
      const xx = Vx.nOIO();
      var px = dx(xx[0], xx[1]);
      return Vx.V1Dj(xx[0], 4 * xx[1], 4), px
    }

    function Fx() {
      const xx = Vx.Un21();
      var px = dx(xx[0], xx[1]);
      return Vx.V1Dj(xx[0], 4 * xx[1], 4), px
    }

    function fx() {
      Vx.AmKa()
    }

    function zx(xx, px, gx, Zx, Px) {
      let Ux, bx;
      try {
        const zx = yx(xx, Vx.HwJw),
          kx = Mx,
          sx = Xx(px, Vx.HwJw),
          ax = Mx,
          wx = yx(gx, Vx.HwJw),
          Nx = Mx,
          lx = Xx(Zx, Vx.HwJw),
          Ix = Mx,
          cx = function(xx, px) {
            const gx = px(1 * xx.length, 1) >>> 0;
            return Cx().set(xx, gx / 1), Mx = xx.length, gx
          }(Px, Vx.HwJw),
          vx = Mx,
          dx = Vx.pP05(zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx);
        var Fx = dx[0],
          fx = dx[1];
        if (dx[3]) throw Fx = 0, fx = 0, Dx(dx[2]);
        return Ux = Fx, bx = fx, nx(Fx, fx)
      } finally {
        Vx.V1Dj(Ux, bx, 1)
      }
    }

    function kx() {
      let xx, px;
      try {
        const gx = Vx.aAbr();
        return xx = gx[0], px = gx[1], nx(gx[0], gx[1])
      } finally {
        Vx.V1Dj(xx, px, 1)
      }
    }

    function sx(xx) {
      let px, gx;
      try {
        const Ux = Vx.VsVl(xx);
        var Zx = Ux[0],
          Px = Ux[1];
        if (Ux[3]) throw Zx = 0, Px = 0, Dx(Ux[2]);
        return px = Zx, gx = Px, nx(Zx, Px)
      } finally {
        Vx.V1Dj(px, gx, 1)
      }
    }

    function ax() {
      return Vx.sHEF() >>> 0
    }

    function wx() {
      let xx, px;
      try {
        const gx = Vx.HG4N();
        return xx = gx[0], px = gx[1], nx(gx[0], gx[1])
      } finally {
        Vx.V1Dj(xx, px, 1)
      }
    }

    function Nx(xx, px) {
      let gx, Zx;
      try {
        const bx = yx(xx, Vx.HwJw),
          Fx = Mx,
          fx = Xx(px, Vx.HwJw),
          zx = Mx,
          kx = Vx.Iads(bx, Fx, fx, zx);
        var Px = kx[0],
          Ux = kx[1];
        if (kx[3]) throw Px = 0, Ux = 0, Dx(kx[2]);
        return gx = Px, Zx = Ux, nx(Px, Ux)
      } finally {
        Vx.V1Dj(gx, Zx, 1)
      }
    }

    function lx(xx) {
      let px, gx;
      try {
        const Ux = Vx.s9Bq(vx(xx));
        var Zx = Ux[0],
          Px = Ux[1];
        if (Ux[3]) throw Zx = 0, Px = 0, Dx(Ux[2]);
        return px = Zx, gx = Px, nx(Zx, Px)
      } finally {
        Vx.V1Dj(px, gx, 1)
      }
    }

    function Ix() {
      return {
        __proto__: null,
        DPXd: {
          __proto__: null,
          qCLg: function(xx, px) {
            return vx(Error(nx(xx, px)))
          },
          kEC5: function(xx) {
            return null === Hx(xx)
          },
          iJI1: function(xx) {
            return "string" === typeof Hx(xx)
          },
          G1hY: function(xx, px) {
            const gx = Hx(px),
              Zx = "string" === typeof gx ? gx : void 0;
            var Px, Ux = void 0 === (Px = Zx) || null === Px ? 0 : function(xx, px, gx) {
                if (void 0 === gx) {
                  const gx = Wx.encode(xx),
                    Zx = px(gx.length, 1) >>> 0;
                  return Cx().subarray(Zx, Zx + gx.length).set(gx), Mx = gx.length, Zx
                }
                let Zx = xx.length,
                  Px = px(Zx, 1) >>> 0;
                const Ux = Cx();
                let bx = 0;
                for (; bx < Zx; bx++) {
                  const px = xx.charCodeAt(bx);
                  if (px > 127) break;
                  Ux[Px + bx] = px
                }
                if (bx !== Zx) {
                  0 !== bx && (xx = xx.slice(bx)), Px = gx(Px, Zx, Zx = bx + 3 * xx.length, 1) >>> 0;
                  const px = Cx().subarray(Px + bx, Px + Zx);
                  bx += Wx.encodeInto(xx, px).written, Px = gx(Px, Zx, bx, 1) >>> 0
                }
                return Mx = bx, Px
              }(Zx, Vx.HwJw, Vx.JWjx),
              bx = Mx;
            hx().setInt32(xx + 4, bx, !0), hx().setInt32(xx + 0, Ux, !0)
          },
          VF1X: function(xx, px) {
            throw new Error(nx(xx, px))
          },
          bY3q: function(xx, px) {
            return Hx(xx).charCodeAt(px >>> 0)
          },
          DPVi: function(xx, px) {
            console.error(nx(xx, px))
          },
          WLNb: function(xx) {
            return Hx(xx).length
          },
          h7kS: function(xx, px) {
            return vx(nx(xx, px))
          },
          JFYe: function(xx) {
            Dx(xx)
          }
        }
      }
    }
    Symbol.dispose && (Px.prototype[Symbol.dispose] = Px.prototype.free);
    const cx = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => Vx.YUI8(xx, 1)));

    function vx(xx) {
      ex === Bx.length && Bx.push(Bx.length + 1);
      const px = ex;
      return ex = Bx[px], Bx[px] = xx, px
    }

    function dx(xx, px) {
      xx >>>= 0;
      const gx = hx(),
        Zx = [];
      for (let Px = xx; Px < xx + 4 * px; Px += 4) Zx.push(Dx(gx.getUint32(Px, !0)));
      return Zx
    }

    function Yx(xx, px) {
      return xx >>>= 0, Cx().subarray(xx / 1, xx / 1 + px)
    }
    let qx = null;

    function hx() {
      return null !== qx && qx.buffer === Vx.memory.buffer || (qx = new DataView(Vx.memory.buffer)), qx
    }

    function nx(xx, px) {
      return function(xx, px) {
        Kx += px, Kx >= Qx && (Jx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Jx.decode(), Kx = px);
        return Jx.decode(Cx().subarray(xx, xx + px))
      }(xx >>> 0, px)
    }
    let ox = null;
    let Lx = null;
    let Tx = null;

    function Cx() {
      return null !== Tx && 0 !== Tx.byteLength || (Tx = new Uint8Array(Vx.memory.buffer)), Tx
    }

    function Hx(xx) {
      return Bx[xx]
    }
    let Bx = new Array(1024).fill(void 0);
    Bx.push(void 0, null, !0, !1);
    let ex = Bx.length;

    function Xx(xx, px) {
      const gx = px(4 * xx.length, 4) >>> 0;
      return (null !== Lx && 0 !== Lx.byteLength || (Lx = new Uint32Array(Vx.memory.buffer)), Lx).set(xx, gx / 4), Mx = xx.length, gx
    }

    function yx(xx, px) {
      const gx = px(4 * xx.length, 4) >>> 0,
        Zx = hx();
      for (let Px = 0; Px < xx.length; Px++) Zx.setUint32(gx + 4 * Px, vx(xx[Px]), !0);
      return Mx = xx.length, gx
    }

    function Dx(xx) {
      const px = Hx(xx);
      return function(xx) {
        xx < 1028 || (Bx[xx] = ex, ex = xx)
      }(xx), px
    }
    let Jx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Jx.decode();
    const Qx = 2146435072;
    let Kx = 0;
    const Wx = new TextEncoder;
    "encodeInto" in Wx || (Wx.encodeInto = function(xx, px) {
      const gx = Wx.encode(xx);
      return px.set(gx), {
        read: xx.length,
        written: gx.length
      }
    });
    let tx, Ox, Vx, Mx = 0;

    function Gx(xx, px) {
      return Ox = xx, Vx = xx.exports, tx = px, qx = null, ox = null, Lx = null, Tx = null, Vx.ZF62(), Vx
    }

    function Sx(xx) {
      if (void 0 !== Vx) return Vx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const px = Ix();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Gx(new WebAssembly.Instance(xx, px), xx)
    }
    async function ux(xx) {
      if (void 0 !== Vx) return Vx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const px = Ix();
      ("string" === typeof xx || "function" === typeof Request && xx instanceof Request || "function" === typeof URL && xx instanceof URL) && (xx = fetch(xx));
      const {
        instance: gx,
        module: Zx
      } = await async function(xx, px) {
        if ("function" === typeof Response && xx instanceof Response) {
          if (!xx.ok) throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching '${xx.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(xx, px)
          } catch (gx) {
            if (! function(xx) {
                switch (xx) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(xx.type) || "application/wasm" === xx.headers.get("Content-Type")) throw gx;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", gx)
          }
          const Zx = await xx.arrayBuffer();
          return await WebAssembly.instantiate(Zx, px)
        } {
          const gx = await WebAssembly.instantiate(xx, px);
          return gx instanceof WebAssembly.Instance ? {
            instance: gx,
            module: xx
          } : gx
        }
      }(await xx, px);
      return Gx(gx, Zx)
    }
    var ix = gx(3032),
      rx = gx(8700);
    class mx extends Error {
      stage;
      constructor(xx, px) {
        super((0, ix.J)(xx, px), {
          cause: px
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = xx
      }
    }
    let Ex = null,
      jx = null;

    function Rx() {
      return Ex ? Promise.resolve(Ex) : (jx || (jx = async function() {
        let xx;
        try {
          xx = await (0, ix.L)(new gx.U(gx(8704)), (0, rx.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (px) {
          throw new mx((0, ix.Q)(px), px)
        }
        try {
          await ux({
            module_or_path: xx
          })
        } catch (px) {
          throw new mx("instantiate", px)
        }
        return Ex = Zx, Ex
      }(), jx.then(void 0, (() => {
        jx = null
      }))), jx)
    }
    var Ax = gx(8708);

    function xp(xx) {
      let [px, gx, Zx, Px] = xx;
      const Ux = {
        file: px,
        line: gx,
        message: Zx
      };
      return Px && (Ux.variants = Px.map(Ax.k)), Ux
    }

    function pp(xx) {
      return JSON.parse(xx).map(xp)
    }

    function gp(xx, px) {
      if (!Number.isInteger(xx) || xx < 0 || xx > 4294967295) throw new Error(`${px} ${xx} is not a whole number from 0 to 4294967295`);
      return xx
    }

    function Zp(xx) {
      return [xx.named.map((xx => xx.name)), Uint32Array.from(xx.named, (xx => gp(xx.id, "Texture ID")))]
    }
    const Pp = new WeakMap;
    const Up = new WeakMap,
      bp = new WeakSet;

    function Fp(xx, px) {
      if (bp.has(xx)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return px()
      } catch (gx) {
        throw gx instanceof WebAssembly.RuntimeError && bp.add(xx), gx
      }
    }

    function fp(xx) {
      let px = Up.get(xx);
      if (!px) {
        let gx, Zx;
        px = {
          oV: (px, gx) => Fp(xx, (() => function(xx, px, gx) {
            const Zx = xx.oV(px.map((xx => xx.path)), px.map((xx => xx.source)), ...Zp(gx), gx.aliases.map((xx => xx.name)), gx.aliases.map((xx => xx.texture)), gx.aliases.map((xx => xx.kind)));
            let Px = !1;
            try {
              const xx = Zx.validationModuleCodes,
                px = Array.from(Zx.validationModuleKeys, ((px, gx) => ({
                  key: (0, Ax.k)(px),
                  code: xx[gx]
                }))),
                gx = {
                  errors: pp(Zx.wbx),
                  offInStrict: pp(Zx.Nbx),
                  warnings: pp(Zx.lbx),
                  variants: (0, Ax.f)(Zx),
                  validationModules: px,
                  features: Zx.features
                };
              return px.forEach(((xx, px) => {
                Pp.set(xx, {
                  pack: Zx,
                  index: px
                })
              })), Px = px.length > 0, gx
            } finally {
              Px || Zx.free()
            }
          }(xx, px, gx))),
          mapValidationMessage: (px, gx) => {
            const Zx = Pp.get(px);
            if (!Zx) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return xp(JSON.parse(Fp(xx, (() => Zx.pack.mapValidationMessage(Zx.index, gx.lineNum, gx.linePos, gx.message, gx.type)))))
          },
          fbx: px => Fp(xx, (() => function(xx, px) {
            const gx = new Int32Array(px.length),
              Zx = [];
            return px.forEach(((xx, px) => {
              gx[px] = xx.variants ? xx.variants.length : -1;
              for (const gx of xx.variants ?? []) Zx.push((0, Ax.h)(gx))
            })), pp(xx.fbx(px.map((xx => xx.file)), Uint32Array.from(px, (xx => gp(xx.line, "Diagnostic line"))), px.map((xx => xx.message)), gx, Uint8Array.from(Zx)))
          }(xx, px))),
          JV: px => Fp(xx, (() => xx.JV(...Zp(px)))),
          get SHADER_PACK_HEADER_VERSION() {
            return gx ??= Fp(xx, (() => xx.sbx())), gx
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Zx ??= Fp(xx, (() => {
              const px = xx.Fbx();
              return xx.bbx().map(((xx, gx) => ({
                path: xx,
                source: px[gx]
              })))
            })), Zx
          },
          abx: px => Fp(xx, (() => xx.abx(px))),
          resolveHeader: px => Fp(xx, (() => xx.kbx((0, Ax.h)(px)))),
          zbx: () => Fp(xx, (() => xx.zbx()))
        }, Up.set(xx, px)
      }
      return px
    }
    var zp = gx(5271),
      kp = gx(1012),
      sp = gx(4916);
    const ap = "bloxdShaderPackWasmFailureReported";
    let wp = null;

    function Np() {
      return wp ??= async function() {
        if ("undefined" === typeof WebAssembly) return lp("unsupported", "This browser has no WebAssembly"), null;
        const xx = (0, sp.loadShaderPackTextures)().then((() => !0), (xx => (console.error("Could not load the shader pack textures, so shader packs can't run", xx), !1)));
        try {
          await (0, kp.q)();
          const px = await async function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rx;
            return fp(await xx())
          }();
          return await xx ? px : null
        } catch (px) {
          const xx = px instanceof Error ? px.message : String(px);
          return lp(zp.e[px instanceof mx ? px.stage : "instantiate"], xx), null
        }
      }(), wp
    }

    function lp(xx, px) {
      (0, zp.j)(ap, `Shader pack wasm ${xx}, so shader packs can't run: ${px}`, px, `shader_pack_${xx}`)
    }
  },
  8704: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_shader_pack_bg.0d3ce7a8d542c0e5f2d5.wasm"
  },
  8700: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(3032),
      Px = gx(6668),
      Ux = gx(6661);

    function bx(xx, px) {
      const gx = Object.prototype.hasOwnProperty.call(Px.d, xx) ? Px.d[xx]() : void 0;
      if (void 0 !== gx) return {
        sha256: gx,
        onMismatch: () => {
          (0, Ux.C)(xx, px)
        },
        onReloaded: () => {
          (0, Ux.C)(xx, "reload")
        }
      };
      throw new Zx.j(`${xx} has no release digest, so this build refuses it`)
    }
  },
  8708: (xx, px, gx) => {
    gx.d(px, {
      c: () => Cx,
      f: () => Hx,
      h: () => ox,
      k: () => nx
    });
    var Zx = gx(8713);
    const Px = 8,
      Ux = 3,
      bx = 1,
      Fx = 2,
      fx = 4,
      zx = 8,
      kx = 16,
      sx = 32,
      ax = 64,
      wx = 128,
      Nx = 256,
      lx = 512,
      Ix = 1024,
      cx = 2048,
      vx = 16384,
      dx = 32768,
      Yx = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zx.l, Zx.h];

    function qx(xx) {
      if (!xx) return 0;
      const px = Yx.indexOf(xx);
      if (px <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return px
    }

    function hx(xx) {
      if (0 === xx) return null;
      const px = Yx[xx];
      if (void 0 === px) throw new Error(`${xx} is not a shader pack hook function id`);
      return px
    }

    function nx(xx) {
      const px = Zx.e.length;
      return {
        strict: xx >= px,
        program: Zx.e[xx % px]
      }
    }

    function ox(xx) {
      return Number(xx.strict) * Zx.e.length + Zx.e.indexOf(xx.program)
    }

    function Lx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function Tx(xx) {
      if (null === xx) return 0;
      if (xx === Zx.l) return Nx;
      if (xx === Zx.h) return lx;
      throw new Error(`"${xx}" is not what bloxdSky calls`)
    }

    function Cx(xx) {
      const px = {
        variantFlags: new Uint16Array(Px),
        hooks: new Uint8Array(Px * Ux),
        moduleCodes: Array(Px).fill(""),
        reads: Array(2 * Px).fill("")
      };
      for (const gx of xx) {
        const xx = ox(gx.key),
          Zx = (xx, px) => null === gx.hooks.surface || gx.reads.fragment.includes(xx) ? 0 : px;
        px.variantFlags[xx] = (gx.sceneDepth ? bx : 0) | (gx.movesVertices ? Fx : 0) | (gx.sunShadow ? fx : 0) | (gx.airShadow ? zx : 0) | (gx.discards ? kx : 0) | Zx("localPosition", sx) | Zx("enchantSpeed", ax) | Zx("enchantTier", wx) | Tx(gx.sky) | (gx.noise ? Ix : 0) | (gx.stars ? cx : 0) | (gx.texel ? vx : 0) | (gx.skyCells ? dx : 0), px.hooks[xx * Ux] = qx(gx.hooks.vertex), px.hooks[xx * Ux + 1] = qx(gx.hooks.surface), px.hooks[xx * Ux + 2] = qx(gx.hooks.light), px.moduleCodes[xx] = gx.moduleCode, px.reads[2 * xx] = gx.reads.vertex.join(" "), px.reads[2 * xx + 1] = gx.reads.fragment.join(" ")
      }
      if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
        const gx = Array(Px).fill("");
        for (const px of xx) gx[ox(px.key)] = px.retryModuleCode ?? "";
        px.moduleCodes.push(...gx)
      }
      return px
    }

    function Hx(xx) {
      const {
        hooks: px,
        moduleCodes: gx,
        reads: sx
      } = xx;
      return Array.from(xx.variantFlags, ((xx, ax) => {
        const wx = ax * Ux,
          Yx = gx[Px + ax];
        return {
          key: nx(ax),
          hooks: {
            vertex: hx(px[wx]),
            surface: hx(px[wx + 1]),
            light: hx(px[wx + 2])
          },
          moduleCode: gx[ax],
          sceneDepth: 0 !== (xx & bx),
          sunShadow: 0 !== (xx & fx),
          airShadow: 0 !== (xx & zx),
          movesVertices: 0 !== (xx & Fx),
          discards: 0 !== (xx & kx),
          sky: 0 !== (xx & Nx) ? Zx.l : 0 !== (xx & lx) ? Zx.h : null,
          noise: 0 !== (xx & Ix),
          stars: 0 !== (xx & cx),
          texel: 0 !== (xx & vx),
          skyCells: 0 !== (xx & dx),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gx[ax]),
          reads: {
            vertex: Lx(sx[2 * ax]),
            fragment: Lx(sx[2 * ax + 1])
          },
          ...Yx ? {
            retryModuleCode: Yx
          } : {}
        }
      }))
    }
  },
  8713: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      g: () => Ux,
      h: () => bx,
      l: () => Px,
      o: () => zx,
      r: () => kx,
      s: () => Fx,
      t: () => fx
    });
    const Zx = ["terrain", "liquid", "model", "sky"],
      Px = "bloxdSkyLight",
      Ux = "bloxdSky",
      bx = "bloxdDefaultSkyLight";

    function Fx() {
      const xx = [];
      for (const px of [!1, !0])
        for (const gx of Zx) xx.push({
          strict: px,
          program: gx
        });
      return xx
    }

    function fx(xx) {
      return `${xx.strict?"strict":"allow"}.${xx.program}`
    }

    function zx(xx) {
      return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
    }

    function kx(xx, px) {
      return "off" !== px && (null === xx || xx.some((xx => xx.key.strict === ("strict" === px) && !zx(xx))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);