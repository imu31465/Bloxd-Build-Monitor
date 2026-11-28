export const id = 78;
export const ids = [78];
export const modules = {
  65098: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_replay_bg.9ae1db7bec2a16a90eb5.wasm"
  },
  7686: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(2414);
    const sJ = {
      bloxd_wasm: () => "a499e41c9676e9d6b0e4422d296bc0358d2b111321431982cf1934c8099886e4",
      bloxd_wasm_client: () => "9f341263d117b87c69c1ca107aabd92ecf783158ca3adf5e74452552d41e1e96",
      bloxd_wasm_workers: () => "d82cd23baf4e9cdf4290bb45c3fe98b92363d942bfb190043bf7602511bd3f0a",
      bloxd_wasm_models: () => "d87490f85a2b862abfa33e25beb678b104a4e4b8e8bd0ff792b1fa4e195e86ea",
      bloxd_wasm_webgpu: () => "6f2ba89d3255e52645ff096dae8039ebd40e2fafa2ba7799cb475e68e71556fc",
      bloxd_wasm_webgl: () => "707049ef4ab26f93d07a955e8e6bbfbc494cab725a732e5ecc12b419680a6f0f",
      bloxd_wasm_webgl1: () => "85ce287f7746e5ff85b5be8c45dd4de99e3b625365562018c384ed357a2bbef3",
      bloxd_wasm_replay: () => "9ba5a83a1072e5351cfd3f63a13e60dab8c7fca7256e25d73d7b72bd3f644937",
      bloxd_wasm_recorder: () => "c7d49e11d8ba9f031b9e3c5b89257dbea1f7af37d3c1486ff90a5e78c8112ed3",
      bloxd_wasm_anim: () => "da8814428fd3d23df076d3695c0316f379e39ccd76cbc27e57118021c8739884",
      bloxd_wasm_textures: () => "d679437066e0e5026b13b017ea28accb7b62e3ad8e87266464ef1eccd0dd461e",
      bloxd_wasm_shader_pack: () => "0931fb821684e5dea694b7a7cacd8aeefec5f06507b49316b9243a2d8d6714a9"
    };
    var nJ = cJ(5560);

    function WJ(JJ) {
      const ZJ = Object.prototype.hasOwnProperty.call(sJ, JJ) ? sJ[JJ]() : void 0;
      if (void 0 !== ZJ) return {
        sha256: ZJ,
        onMismatch: nJ.v
      };
      throw new eJ.g(`${JJ} has no release digest, so this build refuses it`)
    }
  },
  65096: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdReplayWasmError: () => kJ,
      loadReplayModule: () => lJ,
      markReplayTrapped: () => DJ,
      replayMemoryBytes: () => yJ,
      unloadReplayModule: () => NJ
    });
    var eJ = {};
    cJ.r(eJ), cJ.d(eJ, {
      cWJ: () => sJ,
      bPJ: () => QJ,
      OF: () => nJ,
      default: () => zJ,
      initSync: () => vJ,
      Th: () => WJ,
      UnJ: () => PJ,
      eWJ: () => xJ
    });
    class sJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, iJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        EJ.PFHz(JJ, 0)
      }
      PWJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
        EJ.J50x(this.__wbg_ptr, JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      close() {
        EJ.UH1j(this.__wbg_ptr)
      }
      crop(JJ, ZJ) {
        EJ.IxzC(this.__wbg_ptr, JJ, ZJ)
      }
      iWJ(JJ, ZJ) {
        EJ.QHu5(this.__wbg_ptr, JJ, ZJ)
      }
      SWJ() {
        return EJ.F7JW(this.__wbg_ptr) >>> 0
      }
      hWJ() {
        return EJ.tKH9(this.__wbg_ptr) >>> 0
      }
      RWJ() {
        return EJ.p2eI(this.__wbg_ptr) >>> 0
      }
      CWJ() {
        return EJ.zo35(this.__wbg_ptr) >>> 0
      }
      FWJ(JJ, ZJ) {
        EJ.deVD(this.__wbg_ptr, JJ, ZJ)
      }
      constructor() {
        const JJ = EJ.mLHW();
        return this.__wbg_ptr = JJ, iJ.register(this, this.__wbg_ptr, this), this
      }
      open() {
        EJ.I3GU(this.__wbg_ptr)
      }
      rnJ() {
        return EJ.BH80(this.__wbg_ptr) >>> 0
      }
      pause() {
        EJ.auMy(this.__wbg_ptr)
      }
      play() {
        EJ.MN3G(this.__wbg_ptr)
      }
      save() {
        return EJ.kEAI(this.__wbg_ptr) >>> 0
      }
      tWJ() {
        EJ.pZjz(this.__wbg_ptr)
      }
      seek(JJ, ZJ) {
        EJ.McO4(this.__wbg_ptr, JJ, ZJ)
      }
      pWJ(JJ) {
        EJ.Yejh(this.__wbg_ptr, JJ)
      }
      xWJ(JJ, ZJ) {
        const cJ = function(JJ, ZJ) {
            const cJ = ZJ(8 * JJ.length, 8) >>> 0;
            return function() {
              null !== SJ && 0 !== SJ.byteLength || (SJ = new Float64Array(EJ.memory.buffer));
              return SJ
            }().set(JJ, cJ / 8), HJ = JJ.length, cJ
          }(ZJ, EJ.fqgc),
          eJ = HJ;
        EJ.DYoS(this.__wbg_ptr, JJ, cJ, eJ)
      }
      WWJ(JJ, ZJ) {
        EJ.StBa(this.__wbg_ptr, JJ, ZJ)
      }
      gWJ(JJ) {
        EJ.oR29(this.__wbg_ptr, JJ)
      }
      stage(JJ) {
        return EJ.SAfo(this.__wbg_ptr, JJ) >>> 0
      }
      step(JJ, ZJ) {
        return EJ.ruJn(this.__wbg_ptr, JJ, ZJ) >>> 0
      }
    }

    function nJ(JJ, ZJ) {
      const cJ = function(JJ, ZJ, cJ) {
          if (void 0 === cJ) {
            const cJ = LJ.encode(JJ),
              eJ = ZJ(cJ.length, 1) >>> 0;
            return tJ().subarray(eJ, eJ + cJ.length).set(cJ), HJ = cJ.length, eJ
          }
          let eJ = JJ.length,
            sJ = ZJ(eJ, 1) >>> 0;
          const nJ = tJ();
          let WJ = 0;
          for (; WJ < eJ; WJ++) {
            const ZJ = JJ.charCodeAt(WJ);
            if (ZJ > 127) break;
            nJ[sJ + WJ] = ZJ
          }
          if (WJ !== eJ) {
            0 !== WJ && (JJ = JJ.slice(WJ)), sJ = cJ(sJ, eJ, eJ = WJ + 3 * JJ.length, 1) >>> 0;
            const ZJ = tJ().subarray(sJ + WJ, sJ + eJ);
            WJ += LJ.encodeInto(JJ, ZJ).written, sJ = cJ(sJ, eJ, WJ, 1) >>> 0
          }
          return HJ = WJ, sJ
        }(JJ, EJ.fqgc, EJ.zayG),
        eJ = HJ,
        sJ = EJ.mNPl(cJ, eJ, ZJ);
      if (sJ[1]) throw qJ(sJ[0])
    }

    function WJ() {
      EJ.VVWV()
    }

    function PJ() {
      return EJ.AQu9() >>> 0
    }

    function xJ() {
      return qJ(EJ.kvRk())
    }

    function FJ() {
      return {
        __proto__: null,
        gO9q: {
          __proto__: null,
          WNBP: function(JJ, ZJ) {
            return hJ(Error(RJ(JJ, ZJ)))
          },
          UEbH: function() {
            return hJ(EJ.memory)
          },
          VcQf: function(JJ, ZJ) {
            throw new Error(RJ(JJ, ZJ))
          },
          EC55: function(JJ, ZJ) {
            console.error(RJ(JJ, ZJ))
          },
          wlc3: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sJ.prototype[Symbol.dispose] = sJ.prototype.free);
    const iJ = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((JJ => EJ?.__wbg_replaymodule_free(JJ, 1)));

    function hJ(JJ) {
      pJ === gJ.length && gJ.push(gJ.length + 1);
      const ZJ = pJ;
      return pJ = gJ[ZJ], gJ[ZJ] = JJ, ZJ
    }
    let SJ = null;

    function RJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        wJ += ZJ, wJ >= IJ && (jJ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), jJ.decode(), wJ = ZJ);
        return jJ.decode(tJ().subarray(JJ, JJ + ZJ))
      }(JJ >>> 0, ZJ)
    }
    let CJ = null;

    function tJ() {
      return null !== CJ && 0 !== CJ.byteLength || (CJ = new Uint8Array(EJ.memory.buffer)), CJ
    }
    let gJ = new Array(1024).fill(void 0);
    gJ.push(void 0, null, !0, !1);
    let pJ = gJ.length;

    function qJ(JJ) {
      const ZJ = function(JJ) {
        return gJ[JJ]
      }(JJ);
      return function(JJ) {
        JJ < 1028 || (gJ[JJ] = pJ, pJ = JJ)
      }(JJ), ZJ
    }
    let jJ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    jJ.decode();
    const IJ = 2146435072;
    let wJ = 0;
    const LJ = new TextEncoder;
    "encodeInto" in LJ || (LJ.encodeInto = function(JJ, ZJ) {
      const cJ = LJ.encode(JJ);
      return ZJ.set(cJ), {
        read: JJ.length,
        written: cJ.length
      }
    });
    let AJ, bJ, EJ, HJ = 0;

    function aJ(JJ, ZJ) {
      return bJ = JJ, EJ = JJ.exports, AJ = ZJ, SJ = null, CJ = null, EJ.ZP4r(), EJ
    }

    function vJ(JJ) {
      if (void 0 !== EJ) return EJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module: JJ
      } = JJ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ZJ = FJ();
      JJ instanceof WebAssembly.Module || (JJ = new WebAssembly.Module(JJ));
      return aJ(new WebAssembly.Instance(JJ, ZJ), JJ)
    }
    async function zJ(JJ) {
      if (void 0 !== EJ) return EJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module_or_path: JJ
      } = JJ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ZJ = FJ();
      ("string" === typeof JJ || "function" === typeof Request && JJ instanceof Request || "function" === typeof URL && JJ instanceof URL) && (JJ = fetch(JJ));
      const {
        instance: cJ,
        module: eJ
      } = await async function(JJ, ZJ) {
        if ("function" === typeof Response && JJ instanceof Response) {
          if (!JJ.ok) throw new Error(`failed to fetch Wasm: ${JJ.status} ${JJ.statusText} fetching '${JJ.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(JJ, ZJ)
          } catch (cJ) {
            if (! function(JJ) {
                switch (JJ) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(JJ.type) || "application/wasm" === JJ.headers.get("Content-Type")) throw cJ;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", cJ)
          }
          const eJ = await JJ.arrayBuffer();
          return await WebAssembly.instantiate(eJ, ZJ)
        } {
          const cJ = await WebAssembly.instantiate(JJ, ZJ);
          return cJ instanceof WebAssembly.Instance ? {
            instance: cJ,
            module: JJ
          } : cJ
        }
      }(await JJ, ZJ);
      return aJ(cJ, eJ)
    }

    function QJ() {
      EJ = void 0, bJ = void 0, SJ = null, CJ = null, gJ = new Array(1024).fill(void 0), gJ.push(void 0, null, !0, !1), pJ = gJ.length
    }
    var VJ = cJ(2414),
      GJ = cJ(7686);
    class kJ extends Error {
      stage;
      constructor(JJ, ZJ) {
        super((0, VJ.C)(JJ, ZJ), {
          cause: ZJ
        }), this.name = "BloxdReplayWasmError", this.stage = JJ
      }
    }
    let dJ = null,
      MJ = null,
      YJ = Promise.resolve(),
      uJ = 0,
      OJ = null,
      KJ = null;

    function lJ() {
      if (KJ) return Promise.reject(KJ);
      if (MJ) return MJ;
      const JJ = uJ,
        ZJ = YJ,
        sJ = (async () => {
          let sJ;
          await ZJ, dJ ??= (0, VJ.E)(new cJ.U(cJ(65098)), (0, GJ.c)("bloxd_wasm_replay"));
          try {
            sJ = await dJ
          } catch (nJ) {
            throw dJ = null, new kJ((0, VJ.J)(nJ), nJ)
          }
          if (JJ !== uJ) throw new kJ("instantiate", new Error("unloaded while loading"));
          try {
            await zJ({
              module_or_path: sJ
            })
          } catch (nJ) {
            throw QJ(), new kJ("instantiate", nJ)
          }
          if (JJ !== uJ) throw QJ(), new kJ("instantiate", new Error("unloaded while loading"));
          return OJ = xJ(), eJ
        })();
      return MJ = sJ, YJ = sJ.catch((() => {})), sJ.catch((() => {
        MJ === sJ && (MJ = null)
      })), sJ
    }

    function NJ() {
      KJ || BJ()
    }

    function yJ() {
      return OJ?.buffer.byteLength ?? 0
    }

    function DJ(JJ) {
      return KJ || (KJ = new kJ("call", JJ), BJ()), KJ
    }

    function BJ() {
      uJ++, QJ(), MJ = null, OJ = null
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);