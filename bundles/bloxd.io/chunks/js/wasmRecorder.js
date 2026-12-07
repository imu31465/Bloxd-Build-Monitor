export const id = 85;
export const ids = [85];
export const modules = {
  67639: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_recorder_bg.4eeb34fb0aa974dd04b7.wasm"
  },
  67635: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdRecorderWasmError: () => Dx,
      RECORDER_MODULE_ID: () => yx,
      loadRecorderModule: () => Kx,
      markRecorderTrapped: () => tx,
      prefetchRecorderModule: () => Wx,
      recorderMemoryBytes: () => Vx,
      unloadRecorderModule: () => Ox
    });
    var Zx = {};
    gx.r(Zx), gx.d(Zx, {
      Jfx: () => Px,
      mzx: () => Bx,
      Qs: () => Ux,
      default: () => Hx,
      initSync: () => Cx,
      Ks: () => bx,
      TFx: () => Fx,
      Bfx: () => fx
    });
    class Px {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        ox.Kgiw(xx, 0)
      }
      busy() {
        return 0 !== ox.s48l(this.__wbg_ptr)
      }
      command(xx, px) {
        return 0 !== ox.tWyX(this.__wbg_ptr, xx, px)
      }
      efx(xx) {
        return ox.JfQB(this.__wbg_ptr, xx) >>> 0
      }
      Hfx() {
        ox.onOG(this.__wbg_ptr)
      }
      Cfx() {
        return ox.tzAn(this.__wbg_ptr) >>> 0
      }
      Tfx() {
        return ox.x5yN(this.__wbg_ptr)
      }
      yfx() {
        return ox.VoHv(this.__wbg_ptr) >>> 0
      }
      Dfx() {
        return ox.nNZi(this.__wbg_ptr) >>> 0
      }
      feed(xx) {
        return ox.hsYr(this.__wbg_ptr, xx) >>> 0
      }
      constructor() {
        const xx = ox.zw2B();
        return this.__wbg_ptr = xx, kx.register(this, this.__wbg_ptr, this), this
      }
      Xfx() {
        return ox.tSHo(this.__wbg_ptr) >>> 0
      }
      Ezx() {
        return ox.B4WP(this.__wbg_ptr) >>> 0
      }
      Lfx(xx, px, gx) {
        return 0 !== ox.oram(this.__wbg_ptr, xx, px, gx)
      }
      stage(xx) {
        return ox.fqHd(this.__wbg_ptr, xx) >>> 0
      }
      step() {
        return ox.MASI(this.__wbg_ptr) >>> 0
      }
    }

    function Ux(xx, px) {
      const gx = function(xx, px, gx) {
          if (void 0 === gx) {
            const gx = qx.encode(xx),
              Zx = px(gx.length, 1) >>> 0;
            return Nx().subarray(Zx, Zx + gx.length).set(gx), Lx = gx.length, Zx
          }
          let Zx = xx.length,
            Px = px(Zx, 1) >>> 0;
          const Ux = Nx();
          let bx = 0;
          for (; bx < Zx; bx++) {
            const px = xx.charCodeAt(bx);
            if (px > 127) break;
            Ux[Px + bx] = px
          }
          if (bx !== Zx) {
            0 !== bx && (xx = xx.slice(bx)), Px = gx(Px, Zx, Zx = bx + 3 * xx.length, 1) >>> 0;
            const px = Nx().subarray(Px + bx, Px + Zx);
            bx += qx.encodeInto(xx, px).written, Px = gx(Px, Zx, bx, 1) >>> 0
          }
          return Lx = bx, Px
        }(xx, ox.e3DH, ox.ATIJ),
        Zx = Lx,
        Px = ox.ZR0H(gx, Zx, px);
      if (Px[1]) throw cx(Px[0])
    }

    function bx() {
      ox.hCxI()
    }

    function Fx() {
      return ox.tBfQ() >>> 0
    }

    function fx() {
      return cx(ox.KTZq())
    }

    function zx() {
      return {
        __proto__: null,
        jS3v: {
          __proto__: null,
          CIfB: function(xx, px) {
            return sx(Error(ax(xx, px)))
          },
          PRuQ: function() {
            return sx(ox.memory)
          },
          uAph: function(xx, px) {
            throw new Error(ax(xx, px))
          },
          n7xR: function(xx, px) {
            console.error(ax(xx, px))
          },
          BdRC: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Px.prototype[Symbol.dispose] = Px.prototype.free);
    const kx = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => ox?.__wbg_recordermodule_free(xx, 1)));

    function sx(xx) {
      Ix === lx.length && lx.push(lx.length + 1);
      const px = Ix;
      return Ix = lx[px], lx[px] = xx, px
    }

    function ax(xx, px) {
      return function(xx, px) {
        Yx += px, Yx >= dx && (vx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), vx.decode(), Yx = px);
        return vx.decode(Nx().subarray(xx, xx + px))
      }(xx >>> 0, px)
    }
    let wx = null;

    function Nx() {
      return null !== wx && 0 !== wx.byteLength || (wx = new Uint8Array(ox.memory.buffer)), wx
    }
    let lx = new Array(1024).fill(void 0);
    lx.push(void 0, null, !0, !1);
    let Ix = lx.length;

    function cx(xx) {
      const px = function(xx) {
        return lx[xx]
      }(xx);
      return function(xx) {
        xx < 1028 || (lx[xx] = Ix, Ix = xx)
      }(xx), px
    }
    let vx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    vx.decode();
    const dx = 2146435072;
    let Yx = 0;
    const qx = new TextEncoder;
    "encodeInto" in qx || (qx.encodeInto = function(xx, px) {
      const gx = qx.encode(xx);
      return px.set(gx), {
        read: xx.length,
        written: gx.length
      }
    });
    let hx, nx, ox, Lx = 0;

    function Tx(xx, px) {
      return nx = xx, ox = xx.exports, hx = px, wx = null, ox.bh36(), ox
    }

    function Cx(xx) {
      if (void 0 !== ox) return ox;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const px = zx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Tx(new WebAssembly.Instance(xx, px), xx)
    }
    async function Hx(xx) {
      if (void 0 !== ox) return ox;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const px = zx();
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
      return Tx(gx, Zx)
    }

    function Bx() {
      ox = void 0, nx = void 0, wx = null, lx = new Array(1024).fill(void 0), lx.push(void 0, null, !0, !1), Ix = lx.length
    }
    var ex = gx(3032),
      Xx = gx(8700);
    const yx = 2;
    class Dx extends Error {
      stage;
      constructor(xx, px) {
        super((0, ex.J)(xx, px), {
          cause: px
        }), this.name = "BloxdRecorderWasmError", this.stage = xx
      }
    }
    let Jx = null;
    const Qx = function(xx) {
      let px = null,
        gx = null,
        Zx = null,
        Px = null;
      const Ux = async () => {
        let gx = null;
        try {
          return gx = px ??= (0, ex.L)(xx.url(), (0, Xx.b)(xx.name, "optional")), await gx
        } catch (Zx) {
          throw px === gx && (px = null), xx.error((0, ex.Q)(Zx), Zx)
        }
      };
      return {
        load: () => {
          if (Px) return Promise.reject(Px);
          if (gx) return gx;
          const px = (async () => {
            const px = await Ux();
            try {
              await xx.init(px)
            } catch (gx) {
              throw xx.error("instantiate", gx)
            }
            return xx.bindings
          })();
          gx = px, Zx = px;
          const bx = () => {
            Zx === px && (Zx = null)
          };
          return px.then(bx, (() => {
            bx(), gx === px && (gx = null)
          })), px
        },
        prefetch: async () => {
          Px || gx || await Ux()
        },
        markTrapped: px => (Px ??= xx.error("call", px), Px),
        unload: () => {
          Px || !xx.reset || Zx || (xx.reset(), gx = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new gx.U(gx(67639)),
      init: async xx => {
        await Hx({
          module_or_path: xx
        }), Jx = fx()
      },
      bindings: Zx,
      error: (xx, px) => new Dx(xx, px),
      reset: () => {
        Bx(), Jx = null
      }
    });

    function Kx() {
      return Qx.load()
    }

    function Wx() {
      return Qx.prefetch()
    }

    function tx(xx) {
      return Qx.markTrapped(xx)
    }

    function Ox() {
      Qx.unload()
    }

    function Vx() {
      return Jx?.buffer.byteLength ?? 0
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