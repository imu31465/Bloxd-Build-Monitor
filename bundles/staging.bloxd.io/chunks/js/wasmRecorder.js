export const id = 77;
export const ids = [77];
export const modules = {
  64994: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_recorder_bg.7585eb26e1ab540422f1.wasm"
  },
  64990: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdRecorderWasmError: () => xX,
      RECORDER_MODULE_ID: () => FX,
      loadRecorderModule: () => mX,
      markRecorderTrapped: () => KX,
      prefetchRecorderModule: () => vX,
      recorderMemoryBytes: () => lX,
      unloadRecorderModule: () => qX
    });
    var fX = {};
    CX.r(fX), CX.d(fX, {
      KnX: () => aX,
      doX: () => VX,
      SL: () => nX,
      default: () => BX,
      initSync: () => pX,
      ac: () => AX,
      mnX: () => oX,
      VnX: () => iX
    });
    class aX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, cX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        WX.kDSI(XX, 0)
      }
      busy() {
        return 0 !== WX.QeYp(this.__wbg_ptr)
      }
      command(XX, RX) {
        return 0 !== WX.Fg8C(this.__wbg_ptr, XX, RX)
      }
      MnX(XX) {
        return WX.GYzN(this.__wbg_ptr, XX) >>> 0
      }
      BnX() {
        WX.mxEy(this.__wbg_ptr)
      }
      pnX() {
        return WX.eAYG(this.__wbg_ptr) >>> 0
      }
      JnX() {
        return WX.urbK(this.__wbg_ptr)
      }
      xnX() {
        return WX.MGit(this.__wbg_ptr) >>> 0
      }
      ynX() {
        return WX.EgQP(this.__wbg_ptr) >>> 0
      }
      feed(XX) {
        return WX.AIsY(this.__wbg_ptr, XX) >>> 0
      }
      constructor() {
        const XX = WX.MkjR();
        return this.__wbg_ptr = XX, cX.register(this, this.__wbg_ptr, this), this
      }
      FnX() {
        return WX.fMZh(this.__wbg_ptr) >>> 0
      }
      hoX() {
        return WX.Qypv(this.__wbg_ptr) >>> 0
      }
      ZnX(XX, RX, CX) {
        return 0 !== WX.VioQ(this.__wbg_ptr, XX, RX, CX)
      }
      stage(XX) {
        return WX.qUoq(this.__wbg_ptr, XX) >>> 0
      }
      step() {
        return WX.nTq9(this.__wbg_ptr) >>> 0
      }
    }

    function nX(XX, RX) {
      const CX = function(XX, RX, CX) {
          if (void 0 === CX) {
            const CX = jX.encode(XX),
              fX = RX(CX.length, 1) >>> 0;
            return GX().subarray(fX, fX + CX.length).set(CX), ZX = CX.length, fX
          }
          let fX = XX.length,
            aX = RX(fX, 1) >>> 0;
          const nX = GX();
          let AX = 0;
          for (; AX < fX; AX++) {
            const RX = XX.charCodeAt(AX);
            if (RX > 127) break;
            nX[aX + AX] = RX
          }
          if (AX !== fX) {
            0 !== AX && (XX = XX.slice(AX)), aX = CX(aX, fX, fX = AX + 3 * XX.length, 1) >>> 0;
            const RX = GX().subarray(aX + AX, aX + fX);
            AX += jX.encodeInto(XX, RX).written, aX = CX(aX, fX, AX, 1) >>> 0
          }
          return ZX = AX, aX
        }(XX, WX.nDGW, WX.p9BG),
        fX = ZX,
        aX = WX.KN6t(CX, fX, RX);
      if (aX[1]) throw bX(aX[0])
    }

    function AX() {
      WX.pyMh()
    }

    function oX() {
      return WX.SFz9() >>> 0
    }

    function iX() {
      return bX(WX.czrH())
    }

    function LX() {
      return {
        __proto__: null,
        jBBa: {
          __proto__: null,
          O1DX: function(XX, RX) {
            return dX(Error(hX(XX, RX)))
          },
          cmNU: function() {
            return dX(WX.memory)
          },
          SPvb: function(XX, RX) {
            throw new Error(hX(XX, RX))
          },
          OBYR: function(XX, RX) {
            console.error(hX(XX, RX))
          },
          qj3f: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aX.prototype[Symbol.dispose] = aX.prototype.free);
    const cX = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((XX => WX?.__wbg_recordermodule_free(XX, 1)));

    function dX(XX) {
      eX === NX.length && NX.push(NX.length + 1);
      const RX = eX;
      return eX = NX[RX], NX[RX] = XX, RX
    }

    function hX(XX, RX) {
      return function(XX, RX) {
        uX += RX, uX >= TX && (QX = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), QX.decode(), uX = RX);
        return QX.decode(GX().subarray(XX, XX + RX))
      }(XX >>> 0, RX)
    }
    let PX = null;

    function GX() {
      return null !== PX && 0 !== PX.byteLength || (PX = new Uint8Array(WX.memory.buffer)), PX
    }
    let NX = new Array(1024).fill(void 0);
    NX.push(void 0, null, !0, !1);
    let eX = NX.length;

    function bX(XX) {
      const RX = function(XX) {
        return NX[XX]
      }(XX);
      return function(XX) {
        XX < 1028 || (NX[XX] = eX, eX = XX)
      }(XX), RX
    }
    let QX = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    QX.decode();
    const TX = 2146435072;
    let uX = 0;
    const jX = new TextEncoder;
    "encodeInto" in jX || (jX.encodeInto = function(XX, RX) {
      const CX = jX.encode(XX);
      return RX.set(CX), {
        read: XX.length,
        written: CX.length
      }
    });
    let SX, zX, WX, ZX = 0;

    function JX(XX, RX) {
      return zX = XX, WX = XX.exports, SX = RX, PX = null, WX.asSy(), WX
    }

    function pX(XX) {
      if (void 0 !== WX) return WX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module: XX
      } = XX) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RX = LX();
      XX instanceof WebAssembly.Module || (XX = new WebAssembly.Module(XX));
      return JX(new WebAssembly.Instance(XX, RX), XX)
    }
    async function BX(XX) {
      if (void 0 !== WX) return WX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module_or_path: XX
      } = XX) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RX = LX();
      ("string" === typeof XX || "function" === typeof Request && XX instanceof Request || "function" === typeof URL && XX instanceof URL) && (XX = fetch(XX));
      const {
        instance: CX,
        module: fX
      } = await async function(XX, RX) {
        if ("function" === typeof Response && XX instanceof Response) {
          if (!XX.ok) throw new Error(`failed to fetch Wasm: ${XX.status} ${XX.statusText} fetching '${XX.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(XX, RX)
          } catch (CX) {
            if (! function(XX) {
                switch (XX) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(XX.type) || "application/wasm" === XX.headers.get("Content-Type")) throw CX;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", CX)
          }
          const fX = await XX.arrayBuffer();
          return await WebAssembly.instantiate(fX, RX)
        } {
          const CX = await WebAssembly.instantiate(XX, RX);
          return CX instanceof WebAssembly.Instance ? {
            instance: CX,
            module: XX
          } : CX
        }
      }(await XX, RX);
      return JX(CX, fX)
    }

    function VX() {
      WX = void 0, zX = void 0, PX = null, NX = new Array(1024).fill(void 0), NX.push(void 0, null, !0, !1), eX = NX.length
    }
    var MX = CX(2480),
      UX = CX(7590);
    const FX = 2;
    class xX extends Error {
      stage;
      constructor(XX, RX) {
        super((0, MX.F)(XX, RX), {
          cause: RX
        }), this.name = "BloxdRecorderWasmError", this.stage = XX
      }
    }
    let yX = null;
    const kX = function(XX) {
      let RX = null,
        CX = null,
        fX = null,
        aX = null;
      const nX = async () => {
        let CX = null;
        try {
          return CX = RX ??= (0, MX.G)(XX.url(), (0, UX.c)(XX.name)), await CX
        } catch (fX) {
          throw RX === CX && (RX = null), XX.error((0, MX.J)(fX), fX)
        }
      };
      return {
        load: () => {
          if (aX) return Promise.reject(aX);
          if (CX) return CX;
          const RX = (async () => {
            const RX = await nX();
            try {
              await XX.init(RX)
            } catch (CX) {
              throw XX.error("instantiate", CX)
            }
            return XX.bindings
          })();
          CX = RX, fX = RX;
          const AX = () => {
            fX === RX && (fX = null)
          };
          return RX.then(AX, (() => {
            AX(), CX === RX && (CX = null)
          })), RX
        },
        prefetch: async () => {
          aX || CX || await nX()
        },
        markTrapped: RX => (aX ??= XX.error("call", RX), aX),
        unload: () => {
          aX || !XX.reset || fX || (XX.reset(), CX = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new CX.U(CX(64994)),
      init: async XX => {
        await BX({
          module_or_path: XX
        }), yX = iX()
      },
      bindings: fX,
      error: (XX, RX) => new xX(XX, RX),
      reset: () => {
        VX(), yX = null
      }
    });

    function mX() {
      return kX.load()
    }

    function vX() {
      return kX.prefetch()
    }

    function KX(XX) {
      return kX.markTrapped(XX)
    }

    function qX() {
      kX.unload()
    }

    function lX() {
      return yX?.buffer.byteLength ?? 0
    }
  },
  7590: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(2480);
    const aX = {
      bloxd_wasm: () => "06a42a29fe12b2374299299a0478bde99b57265ac64d89d3242ff3b602dcb87b",
      bloxd_wasm_client: () => "9f2209ba1a2a3618e6ca2d5573c56e22ad8d5296c5ba5019c4a9f138c4ae4438",
      bloxd_wasm_workers: () => "42b4a816a7d32a753595969074eb22c438ff1c63d57038cbd584923d6d4ad674",
      bloxd_wasm_models: () => "299d1264403931e692dadc20d029a5f28e769db85905e1e9e741cf7648f27757",
      bloxd_wasm_webgpu: () => "53e79e4e52a416b43a6c9767b82d417085880ad2fd2af5cd5d625268f056a464",
      bloxd_wasm_webgl: () => "6686e6bb08a64ac5b603e7cf7085da4b1697a01c3ebbdf576c8cee1e0cdfb19f",
      bloxd_wasm_webgl1: () => "643e9fa9f5b3b8299dba51fceaeef66482e0e0ae8027a5d2ac53278226d14f20",
      bloxd_wasm_replay: () => "885b5f4c347d0b068be328d0ccc3e269b7d67050892498592dfed3b31f0605d3",
      bloxd_wasm_recorder: () => "d75fc316a926e1f1b957671d925da17105775909d5553cd8e1892371210d9e89",
      bloxd_wasm_anim: () => "778dbf53e9661a13b1688d00838e62c6959ef0f2e9ca9addebed617f99bc3b0e",
      bloxd_wasm_textures: () => "1c927cdfc8943fd166c4bfde3665b39bdbd6ad27a30a32676cfe50b6890672ea",
      bloxd_wasm_shader_pack: () => "1dcbbf72c6db732e998caa3312f557ab13ecd902fb03156b45d6ba325742bcce"
    };
    var nX = CX(5438);

    function AX(XX) {
      const RX = Object.prototype.hasOwnProperty.call(aX, XX) ? aX[XX]() : void 0;
      if (void 0 !== RX) return {
        sha256: RX,
        onMismatch: nX.x
      };
      throw new fX.g(`${XX} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);