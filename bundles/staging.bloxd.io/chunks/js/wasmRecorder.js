export const id = 77;
export const ids = [77];
export const modules = {
  65089: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_recorder_bg.8b1e53985ec3a1e1dfe2.wasm"
  },
  65082: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdRecorderWasmError: () => kJ,
      RECORDER_MODULE_ID: () => GJ,
      loadRecorderModule: () => YJ,
      markRecorderTrapped: () => OJ,
      prefetchRecorderModule: () => uJ,
      recorderMemoryBytes: () => lJ,
      unloadRecorderModule: () => KJ
    });
    var eJ = {};
    cJ.r(eJ), cJ.d(eJ, {
      onJ: () => sJ,
      bPJ: () => zJ,
      OF: () => nJ,
      default: () => vJ,
      initSync: () => aJ,
      Th: () => WJ,
      UnJ: () => PJ,
      ynJ: () => xJ
    });
    class sJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, iJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        bJ.ZgJL(JJ, 0)
      }
      busy() {
        return 0 !== bJ.P0VE(this.__wbg_ptr)
      }
      command(JJ, ZJ) {
        return 0 !== bJ.n0ir(this.__wbg_ptr, JJ, ZJ)
      }
      DnJ(JJ) {
        return bJ.g4Ly(this.__wbg_ptr, JJ) >>> 0
      }
      NnJ() {
        bJ.f75u(this.__wbg_ptr)
      }
      lnJ() {
        return bJ.yYLA(this.__wbg_ptr) >>> 0
      }
      KnJ() {
        return bJ.f6UQ(this.__wbg_ptr)
      }
      mnJ() {
        return bJ.cOWR(this.__wbg_ptr) >>> 0
      }
      fnJ() {
        return bJ.A81M(this.__wbg_ptr) >>> 0
      }
      feed(JJ) {
        return bJ.gCmm(this.__wbg_ptr, JJ) >>> 0
      }
      constructor() {
        const JJ = bJ.Ickt();
        return this.__wbg_ptr = JJ, iJ.register(this, this.__wbg_ptr, this), this
      }
      rnJ() {
        return bJ.ebld(this.__wbg_ptr) >>> 0
      }
      EPJ() {
        return bJ.kHbS(this.__wbg_ptr) >>> 0
      }
      OnJ(JJ, ZJ, cJ) {
        return 0 !== bJ.vR7F(this.__wbg_ptr, JJ, ZJ, cJ)
      }
      stage(JJ) {
        return bJ.Fvcr(this.__wbg_ptr, JJ) >>> 0
      }
      step() {
        return bJ.oX6f(this.__wbg_ptr) >>> 0
      }
    }

    function nJ(JJ, ZJ) {
      const cJ = function(JJ, ZJ, cJ) {
          if (void 0 === cJ) {
            const cJ = wJ.encode(JJ),
              eJ = ZJ(cJ.length, 1) >>> 0;
            return CJ().subarray(eJ, eJ + cJ.length).set(cJ), EJ = cJ.length, eJ
          }
          let eJ = JJ.length,
            sJ = ZJ(eJ, 1) >>> 0;
          const nJ = CJ();
          let WJ = 0;
          for (; WJ < eJ; WJ++) {
            const ZJ = JJ.charCodeAt(WJ);
            if (ZJ > 127) break;
            nJ[sJ + WJ] = ZJ
          }
          if (WJ !== eJ) {
            0 !== WJ && (JJ = JJ.slice(WJ)), sJ = cJ(sJ, eJ, eJ = WJ + 3 * JJ.length, 1) >>> 0;
            const ZJ = CJ().subarray(sJ + WJ, sJ + eJ);
            WJ += wJ.encodeInto(JJ, ZJ).written, sJ = cJ(sJ, eJ, WJ, 1) >>> 0
          }
          return EJ = WJ, sJ
        }(JJ, bJ.NsFD, bJ.MrqS),
        eJ = EJ,
        sJ = bJ.XI5w(cJ, eJ, ZJ);
      if (sJ[1]) throw pJ(sJ[0])
    }

    function WJ() {
      bJ.MmqD()
    }

    function PJ() {
      return bJ.uAXo() >>> 0
    }

    function xJ() {
      return pJ(bJ.Wdzu())
    }

    function FJ() {
      return {
        __proto__: null,
        Njqs: {
          __proto__: null,
          xBHk: function(JJ, ZJ) {
            return hJ(Error(SJ(JJ, ZJ)))
          },
          yiQI: function() {
            return hJ(bJ.memory)
          },
          UVXx: function(JJ, ZJ) {
            throw new Error(SJ(JJ, ZJ))
          },
          Jcxa: function(JJ, ZJ) {
            console.error(SJ(JJ, ZJ))
          },
          yRbR: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sJ.prototype[Symbol.dispose] = sJ.prototype.free);
    const iJ = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((JJ => bJ?.__wbg_recordermodule_free(JJ, 1)));

    function hJ(JJ) {
      gJ === tJ.length && tJ.push(tJ.length + 1);
      const ZJ = gJ;
      return gJ = tJ[ZJ], tJ[ZJ] = JJ, ZJ
    }

    function SJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        IJ += ZJ, IJ >= jJ && (qJ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qJ.decode(), IJ = ZJ);
        return qJ.decode(CJ().subarray(JJ, JJ + ZJ))
      }(JJ >>> 0, ZJ)
    }
    let RJ = null;

    function CJ() {
      return null !== RJ && 0 !== RJ.byteLength || (RJ = new Uint8Array(bJ.memory.buffer)), RJ
    }
    let tJ = new Array(1024).fill(void 0);
    tJ.push(void 0, null, !0, !1);
    let gJ = tJ.length;

    function pJ(JJ) {
      const ZJ = function(JJ) {
        return tJ[JJ]
      }(JJ);
      return function(JJ) {
        JJ < 1028 || (tJ[JJ] = gJ, gJ = JJ)
      }(JJ), ZJ
    }
    let qJ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qJ.decode();
    const jJ = 2146435072;
    let IJ = 0;
    const wJ = new TextEncoder;
    "encodeInto" in wJ || (wJ.encodeInto = function(JJ, ZJ) {
      const cJ = wJ.encode(JJ);
      return ZJ.set(cJ), {
        read: JJ.length,
        written: cJ.length
      }
    });
    let LJ, AJ, bJ, EJ = 0;

    function HJ(JJ, ZJ) {
      return AJ = JJ, bJ = JJ.exports, LJ = ZJ, RJ = null, bJ.mkdk(), bJ
    }

    function aJ(JJ) {
      if (void 0 !== bJ) return bJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module: JJ
      } = JJ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ZJ = FJ();
      JJ instanceof WebAssembly.Module || (JJ = new WebAssembly.Module(JJ));
      return HJ(new WebAssembly.Instance(JJ, ZJ), JJ)
    }
    async function vJ(JJ) {
      if (void 0 !== bJ) return bJ;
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
      return HJ(cJ, eJ)
    }

    function zJ() {
      bJ = void 0, AJ = void 0, RJ = null, tJ = new Array(1024).fill(void 0), tJ.push(void 0, null, !0, !1), gJ = tJ.length
    }
    var QJ = cJ(2414),
      VJ = cJ(7686);
    const GJ = 2;
    class kJ extends Error {
      stage;
      constructor(JJ, ZJ) {
        super((0, QJ.C)(JJ, ZJ), {
          cause: ZJ
        }), this.name = "BloxdRecorderWasmError", this.stage = JJ
      }
    }
    let dJ = null;
    const MJ = function(JJ) {
      let ZJ = null,
        cJ = null,
        eJ = null,
        sJ = null;
      const nJ = async () => {
        let cJ = null;
        try {
          return cJ = ZJ ??= (0, QJ.E)(JJ.url(), (0, VJ.c)(JJ.name)), await cJ
        } catch (eJ) {
          throw ZJ === cJ && (ZJ = null), JJ.error((0, QJ.J)(eJ), eJ)
        }
      };
      return {
        load: () => {
          if (sJ) return Promise.reject(sJ);
          if (cJ) return cJ;
          const ZJ = (async () => {
            const ZJ = await nJ();
            try {
              await JJ.init(ZJ)
            } catch (cJ) {
              throw JJ.error("instantiate", cJ)
            }
            return JJ.bindings
          })();
          cJ = ZJ, eJ = ZJ;
          const WJ = () => {
            eJ === ZJ && (eJ = null)
          };
          return ZJ.then(WJ, (() => {
            WJ(), cJ === ZJ && (cJ = null)
          })), ZJ
        },
        prefetch: async () => {
          sJ || cJ || await nJ()
        },
        markTrapped: ZJ => (sJ ??= JJ.error("call", ZJ), sJ),
        unload: () => {
          sJ || !JJ.reset || eJ || (JJ.reset(), cJ = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new cJ.U(cJ(65089)),
      init: async JJ => {
        await vJ({
          module_or_path: JJ
        }), dJ = xJ()
      },
      bindings: eJ,
      error: (JJ, ZJ) => new kJ(JJ, ZJ),
      reset: () => {
        zJ(), dJ = null
      }
    });

    function YJ() {
      return MJ.load()
    }

    function uJ() {
      return MJ.prefetch()
    }

    function OJ(JJ) {
      return MJ.markTrapped(JJ)
    }

    function KJ() {
      MJ.unload()
    }

    function lJ() {
      return dJ?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);