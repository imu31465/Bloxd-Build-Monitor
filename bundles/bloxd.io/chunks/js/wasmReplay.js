export const id = 95;
export const ids = [95];
export const modules = {
  66785: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_replay_bg.66ac29b567162ddbfe7d.wasm"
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
  },
  66782: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdReplayWasmError: () => sI,
      loadReplayModule: () => YI,
      markReplayTrapped: () => UI,
      replayMemoryBytes: () => QI,
      unloadReplayModule: () => RI
    });
    var pI = {};
    iI.r(pI), iI.d(pI, {
      MiI: () => rI,
      fk: () => jI,
      op: () => mI,
      default: () => GI,
      initSync: () => WI,
      Or: () => EI,
      dII: () => gI,
      uiI: () => wI
    });
    class rI {
      __destroy_into_raw() {
        this.__wbg_generation !== uI && kI("MiI");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, eI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== uI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        AI.LgoD(II, 0)
      }
      eiI(II, JI, iI, pI, rI, mI) {
        this.__wbg_generation !== uI && kI("MiI"), AI.F7se(this.__wbg_ptr, II, JI, iI, pI, rI, mI)
      }
      close() {
        this.__wbg_generation !== uI && kI("MiI"), AI.wwfe(this.__wbg_ptr)
      }
      crop(II, JI) {
        this.__wbg_generation !== uI && kI("MiI"), AI.XQPQ(this.__wbg_ptr, II, JI)
      }
      LiI(II, JI) {
        this.__wbg_generation !== uI && kI("MiI"), AI.QEl9(this.__wbg_ptr, II, JI)
      }
      HiI() {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.NO4b(this.__wbg_ptr) >>> 0
      }
      XiI() {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.yw7B(this.__wbg_ptr) >>> 0
      }
      qiI() {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.LsDt(this.__wbg_ptr) >>> 0
      }
      hiI() {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.EnXS(this.__wbg_ptr) >>> 0
      }
      DiI(II, JI) {
        this.__wbg_generation !== uI && kI("MiI"), AI.A2Uv(this.__wbg_ptr, II, JI)
      }
      constructor() {
        const II = AI.hI8S();
        return this.__wbg_ptr = II, this.__wbg_generation = uI, eI.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== uI && kI("MiI"), AI.QdiB(this.__wbg_ptr)
      }
      miI() {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.B0il(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== uI && kI("MiI"), AI.Efnd(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== uI && kI("MiI"), AI.cbcx(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.Eev2(this.__wbg_ptr) >>> 0
      }
      ZiI() {
        this.__wbg_generation !== uI && kI("MiI"), AI.Mcpc(this.__wbg_ptr)
      }
      seek(II, JI) {
        this.__wbg_generation !== uI && kI("MiI"), AI.vClF(this.__wbg_ptr, II, JI)
      }
      yiI(II) {
        this.__wbg_generation !== uI && kI("MiI"), AI.Crho(this.__wbg_ptr, II)
      }
      xiI(II) {
        this.__wbg_generation !== uI && kI("MiI");
        const JI = ZI(II, AI.BIBm, AI.pnkp),
          iI = VI;
        AI.AhTu(this.__wbg_ptr, JI, iI)
      }
      PiI(II, JI) {
        this.__wbg_generation !== uI && kI("MiI");
        const iI = function(II, JI) {
            const iI = JI(8 * II.length, 8) >>> 0;
            return function() {
              null !== DI && 0 !== DI.byteLength || (DI = new Float64Array(AI.memory.buffer));
              return DI
            }().set(II, iI / 8), VI = II.length, iI
          }(JI, AI.BIBm),
          pI = VI;
        AI.c9vV(this.__wbg_ptr, II, iI, pI)
      }
      kiI(II, JI) {
        this.__wbg_generation !== uI && kI("MiI"), AI.t9HY(this.__wbg_ptr, II, JI)
      }
      KiI(II) {
        this.__wbg_generation !== uI && kI("MiI"), AI.eHSM(this.__wbg_ptr, II)
      }
      stage(II) {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.zcXn(this.__wbg_ptr, II) >>> 0
      }
      step(II, JI) {
        this.__wbg_generation !== uI && kI("MiI");
        return AI.ZhEQ(this.__wbg_ptr, II, JI) >>> 0
      }
    }

    function mI(II, JI) {
      const iI = ZI(II, AI.BIBm, AI.pnkp),
        pI = VI,
        rI = AI.phuv(iI, pI, JI);
      if (rI[1]) throw KI(rI[0])
    }

    function EI() {
      AI.xkzD()
    }

    function gI() {
      return AI.iwA1() >>> 0
    }

    function wI() {
      return KI(AI.avDC())
    }

    function MI() {
      return {
        __proto__: null,
        B4rd: {
          __proto__: null,
          W1hK: function(II, JI) {
            return PI(Error(LI(II, JI)))
          },
          mvcl: function() {
            return PI(AI.memory)
          },
          D7lM: function(II, JI) {
            throw new Error(LI(II, JI))
          },
          A0lg: function(II, JI) {
            console.error(LI(II, JI))
          },
          LFO6: function() {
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
        JI === uI && void 0 !== AI && II(iI)
      }))
    }

    function kI(II) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${II} was used after its instance was recycled (__wbg_reset)`)
    }
    let eI = xI((II => AI.LgoD(II, 1)));

    function PI(II) {
      hI === qI.length && qI.push(qI.length + 1);
      const JI = hI;
      return hI = qI[JI], qI[JI] = II, JI
    }
    let DI = null;

    function LI(II, JI) {
      return function(II, JI) {
        nI += JI, nI >= cI && (yI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), yI.decode(), nI = JI);
        return yI.decode(HI().subarray(II, II + JI))
      }(II >>> 0, JI)
    }
    let XI = null;

    function HI() {
      return null !== XI && 0 !== XI.byteLength || (XI = new Uint8Array(AI.memory.buffer)), XI
    }
    let qI = new Array(1024).fill(void 0);
    qI.push(void 0, null, !0, !1);
    let hI = qI.length;

    function ZI(II, JI, iI) {
      if (void 0 === iI) {
        const iI = CI.encode(II),
          pI = JI(iI.length, 1) >>> 0;
        return HI().subarray(pI, pI + iI.length).set(iI), VI = iI.length, pI
      }
      let pI = II.length,
        rI = JI(pI, 1) >>> 0;
      const mI = HI();
      let EI = 0;
      for (; EI < pI; EI++) {
        const JI = II.charCodeAt(EI);
        if (JI > 127) break;
        mI[rI + EI] = JI
      }
      if (EI !== pI) {
        0 !== EI && (II = II.slice(EI)), rI = iI(rI, pI, pI = EI + 3 * II.length, 1) >>> 0;
        const JI = HI().subarray(rI + EI, rI + pI);
        EI += CI.encodeInto(II, JI).written, rI = iI(rI, pI, EI, 1) >>> 0
      }
      return VI = EI, rI
    }

    function KI(II) {
      const JI = function(II) {
        return qI[II]
      }(II);
      return function(II) {
        II < 1028 || (qI[II] = hI, hI = II)
      }(II), JI
    }
    let yI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    yI.decode();
    const cI = 2146435072;
    let nI = 0;
    const CI = new TextEncoder;
    "encodeInto" in CI || (CI.encodeInto = function(II, JI) {
      const iI = CI.encode(II);
      return JI.set(iI), {
        read: II.length,
        written: iI.length
      }
    });
    let FI, NI, AI, VI = 0;

    function bI(II, JI) {
      return NI = II, AI = II.exports, FI = JI, DI = null, XI = null, AI.rjRr(), AI
    }

    function WI(II) {
      if (void 0 !== AI) return AI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JI = MI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return bI(new WebAssembly.Instance(II, JI), II)
    }
    async function GI(II) {
      if (void 0 !== AI) return AI;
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
      return bI(iI, pI)
    }

    function jI() {
      AI = void 0, NI = void 0, DI = null, XI = null, qI = new Array(1024).fill(void 0), qI.push(void 0, null, !0, !1), hI = qI.length, uI++, eI = xI((II => AI.LgoD(II, 1)))
    }
    var oI = iI(3461),
      fI = iI(9872);
    class sI extends Error {
      stage;
      constructor(II, JI) {
        super((0, oI.u)(II, JI), {
          cause: JI
        }), this.name = "BloxdReplayWasmError", this.stage = II
      }
    }
    let tI = null,
      SI = null,
      TI = Promise.resolve(),
      dI = 0,
      aI = null,
      OI = null;

    function YI() {
      if (OI) return Promise.reject(OI);
      if (SI) return SI;
      const II = dI,
        JI = TI,
        rI = (async () => {
          let rI;
          await JI, tI ??= (0, oI.y)(new iI.U(iI(66785)), (0, fI.c)("bloxd_wasm_replay", "optional"));
          try {
            rI = await tI
          } catch (mI) {
            throw tI = null, new sI((0, oI.D)(mI), mI)
          }
          if (II !== dI) throw new sI("instantiate", new Error("unloaded while loading"));
          try {
            await GI({
              module_or_path: rI
            })
          } catch (mI) {
            throw jI(), new sI("instantiate", mI)
          }
          if (II !== dI) throw jI(), new sI("instantiate", new Error("unloaded while loading"));
          return aI = wI(), pI
        })();
      return SI = rI, TI = rI.catch((() => {})), rI.catch((() => {
        SI === rI && (SI = null)
      })), rI
    }

    function RI() {
      OI || lI()
    }

    function QI() {
      return aI?.buffer.byteLength ?? 0
    }

    function UI(II) {
      return OI || (OI = new sI("call", II), lI()), OI
    }

    function lI() {
      dI++, jI(), SI = null, aI = null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);