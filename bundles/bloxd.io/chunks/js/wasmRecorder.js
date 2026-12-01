export const id = 78;
export const ids = [78];
export const modules = {
  65499: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_recorder_bg.005af28ab013718b1be9.wasm"
  },
  65493: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdRecorderWasmError: () => sx,
      RECORDER_MODULE_ID: () => mx,
      loadRecorderModule: () => ex,
      markRecorderTrapped: () => Ex,
      prefetchRecorderModule: () => px,
      recorderMemoryBytes: () => Ux,
      unloadRecorderModule: () => Rx
    });
    var rx = {};
    Ox.r(rx), Ox.d(rx, {
      uJx: () => Kx,
      ytx: () => bx,
      qt: () => hx,
      default: () => Gx,
      initSync: () => dx,
      IS: () => cx,
      Icx: () => Jx,
      PJx: () => tx
    });
    class Kx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Dx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        Yx.I6n0(xx, 0)
      }
      busy() {
        return 0 !== Yx.E31l(this.__wbg_ptr)
      }
      command(xx, Hx) {
        return 0 !== Yx.Zsxz(this.__wbg_ptr, xx, Hx)
      }
      zJx(xx) {
        return Yx.NRPU(this.__wbg_ptr, xx) >>> 0
      }
      aJx() {
        Yx.l1y4(this.__wbg_ptr)
      }
      TJx() {
        return Yx.B4wm(this.__wbg_ptr) >>> 0
      }
      fJx() {
        return Yx.BbM7(this.__wbg_ptr)
      }
      YJx() {
        return Yx.Cfua(this.__wbg_ptr) >>> 0
      }
      FJx() {
        return Yx.dgjo(this.__wbg_ptr) >>> 0
      }
      feed(xx) {
        return Yx.zsSs(this.__wbg_ptr, xx) >>> 0
      }
      constructor() {
        const xx = Yx.zZ2T();
        return this.__wbg_ptr = xx, Dx.register(this, this.__wbg_ptr, this), this
      }
      WJx() {
        return Yx.qh8T(this.__wbg_ptr) >>> 0
      }
      vtx() {
        return Yx.kL3l(this.__wbg_ptr) >>> 0
      }
      AJx(xx, Hx, Ox) {
        return 0 !== Yx.Ovmq(this.__wbg_ptr, xx, Hx, Ox)
      }
      stage(xx) {
        return Yx.lYu6(this.__wbg_ptr, xx) >>> 0
      }
      step() {
        return Yx.MLzZ(this.__wbg_ptr) >>> 0
      }
    }

    function hx(xx, Hx) {
      const Ox = function(xx, Hx, Ox) {
          if (void 0 === Ox) {
            const Ox = Px.encode(xx),
              rx = Hx(Ox.length, 1) >>> 0;
            return Ix().subarray(rx, rx + Ox.length).set(Ox), Fx = Ox.length, rx
          }
          let rx = xx.length,
            Kx = Hx(rx, 1) >>> 0;
          const hx = Ix();
          let cx = 0;
          for (; cx < rx; cx++) {
            const Hx = xx.charCodeAt(cx);
            if (Hx > 127) break;
            hx[Kx + cx] = Hx
          }
          if (cx !== rx) {
            0 !== cx && (xx = xx.slice(cx)), Kx = Ox(Kx, rx, rx = cx + 3 * xx.length, 1) >>> 0;
            const Hx = Ix().subarray(Kx + cx, Kx + rx);
            cx += Px.encodeInto(xx, Hx).written, Kx = Ox(Kx, rx, cx, 1) >>> 0
          }
          return Fx = cx, Kx
        }(xx, Yx.ZfOK, Yx.VZ8D),
        rx = Fx,
        Kx = Yx.NpLE(Ox, rx, Hx);
      if (Kx[1]) throw Ax(Kx[0])
    }

    function cx() {
      Yx.poCq()
    }

    function Jx() {
      return Yx.CS8c() >>> 0
    }

    function tx() {
      return Ax(Yx.ZzoN())
    }

    function Sx() {
      return {
        __proto__: null,
        I0yL: {
          __proto__: null,
          f1E4: function(xx, Hx) {
            return ox(Error(ix(xx, Hx)))
          },
          uDzf: function() {
            return ox(Yx.memory)
          },
          g2xY: function(xx, Hx) {
            throw new Error(ix(xx, Hx))
          },
          MnjQ: function(xx, Hx) {
            console.error(ix(xx, Hx))
          },
          NK0R: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Kx.prototype[Symbol.dispose] = Kx.prototype.free);
    const Dx = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => Yx?.__wbg_recordermodule_free(xx, 1)));

    function ox(xx) {
      Nx === jx.length && jx.push(jx.length + 1);
      const Hx = Nx;
      return Nx = jx[Hx], jx[Hx] = xx, Hx
    }

    function ix(xx, Hx) {
      return function(xx, Hx) {
        ax += Hx, ax >= Tx && (fx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), fx.decode(), ax = Hx);
        return fx.decode(Ix().subarray(xx, xx + Hx))
      }(xx >>> 0, Hx)
    }
    let Xx = null;

    function Ix() {
      return null !== Xx && 0 !== Xx.byteLength || (Xx = new Uint8Array(Yx.memory.buffer)), Xx
    }
    let jx = new Array(1024).fill(void 0);
    jx.push(void 0, null, !0, !1);
    let Nx = jx.length;

    function Ax(xx) {
      const Hx = function(xx) {
        return jx[xx]
      }(xx);
      return function(xx) {
        xx < 1028 || (jx[xx] = Nx, Nx = xx)
      }(xx), Hx
    }
    let fx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    fx.decode();
    const Tx = 2146435072;
    let ax = 0;
    const Px = new TextEncoder;
    "encodeInto" in Px || (Px.encodeInto = function(xx, Hx) {
      const Ox = Px.encode(xx);
      return Hx.set(Ox), {
        read: xx.length,
        written: Ox.length
      }
    });
    let zx, Wx, Yx, Fx = 0;

    function ux(xx, Hx) {
      return Wx = xx, Yx = xx.exports, zx = Hx, Xx = null, Yx.b5xD(), Yx
    }

    function dx(xx) {
      if (void 0 !== Yx) return Yx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hx = Sx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return ux(new WebAssembly.Instance(xx, Hx), xx)
    }
    async function Gx(xx) {
      if (void 0 !== Yx) return Yx;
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
      return ux(Ox, rx)
    }

    function bx() {
      Yx = void 0, Wx = void 0, Xx = null, jx = new Array(1024).fill(void 0), jx.push(void 0, null, !0, !1), Nx = jx.length
    }
    var Mx = Ox(2677),
      Qx = Ox(7941);
    const mx = 2;
    class sx extends Error {
      stage;
      constructor(xx, Hx) {
        super((0, Mx.z)(xx, Hx), {
          cause: Hx
        }), this.name = "BloxdRecorderWasmError", this.stage = xx
      }
    }
    let nx = null;
    const lx = function(xx) {
      let Hx = null,
        Ox = null,
        rx = null,
        Kx = null;
      const hx = async () => {
        let Ox = null;
        try {
          return Ox = Hx ??= (0, Mx.A)(xx.url(), (0, Qx.d)(xx.name)), await Ox
        } catch (rx) {
          throw Hx === Ox && (Hx = null), xx.error((0, Mx.D)(rx), rx)
        }
      };
      return {
        load: () => {
          if (Kx) return Promise.reject(Kx);
          if (Ox) return Ox;
          const Hx = (async () => {
            const Hx = await hx();
            try {
              await xx.init(Hx)
            } catch (Ox) {
              throw xx.error("instantiate", Ox)
            }
            return xx.bindings
          })();
          Ox = Hx, rx = Hx;
          const cx = () => {
            rx === Hx && (rx = null)
          };
          return Hx.then(cx, (() => {
            cx(), Ox === Hx && (Ox = null)
          })), Hx
        },
        prefetch: async () => {
          Kx || Ox || await hx()
        },
        markTrapped: Hx => (Kx ??= xx.error("call", Hx), Kx),
        unload: () => {
          Kx || !xx.reset || rx || (xx.reset(), Ox = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Ox.U(Ox(65499)),
      init: async xx => {
        await Gx({
          module_or_path: xx
        }), nx = tx()
      },
      bindings: rx,
      error: (xx, Hx) => new sx(xx, Hx),
      reset: () => {
        bx(), nx = null
      }
    });

    function ex() {
      return lx.load()
    }

    function px() {
      return lx.prefetch()
    }

    function Ex(xx) {
      return lx.markTrapped(xx)
    }

    function Rx() {
      lx.unload()
    }

    function Ux() {
      return nx?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);