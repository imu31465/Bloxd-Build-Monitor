export const id = 86;
export const ids = [86];
export const modules = {
  68266: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_recorder_bg.13626a3c03ea5f65de75.wasm"
  },
  68258: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdRecorderWasmError: () => oP,
      RECORDER_MODULE_ID: () => XP,
      loadRecorderModule: () => FP,
      markRecorderTrapped: () => qP,
      prefetchRecorderModule: () => kP,
      recorderMemoryBytes: () => dP,
      unloadRecorderModule: () => eP
    });
    var AP = {};
    RP.r(AP), RP.d(AP, {
      NwP: () => fP,
      lgP: () => mP,
      ES: () => sP,
      default: () => WP,
      initSync: () => iP,
      BG: () => SP,
      ZlP: () => GP,
      WwP: () => lP
    });
    class fP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, IP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        hP.ILgu(PP, 0)
      }
      busy() {
        return 0 !== hP.eERa(this.__wbg_ptr)
      }
      command(PP, JP) {
        return 0 !== hP.CFoy(this.__wbg_ptr, PP, JP)
      }
      mwP(PP) {
        return hP.nSNx(this.__wbg_ptr, PP) >>> 0
      }
      iwP() {
        hP.kIPl(this.__wbg_ptr)
      }
      YwP() {
        return hP.ao23(this.__wbg_ptr) >>> 0
      }
      awP() {
        return hP.PfbJ(this.__wbg_ptr)
      }
      XwP() {
        return hP.sAsB(this.__wbg_ptr) >>> 0
      }
      owP() {
        return hP.BXyb(this.__wbg_ptr) >>> 0
      }
      feed(PP) {
        return hP.uonH(this.__wbg_ptr, PP) >>> 0
      }
      constructor() {
        const PP = hP.J3lT();
        return this.__wbg_ptr = PP, IP.register(this, this.__wbg_ptr, this), this
      }
      OwP() {
        return hP.ltPm(this.__wbg_ptr) >>> 0
      }
      wgP() {
        return hP.pnaH(this.__wbg_ptr) >>> 0
      }
      TwP(PP, JP, RP) {
        return 0 !== hP.Ulmz(this.__wbg_ptr, PP, JP, RP)
      }
      stage(PP) {
        return hP.Vzcp(this.__wbg_ptr, PP) >>> 0
      }
      step() {
        return hP.q1ic(this.__wbg_ptr) >>> 0
      }
    }

    function sP(PP, JP) {
      const RP = function(PP, JP, RP) {
          if (void 0 === RP) {
            const RP = nP.encode(PP),
              AP = JP(RP.length, 1) >>> 0;
            return yP().subarray(AP, AP + RP.length).set(RP), aP = RP.length, AP
          }
          let AP = PP.length,
            fP = JP(AP, 1) >>> 0;
          const sP = yP();
          let SP = 0;
          for (; SP < AP; SP++) {
            const JP = PP.charCodeAt(SP);
            if (JP > 127) break;
            sP[fP + SP] = JP
          }
          if (SP !== AP) {
            0 !== SP && (PP = PP.slice(SP)), fP = RP(fP, AP, AP = SP + 3 * PP.length, 1) >>> 0;
            const JP = yP().subarray(fP + SP, fP + AP);
            SP += nP.encodeInto(PP, JP).written, fP = RP(fP, AP, SP, 1) >>> 0
          }
          return aP = SP, fP
        }(PP, hP.Nh3p, hP.EeKC),
        AP = aP,
        fP = hP.aDLJ(RP, AP, JP);
      if (fP[1]) throw xP(fP[0])
    }

    function SP() {
      hP.r1az()
    }

    function GP() {
      return hP.oNzM() >>> 0
    }

    function lP() {
      return xP(hP.hTnc())
    }

    function wP() {
      return {
        __proto__: null,
        JlZQ: {
          __proto__: null,
          eqmP: function(PP, JP) {
            return gP(Error(jP(PP, JP)))
          },
          kAUr: function() {
            return gP(hP.memory)
          },
          qru9: function(PP, JP) {
            throw new Error(jP(PP, JP))
          },
          OICb: function(PP, JP) {
            console.error(jP(PP, JP))
          },
          sTea: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (fP.prototype[Symbol.dispose] = fP.prototype.free);
    const IP = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((PP => hP?.__wbg_recordermodule_free(PP, 1)));

    function gP(PP) {
      pP === zP.length && zP.push(zP.length + 1);
      const JP = pP;
      return pP = zP[JP], zP[JP] = PP, JP
    }

    function jP(PP, JP) {
      return function(PP, JP) {
        ZP += JP, ZP >= HP && (LP = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), LP.decode(), ZP = JP);
        return LP.decode(yP().subarray(PP, PP + JP))
      }(PP >>> 0, JP)
    }
    let vP = null;

    function yP() {
      return null !== vP && 0 !== vP.byteLength || (vP = new Uint8Array(hP.memory.buffer)), vP
    }
    let zP = new Array(1024).fill(void 0);
    zP.push(void 0, null, !0, !1);
    let pP = zP.length;

    function xP(PP) {
      const JP = function(PP) {
        return zP[PP]
      }(PP);
      return function(PP) {
        PP < 1028 || (zP[PP] = pP, pP = PP)
      }(PP), JP
    }
    let LP = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    LP.decode();
    const HP = 2146435072;
    let ZP = 0;
    const nP = new TextEncoder;
    "encodeInto" in nP || (nP.encodeInto = function(PP, JP) {
      const RP = nP.encode(PP);
      return JP.set(RP), {
        read: PP.length,
        written: RP.length
      }
    });
    let DP, TP, hP, aP = 0;

    function YP(PP, JP) {
      return TP = PP, hP = PP.exports, DP = JP, vP = null, hP.FEcw(), hP
    }

    function iP(PP) {
      if (void 0 !== hP) return hP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module: PP
      } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JP = wP();
      PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
      return YP(new WebAssembly.Instance(PP, JP), PP)
    }
    async function WP(PP) {
      if (void 0 !== hP) return hP;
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
      return YP(RP, AP)
    }

    function mP() {
      hP = void 0, TP = void 0, vP = null, zP = new Array(1024).fill(void 0), zP.push(void 0, null, !0, !1), pP = zP.length
    }
    var OP = RP(3042),
      rP = RP(8724);
    const XP = 2;
    class oP extends Error {
      stage;
      constructor(PP, JP) {
        super((0, OP.D)(PP, JP), {
          cause: JP
        }), this.name = "BloxdRecorderWasmError", this.stage = PP
      }
    }
    let NP = null;
    const cP = function(PP) {
      let JP = null,
        RP = null,
        AP = null,
        fP = null;
      const sP = async () => {
        let RP = null;
        try {
          return RP = JP ??= (0, OP.F)(PP.url(), (0, rP.e)(PP.name, "optional")), await RP
        } catch (AP) {
          throw JP === RP && (JP = null), PP.error((0, OP.H)(AP), AP)
        }
      };
      return {
        load: () => {
          if (fP) return Promise.reject(fP);
          if (RP) return RP;
          const JP = (async () => {
            const JP = await sP();
            try {
              await PP.init(JP)
            } catch (RP) {
              throw PP.error("instantiate", RP)
            }
            return PP.bindings
          })();
          RP = JP, AP = JP;
          const SP = () => {
            AP === JP && (AP = null)
          };
          return JP.then(SP, (() => {
            SP(), RP === JP && (RP = null)
          })), JP
        },
        prefetch: async () => {
          fP || RP || await sP()
        },
        markTrapped: JP => (fP ??= PP.error("call", JP), fP),
        unload: () => {
          fP || !PP.reset || AP || (PP.reset(), RP = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new RP.U(RP(68266)),
      init: async PP => {
        await WP({
          module_or_path: PP
        }), NP = lP()
      },
      bindings: AP,
      error: (PP, JP) => new oP(PP, JP),
      reset: () => {
        mP(), NP = null
      }
    });

    function FP() {
      return cP.load()
    }

    function kP() {
      return cP.prefetch()
    }

    function qP(PP) {
      return cP.markTrapped(PP)
    }

    function eP() {
      cP.unload()
    }

    function dP() {
      return NP?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);