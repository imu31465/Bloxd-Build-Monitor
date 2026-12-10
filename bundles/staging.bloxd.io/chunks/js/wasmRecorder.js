export const id = 86;
export const ids = [86];
export const modules = {
  68550: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_recorder_bg.a62cc2db56830a78cd75.wasm"
  },
  68542: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdRecorderWasmError: () => MN,
      RECORDER_MODULE_ID: () => CN,
      loadRecorderModule: () => vN,
      markRecorderTrapped: () => SN,
      prefetchRecorderModule: () => IN,
      recorderMemoryBytes: () => UN,
      unloadRecorderModule: () => kN
    });
    var tN = {};
    eN.r(tN), eN.d(tN, {
      KFN: () => ON,
      XfN: () => cN,
      MH: () => VN,
      default: () => sN,
      initSync: () => GN,
      OF: () => uN,
      NHN: () => KN,
      eFN: () => HN
    });
    class ON {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, fN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        wN.jIrv(NN, 0)
      }
      busy() {
        return 0 !== wN.oo7M(this.__wbg_ptr)
      }
      command(NN, nN) {
        return 0 !== wN.aZVn(this.__wbg_ptr, NN, nN)
      }
      tFN(NN) {
        return wN.Wz0g(this.__wbg_ptr, NN) >>> 0
      }
      nFN() {
        wN.fMbv(this.__wbg_ptr)
      }
      NFN() {
        return wN.Ri4B(this.__wbg_ptr) >>> 0
      }
      AHN() {
        return wN.YNEO(this.__wbg_ptr)
      }
      VFN() {
        return wN.UQIo(this.__wbg_ptr) >>> 0
      }
      uFN() {
        return wN.ngla(this.__wbg_ptr) >>> 0
      }
      feed(NN) {
        return wN.SJZc(this.__wbg_ptr, NN) >>> 0
      }
      constructor() {
        const NN = wN.iDVF();
        return this.__wbg_ptr = NN, fN.register(this, this.__wbg_ptr, this), this
      }
      OFN() {
        return wN.cnMz(this.__wbg_ptr) >>> 0
      }
      YfN() {
        return wN.Sg4l(this.__wbg_ptr) >>> 0
      }
      qHN(NN, nN, eN) {
        return 0 !== wN.DnSF(this.__wbg_ptr, NN, nN, eN)
      }
      stage(NN) {
        return wN.lphm(this.__wbg_ptr, NN) >>> 0
      }
      step() {
        return wN.c9tU(this.__wbg_ptr) >>> 0
      }
    }

    function VN(NN, nN) {
      const eN = function(NN, nN, eN) {
          if (void 0 === eN) {
            const eN = gN.encode(NN),
              tN = nN(eN.length, 1) >>> 0;
            return BN().subarray(tN, tN + eN.length).set(eN), ZN = eN.length, tN
          }
          let tN = NN.length,
            ON = nN(tN, 1) >>> 0;
          const VN = BN();
          let uN = 0;
          for (; uN < tN; uN++) {
            const nN = NN.charCodeAt(uN);
            if (nN > 127) break;
            VN[ON + uN] = nN
          }
          if (uN !== tN) {
            0 !== uN && (NN = NN.slice(uN)), ON = eN(ON, tN, tN = uN + 3 * NN.length, 1) >>> 0;
            const nN = BN().subarray(ON + uN, ON + tN);
            uN += gN.encodeInto(NN, nN).written, ON = eN(ON, tN, uN, 1) >>> 0
          }
          return ZN = uN, ON
        }(NN, wN.QXBv, wN.Jk2z),
        tN = ZN,
        ON = wN.Cew9(eN, tN, nN);
      if (ON[1]) throw hN(ON[0])
    }

    function uN() {
      wN.df4b()
    }

    function KN() {
      return wN.zX18() >>> 0
    }

    function HN() {
      return hN(wN.LYXQ())
    }

    function FN() {
      return {
        __proto__: null,
        ItO4: {
          __proto__: null,
          wQJy: function(NN, nN) {
            return rN(Error(dN(NN, nN)))
          },
          v9Gn: function() {
            return rN(wN.memory)
          },
          cPph: function(NN, nN) {
            throw new Error(dN(NN, nN))
          },
          UF8b: function(NN, nN) {
            console.error(dN(NN, nN))
          },
          MdW6: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ON.prototype[Symbol.dispose] = ON.prototype.free);
    const fN = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((NN => wN?.__wbg_recordermodule_free(NN, 1)));

    function rN(NN) {
      TN === jN.length && jN.push(jN.length + 1);
      const nN = TN;
      return TN = jN[nN], jN[nN] = NN, nN
    }

    function dN(NN, nN) {
      return function(NN, nN) {
        YN += nN, YN >= XN && (RN = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), RN.decode(), YN = nN);
        return RN.decode(BN().subarray(NN, NN + nN))
      }(NN >>> 0, nN)
    }
    let LN = null;

    function BN() {
      return null !== LN && 0 !== LN.byteLength || (LN = new Uint8Array(wN.memory.buffer)), LN
    }
    let jN = new Array(1024).fill(void 0);
    jN.push(void 0, null, !0, !1);
    let TN = jN.length;

    function hN(NN) {
      const nN = function(NN) {
        return jN[NN]
      }(NN);
      return function(NN) {
        NN < 1028 || (jN[NN] = TN, TN = NN)
      }(NN), nN
    }
    let RN = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RN.decode();
    const XN = 2146435072;
    let YN = 0;
    const gN = new TextEncoder;
    "encodeInto" in gN || (gN.encodeInto = function(NN, nN) {
      const eN = gN.encode(NN);
      return nN.set(eN), {
        read: NN.length,
        written: eN.length
      }
    });
    let JN, iN, wN, ZN = 0;

    function bN(NN, nN) {
      return iN = NN, wN = NN.exports, JN = nN, LN = null, wN.A2s0(), wN
    }

    function GN(NN) {
      if (void 0 !== wN) return wN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module: NN
      } = NN) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const nN = FN();
      NN instanceof WebAssembly.Module || (NN = new WebAssembly.Module(NN));
      return bN(new WebAssembly.Instance(NN, nN), NN)
    }
    async function sN(NN) {
      if (void 0 !== wN) return wN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module_or_path: NN
      } = NN) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const nN = FN();
      ("string" === typeof NN || "function" === typeof Request && NN instanceof Request || "function" === typeof URL && NN instanceof URL) && (NN = fetch(NN));
      const {
        instance: eN,
        module: tN
      } = await async function(NN, nN) {
        if ("function" === typeof Response && NN instanceof Response) {
          if (!NN.ok) throw new Error(`failed to fetch Wasm: ${NN.status} ${NN.statusText} fetching '${NN.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(NN, nN)
          } catch (eN) {
            if (! function(NN) {
                switch (NN) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(NN.type) || "application/wasm" === NN.headers.get("Content-Type")) throw eN;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eN)
          }
          const tN = await NN.arrayBuffer();
          return await WebAssembly.instantiate(tN, nN)
        } {
          const eN = await WebAssembly.instantiate(NN, nN);
          return eN instanceof WebAssembly.Instance ? {
            instance: eN,
            module: NN
          } : eN
        }
      }(await NN, nN);
      return bN(eN, tN)
    }

    function cN() {
      wN = void 0, iN = void 0, LN = null, jN = new Array(1024).fill(void 0), jN.push(void 0, null, !0, !1), TN = jN.length
    }
    var oN = eN(3145),
      yN = eN(9102);
    const CN = 2;
    class MN extends Error {
      stage;
      constructor(NN, nN) {
        super((0, oN.H)(NN, nN), {
          cause: nN
        }), this.name = "BloxdRecorderWasmError", this.stage = NN
      }
    }
    let DN = null;
    const pN = function(NN) {
      let nN = null,
        eN = null,
        tN = null,
        ON = null;
      const VN = async () => {
        let eN = null;
        try {
          return eN = nN ??= (0, oN.J)(NN.url(), (0, yN.c)(NN.name, "optional")), await eN
        } catch (tN) {
          throw nN === eN && (nN = null), NN.error((0, oN.O)(tN), tN)
        }
      };
      return {
        load: () => {
          if (ON) return Promise.reject(ON);
          if (eN) return eN;
          const nN = (async () => {
            const nN = await VN();
            try {
              await NN.init(nN)
            } catch (eN) {
              throw NN.error("instantiate", eN)
            }
            return NN.bindings
          })();
          eN = nN, tN = nN;
          const uN = () => {
            tN === nN && (tN = null)
          };
          return nN.then(uN, (() => {
            uN(), eN === nN && (eN = null)
          })), nN
        },
        prefetch: async () => {
          ON || eN || await VN()
        },
        markTrapped: nN => (ON ??= NN.error("call", nN), ON),
        unload: () => {
          ON || !NN.reset || tN || (NN.reset(), eN = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new eN.U(eN(68550)),
      init: async NN => {
        await sN({
          module_or_path: NN
        }), DN = HN()
      },
      bindings: tN,
      error: (NN, nN) => new MN(NN, nN),
      reset: () => {
        cN(), DN = null
      }
    });

    function vN() {
      return pN.load()
    }

    function IN() {
      return pN.prefetch()
    }

    function SN(NN) {
      return pN.markTrapped(NN)
    }

    function kN() {
      pN.unload()
    }

    function UN() {
      return DN?.buffer.byteLength ?? 0
    }
  },
  9102: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(3145),
      ON = eN(7037),
      VN = eN(7024);

    function uN(NN, nN) {
      const eN = Object.prototype.hasOwnProperty.call(ON.b, NN) ? ON.b[NN]() : void 0;
      if (void 0 !== eN) return {
        sha256: eN,
        onMismatch: () => {
          (0, VN.z)(NN, nN)
        },
        onReloaded: () => {
          (0, VN.z)(NN, "reload")
        }
      };
      throw new tN.k(`${NN} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);