export const id = 87;
export const ids = [87];
export const modules = {
  68560: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_replay_bg.ee0024a246527a4008ef.wasm"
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
  },
  68557: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdReplayWasmError: () => MN,
      loadReplayModule: () => UN,
      markReplayTrapped: () => xN,
      replayMemoryBytes: () => lN,
      unloadReplayModule: () => QN
    });
    var tN = {};
    eN.r(tN), eN.d(tN, {
      HFN: () => ON,
      XfN: () => oN,
      MH: () => VN,
      default: () => cN,
      initSync: () => sN,
      OF: () => uN,
      NHN: () => KN,
      FFN: () => HN
    });
    class ON {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, fN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        ZN.LnFT(NN, 0)
      }
      rFN(NN, nN, eN, tN, ON, VN) {
        ZN.WJhM(this.__wbg_ptr, NN, nN, eN, tN, ON, VN)
      }
      close() {
        ZN.qkl8(this.__wbg_ptr)
      }
      crop(NN, nN) {
        ZN.uYpH(this.__wbg_ptr, NN, nN)
      }
      BFN(NN, nN) {
        ZN.ovWM(this.__wbg_ptr, NN, nN)
      }
      TFN() {
        return ZN.CcOi(this.__wbg_ptr) >>> 0
      }
      jFN() {
        return ZN.Ucb0(this.__wbg_ptr) >>> 0
      }
      hFN() {
        return ZN.WSyR(this.__wbg_ptr) >>> 0
      }
      RFN() {
        return ZN.t2Ku(this.__wbg_ptr) >>> 0
      }
      LFN(NN, nN) {
        ZN.JDi8(this.__wbg_ptr, NN, nN)
      }
      constructor() {
        const NN = ZN.sgFv();
        return this.__wbg_ptr = NN, fN.register(this, this.__wbg_ptr, this), this
      }
      open() {
        ZN.ZPht(this.__wbg_ptr)
      }
      OFN() {
        return ZN.dIro(this.__wbg_ptr) >>> 0
      }
      pause() {
        ZN.eU3K(this.__wbg_ptr)
      }
      play() {
        ZN.oE0r(this.__wbg_ptr)
      }
      save() {
        return ZN.rZdr(this.__wbg_ptr) >>> 0
      }
      XFN() {
        ZN.ZNgX(this.__wbg_ptr)
      }
      seek(NN, nN) {
        ZN.CaSl(this.__wbg_ptr, NN, nN)
      }
      gFN(NN) {
        ZN.rxI8(this.__wbg_ptr, NN)
      }
      dFN(NN, nN) {
        const eN = function(NN, nN) {
            const eN = nN(8 * NN.length, 8) >>> 0;
            return function() {
              null !== dN && 0 !== dN.byteLength || (dN = new Float64Array(ZN.memory.buffer));
              return dN
            }().set(NN, eN / 8), bN = NN.length, eN
          }(nN, ZN.IssQ),
          tN = bN;
        ZN.DMlX(this.__wbg_ptr, NN, eN, tN)
      }
      fFN(NN, nN) {
        ZN.Iipn(this.__wbg_ptr, NN, nN)
      }
      YFN(NN) {
        ZN.uldz(this.__wbg_ptr, NN)
      }
      stage(NN) {
        return ZN.MpQ0(this.__wbg_ptr, NN) >>> 0
      }
      step(NN, nN) {
        return ZN.yqPk(this.__wbg_ptr, NN, nN) >>> 0
      }
    }

    function VN(NN, nN) {
      const eN = function(NN, nN, eN) {
          if (void 0 === eN) {
            const eN = JN.encode(NN),
              tN = nN(eN.length, 1) >>> 0;
            return jN().subarray(tN, tN + eN.length).set(eN), bN = eN.length, tN
          }
          let tN = NN.length,
            ON = nN(tN, 1) >>> 0;
          const VN = jN();
          let uN = 0;
          for (; uN < tN; uN++) {
            const nN = NN.charCodeAt(uN);
            if (nN > 127) break;
            VN[ON + uN] = nN
          }
          if (uN !== tN) {
            0 !== uN && (NN = NN.slice(uN)), ON = eN(ON, tN, tN = uN + 3 * NN.length, 1) >>> 0;
            const nN = jN().subarray(ON + uN, ON + tN);
            uN += JN.encodeInto(NN, nN).written, ON = eN(ON, tN, uN, 1) >>> 0
          }
          return bN = uN, ON
        }(NN, ZN.IssQ, ZN.CN6C),
        tN = bN,
        ON = ZN.UdrK(eN, tN, nN);
      if (ON[1]) throw RN(ON[0])
    }

    function uN() {
      ZN.TV5x()
    }

    function KN() {
      return ZN.WI9G() >>> 0
    }

    function HN() {
      return RN(ZN.MKbM())
    }

    function FN() {
      return {
        __proto__: null,
        TPYL: {
          __proto__: null,
          AsQO: function(NN, nN) {
            return rN(Error(LN(NN, nN)))
          },
          OClf: function() {
            return rN(ZN.memory)
          },
          Pts9: function(NN, nN) {
            throw new Error(LN(NN, nN))
          },
          QcLm: function(NN, nN) {
            console.error(LN(NN, nN))
          },
          BulB: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ON.prototype[Symbol.dispose] = ON.prototype.free);
    const fN = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((NN => ZN?.__wbg_replaymodule_free(NN, 1)));

    function rN(NN) {
      hN === TN.length && TN.push(TN.length + 1);
      const nN = hN;
      return hN = TN[nN], TN[nN] = NN, nN
    }
    let dN = null;

    function LN(NN, nN) {
      return function(NN, nN) {
        gN += nN, gN >= YN && (XN = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), XN.decode(), gN = nN);
        return XN.decode(jN().subarray(NN, NN + nN))
      }(NN >>> 0, nN)
    }
    let BN = null;

    function jN() {
      return null !== BN && 0 !== BN.byteLength || (BN = new Uint8Array(ZN.memory.buffer)), BN
    }
    let TN = new Array(1024).fill(void 0);
    TN.push(void 0, null, !0, !1);
    let hN = TN.length;

    function RN(NN) {
      const nN = function(NN) {
        return TN[NN]
      }(NN);
      return function(NN) {
        NN < 1028 || (TN[NN] = hN, hN = NN)
      }(NN), nN
    }
    let XN = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    XN.decode();
    const YN = 2146435072;
    let gN = 0;
    const JN = new TextEncoder;
    "encodeInto" in JN || (JN.encodeInto = function(NN, nN) {
      const eN = JN.encode(NN);
      return nN.set(eN), {
        read: NN.length,
        written: eN.length
      }
    });
    let iN, wN, ZN, bN = 0;

    function GN(NN, nN) {
      return wN = NN, ZN = NN.exports, iN = nN, dN = null, BN = null, ZN.Ofi3(), ZN
    }

    function sN(NN) {
      if (void 0 !== ZN) return ZN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module: NN
      } = NN) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const nN = FN();
      NN instanceof WebAssembly.Module || (NN = new WebAssembly.Module(NN));
      return GN(new WebAssembly.Instance(NN, nN), NN)
    }
    async function cN(NN) {
      if (void 0 !== ZN) return ZN;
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
      return GN(eN, tN)
    }

    function oN() {
      ZN = void 0, wN = void 0, dN = null, BN = null, TN = new Array(1024).fill(void 0), TN.push(void 0, null, !0, !1), hN = TN.length
    }
    var yN = eN(3145),
      CN = eN(9102);
    class MN extends Error {
      stage;
      constructor(NN, nN) {
        super((0, yN.H)(NN, nN), {
          cause: nN
        }), this.name = "BloxdReplayWasmError", this.stage = NN
      }
    }
    let DN = null,
      pN = null,
      vN = Promise.resolve(),
      IN = 0,
      SN = null,
      kN = null;

    function UN() {
      if (kN) return Promise.reject(kN);
      if (pN) return pN;
      const NN = IN,
        nN = vN,
        ON = (async () => {
          let ON;
          await nN, DN ??= (0, yN.J)(new eN.U(eN(68560)), (0, CN.c)("bloxd_wasm_replay", "optional"));
          try {
            ON = await DN
          } catch (VN) {
            throw DN = null, new MN((0, yN.O)(VN), VN)
          }
          if (NN !== IN) throw new MN("instantiate", new Error("unloaded while loading"));
          try {
            await cN({
              module_or_path: ON
            })
          } catch (VN) {
            throw oN(), new MN("instantiate", VN)
          }
          if (NN !== IN) throw oN(), new MN("instantiate", new Error("unloaded while loading"));
          return SN = HN(), tN
        })();
      return pN = ON, vN = ON.catch((() => {})), ON.catch((() => {
        pN === ON && (pN = null)
      })), ON
    }

    function QN() {
      kN || aN()
    }

    function lN() {
      return SN?.buffer.byteLength ?? 0
    }

    function xN(NN) {
      return kN || (kN = new MN("call", NN), aN()), kN
    }

    function aN() {
      IN++, oN(), pN = null, SN = null
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);