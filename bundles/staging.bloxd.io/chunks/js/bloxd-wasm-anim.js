export const id = 5;
export const ids = [5];
export const modules = {
  55031: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_anim_bg.43aa7eb4445e39fd72c1.wasm"
  },
  55029: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdAnimWasmError: () => yX,
      compileAnimationPackInWasm: () => KX
    });
    var fX = {};

    function aX(XX, RX, CX, fX, aX, nX) {
      const AX = QX(XX, pX.ghN8),
        oX = BX,
        iX = QX(RX, pX.ghN8),
        LX = BX,
        cX = QX(CX, pX.ghN8),
        dX = BX,
        hX = QX(fX, pX.ghN8),
        GX = BX,
        NX = QX(aX, pX.ghN8),
        eX = BX;
      var TX = bX(nX) ? 0 : function(XX, RX) {
          const CX = RX(1 * XX.length, 1) >>> 0;
          return PX().set(XX, CX / 1), BX = XX.length, CX
        }(nX, pX.ghN8),
        jX = BX;
      const SX = pX.egWP(AX, oX, iX, LX, cX, dX, hX, GX, NX, eX, TX, jX);
      if (SX[3]) throw uX(SX[2]);
      var zX, WX, ZX = (zX = SX[0], WX = SX[1], zX >>>= 0, PX().subarray(zX / 1, zX / 1 + WX)).slice();
      return pX.G0eU(SX[0], 1 * SX[1], 1), ZX
    }

    function nX(XX, RX) {
      const CX = TX(XX, pX.ghN8, pX.mUhu),
        fX = BX,
        aX = pX.qBkX(CX, fX, RX);
      if (aX[1]) throw uX(aX[0])
    }

    function AX() {
      pX.NyuG()
    }

    function oX() {
      return {
        __proto__: null,
        SkpK: {
          __proto__: null,
          uzV2: function(XX, RX) {
            return iX(Error(dX(XX, RX)))
          },
          y2TU: function(XX, RX) {
            const CX = GX(RX),
              fX = "string" === typeof CX ? CX : void 0;
            var aX = bX(fX) ? 0 : TX(fX, pX.ghN8, pX.mUhu),
              nX = BX;
            cX().setInt32(XX + 4, nX, !0), cX().setInt32(XX + 0, aX, !0)
          },
          Ckpr: function(XX, RX) {
            throw new Error(dX(XX, RX))
          },
          v4ij: function(XX, RX) {
            console.error(dX(XX, RX))
          },
          iIFy: function(XX) {
            uX(XX)
          }
        }
      }
    }

    function iX(XX) {
      eX === NX.length && NX.push(NX.length + 1);
      const RX = eX;
      return eX = NX[RX], NX[RX] = XX, RX
    }
    CX.r(fX), CX.d(fX, {
      ooX: () => aX,
      SL: () => nX,
      default: () => UX,
      initSync: () => MX,
      ac: () => AX
    });
    let LX = null;

    function cX() {
      return null !== LX && LX.buffer === pX.memory.buffer || (LX = new DataView(pX.memory.buffer)), LX
    }

    function dX(XX, RX) {
      return function(XX, RX) {
        zX += RX, zX >= SX && (jX = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), jX.decode(), zX = RX);
        return jX.decode(PX().subarray(XX, XX + RX))
      }(XX >>> 0, RX)
    }
    let hX = null;

    function PX() {
      return null !== hX && 0 !== hX.byteLength || (hX = new Uint8Array(pX.memory.buffer)), hX
    }

    function GX(XX) {
      return NX[XX]
    }
    let NX = new Array(1024).fill(void 0);
    NX.push(void 0, null, !0, !1);
    let eX = NX.length;

    function bX(XX) {
      return void 0 === XX || null === XX
    }

    function QX(XX, RX) {
      const CX = RX(4 * XX.length, 4) >>> 0,
        fX = cX();
      for (let aX = 0; aX < XX.length; aX++) fX.setUint32(CX + 4 * aX, iX(XX[aX]), !0);
      return BX = XX.length, CX
    }

    function TX(XX, RX, CX) {
      if (void 0 === CX) {
        const CX = WX.encode(XX),
          fX = RX(CX.length, 1) >>> 0;
        return PX().subarray(fX, fX + CX.length).set(CX), BX = CX.length, fX
      }
      let fX = XX.length,
        aX = RX(fX, 1) >>> 0;
      const nX = PX();
      let AX = 0;
      for (; AX < fX; AX++) {
        const RX = XX.charCodeAt(AX);
        if (RX > 127) break;
        nX[aX + AX] = RX
      }
      if (AX !== fX) {
        0 !== AX && (XX = XX.slice(AX)), aX = CX(aX, fX, fX = AX + 3 * XX.length, 1) >>> 0;
        const RX = PX().subarray(aX + AX, aX + fX);
        AX += WX.encodeInto(XX, RX).written, aX = CX(aX, fX, AX, 1) >>> 0
      }
      return BX = AX, aX
    }

    function uX(XX) {
      const RX = GX(XX);
      return function(XX) {
        XX < 1028 || (NX[XX] = eX, eX = XX)
      }(XX), RX
    }
    let jX = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    jX.decode();
    const SX = 2146435072;
    let zX = 0;
    const WX = new TextEncoder;
    "encodeInto" in WX || (WX.encodeInto = function(XX, RX) {
      const CX = WX.encode(XX);
      return RX.set(CX), {
        read: XX.length,
        written: CX.length
      }
    });
    let ZX, JX, pX, BX = 0;

    function VX(XX, RX) {
      return JX = XX, pX = XX.exports, ZX = RX, LX = null, hX = null, pX.oX11(), pX
    }

    function MX(XX) {
      if (void 0 !== pX) return pX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module: XX
      } = XX) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RX = oX();
      XX instanceof WebAssembly.Module || (XX = new WebAssembly.Module(XX));
      return VX(new WebAssembly.Instance(XX, RX), XX)
    }
    async function UX(XX) {
      if (void 0 !== pX) return pX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module_or_path: XX
      } = XX) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RX = oX();
      ("string" === typeof XX || "function" === typeof Request && XX instanceof Request || "function" === typeof URL && XX instanceof URL) && (XX = fetch(XX));
      const {
        instance: CX,
        module: fX
      } = await async function(XX, RX) {
        if ("function" === typeof Response && XX instanceof Response) {
          if (!XX.ok) throw new Error(`failed to fetch Wasm: ${XX.status} ${XX.statusText} fetching '${XX.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(XX, RX)
          } catch (CX) {
            if (! function(XX) {
                switch (XX) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(XX.type) || "application/wasm" === XX.headers.get("Content-Type")) throw CX;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", CX)
          }
          const fX = await XX.arrayBuffer();
          return await WebAssembly.instantiate(fX, RX)
        } {
          const CX = await WebAssembly.instantiate(XX, RX);
          return CX instanceof WebAssembly.Instance ? {
            instance: CX,
            module: XX
          } : CX
        }
      }(await XX, RX);
      return VX(CX, fX)
    }
    var FX = CX(2480),
      xX = CX(7590);
    class yX extends Error {
      stage;
      constructor(XX, RX) {
        super((0, FX.F)(XX, RX), {
          cause: RX
        }), this.name = "BloxdAnimWasmError", this.stage = XX
      }
    }
    let kX = null,
      mX = null;

    function vX() {
      if (mX) throw mX
    }
    async function KX(XX, RX, aX) {
      vX();
      const nX = await (kX ??= (async () => {
        let XX;
        try {
          XX = await (0, FX.G)(new CX.U(CX(55031)), (0, xX.c)("bloxd_wasm_anim"))
        } catch (RX) {
          throw new yX((0, FX.J)(RX), RX)
        }
        try {
          await UX({
            module_or_path: XX
          })
        } catch (RX) {
          throw new yX("instantiate", RX)
        }
        return fX
      })(), kX.catch((() => {
        kX = null
      })), kX);
      vX();
      try {
        return nX.ooX(Object.entries(XX).flat(), [...RX.mobTypes], [...RX.vehicleTypes], [...RX.mobAiStates], [...RX.playerPoses], "builtIns" in aX ? aX.builtIns : void 0)
      } catch (AX) {
        const XX = new yX("call", AX);
        throw AX instanceof WebAssembly.RuntimeError && (mX = XX), XX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);