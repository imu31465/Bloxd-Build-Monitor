export const id = 94;
export const ids = [94];
export const modules = {
  66774: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_recorder_bg.d762008c6a318c977aa8.wasm"
  },
  66769: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdRecorderWasmError: () => fI,
      RECORDER_MODULE_ID: () => oI,
      loadRecorderModule: () => SI,
      markRecorderTrapped: () => dI,
      prefetchRecorderModule: () => TI,
      recorderMemoryBytes: () => OI,
      unloadRecorderModule: () => aI
    });
    var pI = {};
    iI.r(pI), iI.d(pI, {
      wiI: () => rI,
      fk: () => WI,
      op: () => mI,
      default: () => bI,
      initSync: () => VI,
      Or: () => EI,
      dII: () => gI,
      piI: () => wI
    });
    class rI {
      __destroy_into_raw() {
        this.__wbg_generation !== uI && kI("wiI");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, eI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== uI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        FI.qNH4(II, 0)
      }
      busy() {
        this.__wbg_generation !== uI && kI("wiI");
        return 0 !== FI.VYtc(this.__wbg_ptr)
      }
      command(II, JI) {
        this.__wbg_generation !== uI && kI("wiI");
        return 0 !== FI.Vkn0(this.__wbg_ptr, II, JI)
      }
      riI(II) {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.XWUi(this.__wbg_ptr, II) >>> 0
      }
      iiI() {
        this.__wbg_generation !== uI && kI("wiI"), FI.UJhL(this.__wbg_ptr)
      }
      JiI() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.pugJ(this.__wbg_ptr) >>> 0
      }
      IiI() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.BMnP(this.__wbg_ptr)
      }
      EiI() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.TNCL(this.__wbg_ptr) >>> 0
      }
      giI() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.XSPm(this.__wbg_ptr) >>> 0
      }
      feed(II) {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.IQLS(this.__wbg_ptr, II) >>> 0
      }
      constructor() {
        const II = FI.DlQW();
        return this.__wbg_ptr = II, this.__wbg_generation = uI, eI.register(this, this.__wbg_ptr, this), this
      }
      miI() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.OufI(this.__wbg_ptr) >>> 0
      }
      dpI() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.rxli(this.__wbg_ptr) >>> 0
      }
      BJI(II, JI, iI) {
        this.__wbg_generation !== uI && kI("wiI");
        return 0 !== FI.TFL1(this.__wbg_ptr, II, JI, iI)
      }
      stage(II) {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.Ma11(this.__wbg_ptr, II) >>> 0
      }
      step() {
        this.__wbg_generation !== uI && kI("wiI");
        return FI.iWuh(this.__wbg_ptr) >>> 0
      }
    }

    function mI(II, JI) {
      const iI = function(II, JI, iI) {
          if (void 0 === iI) {
            const iI = cI.encode(II),
              pI = JI(iI.length, 1) >>> 0;
            return XI().subarray(pI, pI + iI.length).set(iI), NI = iI.length, pI
          }
          let pI = II.length,
            rI = JI(pI, 1) >>> 0;
          const mI = XI();
          let EI = 0;
          for (; EI < pI; EI++) {
            const JI = II.charCodeAt(EI);
            if (JI > 127) break;
            mI[rI + EI] = JI
          }
          if (EI !== pI) {
            0 !== EI && (II = II.slice(EI)), rI = iI(rI, pI, pI = EI + 3 * II.length, 1) >>> 0;
            const JI = XI().subarray(rI + EI, rI + pI);
            EI += cI.encodeInto(II, JI).written, rI = iI(rI, pI, EI, 1) >>> 0
          }
          return NI = EI, rI
        }(II, FI.ltKb, FI.h3Nv),
        pI = NI,
        rI = FI.hRUE(iI, pI, JI);
      if (rI[1]) throw hI(rI[0])
    }

    function EI() {
      FI.eSiV()
    }

    function gI() {
      return FI.Ddys() >>> 0
    }

    function wI() {
      return hI(FI.cPp4())
    }

    function MI() {
      return {
        __proto__: null,
        Pe81: {
          __proto__: null,
          GrOM: function(II, JI) {
            return PI(Error(DI(II, JI)))
          },
          KNMb: function() {
            return PI(FI.memory)
          },
          kIGE: function(II, JI) {
            throw new Error(DI(II, JI))
          },
          tIyg: function(II, JI) {
            console.error(DI(II, JI))
          },
          IX3Y: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (rI.prototype[Symbol.dispose] = rI.prototype.free);
    let uI = 0;

    function xI(II) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const JI = uI;
      return new FinalizationRegistry((iI => {
        JI === uI && void 0 !== FI && II(iI)
      }))
    }

    function kI(II) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${II} was used after its instance was recycled (__wbg_reset)`)
    }
    let eI = xI((II => FI.qNH4(II, 1)));

    function PI(II) {
      qI === HI.length && HI.push(HI.length + 1);
      const JI = qI;
      return qI = HI[JI], HI[JI] = II, JI
    }

    function DI(II, JI) {
      return function(II, JI) {
        yI += JI, yI >= KI && (ZI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ZI.decode(), yI = JI);
        return ZI.decode(XI().subarray(II, II + JI))
      }(II >>> 0, JI)
    }
    let LI = null;

    function XI() {
      return null !== LI && 0 !== LI.byteLength || (LI = new Uint8Array(FI.memory.buffer)), LI
    }
    let HI = new Array(1024).fill(void 0);
    HI.push(void 0, null, !0, !1);
    let qI = HI.length;

    function hI(II) {
      const JI = function(II) {
        return HI[II]
      }(II);
      return function(II) {
        II < 1028 || (HI[II] = qI, qI = II)
      }(II), JI
    }
    let ZI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ZI.decode();
    const KI = 2146435072;
    let yI = 0;
    const cI = new TextEncoder;
    "encodeInto" in cI || (cI.encodeInto = function(II, JI) {
      const iI = cI.encode(II);
      return JI.set(iI), {
        read: II.length,
        written: iI.length
      }
    });
    let nI, CI, FI, NI = 0;

    function AI(II, JI) {
      return CI = II, FI = II.exports, nI = JI, LI = null, FI.dRVw(), FI
    }

    function VI(II) {
      if (void 0 !== FI) return FI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JI = MI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return AI(new WebAssembly.Instance(II, JI), II)
    }
    async function bI(II) {
      if (void 0 !== FI) return FI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JI = MI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: iI,
        module: pI
      } = await async function(II, JI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, JI)
          } catch (iI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw iI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", iI)
          }
          const pI = await II.arrayBuffer();
          return await WebAssembly.instantiate(pI, JI)
        } {
          const iI = await WebAssembly.instantiate(II, JI);
          return iI instanceof WebAssembly.Instance ? {
            instance: iI,
            module: II
          } : iI
        }
      }(await II, JI);
      return AI(iI, pI)
    }

    function WI() {
      FI = void 0, CI = void 0, LI = null, HI = new Array(1024).fill(void 0), HI.push(void 0, null, !0, !1), qI = HI.length, uI++, eI = xI((II => FI.qNH4(II, 1)))
    }
    var GI = iI(3461),
      jI = iI(9872);
    const oI = 2;
    class fI extends Error {
      stage;
      constructor(II, JI) {
        super((0, GI.u)(II, JI), {
          cause: JI
        }), this.name = "BloxdRecorderWasmError", this.stage = II
      }
    }
    let sI = null;
    const tI = function(II) {
      let JI = null,
        iI = null,
        pI = null,
        rI = null;
      const mI = async () => {
        let iI = null;
        try {
          return iI = JI ??= (0, GI.y)(II.url(), (0, jI.c)(II.name, "optional")), await iI
        } catch (pI) {
          throw JI === iI && (JI = null), II.error((0, GI.D)(pI), pI)
        }
      };
      return {
        load: () => {
          if (rI) return Promise.reject(rI);
          if (iI) return iI;
          const JI = (async () => {
            const JI = await mI();
            try {
              await II.init(JI)
            } catch (iI) {
              throw II.error("instantiate", iI)
            }
            return II.bindings
          })();
          iI = JI, pI = JI;
          const EI = () => {
            pI === JI && (pI = null)
          };
          return JI.then(EI, (() => {
            EI(), iI === JI && (iI = null)
          })), JI
        },
        prefetch: async () => {
          rI || iI || await mI()
        },
        markTrapped: JI => (rI ??= II.error("call", JI), rI),
        unload: () => {
          rI || !II.reset || pI || (II.reset(), iI = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new iI.U(iI(66774)),
      init: async II => {
        await bI({
          module_or_path: II
        }), sI = wI()
      },
      bindings: pI,
      error: (II, JI) => new fI(II, JI),
      reset: () => {
        WI(), sI = null
      }
    });

    function SI() {
      return tI.load()
    }

    function TI() {
      return tI.prefetch()
    }

    function dI(II) {
      return tI.markTrapped(II)
    }

    function aI() {
      tI.unload()
    }

    function OI() {
      return sI?.buffer.byteLength ?? 0
    }
  },
  9872: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(3461);
    const rI = {
      bloxd_wasm: () => "b4013d4bf75336784d915a2aadb950b0a7ac6f36b5b3968404f7ed2aae285b07",
      bloxd_wasm_client: () => "78937f8c6261989d34197d2ebbbbddfae54ebe6b9ebb979d85b6362e6fe03840",
      bloxd_wasm_workers: () => "c85ddd234c15dc636f94043e53f5b4f6bea714f801bd2a28ac1ba8b7e44c36f9",
      bloxd_wasm_models: () => "40ef60f0a0a722cf3ee8e2b65e825ccb2355bf0632f01e6c7936eac42ef378b9",
      bloxd_wasm_webgpu: () => "08b1569c9705be99db3591f11c727f474eff283d803b859d86aac9c0b3a5960c",
      bloxd_wasm_webgl: () => "ed364299d45d7fd0e874aebc1d356ff01567163f79eac70f72d7dc15ae046c3e",
      bloxd_wasm_webgl1: () => "a5297695083b7b8b7eb80831a0e8d33d8364a96e0d8859efba42a77bfde3846f",
      bloxd_wasm_replay: () => "29063f5b95683f7ab9a165125d699b55a59cf151ca16969a7587cc1574e912e2",
      bloxd_wasm_recorder: () => "9222d010eb215de8552ea999223975676da43d2009681fd9b352bcd2fedcb61b",
      bloxd_wasm_anim: () => "0896f576eea209daf799ba315f58937fc0ce55697d1eaffc12cb7ad4ac2e3397",
      bloxd_wasm_textures: () => "1286441b5eddd05373fd1bf085f3511580f54a100c4d44ea26f29944a1a4cfc9",
      bloxd_wasm_shader_pack: () => "c7413f9f51c50016def2537bac6f88f7764984fe0057f8ab5643dbb1be3a9b24"
    };
    var mI = iI(7672);

    function EI(II, JI) {
      const iI = Object.prototype.hasOwnProperty.call(rI, II) ? rI[II]() : void 0;
      if (void 0 !== iI) return {
        sha256: iI,
        onMismatch: () => {
          (0, mI.o)(II, JI)
        },
        onReloaded: () => {
          (0, mI.o)(II, "reload")
        }
      };
      throw new pI.i(`${II} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);