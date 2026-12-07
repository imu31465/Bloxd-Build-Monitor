export const id = 5;
export const ids = [5];
export const modules = {
  45935: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_anim_bg.b28e5bbb526d905ef60d.wasm"
  },
  45929: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdAnimWasmError: () => Jx,
      compileAnimationPackInWasm: () => tx
    });
    var Zx = {};

    function Px(xx, px, gx, Zx, Px, Ux) {
      const bx = vx(xx, Cx.r1JG),
        Fx = Hx,
        fx = vx(px, Cx.r1JG),
        zx = Hx,
        kx = vx(gx, Cx.r1JG),
        sx = Hx,
        ax = vx(Zx, Cx.r1JG),
        Nx = Hx,
        lx = vx(Px, Cx.r1JG),
        Ix = Hx;
      var dx = cx(Ux) ? 0 : function(xx, px) {
          const gx = px(1 * xx.length, 1) >>> 0;
          return wx().set(xx, gx / 1), Hx = xx.length, gx
        }(Ux, Cx.r1JG),
        qx = Hx;
      const hx = Cx.D3TN(bx, Fx, fx, zx, kx, sx, ax, Nx, lx, Ix, dx, qx);
      if (hx[3]) throw Yx(hx[2]);
      var nx, ox, Lx = (nx = hx[0], ox = hx[1], nx >>>= 0, wx().subarray(nx / 1, nx / 1 + ox)).slice();
      return Cx.vioa(hx[0], 1 * hx[1], 1), Lx
    }

    function Ux(xx, px) {
      const gx = dx(xx, Cx.r1JG, Cx.eiIR),
        Zx = Hx,
        Px = Cx.qmSh(gx, Zx, px);
      if (Px[1]) throw Yx(Px[0])
    }

    function bx() {
      Cx.YrIv()
    }

    function Fx() {
      return {
        __proto__: null,
        zWqm: {
          __proto__: null,
          kQTa: function(xx, px) {
            return fx(Error(sx(xx, px)))
          },
          Qy2u: function(xx, px) {
            const gx = Nx(px),
              Zx = "string" === typeof gx ? gx : void 0;
            var Px = cx(Zx) ? 0 : dx(Zx, Cx.r1JG, Cx.eiIR),
              Ux = Hx;
            kx().setInt32(xx + 4, Ux, !0), kx().setInt32(xx + 0, Px, !0)
          },
          lrz3: function(xx, px) {
            throw new Error(sx(xx, px))
          },
          Gcdh: function(xx, px) {
            console.error(sx(xx, px))
          },
          VSzx: function(xx) {
            Yx(xx)
          }
        }
      }
    }

    function fx(xx) {
      Ix === lx.length && lx.push(lx.length + 1);
      const px = Ix;
      return Ix = lx[px], lx[px] = xx, px
    }
    gx.r(Zx), gx.d(Zx, {
      nfx: () => Px,
      Qs: () => Ux,
      default: () => Xx,
      initSync: () => ex,
      Ks: () => bx
    });
    let zx = null;

    function kx() {
      return null !== zx && zx.buffer === Cx.memory.buffer || (zx = new DataView(Cx.memory.buffer)), zx
    }

    function sx(xx, px) {
      return function(xx, px) {
        nx += px, nx >= hx && (qx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qx.decode(), nx = px);
        return qx.decode(wx().subarray(xx, xx + px))
      }(xx >>> 0, px)
    }
    let ax = null;

    function wx() {
      return null !== ax && 0 !== ax.byteLength || (ax = new Uint8Array(Cx.memory.buffer)), ax
    }

    function Nx(xx) {
      return lx[xx]
    }
    let lx = new Array(1024).fill(void 0);
    lx.push(void 0, null, !0, !1);
    let Ix = lx.length;

    function cx(xx) {
      return void 0 === xx || null === xx
    }

    function vx(xx, px) {
      const gx = px(4 * xx.length, 4) >>> 0,
        Zx = kx();
      for (let Px = 0; Px < xx.length; Px++) Zx.setUint32(gx + 4 * Px, fx(xx[Px]), !0);
      return Hx = xx.length, gx
    }

    function dx(xx, px, gx) {
      if (void 0 === gx) {
        const gx = ox.encode(xx),
          Zx = px(gx.length, 1) >>> 0;
        return wx().subarray(Zx, Zx + gx.length).set(gx), Hx = gx.length, Zx
      }
      let Zx = xx.length,
        Px = px(Zx, 1) >>> 0;
      const Ux = wx();
      let bx = 0;
      for (; bx < Zx; bx++) {
        const px = xx.charCodeAt(bx);
        if (px > 127) break;
        Ux[Px + bx] = px
      }
      if (bx !== Zx) {
        0 !== bx && (xx = xx.slice(bx)), Px = gx(Px, Zx, Zx = bx + 3 * xx.length, 1) >>> 0;
        const px = wx().subarray(Px + bx, Px + Zx);
        bx += ox.encodeInto(xx, px).written, Px = gx(Px, Zx, bx, 1) >>> 0
      }
      return Hx = bx, Px
    }

    function Yx(xx) {
      const px = Nx(xx);
      return function(xx) {
        xx < 1028 || (lx[xx] = Ix, Ix = xx)
      }(xx), px
    }
    let qx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qx.decode();
    const hx = 2146435072;
    let nx = 0;
    const ox = new TextEncoder;
    "encodeInto" in ox || (ox.encodeInto = function(xx, px) {
      const gx = ox.encode(xx);
      return px.set(gx), {
        read: xx.length,
        written: gx.length
      }
    });
    let Lx, Tx, Cx, Hx = 0;

    function Bx(xx, px) {
      return Tx = xx, Cx = xx.exports, Lx = px, zx = null, ax = null, Cx.hyRK(), Cx
    }

    function ex(xx) {
      if (void 0 !== Cx) return Cx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const px = Fx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Bx(new WebAssembly.Instance(xx, px), xx)
    }
    async function Xx(xx) {
      if (void 0 !== Cx) return Cx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const px = Fx();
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
      return Bx(gx, Zx)
    }
    var yx = gx(3032),
      Dx = gx(8700);
    class Jx extends Error {
      stage;
      constructor(xx, px) {
        super((0, yx.J)(xx, px), {
          cause: px
        }), this.name = "BloxdAnimWasmError", this.stage = xx
      }
    }
    let Qx = null,
      Kx = null;

    function Wx() {
      if (Kx) throw Kx
    }
    async function tx(xx, px, Px) {
      Wx();
      const Ux = await (Qx ??= (async () => {
        let xx;
        try {
          xx = await (0, yx.L)(new gx.U(gx(45935)), (0, Dx.b)("bloxd_wasm_anim", "optional"))
        } catch (px) {
          throw new Jx((0, yx.Q)(px), px)
        }
        try {
          await Xx({
            module_or_path: xx
          })
        } catch (px) {
          throw new Jx("instantiate", px)
        }
        return Zx
      })(), Qx.catch((() => {
        Qx = null
      })), Qx);
      Wx();
      try {
        return Ux.nfx(Object.entries(xx).flat(), [...px.mobTypes], [...px.vehicleTypes], [...px.mobAiStates], [...px.playerPoses], "builtIns" in Px ? Px.builtIns : void 0)
      } catch (bx) {
        const xx = new Jx("call", bx);
        throw bx instanceof WebAssembly.RuntimeError && (Kx = xx), xx
      }
    }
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);