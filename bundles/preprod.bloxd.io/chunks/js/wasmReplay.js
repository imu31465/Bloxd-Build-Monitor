export const id = 85;
export const ids = [85];
export const modules = {
  67095: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_replay_bg.0913ef20ff75e65fdaa0.wasm"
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
  },
  67092: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdReplayWasmError: () => CI,
      loadReplayModule: () => tI,
      markReplayTrapped: () => UI,
      replayMemoryBytes: () => YI,
      unloadReplayModule: () => fI
    });
    var WI = {};
    sI.r(WI), sI.d(WI, {
      nMI: () => QI,
      tOI: () => nI,
      eg: () => TI,
      default: () => jI,
      initSync: () => dI,
      wg: () => eI,
      bgI: () => gI,
      ZMI: () => MI
    });
    class QI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        vI.GOoo(II, 0)
      }
      CMI(II, RI, sI, WI, QI, TI) {
        vI.S1LZ(this.__wbg_ptr, II, RI, sI, WI, QI, TI)
      }
      close() {
        vI.SkJn(this.__wbg_ptr)
      }
      crop(II, RI) {
        vI.dkM8(this.__wbg_ptr, II, RI)
      }
      mMI(II, RI) {
        vI.oANJ(this.__wbg_ptr, II, RI)
      }
      DMI() {
        return vI.IdmK(this.__wbg_ptr) >>> 0
      }
      VMI() {
        return vI.Q6CP(this.__wbg_ptr) >>> 0
      }
      BMI() {
        return vI.q6Ih(this.__wbg_ptr) >>> 0
      }
      tMI() {
        return vI.azvk(this.__wbg_ptr) >>> 0
      }
      iMI(II, RI) {
        vI.KeRn(this.__wbg_ptr, II, RI)
      }
      constructor() {
        const II = vI.qs4Z();
        return this.__wbg_ptr = II, lI.register(this, this.__wbg_ptr, this), this
      }
      open() {
        vI.a0dj(this.__wbg_ptr)
      }
      KMI() {
        return vI.ejaB(this.__wbg_ptr) >>> 0
      }
      pause() {
        vI.rtkm(this.__wbg_ptr)
      }
      play() {
        vI.facM(this.__wbg_ptr)
      }
      save() {
        return vI.bgfa(this.__wbg_ptr) >>> 0
      }
      fMI() {
        vI.p6TG(this.__wbg_ptr)
      }
      seek(II, RI) {
        vI.YdQN(this.__wbg_ptr, II, RI)
      }
      UMI(II) {
        vI.sijq(this.__wbg_ptr, II)
      }
      FMI(II, RI) {
        const sI = function(II, RI) {
            const sI = RI(8 * II.length, 8) >>> 0;
            return function() {
              null !== cI && 0 !== cI.byteLength || (cI = new Float64Array(vI.memory.buffer));
              return cI
            }().set(II, sI / 8), KI = II.length, sI
          }(RI, vI.o6wF),
          WI = KI;
        vI.sRiy(this.__wbg_ptr, II, sI, WI)
      }
      LMI(II, RI) {
        vI.OxYc(this.__wbg_ptr, II, RI)
      }
      YMI(II) {
        vI.NrQ8(this.__wbg_ptr, II)
      }
      stage(II) {
        return vI.E4gZ(this.__wbg_ptr, II) >>> 0
      }
      step(II, RI) {
        return vI.rHQb(this.__wbg_ptr, II, RI) >>> 0
      }
    }

    function TI(II, RI) {
      const sI = function(II, RI, sI) {
          if (void 0 === sI) {
            const sI = SI.encode(II),
              WI = RI(sI.length, 1) >>> 0;
            return qI().subarray(WI, WI + sI.length).set(sI), KI = sI.length, WI
          }
          let WI = II.length,
            QI = RI(WI, 1) >>> 0;
          const TI = qI();
          let eI = 0;
          for (; eI < WI; eI++) {
            const RI = II.charCodeAt(eI);
            if (RI > 127) break;
            TI[QI + eI] = RI
          }
          if (eI !== WI) {
            0 !== eI && (II = II.slice(eI)), QI = sI(QI, WI, WI = eI + 3 * II.length, 1) >>> 0;
            const RI = qI().subarray(QI + eI, QI + WI);
            eI += SI.encodeInto(II, RI).written, QI = sI(QI, WI, eI, 1) >>> 0
          }
          return KI = eI, QI
        }(II, vI.o6wF, vI.xc7A),
        WI = KI,
        QI = vI.Y4lr(sI, WI, RI);
      if (QI[1]) throw EI(QI[0])
    }

    function eI() {
      vI.tdff()
    }

    function gI() {
      return vI.cR0i() >>> 0
    }

    function MI() {
      return EI(vI.osJV())
    }

    function OI() {
      return {
        __proto__: null,
        cjFf: {
          __proto__: null,
          nMjs: function(II, RI) {
            return AI(Error(zI(II, RI)))
          },
          tI87: function() {
            return AI(vI.memory)
          },
          jDSY: function(II, RI) {
            throw new Error(zI(II, RI))
          },
          OzyF: function(II, RI) {
            console.error(zI(II, RI))
          },
          ujqe: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (QI.prototype[Symbol.dispose] = QI.prototype.free);
    const lI = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => vI?.__wbg_replaymodule_free(II, 1)));

    function AI(II) {
      wI === XI.length && XI.push(XI.length + 1);
      const RI = wI;
      return wI = XI[RI], XI[RI] = II, RI
    }
    let cI = null;

    function zI(II, RI) {
      return function(II, RI) {
        xI += RI, xI >= bI && (kI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), kI.decode(), xI = RI);
        return kI.decode(qI().subarray(II, II + RI))
      }(II >>> 0, RI)
    }
    let JI = null;

    function qI() {
      return null !== JI && 0 !== JI.byteLength || (JI = new Uint8Array(vI.memory.buffer)), JI
    }
    let XI = new Array(1024).fill(void 0);
    XI.push(void 0, null, !0, !1);
    let wI = XI.length;

    function EI(II) {
      const RI = function(II) {
        return XI[II]
      }(II);
      return function(II) {
        II < 1028 || (XI[II] = wI, wI = II)
      }(II), RI
    }
    let kI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    kI.decode();
    const bI = 2146435072;
    let xI = 0;
    const SI = new TextEncoder;
    "encodeInto" in SI || (SI.encodeInto = function(II, RI) {
      const sI = SI.encode(II);
      return RI.set(sI), {
        read: II.length,
        written: sI.length
      }
    });
    let HI, pI, vI, KI = 0;

    function rI(II, RI) {
      return pI = II, vI = II.exports, HI = RI, cI = null, JI = null, vI.ql6K(), vI
    }

    function dI(II) {
      if (void 0 !== vI) return vI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RI = OI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return rI(new WebAssembly.Instance(II, RI), II)
    }
    async function jI(II) {
      if (void 0 !== vI) return vI;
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
      return rI(sI, WI)
    }

    function nI() {
      vI = void 0, pI = void 0, cI = null, JI = null, XI = new Array(1024).fill(void 0), XI.push(void 0, null, !0, !1), wI = XI.length
    }
    var ZI = sI(2872),
      LI = sI(8390);
    class CI extends Error {
      stage;
      constructor(II, RI) {
        super((0, ZI.J)(II, RI), {
          cause: RI
        }), this.name = "BloxdReplayWasmError", this.stage = II
      }
    }
    let FI = null,
      iI = null,
      mI = Promise.resolve(),
      VI = 0,
      DI = null,
      BI = null;

    function tI() {
      if (BI) return Promise.reject(BI);
      if (iI) return iI;
      const II = VI,
        RI = mI,
        QI = (async () => {
          let QI;
          await RI, FI ??= (0, ZI.K)(new sI.U(sI(67095)), (0, LI.e)("bloxd_wasm_replay"));
          try {
            QI = await FI
          } catch (TI) {
            throw FI = null, new CI((0, ZI.P)(TI), TI)
          }
          if (II !== VI) throw new CI("instantiate", new Error("unloaded while loading"));
          try {
            await jI({
              module_or_path: QI
            })
          } catch (TI) {
            throw nI(), new CI("instantiate", TI)
          }
          if (II !== VI) throw nI(), new CI("instantiate", new Error("unloaded while loading"));
          return DI = MI(), WI
        })();
      return iI = QI, mI = QI.catch((() => {})), QI.catch((() => {
        iI === QI && (iI = null)
      })), QI
    }

    function fI() {
      BI || GI()
    }

    function YI() {
      return DI?.buffer.byteLength ?? 0
    }

    function UI(II) {
      return BI || (BI = new CI("call", II), GI()), BI
    }

    function GI() {
      VI++, nI(), iI = null, DI = null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);