export const id = 5;
export const ids = [5];
export const modules = {
  45232: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_anim_bg.2cae66284b4f98464a42.wasm"
  },
  45224: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdAnimWasmError: () => dF,
      compileAnimationPackInWasm: () => HF
    });
    var KF = {};

    function sF(FF, cF, IF, KF, sF, AF) {
      const uF = SF(FF, LF.mpGV),
        iF = CF,
        bF = SF(cF, LF.mpGV),
        oF = CF,
        rF = SF(IF, LF.mpGV),
        GF = CF,
        kF = SF(KF, LF.mpGV),
        YF = CF,
        zF = SF(sF, LF.mpGV),
        BF = CF;
      var VF = JF(AF) ? 0 : function(FF, cF) {
          const IF = cF(1 * FF.length, 1) >>> 0;
          return QF().set(FF, IF / 1), CF = FF.length, IF
        }(AF, LF.mpGV),
        RF = CF;
      const pF = LF.ewmH(uF, iF, bF, oF, rF, GF, kF, YF, zF, BF, VF, RF);
      if (pF[3]) throw tF(pF[2]);
      var fF, MF, eF = (fF = pF[0], MF = pF[1], fF >>>= 0, QF().subarray(fF / 1, fF / 1 + MF)).slice();
      return LF.H7xD(pF[0], 1 * pF[1], 1), eF
    }

    function AF(FF, cF) {
      const IF = VF(FF, LF.mpGV, LF.ADvh),
        KF = CF,
        sF = LF.O9dC(IF, KF, cF);
      if (sF[1]) throw tF(sF[0])
    }

    function uF() {
      LF.ihvC()
    }

    function iF() {
      return {
        __proto__: null,
        belC: {
          __proto__: null,
          pino: function(FF, cF) {
            return bF(Error(GF(FF, cF)))
          },
          cAYT: function(FF, cF) {
            const IF = YF(cF),
              KF = "string" === typeof IF ? IF : void 0;
            var sF = JF(KF) ? 0 : VF(KF, LF.mpGV, LF.ADvh),
              AF = CF;
            rF().setInt32(FF + 4, AF, !0), rF().setInt32(FF + 0, sF, !0)
          },
          XIY1: function(FF, cF) {
            throw new Error(GF(FF, cF))
          },
          Mssb: function(FF, cF) {
            console.error(GF(FF, cF))
          },
          LQ7f: function(FF) {
            tF(FF)
          }
        }
      }
    }

    function bF(FF) {
      BF === zF.length && zF.push(zF.length + 1);
      const cF = BF;
      return BF = zF[cF], zF[cF] = FF, cF
    }
    IF.r(KF), IF.d(KF, {
      CbF: () => sF,
      BG: () => AF,
      default: () => qF,
      initSync: () => aF,
      wG: () => uF
    });
    let oF = null;

    function rF() {
      return null !== oF && oF.buffer === LF.memory.buffer || (oF = new DataView(LF.memory.buffer)), oF
    }

    function GF(FF, cF) {
      return function(FF, cF) {
        fF += cF, fF >= pF && (RF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), RF.decode(), fF = cF);
        return RF.decode(QF().subarray(FF, FF + cF))
      }(FF >>> 0, cF)
    }
    let kF = null;

    function QF() {
      return null !== kF && 0 !== kF.byteLength || (kF = new Uint8Array(LF.memory.buffer)), kF
    }

    function YF(FF) {
      return zF[FF]
    }
    let zF = new Array(1024).fill(void 0);
    zF.push(void 0, null, !0, !1);
    let BF = zF.length;

    function JF(FF) {
      return void 0 === FF || null === FF
    }

    function SF(FF, cF) {
      const IF = cF(4 * FF.length, 4) >>> 0,
        KF = rF();
      for (let sF = 0; sF < FF.length; sF++) KF.setUint32(IF + 4 * sF, bF(FF[sF]), !0);
      return CF = FF.length, IF
    }

    function VF(FF, cF, IF) {
      if (void 0 === IF) {
        const IF = MF.encode(FF),
          KF = cF(IF.length, 1) >>> 0;
        return QF().subarray(KF, KF + IF.length).set(IF), CF = IF.length, KF
      }
      let KF = FF.length,
        sF = cF(KF, 1) >>> 0;
      const AF = QF();
      let uF = 0;
      for (; uF < KF; uF++) {
        const cF = FF.charCodeAt(uF);
        if (cF > 127) break;
        AF[sF + uF] = cF
      }
      if (uF !== KF) {
        0 !== uF && (FF = FF.slice(uF)), sF = IF(sF, KF, KF = uF + 3 * FF.length, 1) >>> 0;
        const cF = QF().subarray(sF + uF, sF + KF);
        uF += MF.encodeInto(FF, cF).written, sF = IF(sF, KF, uF, 1) >>> 0
      }
      return CF = uF, sF
    }

    function tF(FF) {
      const cF = YF(FF);
      return function(FF) {
        FF < 1028 || (zF[FF] = BF, BF = FF)
      }(FF), cF
    }
    let RF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RF.decode();
    const pF = 2146435072;
    let fF = 0;
    const MF = new TextEncoder;
    "encodeInto" in MF || (MF.encodeInto = function(FF, cF) {
      const IF = MF.encode(FF);
      return cF.set(IF), {
        read: FF.length,
        written: IF.length
      }
    });
    let eF, DF, LF, CF = 0;

    function xF(FF, cF) {
      return DF = FF, LF = FF.exports, eF = cF, oF = null, kF = null, LF.GU5W(), LF
    }

    function aF(FF) {
      if (void 0 !== LF) return LF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const cF = iF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return xF(new WebAssembly.Instance(FF, cF), FF)
    }
    async function qF(FF) {
      if (void 0 !== LF) return LF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const cF = iF();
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
      return xF(IF, KF)
    }
    var PF = IF(2729),
      TF = IF(8427);
    class dF extends Error {
      stage;
      constructor(FF, cF) {
        super((0, PF.B)(FF, cF), {
          cause: cF
        }), this.name = "BloxdAnimWasmError", this.stage = FF
      }
    }
    let XF = null,
      yF = null;

    function lF() {
      if (yF) throw yF
    }
    async function HF(FF, cF, sF) {
      lF();
      const AF = await (XF ??= (async () => {
        let FF;
        try {
          FF = await (0, PF.E)(new IF.U(IF(45232)), (0, TF.d)("bloxd_wasm_anim"))
        } catch (cF) {
          throw new dF((0, PF.H)(cF), cF)
        }
        try {
          await qF({
            module_or_path: FF
          })
        } catch (cF) {
          throw new dF("instantiate", cF)
        }
        return KF
      })(), XF.catch((() => {
        XF = null
      })), XF);
      lF();
      try {
        return AF.CbF(Object.entries(FF).flat(), [...cF.mobTypes], [...cF.vehicleTypes], [...cF.mobAiStates], [...cF.playerPoses], "builtIns" in sF ? sF.builtIns : void 0)
      } catch (uF) {
        const FF = new dF("call", uF);
        throw uF instanceof WebAssembly.RuntimeError && (yF = FF), FF
      }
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