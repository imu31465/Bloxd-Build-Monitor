export const id = 89;
export const ids = [89];
export const modules = {
  64147: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_recorder_bg.14cf39c30351382e857f.wasm"
  },
  64144: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdRecorderWasmError: () => lx,
      RECORDER_MODULE_ID: () => Ix,
      loadRecorderModule: () => kx,
      markRecorderTrapped: () => Jx,
      prefetchRecorderModule: () => Mx,
      recorderMemoryBytes: () => mx,
      unloadRecorderModule: () => ex
    });
    var Kx = {};
    Hx.r(Kx), Hx.d(Kx, {
      mEx: () => rx,
      gh: () => qx,
      sx: () => vx,
      default: () => Xx,
      initSync: () => Fx,
      HE: () => Bx,
      bxx: () => ox,
      UEx: () => fx
    });
    class rx {
      __destroy_into_raw() {
        this.__wbg_generation !== Tx && hx("mEx");
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Px.unregister(this), xx
      }
      free() {
        if (this.__wbg_generation !== Tx) return void(this.__wbg_ptr = 0);
        const xx = this.__destroy_into_raw();
        nx.RuZz(xx, 0)
      }
      busy() {
        this.__wbg_generation !== Tx && hx("mEx");
        return 0 !== nx.W8GF(this.__wbg_ptr)
      }
      command(xx, Ex) {
        this.__wbg_generation !== Tx && hx("mEx");
        return 0 !== nx.yWex(this.__wbg_ptr, xx, Ex)
      }
      kEx(xx) {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.IYZy(this.__wbg_ptr, xx) >>> 0
      }
      yEx() {
        this.__wbg_generation !== Tx && hx("mEx"), nx.Kh1A(this.__wbg_ptr)
      }
      lEx() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.B7LD(this.__wbg_ptr) >>> 0
      }
      IEx() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.lw4S(this.__wbg_ptr)
      }
      JEx() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.iG7C(this.__wbg_ptr) >>> 0
      }
      eEx() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.inxN(this.__wbg_ptr) >>> 0
      }
      feed(xx) {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.vAwE(this.__wbg_ptr, xx) >>> 0
      }
      constructor() {
        const xx = nx.yjo9();
        return this.__wbg_ptr = xx, this.__wbg_generation = Tx, Px.register(this, this.__wbg_ptr, this), this
      }
      MEx() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.thIT(this.__wbg_ptr) >>> 0
      }
      tKx() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.Wann(this.__wbg_ptr) >>> 0
      }
      VEx(xx, Ex, Hx) {
        this.__wbg_generation !== Tx && hx("mEx");
        return 0 !== nx.chrc(this.__wbg_ptr, xx, Ex, Hx)
      }
      stage(xx) {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.YNjv(this.__wbg_ptr, xx) >>> 0
      }
      step() {
        this.__wbg_generation !== Tx && hx("mEx");
        return nx.ksQ5(this.__wbg_ptr) >>> 0
      }
    }

    function vx(xx, Ex) {
      const Hx = function(xx, Ex, Hx) {
          if (void 0 === Hx) {
            const Hx = Ax.encode(xx),
              Kx = Ex(Hx.length, 1) >>> 0;
            return Sx().subarray(Kx, Kx + Hx.length).set(Hx), wx = Hx.length, Kx
          }
          let Kx = xx.length,
            rx = Ex(Kx, 1) >>> 0;
          const vx = Sx();
          let Bx = 0;
          for (; Bx < Kx; Bx++) {
            const Ex = xx.charCodeAt(Bx);
            if (Ex > 127) break;
            vx[rx + Bx] = Ex
          }
          if (Bx !== Kx) {
            0 !== Bx && (xx = xx.slice(Bx)), rx = Hx(rx, Kx, Kx = Bx + 3 * xx.length, 1) >>> 0;
            const Ex = Sx().subarray(rx + Bx, rx + Kx);
            Bx += Ax.encodeInto(xx, Ex).written, rx = Hx(rx, Kx, Bx, 1) >>> 0
          }
          return wx = Bx, rx
        }(xx, nx.eR7N, nx.fgIQ),
        Kx = wx,
        rx = nx.WvOW(Hx, Kx, Ex);
      if (rx[1]) throw ux(rx[0])
    }

    function Bx() {
      nx.NvPU()
    }

    function ox() {
      return nx.BG7O() >>> 0
    }

    function fx() {
      return ux(nx.eAIt())
    }

    function cx() {
      return {
        __proto__: null,
        Pllr: {
          __proto__: null,
          vgcd: function(xx, Ex) {
            return Zx(Error(jx(xx, Ex)))
          },
          qeSF: function() {
            return Zx(nx.memory)
          },
          iu5G: function(xx, Ex) {
            throw new Error(jx(xx, Ex))
          },
          rkAP: function(xx, Ex) {
            console.error(jx(xx, Ex))
          },
          QqLV: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (rx.prototype[Symbol.dispose] = rx.prototype.free);
    let Tx = 0;

    function px(xx) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Ex = Tx;
      return new FinalizationRegistry((Hx => {
        Ex === Tx && void 0 !== nx && xx(Hx)
      }))
    }

    function hx(xx) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${xx} was used after its instance was recycled (__wbg_reset)`)
    }
    let Px = px((xx => nx.RuZz(xx, 1)));

    function Zx(xx) {
      Gx === dx.length && dx.push(dx.length + 1);
      const Ex = Gx;
      return Gx = dx[Ex], dx[Ex] = xx, Ex
    }

    function jx(xx, Ex) {
      return function(xx, Ex) {
        tx += Ex, tx >= Rx && (ax = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ax.decode(), tx = Ex);
        return ax.decode(Sx().subarray(xx, xx + Ex))
      }(xx >>> 0, Ex)
    }
    let Yx = null;

    function Sx() {
      return null !== Yx && 0 !== Yx.byteLength || (Yx = new Uint8Array(nx.memory.buffer)), Yx
    }
    let dx = new Array(1024).fill(void 0);
    dx.push(void 0, null, !0, !1);
    let Gx = dx.length;

    function ux(xx) {
      const Ex = function(xx) {
        return dx[xx]
      }(xx);
      return function(xx) {
        xx < 1028 || (dx[xx] = Gx, Gx = xx)
      }(xx), Ex
    }
    let ax = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ax.decode();
    const Rx = 2146435072;
    let tx = 0;
    const Ax = new TextEncoder;
    "encodeInto" in Ax || (Ax.encodeInto = function(xx, Ex) {
      const Hx = Ax.encode(xx);
      return Ex.set(Hx), {
        read: xx.length,
        written: Hx.length
      }
    });
    let bx, Qx, nx, wx = 0;

    function Dx(xx, Ex) {
      return Qx = xx, nx = xx.exports, bx = Ex, Yx = null, nx.nNV7(), nx
    }

    function Fx(xx) {
      if (void 0 !== nx) return nx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ex = cx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Dx(new WebAssembly.Instance(xx, Ex), xx)
    }
    async function Xx(xx) {
      if (void 0 !== nx) return nx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ex = cx();
      ("string" === typeof xx || "function" === typeof Request && xx instanceof Request || "function" === typeof URL && xx instanceof URL) && (xx = fetch(xx));
      const {
        instance: Hx,
        module: Kx
      } = await async function(xx, Ex) {
        if ("function" === typeof Response && xx instanceof Response) {
          if (!xx.ok) throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching '${xx.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(xx, Ex)
          } catch (Hx) {
            if (! function(xx) {
                switch (xx) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(xx.type) || "application/wasm" === xx.headers.get("Content-Type")) throw Hx;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Hx)
          }
          const Kx = await xx.arrayBuffer();
          return await WebAssembly.instantiate(Kx, Ex)
        } {
          const Hx = await WebAssembly.instantiate(xx, Ex);
          return Hx instanceof WebAssembly.Instance ? {
            instance: Hx,
            module: xx
          } : Hx
        }
      }(await xx, Ex);
      return Dx(Hx, Kx)
    }

    function qx() {
      nx = void 0, Qx = void 0, Yx = null, dx = new Array(1024).fill(void 0), dx.push(void 0, null, !0, !1), Gx = dx.length, Tx++, Px = px((xx => nx.RuZz(xx, 1)))
    }
    var gx = Hx(3148),
      Vx = Hx(9044);
    const Ix = 2;
    class lx extends Error {
      stage;
      constructor(xx, Ex) {
        super((0, gx.A)(xx, Ex), {
          cause: Ex
        }), this.name = "BloxdRecorderWasmError", this.stage = xx
      }
    }
    let yx = null;
    const Ux = function(xx) {
      let Ex = null,
        Hx = null,
        Kx = null,
        rx = null;
      const vx = async () => {
        let Hx = null;
        try {
          return Hx = Ex ??= (0, gx.E)(xx.url(), (0, Vx.b)(xx.name, "optional")), await Hx
        } catch (Kx) {
          throw Ex === Hx && (Ex = null), xx.error((0, gx.I)(Kx), Kx)
        }
      };
      return {
        load: () => {
          if (rx) return Promise.reject(rx);
          if (Hx) return Hx;
          const Ex = (async () => {
            const Ex = await vx();
            try {
              await xx.init(Ex)
            } catch (Hx) {
              throw xx.error("instantiate", Hx)
            }
            return xx.bindings
          })();
          Hx = Ex, Kx = Ex;
          const Bx = () => {
            Kx === Ex && (Kx = null)
          };
          return Ex.then(Bx, (() => {
            Bx(), Hx === Ex && (Hx = null)
          })), Ex
        },
        prefetch: async () => {
          rx || Hx || await vx()
        },
        markTrapped: Ex => (rx ??= xx.error("call", Ex), rx),
        unload: () => {
          rx || !xx.reset || Kx || (xx.reset(), Hx = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Hx.U(Hx(64147)),
      init: async xx => {
        await Xx({
          module_or_path: xx
        }), yx = fx()
      },
      bindings: Kx,
      error: (xx, Ex) => new lx(xx, Ex),
      reset: () => {
        qx(), yx = null
      }
    });

    function kx() {
      return Ux.load()
    }

    function Mx() {
      return Ux.prefetch()
    }

    function Jx(xx) {
      return Ux.markTrapped(xx)
    }

    function ex() {
      Ux.unload()
    }

    function mx() {
      return yx?.buffer.byteLength ?? 0
    }
  },
  9044: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(3148);
    const rx = {
      bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
      bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
      bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
      bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
      bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
      bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
      bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
      bloxd_wasm_replay: () => "83f9905c9f19e878599908fe5dc21545ec1bd26e22957df1f80a21e5d3c0a431",
      bloxd_wasm_recorder: () => "d64e5a78f9b2c81b57ada475d3e7c9b7ebbafc9e7031265b7ec0504e1f37ebfe",
      bloxd_wasm_anim: () => "cdc5cd89112831feb345af2ac1036772afda83fef0c2a512a84a7f466bd4942e",
      bloxd_wasm_textures: () => "ca6b12ba1b3f1edeba9623081bad8bf127e934187b14c1df5092e84ff6d7ae60",
      bloxd_wasm_shader_pack: () => "5d13031b094f4cbfdb801b28c69db37565d439a5787b23fb871668197095f040"
    };
    var vx = Hx(6999);

    function Bx(xx, Ex) {
      const Hx = Object.prototype.hasOwnProperty.call(rx, xx) ? rx[xx]() : void 0;
      if (void 0 !== Hx) return {
        sha256: Hx,
        onMismatch: () => {
          (0, vx.k)(xx, Ex)
        },
        onReloaded: () => {
          (0, vx.k)(xx, "reload")
        }
      };
      throw new Kx.i(`${xx} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);