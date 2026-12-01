export const id = 81;
export const ids = [81];
export const modules = {
  65728: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_recorder_bg.835bbc7fd8c3df350d34.wasm"
  },
  65722: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdRecorderWasmError: () => fF,
      RECORDER_MODULE_ID: () => xF,
      loadRecorderModule: () => EF,
      markRecorderTrapped: () => nF,
      prefetchRecorderModule: () => dF,
      recorderMemoryBytes: () => AF,
      unloadRecorderModule: () => BF
    });
    var HF = {};
    pF.r(HF), pF.d(HF, {
      dtF: () => oF,
      cKF: () => MF,
      aq: () => vF,
      default: () => IF,
      initSync: () => mF,
      Vq: () => WF,
      MWF: () => tF,
      xtF: () => KF
    });
    class oF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        YF.vtoV(FF, 0)
      }
      busy() {
        return 0 !== YF.iqb6(this.__wbg_ptr)
      }
      command(FF, jF) {
        return 0 !== YF.q8Sr(this.__wbg_ptr, FF, jF)
      }
      ftF(FF) {
        return YF.Gmcl(this.__wbg_ptr, FF) >>> 0
      }
      LtF() {
        YF.hCAY(this.__wbg_ptr)
      }
      TtF() {
        return YF.H04y(this.__wbg_ptr) >>> 0
      }
      MtF() {
        return YF.BRXc(this.__wbg_ptr)
      }
      VtF() {
        return YF.FEd3(this.__wbg_ptr) >>> 0
      }
      EtF() {
        return YF.EW5k(this.__wbg_ptr) >>> 0
      }
      feed(FF) {
        return YF.XHzi(this.__wbg_ptr, FF) >>> 0
      }
      constructor() {
        const FF = YF.MBTW();
        return this.__wbg_ptr = FF, CF.register(this, this.__wbg_ptr, this), this
      }
      atF() {
        return YF.UiBj(this.__wbg_ptr) >>> 0
      }
      uKF() {
        return YF.Tr1b(this.__wbg_ptr) >>> 0
      }
      ItF(FF, jF, pF) {
        return 0 !== YF.O8dc(this.__wbg_ptr, FF, jF, pF)
      }
      stage(FF) {
        return YF.tZe5(this.__wbg_ptr, FF) >>> 0
      }
      step() {
        return YF.ZGbo(this.__wbg_ptr) >>> 0
      }
    }

    function vF(FF, jF) {
      const pF = function(FF, jF, pF) {
          if (void 0 === pF) {
            const pF = hF.encode(FF),
              HF = jF(pF.length, 1) >>> 0;
            return lF().subarray(HF, HF + pF.length).set(pF), XF = pF.length, HF
          }
          let HF = FF.length,
            oF = jF(HF, 1) >>> 0;
          const vF = lF();
          let WF = 0;
          for (; WF < HF; WF++) {
            const jF = FF.charCodeAt(WF);
            if (jF > 127) break;
            vF[oF + WF] = jF
          }
          if (WF !== HF) {
            0 !== WF && (FF = FF.slice(WF)), oF = pF(oF, HF, HF = WF + 3 * FF.length, 1) >>> 0;
            const jF = lF().subarray(oF + WF, oF + HF);
            WF += hF.encodeInto(FF, jF).written, oF = pF(oF, HF, WF, 1) >>> 0
          }
          return XF = WF, oF
        }(FF, YF.VBRr, YF.Jtvi),
        HF = XF,
        oF = YF.d23E(pF, HF, jF);
      if (oF[1]) throw yF(oF[0])
    }

    function WF() {
      YF.ueYX()
    }

    function tF() {
      return YF.uPgH() >>> 0
    }

    function KF() {
      return yF(YF.QcG0())
    }

    function zF() {
      return {
        __proto__: null,
        t8pB: {
          __proto__: null,
          krXi: function(FF, jF) {
            return qF(Error(gF(FF, jF)))
          },
          zpF5: function() {
            return qF(YF.memory)
          },
          yfeM: function(FF, jF) {
            throw new Error(gF(FF, jF))
          },
          IhJ3: function(FF, jF) {
            console.error(gF(FF, jF))
          },
          a7io: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (oF.prototype[Symbol.dispose] = oF.prototype.free);
    const CF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => YF?.__wbg_recordermodule_free(FF, 1)));

    function qF(FF) {
      ZF === sF.length && sF.push(sF.length + 1);
      const jF = ZF;
      return ZF = sF[jF], sF[jF] = FF, jF
    }

    function gF(FF, jF) {
      return function(FF, jF) {
        DF += jF, DF >= RF && (JF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), JF.decode(), DF = jF);
        return JF.decode(lF().subarray(FF, FF + jF))
      }(FF >>> 0, jF)
    }
    let iF = null;

    function lF() {
      return null !== iF && 0 !== iF.byteLength || (iF = new Uint8Array(YF.memory.buffer)), iF
    }
    let sF = new Array(1024).fill(void 0);
    sF.push(void 0, null, !0, !1);
    let ZF = sF.length;

    function yF(FF) {
      const jF = function(FF) {
        return sF[FF]
      }(FF);
      return function(FF) {
        FF < 1028 || (sF[FF] = ZF, ZF = FF)
      }(FF), jF
    }
    let JF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    JF.decode();
    const RF = 2146435072;
    let DF = 0;
    const hF = new TextEncoder;
    "encodeInto" in hF || (hF.encodeInto = function(FF, jF) {
      const pF = hF.encode(FF);
      return jF.set(pF), {
        read: FF.length,
        written: pF.length
      }
    });
    let bF, OF, YF, XF = 0;

    function QF(FF, jF) {
      return OF = FF, YF = FF.exports, bF = jF, iF = null, YF.hvOL(), YF
    }

    function mF(FF) {
      if (void 0 !== YF) return YF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jF = zF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return QF(new WebAssembly.Instance(FF, jF), FF)
    }
    async function IF(FF) {
      if (void 0 !== YF) return YF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jF = zF();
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
      return QF(pF, HF)
    }

    function MF() {
      YF = void 0, OF = void 0, iF = null, sF = new Array(1024).fill(void 0), sF.push(void 0, null, !0, !1), ZF = sF.length
    }
    var TF = pF(2533),
      LF = pF(7963);
    const xF = 2;
    class fF extends Error {
      stage;
      constructor(FF, jF) {
        super((0, TF.E)(FF, jF), {
          cause: jF
        }), this.name = "BloxdRecorderWasmError", this.stage = FF
      }
    }
    let aF = null;
    const VF = function(FF) {
      let jF = null,
        pF = null,
        HF = null,
        oF = null;
      const vF = async () => {
        let pF = null;
        try {
          return pF = jF ??= (0, TF.H)(FF.url(), (0, LF.e)(FF.name)), await pF
        } catch (HF) {
          throw jF === pF && (jF = null), FF.error((0, TF.M)(HF), HF)
        }
      };
      return {
        load: () => {
          if (oF) return Promise.reject(oF);
          if (pF) return pF;
          const jF = (async () => {
            const jF = await vF();
            try {
              await FF.init(jF)
            } catch (pF) {
              throw FF.error("instantiate", pF)
            }
            return FF.bindings
          })();
          pF = jF, HF = jF;
          const WF = () => {
            HF === jF && (HF = null)
          };
          return jF.then(WF, (() => {
            WF(), pF === jF && (pF = null)
          })), jF
        },
        prefetch: async () => {
          oF || pF || await vF()
        },
        markTrapped: jF => (oF ??= FF.error("call", jF), oF),
        unload: () => {
          oF || !FF.reset || HF || (FF.reset(), pF = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new pF.U(pF(65728)),
      init: async FF => {
        await IF({
          module_or_path: FF
        }), aF = KF()
      },
      bindings: HF,
      error: (FF, jF) => new fF(FF, jF),
      reset: () => {
        MF(), aF = null
      }
    });

    function EF() {
      return VF.load()
    }

    function dF() {
      return VF.prefetch()
    }

    function nF(FF) {
      return VF.markTrapped(FF)
    }

    function BF() {
      VF.unload()
    }

    function AF() {
      return aF?.buffer.byteLength ?? 0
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