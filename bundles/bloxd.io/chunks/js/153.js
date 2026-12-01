export const id = 153;
export const ids = [153];
export const modules = {
  7933: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      loadPageShaderPackCompiler: () => XH
    });
    var rx = {};
    Ox.r(rx), Ox.d(rx, {
      ncx: () => Kx,
      HOx: () => hx,
      default: () => Vx,
      ltx: () => cx,
      etx: () => Jx,
      initSync: () => Lx,
      IS: () => tx,
      ZKx: () => Sx,
      Etx: () => Dx,
      Rtx: () => ox,
      uL: () => ix,
      Utx: () => Xx,
      tL: () => Ix,
      qtx: () => jx
    });
    class Kx {
      static __wrap(xx) {
        const Hx = Object.create(Kx.prototype);
        return Hx.__wbg_ptr = xx, Ax.register(Hx, Hx.__wbg_ptr, Hx), Hx
      }
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ax.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        Rx.j1RN(xx, 0)
      }
      get Ltx() {
        let xx, Hx;
        try {
          const Ox = Rx.XYSJ(this.__wbg_ptr);
          return xx = Ox[0], Hx = Ox[1], Wx(Ox[0], Ox[1])
        } finally {
          Rx.VO3f(xx, Hx, 1)
        }
      }
      get features() {
        const xx = Rx.gwsM(this.__wbg_ptr);
        var Hx = Tx(xx[0], xx[1]);
        return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
      }
      get hooks() {
        const xx = Rx.p8r8(this.__wbg_ptr);
        var Hx = ax(xx[0], xx[1]).slice();
        return Rx.VO3f(xx[0], 1 * xx[1], 1), Hx
      }
      mapValidationMessage(xx, Hx, Ox, rx, Kx) {
        let hx, cx;
        try {
          const Sx = Rx.GcnZ(this.__wbg_ptr, xx, Hx, Ox, fx(rx), fx(Kx));
          var Jx = Sx[0],
            tx = Sx[1];
          if (Sx[3]) throw Jx = 0, tx = 0, mx(Sx[2]);
          return hx = Jx, cx = tx, Wx(Jx, tx)
        } finally {
          Rx.VO3f(hx, cx, 1)
        }
      }
      get moduleCodes() {
        const xx = Rx.R2Pz(this.__wbg_ptr);
        var Hx = Tx(xx[0], xx[1]);
        return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
      }
      get Vtx() {
        let xx, Hx;
        try {
          const Ox = Rx.Zkyt(this.__wbg_ptr);
          return xx = Ox[0], Hx = Ox[1], Wx(Ox[0], Ox[1])
        } finally {
          Rx.VO3f(xx, Hx, 1)
        }
      }
      get reads() {
        const xx = Rx.MSAQ(this.__wbg_ptr);
        var Hx = Tx(xx[0], xx[1]);
        return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
      }
      get validationModuleCodes() {
        const xx = Rx.alCT(this.__wbg_ptr);
        var Hx = Tx(xx[0], xx[1]);
        return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
      }
      get validationModuleKeys() {
        const xx = Rx.dJbO(this.__wbg_ptr);
        var Hx = ax(xx[0], xx[1]).slice();
        return Rx.VO3f(xx[0], 1 * xx[1], 1), Hx
      }
      get variantFlags() {
        const xx = Rx.v8ua(this.__wbg_ptr);
        var Hx = ax(xx[0], xx[1]).slice();
        return Rx.VO3f(xx[0], 1 * xx[1], 1), Hx
      }
    }

    function hx(xx, Hx, Ox, rx, hx, cx, Jx) {
      const tx = Qx(xx, Rx.Obi2),
        Sx = Ux,
        Dx = Qx(Hx, Rx.Obi2),
        ox = Ux,
        ix = Qx(Ox, Rx.Obi2),
        Xx = Ux,
        Ix = Mx(rx, Rx.Obi2),
        jx = Ux,
        Nx = Qx(hx, Rx.Obi2),
        Ax = Ux,
        fx = Qx(cx, Rx.Obi2),
        Tx = Ux,
        ax = Qx(Jx, Rx.Obi2),
        Px = Ux,
        zx = Rx.y2Iw(tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px);
      if (zx[2]) throw mx(zx[1]);
      return Kx.__wrap(zx[0])
    }

    function cx() {
      const xx = Rx.QrVm();
      var Hx = Tx(xx[0], xx[1]);
      return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
    }

    function Jx() {
      const xx = Rx.VQzb();
      var Hx = Tx(xx[0], xx[1]);
      return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
    }

    function tx() {
      Rx.fAUy()
    }

    function Sx(xx, Hx, Ox, rx, Kx) {
      let hx, cx;
      try {
        const Sx = Qx(xx, Rx.Obi2),
          Dx = Ux,
          ox = Mx(Hx, Rx.Obi2),
          ix = Ux,
          Xx = Qx(Ox, Rx.Obi2),
          Ix = Ux,
          jx = Mx(rx, Rx.Obi2),
          Nx = Ux,
          Ax = function(xx, Hx) {
            const Ox = Hx(1 * xx.length, 1) >>> 0;
            return ux().set(xx, Ox / 1), Ux = xx.length, Ox
          }(Kx, Rx.Obi2),
          fx = Ux,
          Tx = Rx.Ltau(Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx);
        var Jx = Tx[0],
          tx = Tx[1];
        if (Tx[3]) throw Jx = 0, tx = 0, mx(Tx[2]);
        return hx = Jx, cx = tx, Wx(Jx, tx)
      } finally {
        Rx.VO3f(hx, cx, 1)
      }
    }

    function Dx() {
      let xx, Hx;
      try {
        const Ox = Rx.lqht();
        return xx = Ox[0], Hx = Ox[1], Wx(Ox[0], Ox[1])
      } finally {
        Rx.VO3f(xx, Hx, 1)
      }
    }

    function ox(xx) {
      let Hx, Ox;
      try {
        const hx = Rx.IER2(xx);
        var rx = hx[0],
          Kx = hx[1];
        if (hx[3]) throw rx = 0, Kx = 0, mx(hx[2]);
        return Hx = rx, Ox = Kx, Wx(rx, Kx)
      } finally {
        Rx.VO3f(Hx, Ox, 1)
      }
    }

    function ix() {
      return Rx.hFOf() >>> 0
    }

    function Xx() {
      let xx, Hx;
      try {
        const Ox = Rx.DwBa();
        return xx = Ox[0], Hx = Ox[1], Wx(Ox[0], Ox[1])
      } finally {
        Rx.VO3f(xx, Hx, 1)
      }
    }

    function Ix(xx, Hx) {
      let Ox, rx;
      try {
        const cx = Qx(xx, Rx.Obi2),
          Jx = Ux,
          tx = Mx(Hx, Rx.Obi2),
          Sx = Ux,
          Dx = Rx.rn3A(cx, Jx, tx, Sx);
        var Kx = Dx[0],
          hx = Dx[1];
        if (Dx[3]) throw Kx = 0, hx = 0, mx(Dx[2]);
        return Ox = Kx, rx = hx, Wx(Kx, hx)
      } finally {
        Rx.VO3f(Ox, rx, 1)
      }
    }

    function jx(xx) {
      let Hx, Ox;
      try {
        const hx = Rx.lYQQ(fx(xx));
        var rx = hx[0],
          Kx = hx[1];
        if (hx[3]) throw rx = 0, Kx = 0, mx(hx[2]);
        return Hx = rx, Ox = Kx, Wx(rx, Kx)
      } finally {
        Rx.VO3f(Hx, Ox, 1)
      }
    }

    function Nx() {
      return {
        __proto__: null,
        OmCI: {
          __proto__: null,
          blQO: function(xx, Hx) {
            return fx(Error(Wx(xx, Hx)))
          },
          uTFq: function(xx) {
            return null === dx(xx)
          },
          RKmP: function(xx) {
            return "string" === typeof dx(xx)
          },
          CQ07: function(xx, Hx) {
            const Ox = dx(Hx),
              rx = "string" === typeof Ox ? Ox : void 0;
            var Kx, hx = void 0 === (Kx = rx) || null === Kx ? 0 : function(xx, Hx, Ox) {
                if (void 0 === Ox) {
                  const Ox = ex.encode(xx),
                    rx = Hx(Ox.length, 1) >>> 0;
                  return ux().subarray(rx, rx + Ox.length).set(Ox), Ux = Ox.length, rx
                }
                let rx = xx.length,
                  Kx = Hx(rx, 1) >>> 0;
                const hx = ux();
                let cx = 0;
                for (; cx < rx; cx++) {
                  const Hx = xx.charCodeAt(cx);
                  if (Hx > 127) break;
                  hx[Kx + cx] = Hx
                }
                if (cx !== rx) {
                  0 !== cx && (xx = xx.slice(cx)), Kx = Ox(Kx, rx, rx = cx + 3 * xx.length, 1) >>> 0;
                  const Hx = ux().subarray(Kx + cx, Kx + rx);
                  cx += ex.encodeInto(xx, Hx).written, Kx = Ox(Kx, rx, cx, 1) >>> 0
                }
                return Ux = cx, Kx
              }(rx, Rx.Obi2, Rx.ZZvO),
              cx = Ux;
            zx().setInt32(xx + 4, cx, !0), zx().setInt32(xx + 0, hx, !0)
          },
          PueX: function(xx, Hx) {
            throw new Error(Wx(xx, Hx))
          },
          RTet: function(xx, Hx) {
            return dx(xx).charCodeAt(Hx >>> 0)
          },
          T98e: function(xx, Hx) {
            console.error(Wx(xx, Hx))
          },
          NfDA: function(xx) {
            return dx(xx).length
          },
          aiN5: function(xx, Hx) {
            return fx(Wx(xx, Hx))
          },
          TS0L: function(xx) {
            mx(xx)
          }
        }
      }
    }
    Symbol.dispose && (Kx.prototype[Symbol.dispose] = Kx.prototype.free);
    const Ax = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => Rx.j1RN(xx, 1)));

    function fx(xx) {
      bx === Gx.length && Gx.push(Gx.length + 1);
      const Hx = bx;
      return bx = Gx[Hx], Gx[Hx] = xx, Hx
    }

    function Tx(xx, Hx) {
      xx >>>= 0;
      const Ox = zx(),
        rx = [];
      for (let Kx = xx; Kx < xx + 4 * Hx; Kx += 4) rx.push(mx(Ox.getUint32(Kx, !0)));
      return rx
    }

    function ax(xx, Hx) {
      return xx >>>= 0, ux().subarray(xx / 1, xx / 1 + Hx)
    }
    let Px = null;

    function zx() {
      return null !== Px && Px.buffer === Rx.memory.buffer || (Px = new DataView(Rx.memory.buffer)), Px
    }

    function Wx(xx, Hx) {
      return function(xx, Hx) {
        lx += Hx, lx >= nx && (sx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), sx.decode(), lx = Hx);
        return sx.decode(ux().subarray(xx, xx + Hx))
      }(xx >>> 0, Hx)
    }
    let Yx = null;
    let Fx = null;

    function ux() {
      return null !== Fx && 0 !== Fx.byteLength || (Fx = new Uint8Array(Rx.memory.buffer)), Fx
    }

    function dx(xx) {
      return Gx[xx]
    }
    let Gx = new Array(1024).fill(void 0);
    Gx.push(void 0, null, !0, !1);
    let bx = Gx.length;

    function Mx(xx, Hx) {
      const Ox = Hx(4 * xx.length, 4) >>> 0;
      return (null !== Yx && 0 !== Yx.byteLength || (Yx = new Uint32Array(Rx.memory.buffer)), Yx).set(xx, Ox / 4), Ux = xx.length, Ox
    }

    function Qx(xx, Hx) {
      const Ox = Hx(4 * xx.length, 4) >>> 0,
        rx = zx();
      for (let Kx = 0; Kx < xx.length; Kx++) rx.setUint32(Ox + 4 * Kx, fx(xx[Kx]), !0);
      return Ux = xx.length, Ox
    }

    function mx(xx) {
      const Hx = dx(xx);
      return function(xx) {
        xx < 1028 || (Gx[xx] = bx, bx = xx)
      }(xx), Hx
    }
    let sx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    sx.decode();
    const nx = 2146435072;
    let lx = 0;
    const ex = new TextEncoder;
    "encodeInto" in ex || (ex.encodeInto = function(xx, Hx) {
      const Ox = ex.encode(xx);
      return Hx.set(Ox), {
        read: xx.length,
        written: Ox.length
      }
    });
    let px, Ex, Rx, Ux = 0;

    function qx(xx, Hx) {
      return Ex = xx, Rx = xx.exports, px = Hx, Px = null, Yx = null, Fx = null, Rx.TX17(), Rx
    }

    function Lx(xx) {
      if (void 0 !== Rx) return Rx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hx = Nx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return qx(new WebAssembly.Instance(xx, Hx), xx)
    }
    async function Vx(xx) {
      if (void 0 !== Rx) return Rx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hx = Nx();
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
      return qx(Ox, rx)
    }
    var wx = Ox(2677),
      Bx = Ox(7941);
    class Zx extends Error {
      stage;
      constructor(xx, Hx) {
        super((0, wx.z)(xx, Hx), {
          cause: Hx
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = xx
      }
    }
    let gx = null,
      Cx = null;

    function kx() {
      return gx ? Promise.resolve(gx) : (Cx || (Cx = async function() {
        let xx;
        try {
          xx = await (0, wx.A)(new Ox.U(Ox(7944)), (0, Bx.d)("bloxd_wasm_shader_pack"))
        } catch (Hx) {
          throw new Zx((0, wx.D)(Hx), Hx)
        }
        try {
          await Vx({
            module_or_path: xx
          })
        } catch (Hx) {
          throw new Zx("instantiate", Hx)
        }
        return gx = rx, gx
      }(), Cx.then(void 0, (() => {
        Cx = null
      }))), Cx)
    }
    var yx = Ox(7961);

    function vx(xx) {
      let [Hx, Ox, rx, Kx] = xx;
      const hx = {
        file: Hx,
        line: Ox,
        message: rx
      };
      return Kx && (hx.variants = Kx.map(yx.j)), hx
    }

    function xH(xx) {
      return JSON.parse(xx).map(vx)
    }

    function HH(xx, Hx) {
      if (!Number.isInteger(xx) || xx < 0 || xx > 4294967295) throw new Error(`${Hx} ${xx} is not a whole number from 0 to 4294967295`);
      return xx
    }

    function OH(xx) {
      return [xx.named.map((xx => xx.name)), Uint32Array.from(xx.named, (xx => HH(xx.id, "Texture ID")))]
    }
    const rH = new WeakMap;
    const KH = new WeakMap,
      hH = new WeakSet;

    function cH(xx, Hx) {
      if (hH.has(xx)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Hx()
      } catch (Ox) {
        throw Ox instanceof WebAssembly.RuntimeError && hH.add(xx), Ox
      }
    }

    function JH(xx) {
      let Hx = KH.get(xx);
      if (!Hx) {
        let Ox, rx;
        Hx = {
          HOx: (Hx, Ox) => cH(xx, (() => function(xx, Hx, Ox) {
            const rx = xx.HOx(Hx.map((xx => xx.path)), Hx.map((xx => xx.source)), ...OH(Ox), Ox.aliases.map((xx => xx.name)), Ox.aliases.map((xx => xx.texture)), Ox.aliases.map((xx => xx.kind)));
            let Kx = !1;
            try {
              const xx = rx.validationModuleCodes,
                Hx = Array.from(rx.validationModuleKeys, ((Hx, Ox) => ({
                  key: (0, yx.j)(Hx),
                  code: xx[Ox]
                }))),
                Ox = {
                  errors: xH(rx.Ltx),
                  offInStrict: xH(rx.Vtx),
                  variants: (0, yx.f)(rx),
                  validationModules: Hx,
                  features: rx.features
                };
              return Hx.forEach(((xx, Hx) => {
                rH.set(xx, {
                  pack: rx,
                  index: Hx
                })
              })), Kx = Hx.length > 0, Ox
            } finally {
              Kx || rx.free()
            }
          }(xx, Hx, Ox))),
          mapValidationMessage: (Hx, Ox) => {
            const rx = rH.get(Hx);
            if (!rx) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return vx(JSON.parse(cH(xx, (() => rx.pack.mapValidationMessage(rx.index, Ox.lineNum, Ox.linePos, Ox.message, Ox.type)))))
          },
          ZKx: Hx => cH(xx, (() => function(xx, Hx) {
            const Ox = new Int32Array(Hx.length),
              rx = [];
            return Hx.forEach(((xx, Hx) => {
              Ox[Hx] = xx.variants ? xx.variants.length : -1;
              for (const Ox of xx.variants ?? []) rx.push((0, yx.h)(Ox))
            })), xH(xx.ZKx(Hx.map((xx => xx.file)), Uint32Array.from(Hx, (xx => HH(xx.line, "Diagnostic line"))), Hx.map((xx => xx.message)), Ox, Uint8Array.from(rx)))
          }(xx, Hx))),
          tL: Hx => cH(xx, (() => xx.tL(...OH(Hx)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Ox ??= cH(xx, (() => xx.Utx())), Ox
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return rx ??= cH(xx, (() => {
              const Hx = xx.etx();
              return xx.ltx().map(((xx, Ox) => ({
                path: xx,
                source: Hx[Ox]
              })))
            })), rx
          },
          qtx: Hx => cH(xx, (() => xx.qtx(Hx))),
          resolveHeader: Hx => cH(xx, (() => xx.Rtx((0, yx.h)(Hx)))),
          Etx: () => cH(xx, (() => xx.Etx()))
        }, KH.set(xx, Hx)
      }
      return Hx
    }
    var tH = Ox(4737),
      SH = Ox(369),
      DH = Ox(7953);
    const oH = "bloxdShaderPackWasmFailureReported";
    let iH = null;

    function XH() {
      return iH ??= async function() {
        if ("undefined" === typeof WebAssembly) return IH("unsupported", "This browser has no WebAssembly"), null;
        const xx = (0, DH.loadShaderPackTextures)().then((() => !0), (xx => (console.error("Could not load the shader pack textures, so shader packs can't run", xx), !1)));
        try {
          await (0, SH.o)();
          const Hx = await async function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kx;
            return JH(await xx())
          }();
          return await xx ? Hx : null
        } catch (Hx) {
          const xx = Hx instanceof Error ? Hx.message : String(Hx);
          return IH(tH.d[Hx instanceof Zx ? Hx.stage : "instantiate"], xx), null
        }
      }(), iH
    }

    function IH(xx, Hx) {
      (0, tH.j)(oH, `Shader pack wasm ${xx}, so shader packs can't run: ${Hx}`, Hx, `shader_pack_${xx}`)
    }
  },
  7944: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_shader_pack_bg.be839082fc27a4117489.wasm"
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
  7961: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ax,
      f: () => Px,
      h: () => fx,
      j: () => Ax
    });
    var rx = Ox(7967);
    const Kx = 6,
      hx = 3,
      cx = 1,
      Jx = 2,
      tx = 4,
      Sx = 8,
      Dx = 16,
      ox = 32,
      ix = 64,
      Xx = 128,
      Ix = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function jx(xx) {
      if (!xx) return 0;
      const Hx = Ix.indexOf(xx);
      if (Hx <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return Hx
    }

    function Nx(xx) {
      if (0 === xx) return null;
      const Hx = Ix[xx];
      if (void 0 === Hx) throw new Error(`${xx} is not a shader pack hook function id`);
      return Hx
    }

    function Ax(xx) {
      const Hx = rx.c.length;
      return {
        strict: xx >= Hx,
        program: rx.c[xx % Hx]
      }
    }

    function fx(xx) {
      return Number(xx.strict) * rx.c.length + rx.c.indexOf(xx.program)
    }

    function Tx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function ax(xx) {
      const Hx = {
        variantFlags: new Uint8Array(Kx),
        hooks: new Uint8Array(Kx * hx),
        moduleCodes: Array(Kx).fill(""),
        reads: Array(2 * Kx).fill("")
      };
      for (const Ox of xx) {
        const xx = fx(Ox.key),
          rx = (xx, Hx) => null === Ox.hooks.surface || Ox.reads.fragment.includes(xx) ? 0 : Hx;
        Hx.variantFlags[xx] = (Ox.sceneDepth ? cx : 0) | (Ox.movesVertices ? Jx : 0) | (Ox.sunShadow ? tx : 0) | (Ox.airShadow ? Sx : 0) | (Ox.discards ? Dx : 0) | rx("localPosition", ox) | rx("enchantSpeed", ix) | rx("enchantTier", Xx), Hx.hooks[xx * hx] = jx(Ox.hooks.vertex), Hx.hooks[xx * hx + 1] = jx(Ox.hooks.surface), Hx.hooks[xx * hx + 2] = jx(Ox.hooks.light), Hx.moduleCodes[xx] = Ox.moduleCode, Hx.reads[2 * xx] = Ox.reads.vertex.join(" "), Hx.reads[2 * xx + 1] = Ox.reads.fragment.join(" ")
      }
      return Hx
    }

    function Px(xx) {
      const {
        hooks: Hx,
        moduleCodes: Ox,
        reads: rx
      } = xx;
      return Array.from(xx.variantFlags, ((xx, Kx) => {
        const ox = Kx * hx;
        return {
          key: Ax(Kx),
          hooks: {
            vertex: Nx(Hx[ox]),
            surface: Nx(Hx[ox + 1]),
            light: Nx(Hx[ox + 2])
          },
          moduleCode: Ox[Kx],
          sceneDepth: 0 !== (xx & cx),
          sunShadow: 0 !== (xx & tx),
          airShadow: 0 !== (xx & Sx),
          movesVertices: 0 !== (xx & Jx),
          discards: 0 !== (xx & Dx),
          reads: {
            vertex: Tx(rx[2 * Kx]),
            fragment: Tx(rx[2 * Kx + 1])
          }
        }
      }))
    }
  },
  7967: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => cx,
      i: () => Jx,
      l: () => Kx,
      o: () => hx
    });
    const rx = ["terrain", "liquid", "model"];

    function Kx() {
      const xx = [];
      for (const Hx of [!1, !0])
        for (const Ox of rx) xx.push({
          strict: Hx,
          program: Ox
        });
      return xx
    }

    function hx(xx) {
      return `${xx.strict?"strict":"allow"}.${xx.program}`
    }

    function cx(xx) {
      return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
    }

    function Jx(xx, Hx) {
      return "off" !== Hx && (null === xx || xx.some((xx => xx.key.strict === ("strict" === Hx) && !cx(xx))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);