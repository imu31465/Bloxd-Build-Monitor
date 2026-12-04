export const id = 85;
export const ids = [85];
export const modules = {
  67071: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_replay_bg.3724261c46bbb77a5a90.wasm"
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
  },
  67062: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdReplayWasmError: () => TF,
      loadReplayModule: () => UF,
      markReplayTrapped: () => nF,
      replayMemoryBytes: () => mF,
      unloadReplayModule: () => hF
    });
    var KF = {};
    IF.r(KF), IF.d(KF, {
      mbF: () => sF,
      WoF: () => aF,
      BG: () => AF,
      default: () => xF,
      initSync: () => CF,
      wG: () => uF,
      qiF: () => iF,
      nbF: () => bF
    });
    class sF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, rF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        eF.s9Ec(FF, 0)
      }
      jbF(FF, cF, IF, KF, sF, AF) {
        eF.DoJc(this.__wbg_ptr, FF, cF, IF, KF, sF, AF)
      }
      close() {
        eF.CJtd(this.__wbg_ptr)
      }
      crop(FF, cF) {
        eF.snoy(this.__wbg_ptr, FF, cF)
      }
      EbF(FF, cF) {
        eF.Y9zW(this.__wbg_ptr, FF, cF)
      }
      WbF() {
        return eF.dgDZ(this.__wbg_ptr) >>> 0
      }
      gbF() {
        return eF.PAbi(this.__wbg_ptr) >>> 0
      }
      vbF() {
        return eF.jxvX(this.__wbg_ptr) >>> 0
      }
      FoF() {
        return eF.AS94(this.__wbg_ptr) >>> 0
      }
      wbF(FF, cF) {
        eF.BNfs(this.__wbg_ptr, FF, cF)
      }
      constructor() {
        const FF = eF.O8Z6();
        return this.__wbg_ptr = FF, rF.register(this, this.__wbg_ptr, this), this
      }
      open() {
        eF.InCv(this.__wbg_ptr)
      }
      lbF() {
        return eF.K0T0(this.__wbg_ptr) >>> 0
      }
      pause() {
        eF.uV9W(this.__wbg_ptr)
      }
      play() {
        eF.Oqo7(this.__wbg_ptr)
      }
      save() {
        return eF.BfVu(this.__wbg_ptr) >>> 0
      }
      coF() {
        eF.Prhk(this.__wbg_ptr)
      }
      seek(FF, cF) {
        eF.RYKX(this.__wbg_ptr, FF, cF)
      }
      KoF(FF) {
        eF.Fh4U(this.__wbg_ptr, FF)
      }
      NbF(FF, cF) {
        const IF = function(FF, cF) {
            const IF = cF(8 * FF.length, 8) >>> 0;
            return function() {
              null !== kF && 0 !== kF.byteLength || (kF = new Float64Array(eF.memory.buffer));
              return kF
            }().set(FF, IF / 8), DF = FF.length, IF
          }(cF, eF.ryca),
          KF = DF;
        eF.aUI8(this.__wbg_ptr, FF, IF, KF)
      }
      ZbF(FF, cF) {
        eF.TLkZ(this.__wbg_ptr, FF, cF)
      }
      IoF(FF) {
        eF.irUD(this.__wbg_ptr, FF)
      }
      stage(FF) {
        return eF.surb(this.__wbg_ptr, FF) >>> 0
      }
      step(FF, cF) {
        return eF.hXBF(this.__wbg_ptr, FF, cF) >>> 0
      }
    }

    function AF(FF, cF) {
      const IF = function(FF, cF, IF) {
          if (void 0 === IF) {
            const IF = pF.encode(FF),
              KF = cF(IF.length, 1) >>> 0;
            return zF().subarray(KF, KF + IF.length).set(IF), DF = IF.length, KF
          }
          let KF = FF.length,
            sF = cF(KF, 1) >>> 0;
          const AF = zF();
          let uF = 0;
          for (; uF < KF; uF++) {
            const cF = FF.charCodeAt(uF);
            if (cF > 127) break;
            AF[sF + uF] = cF
          }
          if (uF !== KF) {
            0 !== uF && (FF = FF.slice(uF)), sF = IF(sF, KF, KF = uF + 3 * FF.length, 1) >>> 0;
            const cF = zF().subarray(sF + uF, sF + KF);
            uF += pF.encodeInto(FF, cF).written, sF = IF(sF, KF, uF, 1) >>> 0
          }
          return DF = uF, sF
        }(FF, eF.ryca, eF.vizW),
        KF = DF,
        sF = eF.c1Lp(IF, KF, cF);
      if (sF[1]) throw SF(sF[0])
    }

    function uF() {
      eF.YZcf()
    }

    function iF() {
      return eF.cozs() >>> 0
    }

    function bF() {
      return SF(eF.SFNE())
    }

    function oF() {
      return {
        __proto__: null,
        scx7: {
          __proto__: null,
          jmPf: function(FF, cF) {
            return GF(Error(QF(FF, cF)))
          },
          Hk90: function() {
            return GF(eF.memory)
          },
          XDyo: function(FF, cF) {
            throw new Error(QF(FF, cF))
          },
          XrWq: function(FF, cF) {
            console.error(QF(FF, cF))
          },
          Razw: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sF.prototype[Symbol.dispose] = sF.prototype.free);
    const rF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => eF?.__wbg_replaymodule_free(FF, 1)));

    function GF(FF) {
      JF === BF.length && BF.push(BF.length + 1);
      const cF = JF;
      return JF = BF[cF], BF[cF] = FF, cF
    }
    let kF = null;

    function QF(FF, cF) {
      return function(FF, cF) {
        RF += cF, RF >= tF && (VF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), VF.decode(), RF = cF);
        return VF.decode(zF().subarray(FF, FF + cF))
      }(FF >>> 0, cF)
    }
    let YF = null;

    function zF() {
      return null !== YF && 0 !== YF.byteLength || (YF = new Uint8Array(eF.memory.buffer)), YF
    }
    let BF = new Array(1024).fill(void 0);
    BF.push(void 0, null, !0, !1);
    let JF = BF.length;

    function SF(FF) {
      const cF = function(FF) {
        return BF[FF]
      }(FF);
      return function(FF) {
        FF < 1028 || (BF[FF] = JF, JF = FF)
      }(FF), cF
    }
    let VF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    VF.decode();
    const tF = 2146435072;
    let RF = 0;
    const pF = new TextEncoder;
    "encodeInto" in pF || (pF.encodeInto = function(FF, cF) {
      const IF = pF.encode(FF);
      return cF.set(IF), {
        read: FF.length,
        written: IF.length
      }
    });
    let fF, MF, eF, DF = 0;

    function LF(FF, cF) {
      return MF = FF, eF = FF.exports, fF = cF, kF = null, YF = null, eF.nA4f(), eF
    }

    function CF(FF) {
      if (void 0 !== eF) return eF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const cF = oF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return LF(new WebAssembly.Instance(FF, cF), FF)
    }
    async function xF(FF) {
      if (void 0 !== eF) return eF;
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
      return LF(IF, KF)
    }

    function aF() {
      eF = void 0, MF = void 0, kF = null, YF = null, BF = new Array(1024).fill(void 0), BF.push(void 0, null, !0, !1), JF = BF.length
    }
    var qF = IF(2729),
      PF = IF(8427);
    class TF extends Error {
      stage;
      constructor(FF, cF) {
        super((0, qF.B)(FF, cF), {
          cause: cF
        }), this.name = "BloxdReplayWasmError", this.stage = FF
      }
    }
    let dF = null,
      XF = null,
      yF = Promise.resolve(),
      lF = 0,
      HF = null,
      OF = null;

    function UF() {
      if (OF) return Promise.reject(OF);
      if (XF) return XF;
      const FF = lF,
        cF = yF,
        sF = (async () => {
          let sF;
          await cF, dF ??= (0, qF.E)(new IF.U(IF(67071)), (0, PF.d)("bloxd_wasm_replay"));
          try {
            sF = await dF
          } catch (AF) {
            throw dF = null, new TF((0, qF.H)(AF), AF)
          }
          if (FF !== lF) throw new TF("instantiate", new Error("unloaded while loading"));
          try {
            await xF({
              module_or_path: sF
            })
          } catch (AF) {
            throw aF(), new TF("instantiate", AF)
          }
          if (FF !== lF) throw aF(), new TF("instantiate", new Error("unloaded while loading"));
          return HF = bF(), KF
        })();
      return XF = sF, yF = sF.catch((() => {})), sF.catch((() => {
        XF === sF && (XF = null)
      })), sF
    }

    function hF() {
      OF || ZF()
    }

    function mF() {
      return HF?.buffer.byteLength ?? 0
    }

    function nF(FF) {
      return OF || (OF = new TF("call", FF), ZF()), OF
    }

    function ZF() {
      lF++, aF(), XF = null, HF = null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);