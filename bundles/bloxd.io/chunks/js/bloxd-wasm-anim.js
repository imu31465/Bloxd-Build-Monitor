export const id = 5;
export const ids = [5];
export const modules = {
  44373: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_anim_bg.5511cf2b02d18adf972f.wasm"
  },
  44370: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdAnimWasmError: () => Vx,
      compileAnimationPackInWasm: () => Ux
    });
    var Kx = {};

    function rx(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = dx(xx, nx.zFqh),
        ox = wx,
        fx = dx(Ex, nx.zFqh),
        cx = wx,
        Tx = dx(Hx, nx.zFqh),
        px = wx,
        hx = dx(Kx, nx.zFqh),
        Zx = wx,
        jx = dx(rx, nx.zFqh),
        Yx = wx;
      var Gx = Sx(vx) ? 0 : function(xx, Ex) {
          const Hx = Ex(1 * xx.length, 1) >>> 0;
          return Px().set(xx, Hx / 1), wx = xx.length, Hx
        }(vx, nx.zFqh),
        ax = wx;
      const Rx = nx.Xv7J(Bx, ox, fx, cx, Tx, px, hx, Zx, jx, Yx, Gx, ax);
      if (Rx[3]) throw ux(Rx[2]);
      var tx, Ax, bx = (tx = Rx[0], Ax = Rx[1], tx >>>= 0, Px().subarray(tx / 1, tx / 1 + Ax)).slice();
      return nx.sQuC(Rx[0], 1 * Rx[1], 1), bx
    }

    function vx(xx, Ex) {
      const Hx = Gx(xx, nx.zFqh, nx.Qys6),
        Kx = wx,
        rx = nx.QKoK(Hx, Kx, Ex);
      if (rx[1]) throw ux(rx[0])
    }

    function Bx() {
      nx.ac1B()
    }

    function ox() {
      return {
        __proto__: null,
        ewht: {
          __proto__: null,
          ULBg: function(xx, Ex) {
            return fx(Error(px(xx, Ex)))
          },
          u49D: function(xx, Ex) {
            const Hx = Zx(Ex),
              Kx = "string" === typeof Hx ? Hx : void 0;
            var rx = Sx(Kx) ? 0 : Gx(Kx, nx.zFqh, nx.Qys6),
              vx = wx;
            Tx().setInt32(xx + 4, vx, !0), Tx().setInt32(xx + 0, rx, !0)
          },
          xhOr: function(xx, Ex) {
            throw new Error(px(xx, Ex))
          },
          vt0l: function(xx, Ex) {
            console.error(px(xx, Ex))
          },
          Kbpk: function(xx) {
            ux(xx)
          }
        }
      }
    }

    function fx(xx) {
      Yx === jx.length && jx.push(jx.length + 1);
      const Ex = Yx;
      return Yx = jx[Ex], jx[Ex] = xx, Ex
    }
    Hx.r(Kx), Hx.d(Kx, {
      REx: () => rx,
      sx: () => vx,
      default: () => Xx,
      initSync: () => Fx,
      HE: () => Bx
    });
    let cx = null;

    function Tx() {
      return null !== cx && cx.buffer === nx.memory.buffer || (cx = new DataView(nx.memory.buffer)), cx
    }

    function px(xx, Ex) {
      return function(xx, Ex) {
        tx += Ex, tx >= Rx && (ax = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ax.decode(), tx = Ex);
        return ax.decode(Px().subarray(xx, xx + Ex))
      }(xx >>> 0, Ex)
    }
    let hx = null;

    function Px() {
      return null !== hx && 0 !== hx.byteLength || (hx = new Uint8Array(nx.memory.buffer)), hx
    }

    function Zx(xx) {
      return jx[xx]
    }
    let jx = new Array(1024).fill(void 0);
    jx.push(void 0, null, !0, !1);
    let Yx = jx.length;

    function Sx(xx) {
      return void 0 === xx || null === xx
    }

    function dx(xx, Ex) {
      const Hx = Ex(4 * xx.length, 4) >>> 0,
        Kx = Tx();
      for (let rx = 0; rx < xx.length; rx++) Kx.setUint32(Hx + 4 * rx, fx(xx[rx]), !0);
      return wx = xx.length, Hx
    }

    function Gx(xx, Ex, Hx) {
      if (void 0 === Hx) {
        const Hx = Ax.encode(xx),
          Kx = Ex(Hx.length, 1) >>> 0;
        return Px().subarray(Kx, Kx + Hx.length).set(Hx), wx = Hx.length, Kx
      }
      let Kx = xx.length,
        rx = Ex(Kx, 1) >>> 0;
      const vx = Px();
      let Bx = 0;
      for (; Bx < Kx; Bx++) {
        const Ex = xx.charCodeAt(Bx);
        if (Ex > 127) break;
        vx[rx + Bx] = Ex
      }
      if (Bx !== Kx) {
        0 !== Bx && (xx = xx.slice(Bx)), rx = Hx(rx, Kx, Kx = Bx + 3 * xx.length, 1) >>> 0;
        const Ex = Px().subarray(rx + Bx, rx + Kx);
        Bx += Ax.encodeInto(xx, Ex).written, rx = Hx(rx, Kx, Bx, 1) >>> 0
      }
      return wx = Bx, rx
    }

    function ux(xx) {
      const Ex = Zx(xx);
      return function(xx) {
        xx < 1028 || (jx[xx] = Yx, Yx = xx)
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
      return Qx = xx, nx = xx.exports, bx = Ex, cx = null, hx = null, nx.kt7Q(), nx
    }

    function Fx(xx) {
      if (void 0 !== nx) return nx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ex = ox();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Dx(new WebAssembly.Instance(xx, Ex), xx)
    }
    async function Xx(xx) {
      if (void 0 !== nx) return nx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ex = ox();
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
    var qx = Hx(3148),
      gx = Hx(9044);
    class Vx extends Error {
      stage;
      constructor(xx, Ex) {
        super((0, qx.A)(xx, Ex), {
          cause: Ex
        }), this.name = "BloxdAnimWasmError", this.stage = xx
      }
    }
    let Ix = null,
      lx = null;

    function yx() {
      if (lx) throw lx
    }
    async function Ux(xx, Ex, rx) {
      yx();
      const vx = await (Ix ??= (async () => {
        let xx;
        try {
          xx = await (0, qx.E)(new Hx.U(Hx(44373)), (0, gx.b)("bloxd_wasm_anim", "optional"))
        } catch (Ex) {
          throw new Vx((0, qx.I)(Ex), Ex)
        }
        try {
          await Xx({
            module_or_path: xx
          })
        } catch (Ex) {
          throw new Vx("instantiate", Ex)
        }
        return Kx
      })(), Ix.catch((() => {
        Ix = null
      })), Ix);
      yx();
      try {
        return vx.REx(Object.entries(xx).flat(), [...Ex.mobTypes], [...Ex.vehicleTypes], [...Ex.mobAiStates], [...Ex.playerPoses], "builtIns" in rx ? rx.builtIns : void 0)
      } catch (Bx) {
        const xx = new Vx("call", Bx);
        throw Bx instanceof WebAssembly.RuntimeError && (lx = xx), xx
      }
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