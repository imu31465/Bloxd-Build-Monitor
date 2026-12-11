export const id = 175;
export const ids = [175];
export const modules = {
  9037: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      loadPageShaderPackCompiler: () => ZE
    });
    var Kx = {};
    Hx.r(Kx), Hx.d(Kx, {
      pN: () => rx,
      Zk: () => vx,
      default: () => Lx,
      hN: () => Bx,
      lN: () => ox,
      initSync: () => mx,
      HE: () => fx,
      Yk: () => cx,
      yN: () => Tx,
      JN: () => px,
      Aq: () => hx,
      mN: () => Px,
      Rk: () => Zx,
      iN: () => jx
    });
    class rx {
      static __wrap(xx) {
        const Ex = Object.create(rx.prototype);
        return Ex.__wbg_ptr = xx, Sx.register(Ex, Ex.__wbg_ptr, Ex), Ex
      }
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Sx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        Mx.tfMG(xx, 0)
      }
      get zN() {
        let xx, Ex;
        try {
          const Hx = Mx.ruXV(this.__wbg_ptr);
          return xx = Hx[0], Ex = Hx[1], tx(Hx[0], Hx[1])
        } finally {
          Mx.a1gn(xx, Ex, 1)
        }
      }
      get features() {
        const xx = Mx.bMkl(this.__wbg_ptr);
        var Ex = Gx(xx[0], xx[1]);
        return Mx.a1gn(xx[0], 4 * xx[1], 4), Ex
      }
      get hooks() {
        const xx = Mx.MrFv(this.__wbg_ptr);
        var Ex = ux(xx[0], xx[1]).slice();
        return Mx.a1gn(xx[0], 1 * xx[1], 1), Ex
      }
      mapValidationMessage(xx, Ex, Hx, Kx, rx) {
        let vx, Bx;
        try {
          const cx = Mx.aVVA(this.__wbg_ptr, xx, Ex, Hx, dx(Kx), dx(rx));
          var ox = cx[0],
            fx = cx[1];
          if (cx[3]) throw ox = 0, fx = 0, gx(cx[2]);
          return vx = ox, Bx = fx, tx(ox, fx)
        } finally {
          Mx.a1gn(vx, Bx, 1)
        }
      }
      get moduleCodes() {
        const xx = Mx.QhQs(this.__wbg_ptr);
        var Ex = Gx(xx[0], xx[1]);
        return Mx.a1gn(xx[0], 4 * xx[1], 4), Ex
      }
      get rC() {
        let xx, Ex;
        try {
          const Hx = Mx.dh9Z(this.__wbg_ptr);
          return xx = Hx[0], Ex = Hx[1], tx(Hx[0], Hx[1])
        } finally {
          Mx.a1gn(xx, Ex, 1)
        }
      }
      get reads() {
        const xx = Mx.Z2TK(this.__wbg_ptr);
        var Ex = Gx(xx[0], xx[1]);
        return Mx.a1gn(xx[0], 4 * xx[1], 4), Ex
      }
      get validationModuleCodes() {
        const xx = Mx.wXQr(this.__wbg_ptr);
        var Ex = Gx(xx[0], xx[1]);
        return Mx.a1gn(xx[0], 4 * xx[1], 4), Ex
      }
      get validationModuleKeys() {
        const xx = Mx.PKQx(this.__wbg_ptr);
        var Ex = ux(xx[0], xx[1]).slice();
        return Mx.a1gn(xx[0], 1 * xx[1], 1), Ex
      }
      get variantFlags() {
        const xx = Mx.EJTN(this.__wbg_ptr);
        var Ex, Hx, Kx = (Ex = xx[0], Hx = xx[1], Ex >>>= 0, (null !== Ax && 0 !== Ax.byteLength || (Ax = new Uint16Array(Mx.memory.buffer)), Ax).subarray(Ex / 2, Ex / 2 + Hx)).slice();
        return Mx.a1gn(xx[0], 2 * xx[1], 2), Kx
      }
      get fC() {
        let xx, Ex;
        try {
          const Hx = Mx.o85i(this.__wbg_ptr);
          return xx = Hx[0], Ex = Hx[1], tx(Hx[0], Hx[1])
        } finally {
          Mx.a1gn(xx, Ex, 1)
        }
      }
    }

    function vx(xx, Ex, Hx, Kx, vx, Bx, ox) {
      const fx = qx(xx, Mx.EJPU),
        cx = Jx,
        Tx = qx(Ex, Mx.EJPU),
        px = Jx,
        hx = qx(Hx, Mx.EJPU),
        Px = Jx,
        Zx = Xx(Kx, Mx.EJPU),
        jx = Jx,
        Yx = qx(vx, Mx.EJPU),
        Sx = Jx,
        dx = qx(Bx, Mx.EJPU),
        Gx = Jx,
        ux = qx(ox, Mx.EJPU),
        ax = Jx,
        Rx = Mx.sVuF(fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax);
      if (Rx[2]) throw gx(Rx[1]);
      return rx.__wrap(Rx[0])
    }

    function Bx() {
      const xx = Mx.EoIK();
      var Ex = Gx(xx[0], xx[1]);
      return Mx.a1gn(xx[0], 4 * xx[1], 4), Ex
    }

    function ox() {
      const xx = Mx.jm6x();
      var Ex = Gx(xx[0], xx[1]);
      return Mx.a1gn(xx[0], 4 * xx[1], 4), Ex
    }

    function fx() {
      Mx.W04x()
    }

    function cx(xx, Ex, Hx, Kx, rx) {
      let vx, Bx;
      try {
        const cx = qx(xx, Mx.EJPU),
          Tx = Jx,
          px = Xx(Ex, Mx.EJPU),
          hx = Jx,
          Px = qx(Hx, Mx.EJPU),
          Zx = Jx,
          jx = Xx(Kx, Mx.EJPU),
          Yx = Jx,
          Sx = function(xx, Ex) {
            const Hx = Ex(1 * xx.length, 1) >>> 0;
            return nx().set(xx, Hx / 1), Jx = xx.length, Hx
          }(rx, Mx.EJPU),
          dx = Jx,
          Gx = Mx.j08Q(cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx);
        var ox = Gx[0],
          fx = Gx[1];
        if (Gx[3]) throw ox = 0, fx = 0, gx(Gx[2]);
        return vx = ox, Bx = fx, tx(ox, fx)
      } finally {
        Mx.a1gn(vx, Bx, 1)
      }
    }

    function Tx() {
      let xx, Ex;
      try {
        const Hx = Mx.rREx();
        return xx = Hx[0], Ex = Hx[1], tx(Hx[0], Hx[1])
      } finally {
        Mx.a1gn(xx, Ex, 1)
      }
    }

    function px(xx) {
      let Ex, Hx;
      try {
        const vx = Mx.MhZx(xx);
        var Kx = vx[0],
          rx = vx[1];
        if (vx[3]) throw Kx = 0, rx = 0, gx(vx[2]);
        return Ex = Kx, Hx = rx, tx(Kx, rx)
      } finally {
        Mx.a1gn(Ex, Hx, 1)
      }
    }

    function hx() {
      return Mx.u8eJ() >>> 0
    }

    function Px() {
      let xx, Ex;
      try {
        const Hx = Mx.OmOT();
        return xx = Hx[0], Ex = Hx[1], tx(Hx[0], Hx[1])
      } finally {
        Mx.a1gn(xx, Ex, 1)
      }
    }

    function Zx(xx, Ex) {
      let Hx, Kx;
      try {
        const Bx = qx(xx, Mx.EJPU),
          ox = Jx,
          fx = Xx(Ex, Mx.EJPU),
          cx = Jx,
          Tx = Mx.aSyI(Bx, ox, fx, cx);
        var rx = Tx[0],
          vx = Tx[1];
        if (Tx[3]) throw rx = 0, vx = 0, gx(Tx[2]);
        return Hx = rx, Kx = vx, tx(rx, vx)
      } finally {
        Mx.a1gn(Hx, Kx, 1)
      }
    }

    function jx(xx) {
      let Ex, Hx;
      try {
        const vx = Mx.NmZI(dx(xx));
        var Kx = vx[0],
          rx = vx[1];
        if (vx[3]) throw Kx = 0, rx = 0, gx(vx[2]);
        return Ex = Kx, Hx = rx, tx(Kx, rx)
      } finally {
        Mx.a1gn(Ex, Hx, 1)
      }
    }

    function Yx() {
      return {
        __proto__: null,
        PLvL: {
          __proto__: null,
          EpF0: function(xx, Ex) {
            return dx(Error(tx(xx, Ex)))
          },
          i2DX: function(xx) {
            return null === wx(xx)
          },
          Hl73: function(xx) {
            return "string" === typeof wx(xx)
          },
          oSQj: function(xx, Ex) {
            const Hx = wx(Ex),
              Kx = "string" === typeof Hx ? Hx : void 0;
            var rx, vx = void 0 === (rx = Kx) || null === rx ? 0 : function(xx, Ex, Hx) {
                if (void 0 === Hx) {
                  const Hx = yx.encode(xx),
                    Kx = Ex(Hx.length, 1) >>> 0;
                  return nx().subarray(Kx, Kx + Hx.length).set(Hx), Jx = Hx.length, Kx
                }
                let Kx = xx.length,
                  rx = Ex(Kx, 1) >>> 0;
                const vx = nx();
                let Bx = 0;
                for (; Bx < Kx; Bx++) {
                  const Ex = xx.charCodeAt(Bx);
                  if (Ex > 127) break;
                  vx[rx + Bx] = Ex
                }
                if (Bx !== Kx) {
                  0 !== Bx && (xx = xx.slice(Bx)), rx = Hx(rx, Kx, Kx = Bx + 3 * xx.length, 1) >>> 0;
                  const Ex = nx().subarray(rx + Bx, rx + Kx);
                  Bx += yx.encodeInto(xx, Ex).written, rx = Hx(rx, Kx, Bx, 1) >>> 0
                }
                return Jx = Bx, rx
              }(Kx, Mx.EJPU, Mx.KhDa),
              Bx = Jx;
            Rx().setInt32(xx + 4, Bx, !0), Rx().setInt32(xx + 0, vx, !0)
          },
          vCes: function(xx, Ex) {
            throw new Error(tx(xx, Ex))
          },
          qvXC: function(xx, Ex) {
            return wx(xx).charCodeAt(Ex >>> 0)
          },
          wYtk: function(xx, Ex) {
            console.error(tx(xx, Ex))
          },
          mnDD: function(xx) {
            return wx(xx).length
          },
          DYwr: function(xx, Ex) {
            return dx(tx(xx, Ex))
          },
          uL0R: function(xx) {
            gx(xx)
          }
        }
      }
    }
    Symbol.dispose && (rx.prototype[Symbol.dispose] = rx.prototype.free);
    const Sx = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((xx => Mx.tfMG(xx, 1)));

    function dx(xx) {
      Fx === Dx.length && Dx.push(Dx.length + 1);
      const Ex = Fx;
      return Fx = Dx[Ex], Dx[Ex] = xx, Ex
    }

    function Gx(xx, Ex) {
      xx >>>= 0;
      const Hx = Rx(),
        Kx = [];
      for (let rx = xx; rx < xx + 4 * Ex; rx += 4) Kx.push(gx(Hx.getUint32(rx, !0)));
      return Kx
    }

    function ux(xx, Ex) {
      return xx >>>= 0, nx().subarray(xx / 1, xx / 1 + Ex)
    }
    let ax = null;

    function Rx() {
      return null !== ax && ax.buffer === Mx.memory.buffer || (ax = new DataView(Mx.memory.buffer)), ax
    }

    function tx(xx, Ex) {
      return function(xx, Ex) {
        lx += Ex, lx >= Ix && (Vx = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Vx.decode(), lx = Ex);
        return Vx.decode(nx().subarray(xx, xx + Ex))
      }(xx >>> 0, Ex)
    }
    let Ax = null;
    let bx = null;
    let Qx = null;

    function nx() {
      return null !== Qx && 0 !== Qx.byteLength || (Qx = new Uint8Array(Mx.memory.buffer)), Qx
    }

    function wx(xx) {
      return Dx[xx]
    }
    let Dx = new Array(1024).fill(void 0);
    Dx.push(void 0, null, !0, !1);
    let Fx = Dx.length;

    function Xx(xx, Ex) {
      const Hx = Ex(4 * xx.length, 4) >>> 0;
      return (null !== bx && 0 !== bx.byteLength || (bx = new Uint32Array(Mx.memory.buffer)), bx).set(xx, Hx / 4), Jx = xx.length, Hx
    }

    function qx(xx, Ex) {
      const Hx = Ex(4 * xx.length, 4) >>> 0,
        Kx = Rx();
      for (let rx = 0; rx < xx.length; rx++) Kx.setUint32(Hx + 4 * rx, dx(xx[rx]), !0);
      return Jx = xx.length, Hx
    }

    function gx(xx) {
      const Ex = wx(xx);
      return function(xx) {
        xx < 1028 || (Dx[xx] = Fx, Fx = xx)
      }(xx), Ex
    }
    let Vx = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Vx.decode();
    const Ix = 2146435072;
    let lx = 0;
    const yx = new TextEncoder;
    "encodeInto" in yx || (yx.encodeInto = function(xx, Ex) {
      const Hx = yx.encode(xx);
      return Ex.set(Hx), {
        read: xx.length,
        written: Hx.length
      }
    });
    let Ux, kx, Mx, Jx = 0;

    function ex(xx, Ex) {
      return kx = xx, Mx = xx.exports, Ux = Ex, ax = null, Ax = null, bx = null, Qx = null, Mx.V4gM(), Mx
    }

    function mx(xx) {
      if (void 0 !== Mx) return Mx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ex = Yx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return ex(new WebAssembly.Instance(xx, Ex), xx)
    }
    async function Lx(xx) {
      if (void 0 !== Mx) return Mx;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ex = Yx();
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
      return ex(Hx, Kx)
    }
    var Ox = Hx(3148),
      Wx = Hx(9044);
    class ix extends Error {
      stage;
      constructor(xx, Ex) {
        super((0, Ox.A)(xx, Ex), {
          cause: Ex
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = xx
      }
    }
    let zx = null,
      Nx = null;

    function Cx() {
      return zx ? Promise.resolve(zx) : (Nx || (Nx = async function() {
        let xx;
        try {
          xx = await (0, Ox.E)(new Hx.U(Hx(9051)), (0, Wx.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (Ex) {
          throw new ix((0, Ox.I)(Ex), Ex)
        }
        try {
          await Lx({
            module_or_path: xx
          })
        } catch (Ex) {
          throw new ix("instantiate", Ex)
        }
        return zx = Kx, zx
      }(), Nx.then(void 0, (() => {
        Nx = null
      }))), Nx)
    }
    var sx = Hx(9058);

    function xE(xx) {
      let [Ex, Hx, Kx, rx] = xx;
      const vx = {
        file: Ex,
        line: Hx,
        message: Kx
      };
      return rx && (vx.variants = rx.map(sx.j)), vx
    }

    function EE(xx) {
      return JSON.parse(xx).map(xE)
    }

    function HE(xx, Ex) {
      if (!Number.isInteger(xx) || xx < 0 || xx > 4294967295) throw new Error(`${Ex} ${xx} is not a whole number from 0 to 4294967295`);
      return xx
    }

    function KE(xx) {
      return [xx.named.map((xx => xx.name)), Uint32Array.from(xx.named, (xx => HE(xx.id, "Texture ID")))]
    }
    const rE = new WeakMap;
    const vE = new WeakMap,
      BE = new WeakSet;

    function oE(xx, Ex) {
      if (BE.has(xx)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Ex()
      } catch (Hx) {
        throw Hx instanceof WebAssembly.RuntimeError && BE.add(xx), Hx
      }
    }

    function fE(xx) {
      let Ex = vE.get(xx);
      if (!Ex) {
        let Hx, Kx;
        Ex = {
          Zk: (Ex, Hx) => oE(xx, (() => function(xx, Ex, Hx) {
            const Kx = xx.Zk(Ex.map((xx => xx.path)), Ex.map((xx => xx.source)), ...KE(Hx), Hx.aliases.map((xx => xx.name)), Hx.aliases.map((xx => xx.texture)), Hx.aliases.map((xx => xx.kind)));
            let rx = !1;
            try {
              const xx = Kx.validationModuleCodes,
                Ex = Array.from(Kx.validationModuleKeys, ((Ex, Hx) => ({
                  key: (0, sx.j)(Ex),
                  code: xx[Hx]
                }))),
                Hx = {
                  errors: EE(Kx.zN),
                  offInStrict: EE(Kx.rC),
                  warnings: EE(Kx.fC),
                  variants: (0, sx.d)(Kx),
                  validationModules: Ex,
                  features: Kx.features
                };
              return Ex.forEach(((xx, Ex) => {
                rE.set(xx, {
                  pack: Kx,
                  index: Ex
                })
              })), rx = Ex.length > 0, Hx
            } finally {
              rx || Kx.free()
            }
          }(xx, Ex, Hx))),
          mapValidationMessage: (Ex, Hx) => {
            const Kx = rE.get(Ex);
            if (!Kx) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return xE(JSON.parse(oE(xx, (() => Kx.pack.mapValidationMessage(Kx.index, Hx.lineNum, Hx.linePos, Hx.message, Hx.type)))))
          },
          Yk: Ex => oE(xx, (() => function(xx, Ex) {
            const Hx = new Int32Array(Ex.length),
              Kx = [];
            return Ex.forEach(((xx, Ex) => {
              Hx[Ex] = xx.variants ? xx.variants.length : -1;
              for (const Hx of xx.variants ?? []) Kx.push((0, sx.h)(Hx))
            })), EE(xx.Yk(Ex.map((xx => xx.file)), Uint32Array.from(Ex, (xx => HE(xx.line, "Diagnostic line"))), Ex.map((xx => xx.message)), Hx, Uint8Array.from(Kx)))
          }(xx, Ex))),
          Rk: Ex => oE(xx, (() => xx.Rk(...KE(Ex)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Hx ??= oE(xx, (() => xx.mN())), Hx
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Kx ??= oE(xx, (() => {
              const Ex = xx.lN();
              return xx.hN().map(((xx, Hx) => ({
                path: xx,
                source: Ex[Hx]
              })))
            })), Kx
          },
          iN: Ex => oE(xx, (() => xx.iN(Ex))),
          resolveHeader: Ex => oE(xx, (() => xx.JN((0, sx.h)(Ex)))),
          yN: () => oE(xx, (() => xx.yN()))
        }, vE.set(xx, Ex)
      }
      return Ex
    }
    var cE = Hx(5675),
      TE = Hx(971),
      pE = Hx(5339);
    const hE = "bloxdShaderPackWasmFailureReported";
    let PE = null;

    function ZE() {
      return PE ??= async function() {
        if ("undefined" === typeof WebAssembly) return jE("unsupported", "This browser has no WebAssembly"), null;
        const xx = (0, pE.e)().then((() => !0), (xx => (console.error("Could not load the shader pack textures, so shader packs can't run", xx), !1)));
        try {
          await (0, TE.k)();
          const Ex = await async function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cx;
            return fE(await xx())
          }();
          return await xx ? Ex : null
        } catch (Ex) {
          const xx = Ex instanceof Error ? Ex.message : String(Ex);
          return jE(cE.d[Ex instanceof ix ? Ex.stage : "instantiate"], xx), null
        }
      }(), PE
    }

    function jE(xx, Ex) {
      (0, cE.i)(hE, `Shader pack wasm ${xx}, so shader packs can't run: ${Ex}`, Ex, `shader_pack_${xx}`)
    }
  },
  9051: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_shader_pack_bg.487fe373510bd935c0c8.wasm"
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
  9058: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => nx,
      d: () => wx,
      h: () => Ax,
      j: () => tx
    });
    var Kx = Hx(5298);
    const rx = 8,
      vx = 3,
      Bx = 1,
      ox = 2,
      fx = 4,
      cx = 8,
      Tx = 16,
      px = 32,
      hx = 64,
      Px = 128,
      Zx = 256,
      jx = 512,
      Yx = 1024,
      Sx = 2048,
      dx = 16384,
      Gx = 32768,
      ux = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Kx.l, Kx.j];

    function ax(xx) {
      if (!xx) return 0;
      const Ex = ux.indexOf(xx);
      if (Ex <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return Ex
    }

    function Rx(xx) {
      if (0 === xx) return null;
      const Ex = ux[xx];
      if (void 0 === Ex) throw new Error(`${xx} is not a shader pack hook function id`);
      return Ex
    }

    function tx(xx) {
      const Ex = Kx.e.length;
      return {
        strict: xx >= Ex,
        program: Kx.e[xx % Ex]
      }
    }

    function Ax(xx) {
      return Number(xx.strict) * Kx.e.length + Kx.e.indexOf(xx.program)
    }

    function bx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function Qx(xx) {
      if (null === xx) return 0;
      if (xx === Kx.l) return Zx;
      if (xx === Kx.j) return jx;
      throw new Error(`"${xx}" is not what bloxdSky calls`)
    }

    function nx(xx) {
      const Ex = {
        variantFlags: new Uint16Array(rx),
        hooks: new Uint8Array(rx * vx),
        moduleCodes: Array(rx).fill(""),
        reads: Array(2 * rx).fill("")
      };
      for (const Hx of xx) {
        const xx = Ax(Hx.key),
          Kx = (xx, Ex) => null === Hx.hooks.surface || Hx.reads.fragment.includes(xx) ? 0 : Ex;
        Ex.variantFlags[xx] = (Hx.sceneDepth ? Bx : 0) | (Hx.movesVertices ? ox : 0) | (Hx.sunShadow ? fx : 0) | (Hx.airShadow ? cx : 0) | (Hx.discards ? Tx : 0) | Kx("localPosition", px) | Kx("enchantSpeed", hx) | Kx("enchantTier", Px) | Qx(Hx.sky) | (Hx.noise ? Yx : 0) | (Hx.stars ? Sx : 0) | (Hx.texel ? dx : 0) | (Hx.skyCells ? Gx : 0), Ex.hooks[xx * vx] = ax(Hx.hooks.vertex), Ex.hooks[xx * vx + 1] = ax(Hx.hooks.surface), Ex.hooks[xx * vx + 2] = ax(Hx.hooks.light), Ex.moduleCodes[xx] = Hx.moduleCode, Ex.reads[2 * xx] = Hx.reads.vertex.join(" "), Ex.reads[2 * xx + 1] = Hx.reads.fragment.join(" ")
      }
      if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
        const Hx = Array(rx).fill("");
        for (const Ex of xx) Hx[Ax(Ex.key)] = Ex.retryModuleCode ?? "";
        Ex.moduleCodes.push(...Hx)
      }
      return Ex
    }

    function wx(xx) {
      const {
        hooks: Ex,
        moduleCodes: Hx,
        reads: px
      } = xx;
      return Array.from(xx.variantFlags, ((xx, hx) => {
        const Px = hx * vx,
          ux = Hx[rx + hx];
        return {
          key: tx(hx),
          hooks: {
            vertex: Rx(Ex[Px]),
            surface: Rx(Ex[Px + 1]),
            light: Rx(Ex[Px + 2])
          },
          moduleCode: Hx[hx],
          sceneDepth: 0 !== (xx & Bx),
          sunShadow: 0 !== (xx & fx),
          airShadow: 0 !== (xx & cx),
          movesVertices: 0 !== (xx & ox),
          discards: 0 !== (xx & Tx),
          sky: 0 !== (xx & Zx) ? Kx.l : 0 !== (xx & jx) ? Kx.j : null,
          noise: 0 !== (xx & Yx),
          stars: 0 !== (xx & Sx),
          texel: 0 !== (xx & dx),
          skyCells: 0 !== (xx & Gx),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Hx[hx]),
          reads: {
            vertex: bx(px[2 * hx]),
            fragment: bx(px[2 * hx + 1])
          },
          ...ux ? {
            retryModuleCode: ux
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);