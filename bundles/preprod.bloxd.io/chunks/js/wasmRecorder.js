export const id = 84;
export const ids = [84];
export const modules = {
  67090: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_recorder_bg.d69119f9b013885f7194.wasm"
  },
  67084: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdRecorderWasmError: () => CI,
      RECORDER_MODULE_ID: () => LI,
      loadRecorderModule: () => mI,
      markRecorderTrapped: () => DI,
      prefetchRecorderModule: () => VI,
      recorderMemoryBytes: () => tI,
      unloadRecorderModule: () => BI
    });
    var WI = {};
    sI.r(WI), sI.d(WI, {
      jMI: () => QI,
      tOI: () => jI,
      eg: () => TI,
      default: () => dI,
      initSync: () => rI,
      wg: () => eI,
      bgI: () => gI,
      pMI: () => MI
    });
    class QI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        pI.aM2P(II, 0)
      }
      busy() {
        return 0 !== pI.s4m0(this.__wbg_ptr)
      }
      command(II, RI) {
        return 0 !== pI.h1xb(this.__wbg_ptr, II, RI)
      }
      vMI(II) {
        return pI.MeFN(this.__wbg_ptr, II) >>> 0
      }
      HMI() {
        pI.B8SA(this.__wbg_ptr)
      }
      xMI() {
        return pI.CNFc(this.__wbg_ptr) >>> 0
      }
      bMI() {
        return pI.lhmF(this.__wbg_ptr)
      }
      rMI() {
        return pI.szK1(this.__wbg_ptr) >>> 0
      }
      dMI() {
        return pI.YBr0(this.__wbg_ptr) >>> 0
      }
      feed(II) {
        return pI.DesJ(this.__wbg_ptr, II) >>> 0
      }
      constructor() {
        const II = pI.R8ES();
        return this.__wbg_ptr = II, lI.register(this, this.__wbg_ptr, this), this
      }
      KMI() {
        return pI.JVt3(this.__wbg_ptr) >>> 0
      }
      fOI() {
        return pI.Sp7v(this.__wbg_ptr) >>> 0
      }
      kMI(II, RI, sI) {
        return 0 !== pI.ML2a(this.__wbg_ptr, II, RI, sI)
      }
      stage(II) {
        return pI.O5Sd(this.__wbg_ptr, II) >>> 0
      }
      step() {
        return pI.azkW(this.__wbg_ptr) >>> 0
      }
    }

    function TI(II, RI) {
      const sI = function(II, RI, sI) {
          if (void 0 === sI) {
            const sI = xI.encode(II),
              WI = RI(sI.length, 1) >>> 0;
            return JI().subarray(WI, WI + sI.length).set(sI), vI = sI.length, WI
          }
          let WI = II.length,
            QI = RI(WI, 1) >>> 0;
          const TI = JI();
          let eI = 0;
          for (; eI < WI; eI++) {
            const RI = II.charCodeAt(eI);
            if (RI > 127) break;
            TI[QI + eI] = RI
          }
          if (eI !== WI) {
            0 !== eI && (II = II.slice(eI)), QI = sI(QI, WI, WI = eI + 3 * II.length, 1) >>> 0;
            const RI = JI().subarray(QI + eI, QI + WI);
            eI += xI.encodeInto(II, RI).written, QI = sI(QI, WI, eI, 1) >>> 0
          }
          return vI = eI, QI
        }(II, pI.T52B, pI.ihND),
        WI = vI,
        QI = pI.zNUN(sI, WI, RI);
      if (QI[1]) throw wI(QI[0])
    }

    function eI() {
      pI.WzDV()
    }

    function gI() {
      return pI.Co3q() >>> 0
    }

    function MI() {
      return wI(pI.HdGM())
    }

    function OI() {
      return {
        __proto__: null,
        EumU: {
          __proto__: null,
          qO4v: function(II, RI) {
            return AI(Error(cI(II, RI)))
          },
          MwAr: function() {
            return AI(pI.memory)
          },
          ETyo: function(II, RI) {
            throw new Error(cI(II, RI))
          },
          wng3: function(II, RI) {
            console.error(cI(II, RI))
          },
          PuBH: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (QI.prototype[Symbol.dispose] = QI.prototype.free);
    const lI = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => pI?.__wbg_recordermodule_free(II, 1)));

    function AI(II) {
      XI === qI.length && qI.push(qI.length + 1);
      const RI = XI;
      return XI = qI[RI], qI[RI] = II, RI
    }

    function cI(II, RI) {
      return function(II, RI) {
        bI += RI, bI >= kI && (EI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), EI.decode(), bI = RI);
        return EI.decode(JI().subarray(II, II + RI))
      }(II >>> 0, RI)
    }
    let zI = null;

    function JI() {
      return null !== zI && 0 !== zI.byteLength || (zI = new Uint8Array(pI.memory.buffer)), zI
    }
    let qI = new Array(1024).fill(void 0);
    qI.push(void 0, null, !0, !1);
    let XI = qI.length;

    function wI(II) {
      const RI = function(II) {
        return qI[II]
      }(II);
      return function(II) {
        II < 1028 || (qI[II] = XI, XI = II)
      }(II), RI
    }
    let EI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    EI.decode();
    const kI = 2146435072;
    let bI = 0;
    const xI = new TextEncoder;
    "encodeInto" in xI || (xI.encodeInto = function(II, RI) {
      const sI = xI.encode(II);
      return RI.set(sI), {
        read: II.length,
        written: sI.length
      }
    });
    let SI, HI, pI, vI = 0;

    function KI(II, RI) {
      return HI = II, pI = II.exports, SI = RI, zI = null, pI.tXgC(), pI
    }

    function rI(II) {
      if (void 0 !== pI) return pI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RI = OI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return KI(new WebAssembly.Instance(II, RI), II)
    }
    async function dI(II) {
      if (void 0 !== pI) return pI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RI = OI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: sI,
        module: WI
      } = await async function(II, RI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, RI)
          } catch (sI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw sI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", sI)
          }
          const WI = await II.arrayBuffer();
          return await WebAssembly.instantiate(WI, RI)
        } {
          const sI = await WebAssembly.instantiate(II, RI);
          return sI instanceof WebAssembly.Instance ? {
            instance: sI,
            module: II
          } : sI
        }
      }(await II, RI);
      return KI(sI, WI)
    }

    function jI() {
      pI = void 0, HI = void 0, zI = null, qI = new Array(1024).fill(void 0), qI.push(void 0, null, !0, !1), XI = qI.length
    }
    var nI = sI(2872),
      ZI = sI(8390);
    const LI = 2;
    class CI extends Error {
      stage;
      constructor(II, RI) {
        super((0, nI.J)(II, RI), {
          cause: RI
        }), this.name = "BloxdRecorderWasmError", this.stage = II
      }
    }
    let FI = null;
    const iI = function(II) {
      let RI = null,
        sI = null,
        WI = null,
        QI = null;
      const TI = async () => {
        let sI = null;
        try {
          return sI = RI ??= (0, nI.K)(II.url(), (0, ZI.e)(II.name)), await sI
        } catch (WI) {
          throw RI === sI && (RI = null), II.error((0, nI.P)(WI), WI)
        }
      };
      return {
        load: () => {
          if (QI) return Promise.reject(QI);
          if (sI) return sI;
          const RI = (async () => {
            const RI = await TI();
            try {
              await II.init(RI)
            } catch (sI) {
              throw II.error("instantiate", sI)
            }
            return II.bindings
          })();
          sI = RI, WI = RI;
          const eI = () => {
            WI === RI && (WI = null)
          };
          return RI.then(eI, (() => {
            eI(), sI === RI && (sI = null)
          })), RI
        },
        prefetch: async () => {
          QI || sI || await TI()
        },
        markTrapped: RI => (QI ??= II.error("call", RI), QI),
        unload: () => {
          QI || !II.reset || WI || (II.reset(), sI = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new sI.U(sI(67090)),
      init: async II => {
        await dI({
          module_or_path: II
        }), FI = MI()
      },
      bindings: WI,
      error: (II, RI) => new CI(II, RI),
      reset: () => {
        jI(), FI = null
      }
    });

    function mI() {
      return iI.load()
    }

    function VI() {
      return iI.prefetch()
    }

    function DI(II) {
      return iI.markTrapped(II)
    }

    function BI() {
      iI.unload()
    }

    function tI() {
      return FI?.buffer.byteLength ?? 0
    }
  },
  8390: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(2872);
    const QI = {
      bloxd_wasm: () => "53ff6ddf8d4f1fd885ed231809c65d5162c5e65baef43db083ddd73b4cb1e6c7",
      bloxd_wasm_client: () => "3a30e1a8a74f02add670c17b2225d30218b8e0eb07d63186a8cdc51366f709f0",
      bloxd_wasm_workers: () => "deb9dbbec0647ff45ff5d681a5cecd498943090159658c45b066b9a859b48b26",
      bloxd_wasm_models: () => "e4f9b24e702d7c2c34730afc0deb051b8fe99d83a66e686ef3b0c898c490c3b7",
      bloxd_wasm_webgpu: () => "4c291dfcf5eee5cbcd24ea5132c8387fc45d7154bda1cd84ba129f19a98c600f",
      bloxd_wasm_webgl: () => "8984e01d8a3fa8f845f3dc484e4c7d0a1f77a590970c2ffeb424e28421936b67",
      bloxd_wasm_webgl1: () => "cf751e7df0afb454dd452af5cf357b40ea0319d24e8d4706ecc1b70a02a610d2",
      bloxd_wasm_replay: () => "11795ecc0d397ca689d1854e3c42fb84a78099507d61ae976c69479701f2926c",
      bloxd_wasm_recorder: () => "40275a59022d91c83122c1f33d89090bd4da857f9b1153b27c90386efdf8ff4b",
      bloxd_wasm_anim: () => "363ceafa7edcd2bfdc750699ff9611fcf707369f84f4b44418e29168ce2b668f",
      bloxd_wasm_textures: () => "d9f68c0b2cb74b80e7cdbb522aaf8d6da7866c003666476585d3aa12edbcfe3a",
      bloxd_wasm_shader_pack: () => "9218cc971f7f3d3bce761bdd01ddf825dbf87c1e7ebe383b6d9ceaa99c40d668"
    };
    var TI = sI(6280);

    function eI(II) {
      const RI = Object.prototype.hasOwnProperty.call(QI, II) ? QI[II]() : void 0;
      if (void 0 !== RI) return {
        sha256: RI,
        onMismatch: TI.B
      };
      throw new WI.m(`${II} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);