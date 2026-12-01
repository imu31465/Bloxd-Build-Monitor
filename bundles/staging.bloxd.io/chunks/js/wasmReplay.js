export const id = 79;
export const ids = [79];
export const modules = {
  65509: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_replay_bg.fb6849e11dfd32833776.wasm"
  },
  7941: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(2677);
    const Kx = {
      bloxd_wasm: () => "6ff2d8cb677fe1c8c62cf05f174214399379ff6db547e2c4554c7965525c8eeb",
      bloxd_wasm_client: () => "133607e2603c785a908ff3da00c44686e3fb00141850977a027ba04080963c80",
      bloxd_wasm_workers: () => "35748db9936412f425424a771895b2db275403b3937f227790a1ce7204550edb",
      bloxd_wasm_models: () => "9bf6353043863e12fe538c3120a02f0604d017e2ff6b92a4493b1eaced75a4e4",
      bloxd_wasm_webgpu: () => "7a4f474f0ca2bcb826ee1aac3947477333f94b6cc6a6c3caf7bd29bf6b3c5765",
      bloxd_wasm_webgl: () => "957db2bb803d9a97ce6094ccbaaeffa134b319ba79962983d142ad7065e1dd4a",
      bloxd_wasm_webgl1: () => "8b6c8a0edd029b0d7936c9e26856208afa97ab278498b6665f606e1366ee382e",
      bloxd_wasm_replay: () => "e3449259f158155c96933ab7fe0c0e237753b60ee1fd764e3fd8d5328b5b6167",
      bloxd_wasm_recorder: () => "34cff15beb42886cde8e862d3c4aa379a43ee88c29c2cf9533718010f7d962d5",
      bloxd_wasm_anim: () => "76bcca1ea341cee61a25bcea95147517494dacba4edf79df271afaaa5c5ecaf7",
      bloxd_wasm_textures: () => "807617d6773d1dfa81a08652319aae55e94acca95a08ee7b3c8949ee4871034f",
      bloxd_wasm_shader_pack: () => "d8b475d9f13cd275c311d5367472c992e9fd0f1b95e97a2de1a416c2e3f1972c"
    };
    var hx = Ox(5844);

    function cx(xx) {
      const Hx = Object.prototype.hasOwnProperty.call(Kx, xx) ? Kx[xx]() : void 0;
      if (void 0 !== Hx) return {
        sha256: Hx,
        onMismatch: hx.y
      };
      throw new rx.e(`${xx} has no release digest, so this build refuses it`)
    }
  },
  65501: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdReplayWasmError: () => sx,
      loadReplayModule: () => Ux,
      markReplayTrapped: () => Vx,
      replayMemoryBytes: () => Lx,
      unloadReplayModule: () => qx
    });
    var rx = {};
    Ox.r(rx), Ox.d(rx, {
      dJx: () => Kx,
      ytx: () => Mx,
      qt: () => hx,
      default: () => bx,
      initSync: () => Gx,
      IS: () => cx,
      Icx: () => Jx,
      GJx: () => tx
    });
    class Kx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Dx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        Fx.FHg6(xx, 0)
      }
      MJx(xx, Hx, Ox, rx, Kx, hx) {
        Fx.EK28(this.__wbg_ptr, xx, Hx, Ox, rx, Kx, hx)
      }
      close() {
        Fx.R4Ru(this.__wbg_ptr)
      }
      crop(xx, Hx) {
        Fx.i5tZ(this.__wbg_ptr, xx, Hx)
      }
      sJx(xx, Hx) {
        Fx.ApWp(this.__wbg_ptr, xx, Hx)
      }
      lJx() {
        return Fx.b0FE(this.__wbg_ptr) >>> 0
      }
      nJx() {
        return Fx.ZIXT(this.__wbg_ptr) >>> 0
      }
      eJx() {
        return Fx.l0V4(this.__wbg_ptr) >>> 0
      }
      pJx() {
        return Fx.GEyd(this.__wbg_ptr) >>> 0
      }
      mJx(xx, Hx) {
        Fx.X0ep(this.__wbg_ptr, xx, Hx)
      }
      constructor() {
        const xx = Fx.CWEX();
        return this.__wbg_ptr = xx, Dx.register(this, this.__wbg_ptr, this), this
      }
      open() {
        Fx.gfnO(this.__wbg_ptr)
      }
      WJx() {
        return Fx.xUTY(this.__wbg_ptr) >>> 0
      }
      pause() {
        Fx.vmv9(this.__wbg_ptr)
      }
      play() {
        Fx.LvuN(this.__wbg_ptr)
      }
      save() {
        return Fx.b6je(this.__wbg_ptr) >>> 0
      }
      EJx() {
        Fx.uT26(this.__wbg_ptr)
      }
      seek(xx, Hx) {
        Fx.E7Cf(this.__wbg_ptr, xx, Hx)
      }
      UJx(xx) {
        Fx.hWUd(this.__wbg_ptr, xx)
      }
      QJx(xx, Hx) {
        const Ox = function(xx, Hx) {
            const Ox = Hx(8 * xx.length, 8) >>> 0;
            return function() {
              null !== ix && 0 !== ix.byteLength || (ix = new Float64Array(Fx.memory.buffer));
              return ix
            }().set(xx, Ox / 8), ux = xx.length, Ox
          }(Hx, Fx.zXgR),
          rx = ux;
        Fx.XomQ(this.__wbg_ptr, xx, Ox, rx)
      }
      bJx(xx, Hx) {
        Fx.HZo6(this.__wbg_ptr, xx, Hx)
      }
      RJx(xx) {
        Fx.XHb1(this.__wbg_ptr, xx)
      }
      stage(xx) {
        return Fx.c8IH(this.__wbg_ptr, xx) >>> 0
      }
      step(xx, Hx) {
        return Fx.SWp4(this.__wbg_ptr, xx, Hx) >>> 0
      }
    }

    function hx(xx, Hx) {
      const Ox = function(xx, Hx, Ox) {
          if (void 0 === Ox) {
            const Ox = zx.encode(xx),
              rx = Hx(Ox.length, 1) >>> 0;
            return jx().subarray(rx, rx + Ox.length).set(Ox), ux = Ox.length, rx
          }
          let rx = xx.length,
            Kx = Hx(rx, 1) >>> 0;
          const hx = jx();
          let cx = 0;
          for (; cx < rx; cx++) {
            const Hx = xx.charCodeAt(cx);
            if (Hx > 127) break;
            hx[Kx + cx] = Hx
          }
          if (cx !== rx) {
            0 !== cx && (xx = xx.slice(cx)), Kx = Ox(Kx, rx, rx = cx + 3 * xx.length, 1) >>> 0;
            const Hx = jx().subarray(Kx + cx, Kx + rx);
            cx += zx.encodeInto(xx, Hx).written, Kx = Ox(Kx, rx, cx, 1) >>> 0
          }
          return ux = cx, Kx
        }(xx, Fx.zXgR, Fx.nHEs),
        rx = ux,
        Kx = Fx.Pwk9(Ox, rx, Hx);
      if (Kx[1]) throw fx(Kx[0])
    }

    function cx() {
      Fx.kzSL()
    }

    function Jx() {
      return Fx.nK0y() >>> 0
    }

    function tx() {
      return fx(Fx.uDAZ())
    }

    function Sx() {
      return {
        __proto__: null,
        uZyi: {
          __proto__: null,
          LwmY: function(xx, Hx) {
            return ox(Error(Xx(xx, Hx)))
          },
          N2KP: function() {
            return ox(Fx.memory)
          },
          hluk: function(xx, Hx) {
            throw new Error(Xx(xx, Hx))
          },
          FJUW: function(xx, Hx) {
            console.error(Xx(xx, Hx))
          },
          atOS: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Kx.prototype[Symbol.dispose] = Kx.prototype.free);
    const Dx = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => Fx?.__wbg_replaymodule_free(xx, 1)));

    function ox(xx) {
      Ax === Nx.length && Nx.push(Nx.length + 1);
      const Hx = Ax;
      return Ax = Nx[Hx], Nx[Hx] = xx, Hx
    }
    let ix = null;

    function Xx(xx, Hx) {
      return function(xx, Hx) {
        Px += Hx, Px >= ax && (Tx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Tx.decode(), Px = Hx);
        return Tx.decode(jx().subarray(xx, xx + Hx))
      }(xx >>> 0, Hx)
    }
    let Ix = null;

    function jx() {
      return null !== Ix && 0 !== Ix.byteLength || (Ix = new Uint8Array(Fx.memory.buffer)), Ix
    }
    let Nx = new Array(1024).fill(void 0);
    Nx.push(void 0, null, !0, !1);
    let Ax = Nx.length;

    function fx(xx) {
      const Hx = function(xx) {
        return Nx[xx]
      }(xx);
      return function(xx) {
        xx < 1028 || (Nx[xx] = Ax, Ax = xx)
      }(xx), Hx
    }
    let Tx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Tx.decode();
    const ax = 2146435072;
    let Px = 0;
    const zx = new TextEncoder;
    "encodeInto" in zx || (zx.encodeInto = function(xx, Hx) {
      const Ox = zx.encode(xx);
      return Hx.set(Ox), {
        read: xx.length,
        written: Ox.length
      }
    });
    let Wx, Yx, Fx, ux = 0;

    function dx(xx, Hx) {
      return Yx = xx, Fx = xx.exports, Wx = Hx, ix = null, Ix = null, Fx.cYYZ(), Fx
    }

    function Gx(xx) {
      if (void 0 !== Fx) return Fx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hx = Sx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return dx(new WebAssembly.Instance(xx, Hx), xx)
    }
    async function bx(xx) {
      if (void 0 !== Fx) return Fx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hx = Sx();
      ("string" === typeof xx || "function" === typeof Request && xx instanceof Request || "function" === typeof URL && xx instanceof URL) && (xx = fetch(xx));
      const {
        instance: Ox,
        module: rx
      } = await async function(xx, Hx) {
        if ("function" === typeof Response && xx instanceof Response) {
          if (!xx.ok) throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching '${xx.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(xx, Hx)
          } catch (Ox) {
            if (! function(xx) {
                switch (xx) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(xx.type) || "application/wasm" === xx.headers.get("Content-Type")) throw Ox;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ox)
          }
          const rx = await xx.arrayBuffer();
          return await WebAssembly.instantiate(rx, Hx)
        } {
          const Ox = await WebAssembly.instantiate(xx, Hx);
          return Ox instanceof WebAssembly.Instance ? {
            instance: Ox,
            module: xx
          } : Ox
        }
      }(await xx, Hx);
      return dx(Ox, rx)
    }

    function Mx() {
      Fx = void 0, Yx = void 0, ix = null, Ix = null, Nx = new Array(1024).fill(void 0), Nx.push(void 0, null, !0, !1), Ax = Nx.length
    }
    var Qx = Ox(2677),
      mx = Ox(7941);
    class sx extends Error {
      stage;
      constructor(xx, Hx) {
        super((0, Qx.z)(xx, Hx), {
          cause: Hx
        }), this.name = "BloxdReplayWasmError", this.stage = xx
      }
    }
    let nx = null,
      lx = null,
      ex = Promise.resolve(),
      px = 0,
      Ex = null,
      Rx = null;

    function Ux() {
      if (Rx) return Promise.reject(Rx);
      if (lx) return lx;
      const xx = px,
        Hx = ex,
        Kx = (async () => {
          let Kx;
          await Hx, nx ??= (0, Qx.A)(new Ox.U(Ox(65509)), (0, mx.d)("bloxd_wasm_replay"));
          try {
            Kx = await nx
          } catch (hx) {
            throw nx = null, new sx((0, Qx.D)(hx), hx)
          }
          if (xx !== px) throw new sx("instantiate", new Error("unloaded while loading"));
          try {
            await bx({
              module_or_path: Kx
            })
          } catch (hx) {
            throw Mx(), new sx("instantiate", hx)
          }
          if (xx !== px) throw Mx(), new sx("instantiate", new Error("unloaded while loading"));
          return Ex = tx(), rx
        })();
      return lx = Kx, ex = Kx.catch((() => {})), Kx.catch((() => {
        lx === Kx && (lx = null)
      })), Kx
    }

    function qx() {
      Rx || wx()
    }

    function Lx() {
      return Ex?.buffer.byteLength ?? 0
    }

    function Vx(xx) {
      return Rx || (Rx = new sx("call", xx), wx()), Rx
    }

    function wx() {
      px++, Mx(), lx = null, Ex = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);