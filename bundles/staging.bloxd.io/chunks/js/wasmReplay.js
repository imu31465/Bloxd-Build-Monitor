export const id = 87;
export const ids = [87];
export const modules = {
  68273: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_replay_bg.0cc30d15a4ad2cafe58b.wasm"
  },
  8724: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(3042),
      fP = RP(6697),
      sP = RP(6693);

    function SP(PP, JP) {
      const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
      if (void 0 !== RP) return {
        sha256: RP,
        onMismatch: () => {
          (0, sP.B)(PP, JP)
        },
        onReloaded: () => {
          (0, sP.B)(PP, "reload")
        }
      };
      throw new AP.h(`${PP} has no release digest, so this build refuses it`)
    }
  },
  68270: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdReplayWasmError: () => oP,
      loadReplayModule: () => dP,
      markReplayTrapped: () => QP,
      replayMemoryBytes: () => BP,
      unloadReplayModule: () => KP
    });
    var AP = {};
    RP.r(AP), RP.d(AP, {
      cwP: () => fP,
      lgP: () => OP,
      ES: () => sP,
      default: () => mP,
      initSync: () => WP,
      BG: () => SP,
      ZlP: () => GP,
      FwP: () => lP
    });
    class fP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, IP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        aP.EQxa(PP, 0)
      }
      qwP(PP, JP, RP, AP, fP, sP) {
        aP.eSd2(this.__wbg_ptr, PP, JP, RP, AP, fP, sP)
      }
      close() {
        aP.dVQk(this.__wbg_ptr)
      }
      crop(PP, JP) {
        aP.RdpI(this.__wbg_ptr, PP, JP)
      }
      BwP(PP, JP) {
        aP.QDz6(this.__wbg_ptr, PP, JP)
      }
      CwP() {
        return aP.OYYH(this.__wbg_ptr) >>> 0
      }
      QwP() {
        return aP.m30S(this.__wbg_ptr) >>> 0
      }
      MwP() {
        return aP.FKhJ(this.__wbg_ptr) >>> 0
      }
      UwP() {
        return aP.Vb3t(this.__wbg_ptr) >>> 0
      }
      KwP(PP, JP) {
        aP.fgim(this.__wbg_ptr, PP, JP)
      }
      constructor() {
        const PP = aP.FdRt();
        return this.__wbg_ptr = PP, IP.register(this, this.__wbg_ptr, this), this
      }
      open() {
        aP.ocfk(this.__wbg_ptr)
      }
      OwP() {
        return aP.nVM0(this.__wbg_ptr) >>> 0
      }
      pause() {
        aP.vbwS(this.__wbg_ptr)
      }
      play() {
        aP.aiN0(this.__wbg_ptr)
      }
      save() {
        return aP.xyXo(this.__wbg_ptr) >>> 0
      }
      twP() {
        aP.qk3P(this.__wbg_ptr)
      }
      seek(PP, JP) {
        aP.VvVw(this.__wbg_ptr, PP, JP)
      }
      VwP(PP) {
        aP.qhnJ(this.__wbg_ptr, PP)
      }
      ewP(PP, JP) {
        const RP = function(PP, JP) {
            const RP = JP(8 * PP.length, 8) >>> 0;
            return function() {
              null !== jP && 0 !== jP.byteLength || (jP = new Float64Array(aP.memory.buffer));
              return jP
            }().set(PP, RP / 8), YP = PP.length, RP
          }(JP, aP.ehF7),
          AP = YP;
        aP.Shdx(this.__wbg_ptr, PP, RP, AP)
      }
      kwP(PP, JP) {
        aP.j0Xp(this.__wbg_ptr, PP, JP)
      }
      bwP(PP) {
        aP.ttEo(this.__wbg_ptr, PP)
      }
      stage(PP) {
        return aP.IuE4(this.__wbg_ptr, PP) >>> 0
      }
      step(PP, JP) {
        return aP.YEbe(this.__wbg_ptr, PP, JP) >>> 0
      }
    }

    function sP(PP, JP) {
      const RP = function(PP, JP, RP) {
          if (void 0 === RP) {
            const RP = DP.encode(PP),
              AP = JP(RP.length, 1) >>> 0;
            return zP().subarray(AP, AP + RP.length).set(RP), YP = RP.length, AP
          }
          let AP = PP.length,
            fP = JP(AP, 1) >>> 0;
          const sP = zP();
          let SP = 0;
          for (; SP < AP; SP++) {
            const JP = PP.charCodeAt(SP);
            if (JP > 127) break;
            sP[fP + SP] = JP
          }
          if (SP !== AP) {
            0 !== SP && (PP = PP.slice(SP)), fP = RP(fP, AP, AP = SP + 3 * PP.length, 1) >>> 0;
            const JP = zP().subarray(fP + SP, fP + AP);
            SP += DP.encodeInto(PP, JP).written, fP = RP(fP, AP, SP, 1) >>> 0
          }
          return YP = SP, fP
        }(PP, aP.ehF7, aP.YDuJ),
        AP = YP,
        fP = aP.R0PL(RP, AP, JP);
      if (fP[1]) throw LP(fP[0])
    }

    function SP() {
      aP.riNG()
    }

    function GP() {
      return aP.yCDC() >>> 0
    }

    function lP() {
      return LP(aP.VNqE())
    }

    function wP() {
      return {
        __proto__: null,
        PGUI: {
          __proto__: null,
          N5kh: function(PP, JP) {
            return gP(Error(vP(PP, JP)))
          },
          P9DS: function() {
            return gP(aP.memory)
          },
          K2cl: function(PP, JP) {
            throw new Error(vP(PP, JP))
          },
          H9Kv: function(PP, JP) {
            console.error(vP(PP, JP))
          },
          HHPp: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (fP.prototype[Symbol.dispose] = fP.prototype.free);
    const IP = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((PP => aP?.__wbg_replaymodule_free(PP, 1)));

    function gP(PP) {
      xP === pP.length && pP.push(pP.length + 1);
      const JP = xP;
      return xP = pP[JP], pP[JP] = PP, JP
    }
    let jP = null;

    function vP(PP, JP) {
      return function(PP, JP) {
        nP += JP, nP >= ZP && (HP = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), HP.decode(), nP = JP);
        return HP.decode(zP().subarray(PP, PP + JP))
      }(PP >>> 0, JP)
    }
    let yP = null;

    function zP() {
      return null !== yP && 0 !== yP.byteLength || (yP = new Uint8Array(aP.memory.buffer)), yP
    }
    let pP = new Array(1024).fill(void 0);
    pP.push(void 0, null, !0, !1);
    let xP = pP.length;

    function LP(PP) {
      const JP = function(PP) {
        return pP[PP]
      }(PP);
      return function(PP) {
        PP < 1028 || (pP[PP] = xP, xP = PP)
      }(PP), JP
    }
    let HP = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    HP.decode();
    const ZP = 2146435072;
    let nP = 0;
    const DP = new TextEncoder;
    "encodeInto" in DP || (DP.encodeInto = function(PP, JP) {
      const RP = DP.encode(PP);
      return JP.set(RP), {
        read: PP.length,
        written: RP.length
      }
    });
    let TP, hP, aP, YP = 0;

    function iP(PP, JP) {
      return hP = PP, aP = PP.exports, TP = JP, jP = null, yP = null, aP.ZzCo(), aP
    }

    function WP(PP) {
      if (void 0 !== aP) return aP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module: PP
      } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JP = wP();
      PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
      return iP(new WebAssembly.Instance(PP, JP), PP)
    }
    async function mP(PP) {
      if (void 0 !== aP) return aP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module_or_path: PP
      } = PP) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JP = wP();
      ("string" === typeof PP || "function" === typeof Request && PP instanceof Request || "function" === typeof URL && PP instanceof URL) && (PP = fetch(PP));
      const {
        instance: RP,
        module: AP
      } = await async function(PP, JP) {
        if ("function" === typeof Response && PP instanceof Response) {
          if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(PP, JP)
          } catch (RP) {
            if (! function(PP) {
                switch (PP) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(PP.type) || "application/wasm" === PP.headers.get("Content-Type")) throw RP;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", RP)
          }
          const AP = await PP.arrayBuffer();
          return await WebAssembly.instantiate(AP, JP)
        } {
          const RP = await WebAssembly.instantiate(PP, JP);
          return RP instanceof WebAssembly.Instance ? {
            instance: RP,
            module: PP
          } : RP
        }
      }(await PP, JP);
      return iP(RP, AP)
    }

    function OP() {
      aP = void 0, hP = void 0, jP = null, yP = null, pP = new Array(1024).fill(void 0), pP.push(void 0, null, !0, !1), xP = pP.length
    }
    var rP = RP(3042),
      XP = RP(8724);
    class oP extends Error {
      stage;
      constructor(PP, JP) {
        super((0, rP.D)(PP, JP), {
          cause: JP
        }), this.name = "BloxdReplayWasmError", this.stage = PP
      }
    }
    let NP = null,
      cP = null,
      FP = Promise.resolve(),
      kP = 0,
      qP = null,
      eP = null;

    function dP() {
      if (eP) return Promise.reject(eP);
      if (cP) return cP;
      const PP = kP,
        JP = FP,
        fP = (async () => {
          let fP;
          await JP, NP ??= (0, rP.F)(new RP.U(RP(68273)), (0, XP.e)("bloxd_wasm_replay", "optional"));
          try {
            fP = await NP
          } catch (sP) {
            throw NP = null, new oP((0, rP.H)(sP), sP)
          }
          if (PP !== kP) throw new oP("instantiate", new Error("unloaded while loading"));
          try {
            await mP({
              module_or_path: fP
            })
          } catch (sP) {
            throw OP(), new oP("instantiate", sP)
          }
          if (PP !== kP) throw OP(), new oP("instantiate", new Error("unloaded while loading"));
          return qP = lP(), AP
        })();
      return cP = fP, FP = fP.catch((() => {})), fP.catch((() => {
        cP === fP && (cP = null)
      })), fP
    }

    function KP() {
      eP || CP()
    }

    function BP() {
      return qP?.buffer.byteLength ?? 0
    }

    function QP(PP) {
      return eP || (eP = new oP("call", PP), CP()), eP
    }

    function CP() {
      kP++, OP(), cP = null, qP = null
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);