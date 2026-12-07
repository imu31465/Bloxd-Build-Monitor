export const id = 86;
export const ids = [86];
export const modules = {
  67648: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_replay_bg.b6d05718585f6deea5ae.wasm"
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
  67644: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdReplayWasmError: () => Dx,
      loadReplayModule: () => Vx,
      markReplayTrapped: () => Sx,
      replayMemoryBytes: () => Gx,
      unloadReplayModule: () => Mx
    });
    var Zx = {};
    gx.r(Zx), gx.d(Zx, {
      Qfx: () => Px,
      mzx: () => ex,
      Qs: () => Ux,
      default: () => Bx,
      initSync: () => Hx,
      Ks: () => bx,
      TFx: () => Fx,
      Kfx: () => fx
    });
    class Px {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        Lx.Kh4r(xx, 0)
      }
      tfx(xx, px, gx, Zx, Px, Ux) {
        Lx.IQBv(this.__wbg_ptr, xx, px, gx, Zx, Px, Ux)
      }
      close() {
        Lx.y9hx(this.__wbg_ptr)
      }
      crop(xx, px) {
        Lx.IQiD(this.__wbg_ptr, xx, px)
      }
      Mfx(xx, px) {
        Lx.sAV4(this.__wbg_ptr, xx, px)
      }
      Sfx() {
        return Lx.MA1x(this.__wbg_ptr) >>> 0
      }
      Gfx() {
        return Lx.XFNz(this.__wbg_ptr) >>> 0
      }
      ufx() {
        return Lx.z0jf(this.__wbg_ptr) >>> 0
      }
      ifx() {
        return Lx.Cuc1(this.__wbg_ptr) >>> 0
      }
      Vfx(xx, px) {
        Lx.GsFx(this.__wbg_ptr, xx, px)
      }
      constructor() {
        const xx = Lx.Jd6O();
        return this.__wbg_ptr = xx, kx.register(this, this.__wbg_ptr, this), this
      }
      open() {
        Lx.t7In(this.__wbg_ptr)
      }
      Xfx() {
        return Lx.nGF1(this.__wbg_ptr) >>> 0
      }
      pause() {
        Lx.fJ2q(this.__wbg_ptr)
      }
      play() {
        Lx.p3wH(this.__wbg_ptr)
      }
      save() {
        return Lx.zZSn(this.__wbg_ptr) >>> 0
      }
      mfx() {
        Lx.o0Cd(this.__wbg_ptr)
      }
      seek(xx, px) {
        Lx.ARBl(this.__wbg_ptr, xx, px)
      }
      jfx(xx) {
        Lx.IKbM(this.__wbg_ptr, xx)
      }
      Ofx(xx, px) {
        const gx = function(xx, px) {
            const gx = px(8 * xx.length, 8) >>> 0;
            return function() {
              null !== ax && 0 !== ax.byteLength || (ax = new Float64Array(Lx.memory.buffer));
              return ax
            }().set(xx, gx / 8), Tx = xx.length, gx
          }(px, Lx.m4HL),
          Zx = Tx;
        Lx.QFnT(this.__wbg_ptr, xx, gx, Zx)
      }
      Wfx(xx, px) {
        Lx.IBvq(this.__wbg_ptr, xx, px)
      }
      Efx(xx) {
        Lx.N7uj(this.__wbg_ptr, xx)
      }
      stage(xx) {
        return Lx.LkI1(this.__wbg_ptr, xx) >>> 0
      }
      step(xx, px) {
        return Lx.PiL4(this.__wbg_ptr, xx, px) >>> 0
      }
    }

    function Ux(xx, px) {
      const gx = function(xx, px, gx) {
          if (void 0 === gx) {
            const gx = hx.encode(xx),
              Zx = px(gx.length, 1) >>> 0;
            return lx().subarray(Zx, Zx + gx.length).set(gx), Tx = gx.length, Zx
          }
          let Zx = xx.length,
            Px = px(Zx, 1) >>> 0;
          const Ux = lx();
          let bx = 0;
          for (; bx < Zx; bx++) {
            const px = xx.charCodeAt(bx);
            if (px > 127) break;
            Ux[Px + bx] = px
          }
          if (bx !== Zx) {
            0 !== bx && (xx = xx.slice(bx)), Px = gx(Px, Zx, Zx = bx + 3 * xx.length, 1) >>> 0;
            const px = lx().subarray(Px + bx, Px + Zx);
            bx += hx.encodeInto(xx, px).written, Px = gx(Px, Zx, bx, 1) >>> 0
          }
          return Tx = bx, Px
        }(xx, Lx.m4HL, Lx.MChM),
        Zx = Tx,
        Px = Lx.FSIl(gx, Zx, px);
      if (Px[1]) throw vx(Px[0])
    }

    function bx() {
      Lx.NVxE()
    }

    function Fx() {
      return Lx.C3Pc() >>> 0
    }

    function fx() {
      return vx(Lx.Orut())
    }

    function zx() {
      return {
        __proto__: null,
        yZrs: {
          __proto__: null,
          W2xB: function(xx, px) {
            return sx(Error(wx(xx, px)))
          },
          LupJ: function() {
            return sx(Lx.memory)
          },
          lrAl: function(xx, px) {
            throw new Error(wx(xx, px))
          },
          kEUF: function(xx, px) {
            console.error(wx(xx, px))
          },
          BhQ8: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Px.prototype[Symbol.dispose] = Px.prototype.free);
    const kx = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => Lx?.__wbg_replaymodule_free(xx, 1)));

    function sx(xx) {
      cx === Ix.length && Ix.push(Ix.length + 1);
      const px = cx;
      return cx = Ix[px], Ix[px] = xx, px
    }
    let ax = null;

    function wx(xx, px) {
      return function(xx, px) {
        qx += px, qx >= Yx && (dx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), dx.decode(), qx = px);
        return dx.decode(lx().subarray(xx, xx + px))
      }(xx >>> 0, px)
    }
    let Nx = null;

    function lx() {
      return null !== Nx && 0 !== Nx.byteLength || (Nx = new Uint8Array(Lx.memory.buffer)), Nx
    }
    let Ix = new Array(1024).fill(void 0);
    Ix.push(void 0, null, !0, !1);
    let cx = Ix.length;

    function vx(xx) {
      const px = function(xx) {
        return Ix[xx]
      }(xx);
      return function(xx) {
        xx < 1028 || (Ix[xx] = cx, cx = xx)
      }(xx), px
    }
    let dx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    dx.decode();
    const Yx = 2146435072;
    let qx = 0;
    const hx = new TextEncoder;
    "encodeInto" in hx || (hx.encodeInto = function(xx, px) {
      const gx = hx.encode(xx);
      return px.set(gx), {
        read: xx.length,
        written: gx.length
      }
    });
    let nx, ox, Lx, Tx = 0;

    function Cx(xx, px) {
      return ox = xx, Lx = xx.exports, nx = px, ax = null, Nx = null, Lx.TcIz(), Lx
    }

    function Hx(xx) {
      if (void 0 !== Lx) return Lx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const px = zx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Cx(new WebAssembly.Instance(xx, px), xx)
    }
    async function Bx(xx) {
      if (void 0 !== Lx) return Lx;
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
      return Cx(gx, Zx)
    }

    function ex() {
      Lx = void 0, ox = void 0, ax = null, Nx = null, Ix = new Array(1024).fill(void 0), Ix.push(void 0, null, !0, !1), cx = Ix.length
    }
    var Xx = gx(3032),
      yx = gx(8700);
    class Dx extends Error {
      stage;
      constructor(xx, px) {
        super((0, Xx.J)(xx, px), {
          cause: px
        }), this.name = "BloxdReplayWasmError", this.stage = xx
      }
    }
    let Jx = null,
      Qx = null,
      Kx = Promise.resolve(),
      Wx = 0,
      tx = null,
      Ox = null;

    function Vx() {
      if (Ox) return Promise.reject(Ox);
      if (Qx) return Qx;
      const xx = Wx,
        px = Kx,
        Px = (async () => {
          let Px;
          await px, Jx ??= (0, Xx.L)(new gx.U(gx(67648)), (0, yx.b)("bloxd_wasm_replay", "optional"));
          try {
            Px = await Jx
          } catch (Ux) {
            throw Jx = null, new Dx((0, Xx.Q)(Ux), Ux)
          }
          if (xx !== Wx) throw new Dx("instantiate", new Error("unloaded while loading"));
          try {
            await Bx({
              module_or_path: Px
            })
          } catch (Ux) {
            throw ex(), new Dx("instantiate", Ux)
          }
          if (xx !== Wx) throw ex(), new Dx("instantiate", new Error("unloaded while loading"));
          return tx = fx(), Zx
        })();
      return Qx = Px, Kx = Px.catch((() => {})), Px.catch((() => {
        Qx === Px && (Qx = null)
      })), Px
    }

    function Mx() {
      Ox || ux()
    }

    function Gx() {
      return tx?.buffer.byteLength ?? 0
    }

    function Sx(xx) {
      return Ox || (Ox = new Dx("call", xx), ux()), Ox
    }

    function ux() {
      Wx++, ex(), Qx = null, tx = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);