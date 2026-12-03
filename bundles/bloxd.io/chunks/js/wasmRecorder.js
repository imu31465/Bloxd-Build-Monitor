export const id = 84;
export const ids = [84];
export const modules = {
  67319: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_recorder_bg.e80043cc166f88d3985b.wasm"
  },
  67313: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdRecorderWasmError: () => jU,
      RECORDER_MODULE_ID: () => ZU,
      loadRecorderModule: () => IU,
      markRecorderTrapped: () => BU,
      prefetchRecorderModule: () => kU,
      recorderMemoryBytes: () => XU,
      unloadRecorderModule: () => MU
    });
    var tU = {};
    FU.r(tU), FU.d(tU, {
      JNU: () => aU,
      RdU: () => zU,
      fA: () => gU,
      default: () => cU,
      initSync: () => yU,
      Lo: () => pU,
      vnU: () => nU,
      hNU: () => NU
    });
    class aU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, AU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        PU.SsEm(UU, 0)
      }
      busy() {
        return 0 !== PU.U6af(this.__wbg_ptr)
      }
      command(UU, uU) {
        return 0 !== PU.JFST(this.__wbg_ptr, UU, uU)
      }
      ENU(UU) {
        return PU.OGkg(this.__wbg_ptr, UU) >>> 0
      }
      PNU() {
        PU.J5gE(this.__wbg_ptr)
      }
      sNU() {
        return PU.DuXm(this.__wbg_ptr) >>> 0
      }
      iNU() {
        return PU.rPJ1(this.__wbg_ptr)
      }
      cNU() {
        return PU.QGcc(this.__wbg_ptr) >>> 0
      }
      zNU() {
        return PU.Z2L5(this.__wbg_ptr) >>> 0
      }
      feed(UU) {
        return PU.kmUH(this.__wbg_ptr, UU) >>> 0
      }
      constructor() {
        const UU = PU.dLpb();
        return this.__wbg_ptr = UU, AU.register(this, this.__wbg_ptr, this), this
      }
      yNU() {
        return PU.Wlf3(this.__wbg_ptr) >>> 0
      }
      fdU() {
        return PU.HhZn(this.__wbg_ptr) >>> 0
      }
      vNU(UU, uU, FU) {
        return 0 !== PU.rRF3(this.__wbg_ptr, UU, uU, FU)
      }
      stage(UU) {
        return PU.TIsk(this.__wbg_ptr, UU) >>> 0
      }
      step() {
        return PU.IF0m(this.__wbg_ptr) >>> 0
      }
    }

    function gU(UU, uU) {
      const FU = function(UU, uU, FU) {
          if (void 0 === FU) {
            const FU = iU.encode(UU),
              tU = uU(FU.length, 1) >>> 0;
            return xU().subarray(tU, tU + FU.length).set(FU), hU = FU.length, tU
          }
          let tU = UU.length,
            aU = uU(tU, 1) >>> 0;
          const gU = xU();
          let pU = 0;
          for (; pU < tU; pU++) {
            const uU = UU.charCodeAt(pU);
            if (uU > 127) break;
            gU[aU + pU] = uU
          }
          if (pU !== tU) {
            0 !== pU && (UU = UU.slice(pU)), aU = FU(aU, tU, tU = pU + 3 * UU.length, 1) >>> 0;
            const uU = xU().subarray(aU + pU, aU + tU);
            pU += iU.encodeInto(UU, uU).written, aU = FU(aU, tU, pU, 1) >>> 0
          }
          return hU = pU, aU
        }(UU, PU.hG4T, PU.DXvQ),
        tU = hU,
        aU = PU.wjpL(FU, tU, uU);
      if (aU[1]) throw bU(aU[0])
    }

    function pU() {
      PU.oP4v()
    }

    function nU() {
      return PU.GPVM() >>> 0
    }

    function NU() {
      return bU(PU.vR3j())
    }

    function dU() {
      return {
        __proto__: null,
        MYA9: {
          __proto__: null,
          LOLN: function(UU, uU) {
            return oU(Error(WU(UU, uU)))
          },
          xtEv: function() {
            return oU(PU.memory)
          },
          EHv6: function(UU, uU) {
            throw new Error(WU(UU, uU))
          },
          Fmvs: function(UU, uU) {
            console.error(WU(UU, uU))
          },
          Bbyv: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aU.prototype[Symbol.dispose] = aU.prototype.free);
    const AU = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((UU => PU?.__wbg_recordermodule_free(UU, 1)));

    function oU(UU) {
      eU === LU.length && LU.push(LU.length + 1);
      const uU = eU;
      return eU = LU[uU], LU[uU] = UU, uU
    }

    function WU(UU, uU) {
      return function(UU, uU) {
        vU += uU, vU >= CU && (qU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qU.decode(), vU = uU);
        return qU.decode(xU().subarray(UU, UU + uU))
      }(UU >>> 0, uU)
    }
    let KU = null;

    function xU() {
      return null !== KU && 0 !== KU.byteLength || (KU = new Uint8Array(PU.memory.buffer)), KU
    }
    let LU = new Array(1024).fill(void 0);
    LU.push(void 0, null, !0, !1);
    let eU = LU.length;

    function bU(UU) {
      const uU = function(UU) {
        return LU[UU]
      }(UU);
      return function(UU) {
        UU < 1028 || (LU[UU] = eU, eU = UU)
      }(UU), uU
    }
    let qU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qU.decode();
    const CU = 2146435072;
    let vU = 0;
    const iU = new TextEncoder;
    "encodeInto" in iU || (iU.encodeInto = function(UU, uU) {
      const FU = iU.encode(UU);
      return uU.set(FU), {
        read: UU.length,
        written: FU.length
      }
    });
    let sU, GU, PU, hU = 0;

    function EU(UU, uU) {
      return GU = UU, PU = UU.exports, sU = uU, KU = null, PU.tBqK(), PU
    }

    function yU(UU) {
      if (void 0 !== PU) return PU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const uU = dU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return EU(new WebAssembly.Instance(UU, uU), UU)
    }
    async function cU(UU) {
      if (void 0 !== PU) return PU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const uU = dU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: FU,
        module: tU
      } = await async function(UU, uU) {
        if ("function" === typeof Response && UU instanceof Response) {
          if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(UU, uU)
          } catch (FU) {
            if (! function(UU) {
                switch (UU) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw FU;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FU)
          }
          const tU = await UU.arrayBuffer();
          return await WebAssembly.instantiate(tU, uU)
        } {
          const FU = await WebAssembly.instantiate(UU, uU);
          return FU instanceof WebAssembly.Instance ? {
            instance: FU,
            module: UU
          } : FU
        }
      }(await UU, uU);
      return EU(FU, tU)
    }

    function zU() {
      PU = void 0, GU = void 0, KU = null, LU = new Array(1024).fill(void 0), LU.push(void 0, null, !0, !1), eU = LU.length
    }
    var JU = FU(2869),
      SU = FU(8294);
    const ZU = 2;
    class jU extends Error {
      stage;
      constructor(UU, uU) {
        super((0, JU.E)(UU, uU), {
          cause: uU
        }), this.name = "BloxdRecorderWasmError", this.stage = UU
      }
    }
    let QU = null;
    const rU = function(UU) {
      let uU = null,
        FU = null,
        tU = null,
        aU = null;
      const gU = async () => {
        let FU = null;
        try {
          return FU = uU ??= (0, JU.H)(UU.url(), (0, SU.d)(UU.name)), await FU
        } catch (tU) {
          throw uU === FU && (uU = null), UU.error((0, JU.L)(tU), tU)
        }
      };
      return {
        load: () => {
          if (aU) return Promise.reject(aU);
          if (FU) return FU;
          const uU = (async () => {
            const uU = await gU();
            try {
              await UU.init(uU)
            } catch (FU) {
              throw UU.error("instantiate", FU)
            }
            return UU.bindings
          })();
          FU = uU, tU = uU;
          const pU = () => {
            tU === uU && (tU = null)
          };
          return uU.then(pU, (() => {
            pU(), FU === uU && (FU = null)
          })), uU
        },
        prefetch: async () => {
          aU || FU || await gU()
        },
        markTrapped: uU => (aU ??= UU.error("call", uU), aU),
        unload: () => {
          aU || !UU.reset || tU || (UU.reset(), FU = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new FU.U(FU(67319)),
      init: async UU => {
        await cU({
          module_or_path: UU
        }), QU = NU()
      },
      bindings: tU,
      error: (UU, uU) => new jU(UU, uU),
      reset: () => {
        zU(), QU = null
      }
    });

    function IU() {
      return rU.load()
    }

    function kU() {
      return rU.prefetch()
    }

    function BU(UU) {
      return rU.markTrapped(UU)
    }

    function MU() {
      rU.unload()
    }

    function XU() {
      return QU?.buffer.byteLength ?? 0
    }
  },
  8294: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(2869);
    const aU = {
      bloxd_wasm: () => "9fecae377af2c2b8633e8da43c7cf23864faf9144a29442a83a71435f38b5ec7",
      bloxd_wasm_client: () => "d499112d90ed84fe9ca31558fd368ab0c7a6db0a50b2ec8c42ebc0b47fc2b512",
      bloxd_wasm_workers: () => "72570fd2798d13a91095acfb4709f2f2c6f799d9022c03bed64568f6b3fc790e",
      bloxd_wasm_models: () => "c2f082b9c25f05b4eba8e92cb8f88b6c859167c98417fc24f960af4e259ed462",
      bloxd_wasm_webgpu: () => "874e60c70299c4fd0f19ab3440b75ef1e80fd97bbaa15c05d17051c6bde8a31e",
      bloxd_wasm_webgl: () => "d59b89598f16915d694e78b995bb039434eefaa93893a69e363370bd33d30209",
      bloxd_wasm_webgl1: () => "1cc4d61233b0407afbaaba33b754233f1f62aaaac3e6731798585c8b0f79e5e8",
      bloxd_wasm_replay: () => "9e780261a5bfd1cf5128ba1bcb96a72ba0b49dc0b5baaa0a54a67a79ac12a3a0",
      bloxd_wasm_recorder: () => "03517a2cad7d090f8fa8a968f9d5a3bce84d4d6496c0f3dc2eee842a06edb6f2",
      bloxd_wasm_anim: () => "741ebf25a7744fc5790c868eb1d1dca22619b6e52457524b5a4c91f02ed8d5e2",
      bloxd_wasm_textures: () => "cf48663e5ea58ccd58550c5e0c7264358b59c2a1c7adfdde29a871a1d902b12b",
      bloxd_wasm_shader_pack: () => "f80dfa56e18e6ed99dc2f27c8718ca4ad66cae91745b97f195c20311b5df41f9"
    };
    var gU = FU(6279);

    function pU(UU) {
      const uU = Object.prototype.hasOwnProperty.call(aU, UU) ? aU[UU]() : void 0;
      if (void 0 !== uU) return {
        sha256: uU,
        onMismatch: gU.x
      };
      throw new tU.i(`${UU} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);