export const id = 5;
export const ids = [5];
export const modules = {
  46990: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_anim_bg.3e58487f1f2f1299bda8.wasm"
  },
  46984: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdAnimWasmError: () => jI,
      compileAnimationPackInWasm: () => tI
    });
    var pI = {};

    function rI(II, JI, iI, pI, rI, mI) {
      const EI = HI(II, FI.sEGA),
        gI = NI,
        wI = HI(JI, FI.sEGA),
        MI = NI,
        uI = HI(iI, FI.sEGA),
        xI = NI,
        kI = HI(pI, FI.sEGA),
        PI = NI,
        DI = HI(rI, FI.sEGA),
        LI = NI;
      var qI = XI(mI) ? 0 : function(II, JI) {
          const iI = JI(1 * II.length, 1) >>> 0;
          return eI().set(II, iI / 1), NI = II.length, iI
        }(mI, FI.sEGA),
        ZI = NI;
      const KI = FI.nLPP(EI, gI, wI, MI, uI, xI, kI, PI, DI, LI, qI, ZI);
      if (KI[3]) throw hI(KI[2]);
      var yI, cI, nI = (yI = KI[0], cI = KI[1], yI >>>= 0, eI().subarray(yI / 1, yI / 1 + cI)).slice();
      return FI.Qb59(KI[0], 1 * KI[1], 1), nI
    }

    function mI(II, JI) {
      const iI = qI(II, FI.sEGA, FI.IzA7),
        pI = NI,
        rI = FI.ru08(iI, pI, JI);
      if (rI[1]) throw hI(rI[0])
    }

    function EI() {
      FI.tHbb()
    }

    function gI() {
      return {
        __proto__: null,
        soRh: {
          __proto__: null,
          V88O: function(II, JI) {
            return wI(Error(xI(II, JI)))
          },
          Gd2h: function(II, JI) {
            const iI = PI(JI),
              pI = "string" === typeof iI ? iI : void 0;
            var rI = XI(pI) ? 0 : qI(pI, FI.sEGA, FI.IzA7),
              mI = NI;
            uI().setInt32(II + 4, mI, !0), uI().setInt32(II + 0, rI, !0)
          },
          m2kh: function(II, JI) {
            throw new Error(xI(II, JI))
          },
          U9ET: function(II, JI) {
            console.error(xI(II, JI))
          },
          oO2M: function(II) {
            hI(II)
          }
        }
      }
    }

    function wI(II) {
      LI === DI.length && DI.push(DI.length + 1);
      const JI = LI;
      return LI = DI[JI], DI[JI] = II, JI
    }
    iI.r(pI), iI.d(pI, {
      SJI: () => rI,
      op: () => mI,
      default: () => bI,
      initSync: () => VI,
      Or: () => EI
    });
    let MI = null;

    function uI() {
      return null !== MI && MI.buffer === FI.memory.buffer || (MI = new DataView(FI.memory.buffer)), MI
    }

    function xI(II, JI) {
      return function(II, JI) {
        yI += JI, yI >= KI && (ZI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ZI.decode(), yI = JI);
        return ZI.decode(eI().subarray(II, II + JI))
      }(II >>> 0, JI)
    }
    let kI = null;

    function eI() {
      return null !== kI && 0 !== kI.byteLength || (kI = new Uint8Array(FI.memory.buffer)), kI
    }

    function PI(II) {
      return DI[II]
    }
    let DI = new Array(1024).fill(void 0);
    DI.push(void 0, null, !0, !1);
    let LI = DI.length;

    function XI(II) {
      return void 0 === II || null === II
    }

    function HI(II, JI) {
      const iI = JI(4 * II.length, 4) >>> 0,
        pI = uI();
      for (let rI = 0; rI < II.length; rI++) pI.setUint32(iI + 4 * rI, wI(II[rI]), !0);
      return NI = II.length, iI
    }

    function qI(II, JI, iI) {
      if (void 0 === iI) {
        const iI = cI.encode(II),
          pI = JI(iI.length, 1) >>> 0;
        return eI().subarray(pI, pI + iI.length).set(iI), NI = iI.length, pI
      }
      let pI = II.length,
        rI = JI(pI, 1) >>> 0;
      const mI = eI();
      let EI = 0;
      for (; EI < pI; EI++) {
        const JI = II.charCodeAt(EI);
        if (JI > 127) break;
        mI[rI + EI] = JI
      }
      if (EI !== pI) {
        0 !== EI && (II = II.slice(EI)), rI = iI(rI, pI, pI = EI + 3 * II.length, 1) >>> 0;
        const JI = eI().subarray(rI + EI, rI + pI);
        EI += cI.encodeInto(II, JI).written, rI = iI(rI, pI, EI, 1) >>> 0
      }
      return NI = EI, rI
    }

    function hI(II) {
      const JI = PI(II);
      return function(II) {
        II < 1028 || (DI[II] = LI, LI = II)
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
      return CI = II, FI = II.exports, nI = JI, MI = null, kI = null, FI.Zb0b(), FI
    }

    function VI(II) {
      if (void 0 !== FI) return FI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JI = gI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return AI(new WebAssembly.Instance(II, JI), II)
    }
    async function bI(II) {
      if (void 0 !== FI) return FI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JI = gI();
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
    var WI = iI(3461),
      GI = iI(9872);
    class jI extends Error {
      stage;
      constructor(II, JI) {
        super((0, WI.u)(II, JI), {
          cause: JI
        }), this.name = "BloxdAnimWasmError", this.stage = II
      }
    }
    let oI = null,
      fI = null;

    function sI() {
      if (fI) throw fI
    }
    async function tI(II, JI, rI) {
      sI();
      const mI = await (oI ??= (async () => {
        let II;
        try {
          II = await (0, WI.y)(new iI.U(iI(46990)), (0, GI.c)("bloxd_wasm_anim", "optional"))
        } catch (JI) {
          throw new jI((0, WI.D)(JI), JI)
        }
        try {
          await bI({
            module_or_path: II
          })
        } catch (JI) {
          throw new jI("instantiate", JI)
        }
        return pI
      })(), oI.catch((() => {
        oI = null
      })), oI);
      sI();
      try {
        return mI.SJI(Object.entries(II).flat(), [...JI.mobTypes], [...JI.vehicleTypes], [...JI.mobAiStates], [...JI.playerPoses], "builtIns" in rI ? rI.builtIns : void 0)
      } catch (EI) {
        const II = new jI("call", EI);
        throw EI instanceof WebAssembly.RuntimeError && (fI = II), II
      }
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