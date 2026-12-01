export const id = 5;
export const ids = [5];
export const modules = {
  44495: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_anim_bg.c0c04b7d13a991d5cff5.wasm"
  },
  44488: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdAnimWasmError: () => nx,
      compileAnimationPackInWasm: () => Ex
    });
    var rx = {};

    function Kx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = fx(xx, dx.xdwD),
        Jx = Gx,
        tx = fx(Hx, dx.xdwD),
        Sx = Gx,
        Dx = fx(Ox, dx.xdwD),
        ox = Gx,
        ix = fx(rx, dx.xdwD),
        Ix = Gx,
        jx = fx(Kx, dx.xdwD),
        Nx = Gx;
      var Tx = Ax(hx) ? 0 : function(xx, Hx) {
          const Ox = Hx(1 * xx.length, 1) >>> 0;
          return Xx().set(xx, Ox / 1), Gx = xx.length, Ox
        }(hx, dx.xdwD),
        Px = Gx;
      const zx = dx.onwf(cx, Jx, tx, Sx, Dx, ox, ix, Ix, jx, Nx, Tx, Px);
      if (zx[3]) throw ax(zx[2]);
      var Wx, Yx, Fx = (Wx = zx[0], Yx = zx[1], Wx >>>= 0, Xx().subarray(Wx / 1, Wx / 1 + Yx)).slice();
      return dx.B0tk(zx[0], 1 * zx[1], 1), Fx
    }

    function hx(xx, Hx) {
      const Ox = Tx(xx, dx.xdwD, dx.v1a2),
        rx = Gx,
        Kx = dx.X6qG(Ox, rx, Hx);
      if (Kx[1]) throw ax(Kx[0])
    }

    function cx() {
      dx.wnBf()
    }

    function Jx() {
      return {
        __proto__: null,
        BZXN: {
          __proto__: null,
          HcWB: function(xx, Hx) {
            return tx(Error(ox(xx, Hx)))
          },
          aDIN: function(xx, Hx) {
            const Ox = Ix(Hx),
              rx = "string" === typeof Ox ? Ox : void 0;
            var Kx = Ax(rx) ? 0 : Tx(rx, dx.xdwD, dx.v1a2),
              hx = Gx;
            Dx().setInt32(xx + 4, hx, !0), Dx().setInt32(xx + 0, Kx, !0)
          },
          Rlfk: function(xx, Hx) {
            throw new Error(ox(xx, Hx))
          },
          Clqn: function(xx, Hx) {
            console.error(ox(xx, Hx))
          },
          LHA9: function(xx) {
            ax(xx)
          }
        }
      }
    }

    function tx(xx) {
      Nx === jx.length && jx.push(jx.length + 1);
      const Hx = Nx;
      return Nx = jx[Hx], jx[Hx] = xx, Hx
    }
    Ox.r(rx), Ox.d(rx, {
      IJx: () => Kx,
      qt: () => hx,
      default: () => Qx,
      initSync: () => Mx,
      IS: () => cx
    });
    let Sx = null;

    function Dx() {
      return null !== Sx && Sx.buffer === dx.memory.buffer || (Sx = new DataView(dx.memory.buffer)), Sx
    }

    function ox(xx, Hx) {
      return function(xx, Hx) {
        Wx += Hx, Wx >= zx && (Px = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Px.decode(), Wx = Hx);
        return Px.decode(Xx().subarray(xx, xx + Hx))
      }(xx >>> 0, Hx)
    }
    let ix = null;

    function Xx() {
      return null !== ix && 0 !== ix.byteLength || (ix = new Uint8Array(dx.memory.buffer)), ix
    }

    function Ix(xx) {
      return jx[xx]
    }
    let jx = new Array(1024).fill(void 0);
    jx.push(void 0, null, !0, !1);
    let Nx = jx.length;

    function Ax(xx) {
      return void 0 === xx || null === xx
    }

    function fx(xx, Hx) {
      const Ox = Hx(4 * xx.length, 4) >>> 0,
        rx = Dx();
      for (let Kx = 0; Kx < xx.length; Kx++) rx.setUint32(Ox + 4 * Kx, tx(xx[Kx]), !0);
      return Gx = xx.length, Ox
    }

    function Tx(xx, Hx, Ox) {
      if (void 0 === Ox) {
        const Ox = Yx.encode(xx),
          rx = Hx(Ox.length, 1) >>> 0;
        return Xx().subarray(rx, rx + Ox.length).set(Ox), Gx = Ox.length, rx
      }
      let rx = xx.length,
        Kx = Hx(rx, 1) >>> 0;
      const hx = Xx();
      let cx = 0;
      for (; cx < rx; cx++) {
        const Hx = xx.charCodeAt(cx);
        if (Hx > 127) break;
        hx[Kx + cx] = Hx
      }
      if (cx !== rx) {
        0 !== cx && (xx = xx.slice(cx)), Kx = Ox(Kx, rx, rx = cx + 3 * xx.length, 1) >>> 0;
        const Hx = Xx().subarray(Kx + cx, Kx + rx);
        cx += Yx.encodeInto(xx, Hx).written, Kx = Ox(Kx, rx, cx, 1) >>> 0
      }
      return Gx = cx, Kx
    }

    function ax(xx) {
      const Hx = Ix(xx);
      return function(xx) {
        xx < 1028 || (jx[xx] = Nx, Nx = xx)
      }(xx), Hx
    }
    let Px = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Px.decode();
    const zx = 2146435072;
    let Wx = 0;
    const Yx = new TextEncoder;
    "encodeInto" in Yx || (Yx.encodeInto = function(xx, Hx) {
      const Ox = Yx.encode(xx);
      return Hx.set(Ox), {
        read: xx.length,
        written: Ox.length
      }
    });
    let Fx, ux, dx, Gx = 0;

    function bx(xx, Hx) {
      return ux = xx, dx = xx.exports, Fx = Hx, Sx = null, ix = null, dx.yZzq(), dx
    }

    function Mx(xx) {
      if (void 0 !== dx) return dx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hx = Jx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return bx(new WebAssembly.Instance(xx, Hx), xx)
    }
    async function Qx(xx) {
      if (void 0 !== dx) return dx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hx = Jx();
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
      return bx(Ox, rx)
    }
    var mx = Ox(2677),
      sx = Ox(7941);
    class nx extends Error {
      stage;
      constructor(xx, Hx) {
        super((0, mx.z)(xx, Hx), {
          cause: Hx
        }), this.name = "BloxdAnimWasmError", this.stage = xx
      }
    }
    let lx = null,
      ex = null;

    function px() {
      if (ex) throw ex
    }
    async function Ex(xx, Hx, Kx) {
      px();
      const hx = await (lx ??= (async () => {
        let xx;
        try {
          xx = await (0, mx.A)(new Ox.U(Ox(44495)), (0, sx.d)("bloxd_wasm_anim"))
        } catch (Hx) {
          throw new nx((0, mx.D)(Hx), Hx)
        }
        try {
          await Qx({
            module_or_path: xx
          })
        } catch (Hx) {
          throw new nx("instantiate", Hx)
        }
        return rx
      })(), lx.catch((() => {
        lx = null
      })), lx);
      px();
      try {
        return hx.IJx(Object.entries(xx).flat(), [...Hx.mobTypes], [...Hx.vehicleTypes], [...Hx.mobAiStates], [...Hx.playerPoses], "builtIns" in Kx ? Kx.builtIns : void 0)
      } catch (cx) {
        const xx = new nx("call", cx);
        throw cx instanceof WebAssembly.RuntimeError && (ex = xx), xx
      }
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