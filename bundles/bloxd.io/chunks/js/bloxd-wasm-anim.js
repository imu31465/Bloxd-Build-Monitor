export const id = 5;
export const ids = [5];
export const modules = {
  46392: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_anim_bg.d9717cee00d43a8dd3dc.wasm"
  },
  46389: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdAnimWasmError: () => NP,
      compileAnimationPackInWasm: () => qP
    });
    var AP = {};

    function fP(PP, JP, RP, AP, fP, sP) {
      const SP = LP(PP, iP.updc),
        GP = WP,
        lP = LP(JP, iP.updc),
        wP = WP,
        IP = LP(RP, iP.updc),
        gP = WP,
        jP = LP(AP, iP.updc),
        yP = WP,
        zP = LP(fP, iP.updc),
        pP = WP;
      var HP = xP(sP) ? 0 : function(PP, JP) {
          const RP = JP(1 * PP.length, 1) >>> 0;
          return vP().set(PP, RP / 1), WP = PP.length, RP
        }(sP, iP.updc),
        nP = WP;
      const DP = iP.Vnef(SP, GP, lP, wP, IP, gP, jP, yP, zP, pP, HP, nP);
      if (DP[3]) throw ZP(DP[2]);
      var TP, hP, aP = (TP = DP[0], hP = DP[1], TP >>>= 0, vP().subarray(TP / 1, TP / 1 + hP)).slice();
      return iP.Ilyz(DP[0], 1 * DP[1], 1), aP
    }

    function sP(PP, JP) {
      const RP = HP(PP, iP.updc, iP.Qs1D),
        AP = WP,
        fP = iP.M1oH(RP, AP, JP);
      if (fP[1]) throw ZP(fP[0])
    }

    function SP() {
      iP.S32u()
    }

    function GP() {
      return {
        __proto__: null,
        Mj2s: {
          __proto__: null,
          Fit0: function(PP, JP) {
            return lP(Error(gP(PP, JP)))
          },
          ZepQ: function(PP, JP) {
            const RP = yP(JP),
              AP = "string" === typeof RP ? RP : void 0;
            var fP = xP(AP) ? 0 : HP(AP, iP.updc, iP.Qs1D),
              sP = WP;
            IP().setInt32(PP + 4, sP, !0), IP().setInt32(PP + 0, fP, !0)
          },
          YDMq: function(PP, JP) {
            throw new Error(gP(PP, JP))
          },
          WVjF: function(PP, JP) {
            console.error(gP(PP, JP))
          },
          vCkq: function(PP) {
            ZP(PP)
          }
        }
      }
    }

    function lP(PP) {
      pP === zP.length && zP.push(zP.length + 1);
      const JP = pP;
      return pP = zP[JP], zP[JP] = PP, JP
    }
    RP.r(AP), RP.d(AP, {
      nwP: () => fP,
      ES: () => sP,
      default: () => rP,
      initSync: () => OP,
      BG: () => SP
    });
    let wP = null;

    function IP() {
      return null !== wP && wP.buffer === iP.memory.buffer || (wP = new DataView(iP.memory.buffer)), wP
    }

    function gP(PP, JP) {
      return function(PP, JP) {
        TP += JP, TP >= DP && (nP = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), nP.decode(), TP = JP);
        return nP.decode(vP().subarray(PP, PP + JP))
      }(PP >>> 0, JP)
    }
    let jP = null;

    function vP() {
      return null !== jP && 0 !== jP.byteLength || (jP = new Uint8Array(iP.memory.buffer)), jP
    }

    function yP(PP) {
      return zP[PP]
    }
    let zP = new Array(1024).fill(void 0);
    zP.push(void 0, null, !0, !1);
    let pP = zP.length;

    function xP(PP) {
      return void 0 === PP || null === PP
    }

    function LP(PP, JP) {
      const RP = JP(4 * PP.length, 4) >>> 0,
        AP = IP();
      for (let fP = 0; fP < PP.length; fP++) AP.setUint32(RP + 4 * fP, lP(PP[fP]), !0);
      return WP = PP.length, RP
    }

    function HP(PP, JP, RP) {
      if (void 0 === RP) {
        const RP = hP.encode(PP),
          AP = JP(RP.length, 1) >>> 0;
        return vP().subarray(AP, AP + RP.length).set(RP), WP = RP.length, AP
      }
      let AP = PP.length,
        fP = JP(AP, 1) >>> 0;
      const sP = vP();
      let SP = 0;
      for (; SP < AP; SP++) {
        const JP = PP.charCodeAt(SP);
        if (JP > 127) break;
        sP[fP + SP] = JP
      }
      if (SP !== AP) {
        0 !== SP && (PP = PP.slice(SP)), fP = RP(fP, AP, AP = SP + 3 * PP.length, 1) >>> 0;
        const JP = vP().subarray(fP + SP, fP + AP);
        SP += hP.encodeInto(PP, JP).written, fP = RP(fP, AP, SP, 1) >>> 0
      }
      return WP = SP, fP
    }

    function ZP(PP) {
      const JP = yP(PP);
      return function(PP) {
        PP < 1028 || (zP[PP] = pP, pP = PP)
      }(PP), JP
    }
    let nP = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    nP.decode();
    const DP = 2146435072;
    let TP = 0;
    const hP = new TextEncoder;
    "encodeInto" in hP || (hP.encodeInto = function(PP, JP) {
      const RP = hP.encode(PP);
      return JP.set(RP), {
        read: PP.length,
        written: RP.length
      }
    });
    let aP, YP, iP, WP = 0;

    function mP(PP, JP) {
      return YP = PP, iP = PP.exports, aP = JP, wP = null, jP = null, iP.JH4k(), iP
    }

    function OP(PP) {
      if (void 0 !== iP) return iP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module: PP
      } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JP = GP();
      PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
      return mP(new WebAssembly.Instance(PP, JP), PP)
    }
    async function rP(PP) {
      if (void 0 !== iP) return iP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module_or_path: PP
      } = PP) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JP = GP();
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
      return mP(RP, AP)
    }
    var XP = RP(3042),
      oP = RP(8724);
    class NP extends Error {
      stage;
      constructor(PP, JP) {
        super((0, XP.D)(PP, JP), {
          cause: JP
        }), this.name = "BloxdAnimWasmError", this.stage = PP
      }
    }
    let cP = null,
      FP = null;

    function kP() {
      if (FP) throw FP
    }
    async function qP(PP, JP, fP) {
      kP();
      const sP = await (cP ??= (async () => {
        let PP;
        try {
          PP = await (0, XP.F)(new RP.U(RP(46392)), (0, oP.e)("bloxd_wasm_anim", "optional"))
        } catch (JP) {
          throw new NP((0, XP.H)(JP), JP)
        }
        try {
          await rP({
            module_or_path: PP
          })
        } catch (JP) {
          throw new NP("instantiate", JP)
        }
        return AP
      })(), cP.catch((() => {
        cP = null
      })), cP);
      kP();
      try {
        return sP.nwP(Object.entries(PP).flat(), [...JP.mobTypes], [...JP.vehicleTypes], [...JP.mobAiStates], [...JP.playerPoses], "builtIns" in fP ? fP.builtIns : void 0)
      } catch (SP) {
        const PP = new NP("call", SP);
        throw SP instanceof WebAssembly.RuntimeError && (FP = PP), PP
      }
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