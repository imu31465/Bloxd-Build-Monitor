export const id = 90;
export const ids = [90];
export const modules = {
  64154: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_replay_bg.c5d0ccaac044e9a4030e.wasm"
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
  },
  64151: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdReplayWasmError: () => lx,
      loadReplayModule: () => mx,
      markReplayTrapped: () => Wx,
      replayMemoryBytes: () => Ox,
      unloadReplayModule: () => Lx
    });
    var Kx = {};
    Hx.r(Kx), Hx.d(Kx, {
      LEx: () => rx,
      gh: () => gx,
      sx: () => vx,
      default: () => qx,
      initSync: () => Xx,
      HE: () => Bx,
      bxx: () => ox,
      OEx: () => fx
    });
    class rx {
      __destroy_into_raw() {
        this.__wbg_generation !== Tx && hx("LEx");
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Px.unregister(this), xx
      }
      free() {
        if (this.__wbg_generation !== Tx) return void(this.__wbg_ptr = 0);
        const xx = this.__destroy_into_raw();
        wx.SJYZ(xx, 0)
      }
      iEx(xx, Ex, Hx, Kx, rx, vx) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.UbGs(this.__wbg_ptr, xx, Ex, Hx, Kx, rx, vx)
      }
      close() {
        this.__wbg_generation !== Tx && hx("LEx"), wx.ztF3(this.__wbg_ptr)
      }
      crop(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.aTMK(this.__wbg_ptr, xx, Ex)
      }
      CEx(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.SdlN(this.__wbg_ptr, xx, Ex)
      }
      xHx() {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.Zz1d(this.__wbg_ptr) >>> 0
      }
      sEx() {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.F5n9(this.__wbg_ptr) >>> 0
      }
      EHx() {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.pRfc(this.__wbg_ptr) >>> 0
      }
      HHx() {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.UZbl(this.__wbg_ptr) >>> 0
      }
      NEx(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.umkC(this.__wbg_ptr, xx, Ex)
      }
      constructor() {
        const xx = wx.aoYc();
        return this.__wbg_ptr = xx, this.__wbg_generation = Tx, Px.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Tx && hx("LEx"), wx.UNIC(this.__wbg_ptr)
      }
      MEx() {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.SDRy(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Tx && hx("LEx"), wx.WKwd(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Tx && hx("LEx"), wx.ZG6I(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.hbE8(this.__wbg_ptr) >>> 0
      }
      rHx() {
        this.__wbg_generation !== Tx && hx("LEx"), wx.uPLj(this.__wbg_ptr)
      }
      seek(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.WtwE(this.__wbg_ptr, xx, Ex)
      }
      BHx(xx) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.YEiS(this.__wbg_ptr, xx)
      }
      zEx(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx");
        const Hx = function(xx, Ex) {
            const Hx = Ex(8 * xx.length, 8) >>> 0;
            return function() {
              null !== jx && 0 !== jx.byteLength || (jx = new Float64Array(wx.memory.buffer));
              return jx
            }().set(xx, Hx / 8), Dx = xx.length, Hx
          }(Ex, wx.Rzvp),
          Kx = Dx;
        wx.f8yw(this.__wbg_ptr, xx, Hx, Kx)
      }
      WEx(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.ZtkL(this.__wbg_ptr, xx, Ex)
      }
      vHx(xx) {
        this.__wbg_generation !== Tx && hx("LEx"), wx.x9R8(this.__wbg_ptr, xx)
      }
      stage(xx) {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.fHj1(this.__wbg_ptr, xx) >>> 0
      }
      step(xx, Ex) {
        this.__wbg_generation !== Tx && hx("LEx");
        return wx.Xghh(this.__wbg_ptr, xx, Ex) >>> 0
      }
    }

    function vx(xx, Ex) {
      const Hx = function(xx, Ex, Hx) {
          if (void 0 === Hx) {
            const Hx = bx.encode(xx),
              Kx = Ex(Hx.length, 1) >>> 0;
            return dx().subarray(Kx, Kx + Hx.length).set(Hx), Dx = Hx.length, Kx
          }
          let Kx = xx.length,
            rx = Ex(Kx, 1) >>> 0;
          const vx = dx();
          let Bx = 0;
          for (; Bx < Kx; Bx++) {
            const Ex = xx.charCodeAt(Bx);
            if (Ex > 127) break;
            vx[rx + Bx] = Ex
          }
          if (Bx !== Kx) {
            0 !== Bx && (xx = xx.slice(Bx)), rx = Hx(rx, Kx, Kx = Bx + 3 * xx.length, 1) >>> 0;
            const Ex = dx().subarray(rx + Bx, rx + Kx);
            Bx += bx.encodeInto(xx, Ex).written, rx = Hx(rx, Kx, Bx, 1) >>> 0
          }
          return Dx = Bx, rx
        }(xx, wx.Rzvp, wx.qI1t),
        Kx = Dx,
        rx = wx.nO56(Hx, Kx, Ex);
      if (rx[1]) throw ax(rx[0])
    }

    function Bx() {
      wx.CT9R()
    }

    function ox() {
      return wx.jCYk() >>> 0
    }

    function fx() {
      return ax(wx.MK2U())
    }

    function cx() {
      return {
        __proto__: null,
        VKFi: {
          __proto__: null,
          quB6: function(xx, Ex) {
            return Zx(Error(Yx(xx, Ex)))
          },
          bGGt: function() {
            return Zx(wx.memory)
          },
          emM9: function(xx, Ex) {
            throw new Error(Yx(xx, Ex))
          },
          vnfG: function(xx, Ex) {
            console.error(Yx(xx, Ex))
          },
          pkI4: function() {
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
        Ex === Tx && void 0 !== wx && xx(Hx)
      }))
    }

    function hx(xx) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${xx} was used after its instance was recycled (__wbg_reset)`)
    }
    let Px = px((xx => wx.SJYZ(xx, 1)));

    function Zx(xx) {
      ux === Gx.length && Gx.push(Gx.length + 1);
      const Ex = ux;
      return ux = Gx[Ex], Gx[Ex] = xx, Ex
    }
    let jx = null;

    function Yx(xx, Ex) {
      return function(xx, Ex) {
        Ax += Ex, Ax >= tx && (Rx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Rx.decode(), Ax = Ex);
        return Rx.decode(dx().subarray(xx, xx + Ex))
      }(xx >>> 0, Ex)
    }
    let Sx = null;

    function dx() {
      return null !== Sx && 0 !== Sx.byteLength || (Sx = new Uint8Array(wx.memory.buffer)), Sx
    }
    let Gx = new Array(1024).fill(void 0);
    Gx.push(void 0, null, !0, !1);
    let ux = Gx.length;

    function ax(xx) {
      const Ex = function(xx) {
        return Gx[xx]
      }(xx);
      return function(xx) {
        xx < 1028 || (Gx[xx] = ux, ux = xx)
      }(xx), Ex
    }
    let Rx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Rx.decode();
    const tx = 2146435072;
    let Ax = 0;
    const bx = new TextEncoder;
    "encodeInto" in bx || (bx.encodeInto = function(xx, Ex) {
      const Hx = bx.encode(xx);
      return Ex.set(Hx), {
        read: xx.length,
        written: Hx.length
      }
    });
    let Qx, nx, wx, Dx = 0;

    function Fx(xx, Ex) {
      return nx = xx, wx = xx.exports, Qx = Ex, jx = null, Sx = null, wx.luSC(), wx
    }

    function Xx(xx) {
      if (void 0 !== wx) return wx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ex = cx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return Fx(new WebAssembly.Instance(xx, Ex), xx)
    }
    async function qx(xx) {
      if (void 0 !== wx) return wx;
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
      return Fx(Hx, Kx)
    }

    function gx() {
      wx = void 0, nx = void 0, jx = null, Sx = null, Gx = new Array(1024).fill(void 0), Gx.push(void 0, null, !0, !1), ux = Gx.length, Tx++, Px = px((xx => wx.SJYZ(xx, 1)))
    }
    var Vx = Hx(3148),
      Ix = Hx(9044);
    class lx extends Error {
      stage;
      constructor(xx, Ex) {
        super((0, Vx.A)(xx, Ex), {
          cause: Ex
        }), this.name = "BloxdReplayWasmError", this.stage = xx
      }
    }
    let yx = null,
      Ux = null,
      kx = Promise.resolve(),
      Mx = 0,
      Jx = null,
      ex = null;

    function mx() {
      if (ex) return Promise.reject(ex);
      if (Ux) return Ux;
      const xx = Mx,
        Ex = kx,
        rx = (async () => {
          let rx;
          await Ex, yx ??= (0, Vx.E)(new Hx.U(Hx(64154)), (0, Ix.b)("bloxd_wasm_replay", "optional"));
          try {
            rx = await yx
          } catch (vx) {
            throw yx = null, new lx((0, Vx.I)(vx), vx)
          }
          if (xx !== Mx) throw new lx("instantiate", new Error("unloaded while loading"));
          try {
            await qx({
              module_or_path: rx
            })
          } catch (vx) {
            throw gx(), new lx("instantiate", vx)
          }
          if (xx !== Mx) throw gx(), new lx("instantiate", new Error("unloaded while loading"));
          return Jx = fx(), Kx
        })();
      return Ux = rx, kx = rx.catch((() => {})), rx.catch((() => {
        Ux === rx && (Ux = null)
      })), rx
    }

    function Lx() {
      ex || ix()
    }

    function Ox() {
      return Jx?.buffer.byteLength ?? 0
    }

    function Wx(xx) {
      return ex || (ex = new lx("call", xx), ix()), ex
    }

    function ix() {
      Mx++, gx(), Ux = null, Jx = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);