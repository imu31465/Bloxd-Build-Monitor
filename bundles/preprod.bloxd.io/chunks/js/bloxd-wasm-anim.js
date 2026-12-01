export const id = 5;
export const ids = [5];
export const modules = {
  44454: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_anim_bg.f61c5b9e75da775bcb0e.wasm"
  },
  44447: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdAnimWasmError: () => aF,
      compileAnimationPackInWasm: () => nF
    });
    var HF = {};

    function oF(FF, jF, pF, HF, oF, vF) {
      const WF = JF(FF, mF.rRm2),
        tF = IF,
        KF = JF(jF, mF.rRm2),
        zF = IF,
        CF = JF(pF, mF.rRm2),
        qF = IF,
        gF = JF(HF, mF.rRm2),
        lF = IF,
        sF = JF(oF, mF.rRm2),
        ZF = IF;
      var RF = yF(vF) ? 0 : function(FF, jF) {
          const pF = jF(1 * FF.length, 1) >>> 0;
          return iF().set(FF, pF / 1), IF = FF.length, pF
        }(vF, mF.rRm2),
        hF = IF;
      const bF = mF.M19M(WF, tF, KF, zF, CF, qF, gF, lF, sF, ZF, RF, hF);
      if (bF[3]) throw DF(bF[2]);
      var OF, YF, XF = (OF = bF[0], YF = bF[1], OF >>>= 0, iF().subarray(OF / 1, OF / 1 + YF)).slice();
      return mF.gpX9(bF[0], 1 * bF[1], 1), XF
    }

    function vF(FF, jF) {
      const pF = RF(FF, mF.rRm2, mF.Td8x),
        HF = IF,
        oF = mF.qU2m(pF, HF, jF);
      if (oF[1]) throw DF(oF[0])
    }

    function WF() {
      mF.GQSc()
    }

    function tF() {
      return {
        __proto__: null,
        tDT2: {
          __proto__: null,
          nJuc: function(FF, jF) {
            return KF(Error(qF(FF, jF)))
          },
          hKS0: function(FF, jF) {
            const pF = lF(jF),
              HF = "string" === typeof pF ? pF : void 0;
            var oF = yF(HF) ? 0 : RF(HF, mF.rRm2, mF.Td8x),
              vF = IF;
            CF().setInt32(FF + 4, vF, !0), CF().setInt32(FF + 0, oF, !0)
          },
          udgp: function(FF, jF) {
            throw new Error(qF(FF, jF))
          },
          egIq: function(FF, jF) {
            console.error(qF(FF, jF))
          },
          xEPH: function(FF) {
            DF(FF)
          }
        }
      }
    }

    function KF(FF) {
      ZF === sF.length && sF.push(sF.length + 1);
      const jF = ZF;
      return ZF = sF[jF], sF[jF] = FF, jF
    }
    pF.r(HF), pF.d(HF, {
      XtF: () => oF,
      aq: () => vF,
      default: () => LF,
      initSync: () => TF,
      Vq: () => WF
    });
    let zF = null;

    function CF() {
      return null !== zF && zF.buffer === mF.memory.buffer || (zF = new DataView(mF.memory.buffer)), zF
    }

    function qF(FF, jF) {
      return function(FF, jF) {
        OF += jF, OF >= bF && (hF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), hF.decode(), OF = jF);
        return hF.decode(iF().subarray(FF, FF + jF))
      }(FF >>> 0, jF)
    }
    let gF = null;

    function iF() {
      return null !== gF && 0 !== gF.byteLength || (gF = new Uint8Array(mF.memory.buffer)), gF
    }

    function lF(FF) {
      return sF[FF]
    }
    let sF = new Array(1024).fill(void 0);
    sF.push(void 0, null, !0, !1);
    let ZF = sF.length;

    function yF(FF) {
      return void 0 === FF || null === FF
    }

    function JF(FF, jF) {
      const pF = jF(4 * FF.length, 4) >>> 0,
        HF = CF();
      for (let oF = 0; oF < FF.length; oF++) HF.setUint32(pF + 4 * oF, KF(FF[oF]), !0);
      return IF = FF.length, pF
    }

    function RF(FF, jF, pF) {
      if (void 0 === pF) {
        const pF = YF.encode(FF),
          HF = jF(pF.length, 1) >>> 0;
        return iF().subarray(HF, HF + pF.length).set(pF), IF = pF.length, HF
      }
      let HF = FF.length,
        oF = jF(HF, 1) >>> 0;
      const vF = iF();
      let WF = 0;
      for (; WF < HF; WF++) {
        const jF = FF.charCodeAt(WF);
        if (jF > 127) break;
        vF[oF + WF] = jF
      }
      if (WF !== HF) {
        0 !== WF && (FF = FF.slice(WF)), oF = pF(oF, HF, HF = WF + 3 * FF.length, 1) >>> 0;
        const jF = iF().subarray(oF + WF, oF + HF);
        WF += YF.encodeInto(FF, jF).written, oF = pF(oF, HF, WF, 1) >>> 0
      }
      return IF = WF, oF
    }

    function DF(FF) {
      const jF = lF(FF);
      return function(FF) {
        FF < 1028 || (sF[FF] = ZF, ZF = FF)
      }(FF), jF
    }
    let hF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    hF.decode();
    const bF = 2146435072;
    let OF = 0;
    const YF = new TextEncoder;
    "encodeInto" in YF || (YF.encodeInto = function(FF, jF) {
      const pF = YF.encode(FF);
      return jF.set(pF), {
        read: FF.length,
        written: pF.length
      }
    });
    let XF, QF, mF, IF = 0;

    function MF(FF, jF) {
      return QF = FF, mF = FF.exports, XF = jF, zF = null, gF = null, mF.twh2(), mF
    }

    function TF(FF) {
      if (void 0 !== mF) return mF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jF = tF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return MF(new WebAssembly.Instance(FF, jF), FF)
    }
    async function LF(FF) {
      if (void 0 !== mF) return mF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jF = tF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: pF,
        module: HF
      } = await async function(FF, jF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, jF)
          } catch (pF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw pF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", pF)
          }
          const HF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(HF, jF)
        } {
          const pF = await WebAssembly.instantiate(FF, jF);
          return pF instanceof WebAssembly.Instance ? {
            instance: pF,
            module: FF
          } : pF
        }
      }(await FF, jF);
      return MF(pF, HF)
    }
    var xF = pF(2533),
      fF = pF(7963);
    class aF extends Error {
      stage;
      constructor(FF, jF) {
        super((0, xF.E)(FF, jF), {
          cause: jF
        }), this.name = "BloxdAnimWasmError", this.stage = FF
      }
    }
    let VF = null,
      EF = null;

    function dF() {
      if (EF) throw EF
    }
    async function nF(FF, jF, oF) {
      dF();
      const vF = await (VF ??= (async () => {
        let FF;
        try {
          FF = await (0, xF.H)(new pF.U(pF(44454)), (0, fF.e)("bloxd_wasm_anim"))
        } catch (jF) {
          throw new aF((0, xF.M)(jF), jF)
        }
        try {
          await LF({
            module_or_path: FF
          })
        } catch (jF) {
          throw new aF("instantiate", jF)
        }
        return HF
      })(), VF.catch((() => {
        VF = null
      })), VF);
      dF();
      try {
        return vF.XtF(Object.entries(FF).flat(), [...jF.mobTypes], [...jF.vehicleTypes], [...jF.mobAiStates], [...jF.playerPoses], "builtIns" in oF ? oF.builtIns : void 0)
      } catch (WF) {
        const FF = new aF("call", WF);
        throw WF instanceof WebAssembly.RuntimeError && (EF = FF), FF
      }
    }
  },
  7963: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(2533);
    const oF = {
      bloxd_wasm: () => "4ef99a1ea7c443af7eb69887bc22fa1c23920e4fa0f1d714f8b328de0db1b19f",
      bloxd_wasm_client: () => "e0bc2802fed16e5adba07f845c1addd2cb04d3200872330953c5d61d476b1495",
      bloxd_wasm_workers: () => "60b6b2e21352988af43eb645316c514bf518a1029a27f3d24e5c868b23459acc",
      bloxd_wasm_models: () => "ad5776236beb718ac3b9b09ec4fc233bb99d1ae15dc5ff42f4a8f651bec4664e",
      bloxd_wasm_webgpu: () => "0b3797c7a18b48539cd7be2dfff6eae2ec670117bcd2d874a650b17f05a2aa21",
      bloxd_wasm_webgl: () => "80ea3729d43beec0091990fec794209ea26b16ce06a1ef9774641e8a42d096d1",
      bloxd_wasm_webgl1: () => "e51efee239cd3c12d07f2eadc0dc84cb65ceb46a8121cf4f56cc2482dc0d1424",
      bloxd_wasm_replay: () => "892d9f2661aecd10794b0acfc35d8379324aa150db020c743de5c60762998c00",
      bloxd_wasm_recorder: () => "1de89bee09e062a370a08e1ba9153d66282dffccc2094b62f31c5ebec4cd051b",
      bloxd_wasm_anim: () => "37e13531a4d11468dc8c8fe9fa8dc65a211907244ad6898f705e33bbee1c7499",
      bloxd_wasm_textures: () => "d8591e5ab599e7343ec3b4cde5eb403ebb5ae64ffd9444a5543a9ec2fa12cb15",
      bloxd_wasm_shader_pack: () => "15780da8382838323f048e2150c1e8bfcfa1e0724c01ac6232a54d6c16de7c1f"
    };
    var vF = pF(5933);

    function WF(FF) {
      const jF = Object.prototype.hasOwnProperty.call(oF, FF) ? oF[FF]() : void 0;
      if (void 0 !== jF) return {
        sha256: jF,
        onMismatch: vF.y
      };
      throw new HF.f(`${FF} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);