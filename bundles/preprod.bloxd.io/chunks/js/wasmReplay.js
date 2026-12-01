export const id = 82;
export const ids = [82];
export const modules = {
  65742: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_replay_bg.31a30ca40a88a17ad49b.wasm"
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
  },
  65734: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdReplayWasmError: () => fF,
      loadReplayModule: () => AF,
      markReplayTrapped: () => GF,
      replayMemoryBytes: () => eF,
      unloadReplayModule: () => UF
    });
    var HF = {};
    pF.r(HF), pF.d(HF, {
      ntF: () => oF,
      cKF: () => TF,
      aq: () => vF,
      default: () => MF,
      initSync: () => IF,
      Vq: () => WF,
      MWF: () => tF,
      BtF: () => KF
    });
    class oF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        XF.ynUm(FF, 0)
      }
      UtF(FF, jF, pF, HF, oF, vF) {
        XF.xvhP(this.__wbg_ptr, FF, jF, pF, HF, oF, vF)
      }
      close() {
        XF.vozF(this.__wbg_ptr)
      }
      crop(FF, jF) {
        XF.uMWr(this.__wbg_ptr, FF, jF)
      }
      StF(FF, jF) {
        XF.jGkd(this.__wbg_ptr, FF, jF)
      }
      ctF() {
        return XF.JYSi(this.__wbg_ptr) >>> 0
      }
      wtF() {
        return XF.k4QH(this.__wbg_ptr) >>> 0
      }
      utF() {
        return XF.XalH(this.__wbg_ptr) >>> 0
      }
      rtF() {
        return XF.YN2d(this.__wbg_ptr) >>> 0
      }
      GtF(FF, jF) {
        XF.jdDw(this.__wbg_ptr, FF, jF)
      }
      constructor() {
        const FF = XF.A6OM();
        return this.__wbg_ptr = FF, CF.register(this, this.__wbg_ptr, this), this
      }
      open() {
        XF.YSRU(this.__wbg_ptr)
      }
      atF() {
        return XF.snH5(this.__wbg_ptr) >>> 0
      }
      pause() {
        XF.UT6c(this.__wbg_ptr)
      }
      play() {
        XF.NLFY(this.__wbg_ptr)
      }
      save() {
        return XF.E5un(this.__wbg_ptr) >>> 0
      }
      ktF() {
        XF.EgA7(this.__wbg_ptr)
      }
      seek(FF, jF) {
        XF.JdkC(this.__wbg_ptr, FF, jF)
      }
      NtF(FF) {
        XF.P9n3(this.__wbg_ptr, FF)
      }
      etF(FF, jF) {
        const pF = function(FF, jF) {
            const pF = jF(8 * FF.length, 8) >>> 0;
            return function() {
              null !== gF && 0 !== gF.byteLength || (gF = new Float64Array(XF.memory.buffer));
              return gF
            }().set(FF, pF / 8), QF = FF.length, pF
          }(jF, XF.nxjf),
          HF = QF;
        XF.A75S(this.__wbg_ptr, FF, pF, HF)
      }
      AtF(FF, jF) {
        XF.jYfy(this.__wbg_ptr, FF, jF)
      }
      PtF(FF) {
        XF.Y3fK(this.__wbg_ptr, FF)
      }
      stage(FF) {
        return XF.lNFZ(this.__wbg_ptr, FF) >>> 0
      }
      step(FF, jF) {
        return XF.ZA9a(this.__wbg_ptr, FF, jF) >>> 0
      }
    }

    function vF(FF, jF) {
      const pF = function(FF, jF, pF) {
          if (void 0 === pF) {
            const pF = bF.encode(FF),
              HF = jF(pF.length, 1) >>> 0;
            return sF().subarray(HF, HF + pF.length).set(pF), QF = pF.length, HF
          }
          let HF = FF.length,
            oF = jF(HF, 1) >>> 0;
          const vF = sF();
          let WF = 0;
          for (; WF < HF; WF++) {
            const jF = FF.charCodeAt(WF);
            if (jF > 127) break;
            vF[oF + WF] = jF
          }
          if (WF !== HF) {
            0 !== WF && (FF = FF.slice(WF)), oF = pF(oF, HF, HF = WF + 3 * FF.length, 1) >>> 0;
            const jF = sF().subarray(oF + WF, oF + HF);
            WF += bF.encodeInto(FF, jF).written, oF = pF(oF, HF, WF, 1) >>> 0
          }
          return QF = WF, oF
        }(FF, XF.nxjf, XF.saBJ),
        HF = QF,
        oF = XF.oudN(pF, HF, jF);
      if (oF[1]) throw JF(oF[0])
    }

    function WF() {
      XF.oSBf()
    }

    function tF() {
      return XF.gOcg() >>> 0
    }

    function KF() {
      return JF(XF.jwBN())
    }

    function zF() {
      return {
        __proto__: null,
        aiVO: {
          __proto__: null,
          wlM6: function(FF, jF) {
            return qF(Error(iF(FF, jF)))
          },
          yXjV: function() {
            return qF(XF.memory)
          },
          GfTt: function(FF, jF) {
            throw new Error(iF(FF, jF))
          },
          dMfq: function(FF, jF) {
            console.error(iF(FF, jF))
          },
          WcjK: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (oF.prototype[Symbol.dispose] = oF.prototype.free);
    const CF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => XF?.__wbg_replaymodule_free(FF, 1)));

    function qF(FF) {
      yF === ZF.length && ZF.push(ZF.length + 1);
      const jF = yF;
      return yF = ZF[jF], ZF[jF] = FF, jF
    }
    let gF = null;

    function iF(FF, jF) {
      return function(FF, jF) {
        hF += jF, hF >= DF && (RF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), RF.decode(), hF = jF);
        return RF.decode(sF().subarray(FF, FF + jF))
      }(FF >>> 0, jF)
    }
    let lF = null;

    function sF() {
      return null !== lF && 0 !== lF.byteLength || (lF = new Uint8Array(XF.memory.buffer)), lF
    }
    let ZF = new Array(1024).fill(void 0);
    ZF.push(void 0, null, !0, !1);
    let yF = ZF.length;

    function JF(FF) {
      const jF = function(FF) {
        return ZF[FF]
      }(FF);
      return function(FF) {
        FF < 1028 || (ZF[FF] = yF, yF = FF)
      }(FF), jF
    }
    let RF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RF.decode();
    const DF = 2146435072;
    let hF = 0;
    const bF = new TextEncoder;
    "encodeInto" in bF || (bF.encodeInto = function(FF, jF) {
      const pF = bF.encode(FF);
      return jF.set(pF), {
        read: FF.length,
        written: pF.length
      }
    });
    let OF, YF, XF, QF = 0;

    function mF(FF, jF) {
      return YF = FF, XF = FF.exports, OF = jF, gF = null, lF = null, XF.RdTH(), XF
    }

    function IF(FF) {
      if (void 0 !== XF) return XF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jF = zF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return mF(new WebAssembly.Instance(FF, jF), FF)
    }
    async function MF(FF) {
      if (void 0 !== XF) return XF;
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
      return mF(pF, HF)
    }

    function TF() {
      XF = void 0, YF = void 0, gF = null, lF = null, ZF = new Array(1024).fill(void 0), ZF.push(void 0, null, !0, !1), yF = ZF.length
    }
    var LF = pF(2533),
      xF = pF(7963);
    class fF extends Error {
      stage;
      constructor(FF, jF) {
        super((0, LF.E)(FF, jF), {
          cause: jF
        }), this.name = "BloxdReplayWasmError", this.stage = FF
      }
    }
    let aF = null,
      VF = null,
      EF = Promise.resolve(),
      dF = 0,
      nF = null,
      BF = null;

    function AF() {
      if (BF) return Promise.reject(BF);
      if (VF) return VF;
      const FF = dF,
        jF = EF,
        oF = (async () => {
          let oF;
          await jF, aF ??= (0, LF.H)(new pF.U(pF(65742)), (0, xF.e)("bloxd_wasm_replay"));
          try {
            oF = await aF
          } catch (vF) {
            throw aF = null, new fF((0, LF.M)(vF), vF)
          }
          if (FF !== dF) throw new fF("instantiate", new Error("unloaded while loading"));
          try {
            await MF({
              module_or_path: oF
            })
          } catch (vF) {
            throw TF(), new fF("instantiate", vF)
          }
          if (FF !== dF) throw TF(), new fF("instantiate", new Error("unloaded while loading"));
          return nF = KF(), HF
        })();
      return VF = oF, EF = oF.catch((() => {})), oF.catch((() => {
        VF === oF && (VF = null)
      })), oF
    }

    function UF() {
      BF || SF()
    }

    function eF() {
      return nF?.buffer.byteLength ?? 0
    }

    function GF(FF) {
      return BF || (BF = new fF("call", FF), SF()), BF
    }

    function SF() {
      dF++, TF(), VF = null, nF = null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);