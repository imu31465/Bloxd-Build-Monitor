export const id = 84;
export const ids = [84];
export const modules = {
  67055: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_recorder_bg.e245ba8be3dbdc3aaa23.wasm"
  },
  67053: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdRecorderWasmError: () => TF,
      RECORDER_MODULE_ID: () => PF,
      loadRecorderModule: () => yF,
      markRecorderTrapped: () => HF,
      prefetchRecorderModule: () => lF,
      recorderMemoryBytes: () => UF,
      unloadRecorderModule: () => OF
    });
    var KF = {};
    IF.r(KF), IF.d(KF, {
      hbF: () => sF,
      WoF: () => xF,
      BG: () => AF,
      default: () => CF,
      initSync: () => LF,
      wG: () => uF,
      qiF: () => iF,
      XbF: () => bF
    });
    class sF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, rF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        MF.nyQ8(FF, 0)
      }
      busy() {
        return 0 !== MF.sTQv(this.__wbg_ptr)
      }
      command(FF, cF) {
        return 0 !== MF.ecL7(this.__wbg_ptr, FF, cF)
      }
      ybF(FF) {
        return MF.MM64(this.__wbg_ptr, FF) >>> 0
      }
      dbF() {
        MF.mBRx(this.__wbg_ptr)
      }
      TbF() {
        return MF.Qmxg(this.__wbg_ptr) >>> 0
      }
      PbF() {
        return MF.VwJ1(this.__wbg_ptr)
      }
      ObF() {
        return MF.Hr7e(this.__wbg_ptr) >>> 0
      }
      UbF() {
        return MF.SuXA(this.__wbg_ptr) >>> 0
      }
      feed(FF) {
        return MF.sRkN(this.__wbg_ptr, FF) >>> 0
      }
      constructor() {
        const FF = MF.KLv7();
        return this.__wbg_ptr = FF, rF.register(this, this.__wbg_ptr, this), this
      }
      lbF() {
        return MF.TGod(this.__wbg_ptr) >>> 0
      }
      voF() {
        return MF.pSZi(this.__wbg_ptr) >>> 0
      }
      qbF(FF, cF, IF) {
        return 0 !== MF.Jfar(this.__wbg_ptr, FF, cF, IF)
      }
      stage(FF) {
        return MF.LMCM(this.__wbg_ptr, FF) >>> 0
      }
      step() {
        return MF.DQGg(this.__wbg_ptr) >>> 0
      }
    }

    function AF(FF, cF) {
      const IF = function(FF, cF, IF) {
          if (void 0 === IF) {
            const IF = RF.encode(FF),
              KF = cF(IF.length, 1) >>> 0;
            return YF().subarray(KF, KF + IF.length).set(IF), eF = IF.length, KF
          }
          let KF = FF.length,
            sF = cF(KF, 1) >>> 0;
          const AF = YF();
          let uF = 0;
          for (; uF < KF; uF++) {
            const cF = FF.charCodeAt(uF);
            if (cF > 127) break;
            AF[sF + uF] = cF
          }
          if (uF !== KF) {
            0 !== uF && (FF = FF.slice(uF)), sF = IF(sF, KF, KF = uF + 3 * FF.length, 1) >>> 0;
            const cF = YF().subarray(sF + uF, sF + KF);
            uF += RF.encodeInto(FF, cF).written, sF = IF(sF, KF, uF, 1) >>> 0
          }
          return eF = uF, sF
        }(FF, MF.I6DP, MF.pojZ),
        KF = eF,
        sF = MF.mS1F(IF, KF, cF);
      if (sF[1]) throw JF(sF[0])
    }

    function uF() {
      MF.N9ZC()
    }

    function iF() {
      return MF.o7RV() >>> 0
    }

    function bF() {
      return JF(MF.nwSC())
    }

    function oF() {
      return {
        __proto__: null,
        XbUi: {
          __proto__: null,
          ByDf: function(FF, cF) {
            return GF(Error(kF(FF, cF)))
          },
          Qcc7: function() {
            return GF(MF.memory)
          },
          EKNc: function(FF, cF) {
            throw new Error(kF(FF, cF))
          },
          kSLy: function(FF, cF) {
            console.error(kF(FF, cF))
          },
          xeg8: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sF.prototype[Symbol.dispose] = sF.prototype.free);
    const rF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => MF?.__wbg_recordermodule_free(FF, 1)));

    function GF(FF) {
      BF === zF.length && zF.push(zF.length + 1);
      const cF = BF;
      return BF = zF[cF], zF[cF] = FF, cF
    }

    function kF(FF, cF) {
      return function(FF, cF) {
        tF += cF, tF >= VF && (SF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), SF.decode(), tF = cF);
        return SF.decode(YF().subarray(FF, FF + cF))
      }(FF >>> 0, cF)
    }
    let QF = null;

    function YF() {
      return null !== QF && 0 !== QF.byteLength || (QF = new Uint8Array(MF.memory.buffer)), QF
    }
    let zF = new Array(1024).fill(void 0);
    zF.push(void 0, null, !0, !1);
    let BF = zF.length;

    function JF(FF) {
      const cF = function(FF) {
        return zF[FF]
      }(FF);
      return function(FF) {
        FF < 1028 || (zF[FF] = BF, BF = FF)
      }(FF), cF
    }
    let SF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    SF.decode();
    const VF = 2146435072;
    let tF = 0;
    const RF = new TextEncoder;
    "encodeInto" in RF || (RF.encodeInto = function(FF, cF) {
      const IF = RF.encode(FF);
      return cF.set(IF), {
        read: FF.length,
        written: IF.length
      }
    });
    let pF, fF, MF, eF = 0;

    function DF(FF, cF) {
      return fF = FF, MF = FF.exports, pF = cF, QF = null, MF.WzDB(), MF
    }

    function LF(FF) {
      if (void 0 !== MF) return MF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const cF = oF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return DF(new WebAssembly.Instance(FF, cF), FF)
    }
    async function CF(FF) {
      if (void 0 !== MF) return MF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const cF = oF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: IF,
        module: KF
      } = await async function(FF, cF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, cF)
          } catch (IF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw IF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", IF)
          }
          const KF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(KF, cF)
        } {
          const IF = await WebAssembly.instantiate(FF, cF);
          return IF instanceof WebAssembly.Instance ? {
            instance: IF,
            module: FF
          } : IF
        }
      }(await FF, cF);
      return DF(IF, KF)
    }

    function xF() {
      MF = void 0, fF = void 0, QF = null, zF = new Array(1024).fill(void 0), zF.push(void 0, null, !0, !1), BF = zF.length
    }
    var aF = IF(2729),
      qF = IF(8427);
    const PF = 2;
    class TF extends Error {
      stage;
      constructor(FF, cF) {
        super((0, aF.B)(FF, cF), {
          cause: cF
        }), this.name = "BloxdRecorderWasmError", this.stage = FF
      }
    }
    let dF = null;
    const XF = function(FF) {
      let cF = null,
        IF = null,
        KF = null,
        sF = null;
      const AF = async () => {
        let IF = null;
        try {
          return IF = cF ??= (0, aF.E)(FF.url(), (0, qF.d)(FF.name)), await IF
        } catch (KF) {
          throw cF === IF && (cF = null), FF.error((0, aF.H)(KF), KF)
        }
      };
      return {
        load: () => {
          if (sF) return Promise.reject(sF);
          if (IF) return IF;
          const cF = (async () => {
            const cF = await AF();
            try {
              await FF.init(cF)
            } catch (IF) {
              throw FF.error("instantiate", IF)
            }
            return FF.bindings
          })();
          IF = cF, KF = cF;
          const uF = () => {
            KF === cF && (KF = null)
          };
          return cF.then(uF, (() => {
            uF(), IF === cF && (IF = null)
          })), cF
        },
        prefetch: async () => {
          sF || IF || await AF()
        },
        markTrapped: cF => (sF ??= FF.error("call", cF), sF),
        unload: () => {
          sF || !FF.reset || KF || (FF.reset(), IF = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new IF.U(IF(67055)),
      init: async FF => {
        await CF({
          module_or_path: FF
        }), dF = bF()
      },
      bindings: KF,
      error: (FF, cF) => new TF(FF, cF),
      reset: () => {
        xF(), dF = null
      }
    });

    function yF() {
      return XF.load()
    }

    function lF() {
      return XF.prefetch()
    }

    function HF(FF) {
      return XF.markTrapped(FF)
    }

    function OF() {
      XF.unload()
    }

    function UF() {
      return dF?.buffer.byteLength ?? 0
    }
  },
  8427: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(2729);
    const sF = {
      bloxd_wasm: () => "65b6462f4f21bc3a04e33243a2f3d17a20e97a7f5ef35962437ebdb345aea137",
      bloxd_wasm_client: () => "103f9f9909fcb7e3f109b25deeb0c3e04c92dc779b61b2132aac1fd1d275e828",
      bloxd_wasm_workers: () => "a05f7c5da708570c01406b15071b0e3a7a8b4510302e59d053bbd326079edc0a",
      bloxd_wasm_models: () => "ada32179b2873b037d6e7d34bc6d4cdd4dce73b7f837d408d1a1a7532bd07bca",
      bloxd_wasm_webgpu: () => "d90356f95d63016bcb6036ce46d4d3e20589e5593bcb507771f460c2fae4b49d",
      bloxd_wasm_webgl: () => "7d0a81ac3c6904bb8ebf520e9441b7932d104fd2614d3c5a5bbda7fdb70b77cb",
      bloxd_wasm_webgl1: () => "9aafc3b5e8ee90edd5a128c00739da723a4fab0bc16977b435ae4a27b1772124",
      bloxd_wasm_replay: () => "1cd2024318a57856bd96cf0d151086bfd7fb1662f0d28d023b3bd0e724d49461",
      bloxd_wasm_recorder: () => "3df11430bc8105dc00c7ae5d770724e31e2a010419ea0b66dd9e411987f69b5e",
      bloxd_wasm_anim: () => "a39e1d11f8b8c295335ebdc705ae4adab0ec7edb8d3e01321a439075a8307c71",
      bloxd_wasm_textures: () => "69c8552f80d0db4527ceeaee223d61c715c05bea1799cd54a2ab0e52799838c1",
      bloxd_wasm_shader_pack: () => "46f5d05b409af74fb15dd35a52a471d937fca7e042e7abaa505e97fdb9b708af"
    };
    var AF = IF(6362);

    function uF(FF) {
      const cF = Object.prototype.hasOwnProperty.call(sF, FF) ? sF[FF]() : void 0;
      if (void 0 !== cF) return {
        sha256: cF,
        onMismatch: AF.x
      };
      throw new KF.j(`${FF} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);