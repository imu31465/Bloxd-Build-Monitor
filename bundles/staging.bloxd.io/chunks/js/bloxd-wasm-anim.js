export const id = 5;
export const ids = [5];
export const modules = {
  55259: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_anim_bg.20c63e02e24dc14d6223.wasm"
  },
  55257: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdAnimWasmError: () => dJ,
      compileAnimationPackInWasm: () => OJ
    });
    var eJ = {};

    function sJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = qJ(JJ, aJ.z0FA),
        PJ = vJ,
        xJ = qJ(ZJ, aJ.z0FA),
        FJ = vJ,
        iJ = qJ(cJ, aJ.z0FA),
        hJ = vJ,
        SJ = qJ(eJ, aJ.z0FA),
        CJ = vJ,
        tJ = qJ(sJ, aJ.z0FA),
        gJ = vJ;
      var jJ = pJ(nJ) ? 0 : function(JJ, ZJ) {
          const cJ = ZJ(1 * JJ.length, 1) >>> 0;
          return RJ().set(JJ, cJ / 1), vJ = JJ.length, cJ
        }(nJ, aJ.z0FA),
        wJ = vJ;
      const LJ = aJ.g2d2(WJ, PJ, xJ, FJ, iJ, hJ, SJ, CJ, tJ, gJ, jJ, wJ);
      if (LJ[3]) throw IJ(LJ[2]);
      var AJ, bJ, EJ = (AJ = LJ[0], bJ = LJ[1], AJ >>>= 0, RJ().subarray(AJ / 1, AJ / 1 + bJ)).slice();
      return aJ.dqKq(LJ[0], 1 * LJ[1], 1), EJ
    }

    function nJ(JJ, ZJ) {
      const cJ = jJ(JJ, aJ.z0FA, aJ.ILlb),
        eJ = vJ,
        sJ = aJ.NJm7(cJ, eJ, ZJ);
      if (sJ[1]) throw IJ(sJ[0])
    }

    function WJ() {
      aJ.gyEB()
    }

    function PJ() {
      return {
        __proto__: null,
        Ks2g: {
          __proto__: null,
          BNqn: function(JJ, ZJ) {
            return xJ(Error(hJ(JJ, ZJ)))
          },
          UYMh: function(JJ, ZJ) {
            const cJ = CJ(ZJ),
              eJ = "string" === typeof cJ ? cJ : void 0;
            var sJ = pJ(eJ) ? 0 : jJ(eJ, aJ.z0FA, aJ.ILlb),
              nJ = vJ;
            iJ().setInt32(JJ + 4, nJ, !0), iJ().setInt32(JJ + 0, sJ, !0)
          },
          lNaf: function(JJ, ZJ) {
            throw new Error(hJ(JJ, ZJ))
          },
          QVDw: function(JJ, ZJ) {
            console.error(hJ(JJ, ZJ))
          },
          V2Eo: function(JJ) {
            IJ(JJ)
          }
        }
      }
    }

    function xJ(JJ) {
      gJ === tJ.length && tJ.push(tJ.length + 1);
      const ZJ = gJ;
      return gJ = tJ[ZJ], tJ[ZJ] = JJ, ZJ
    }
    cJ.r(eJ), cJ.d(eJ, {
      IPJ: () => sJ,
      OF: () => nJ,
      default: () => VJ,
      initSync: () => QJ,
      Th: () => WJ
    });
    let FJ = null;

    function iJ() {
      return null !== FJ && FJ.buffer === aJ.memory.buffer || (FJ = new DataView(aJ.memory.buffer)), FJ
    }

    function hJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        AJ += ZJ, AJ >= LJ && (wJ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wJ.decode(), AJ = ZJ);
        return wJ.decode(RJ().subarray(JJ, JJ + ZJ))
      }(JJ >>> 0, ZJ)
    }
    let SJ = null;

    function RJ() {
      return null !== SJ && 0 !== SJ.byteLength || (SJ = new Uint8Array(aJ.memory.buffer)), SJ
    }

    function CJ(JJ) {
      return tJ[JJ]
    }
    let tJ = new Array(1024).fill(void 0);
    tJ.push(void 0, null, !0, !1);
    let gJ = tJ.length;

    function pJ(JJ) {
      return void 0 === JJ || null === JJ
    }

    function qJ(JJ, ZJ) {
      const cJ = ZJ(4 * JJ.length, 4) >>> 0,
        eJ = iJ();
      for (let sJ = 0; sJ < JJ.length; sJ++) eJ.setUint32(cJ + 4 * sJ, xJ(JJ[sJ]), !0);
      return vJ = JJ.length, cJ
    }

    function jJ(JJ, ZJ, cJ) {
      if (void 0 === cJ) {
        const cJ = bJ.encode(JJ),
          eJ = ZJ(cJ.length, 1) >>> 0;
        return RJ().subarray(eJ, eJ + cJ.length).set(cJ), vJ = cJ.length, eJ
      }
      let eJ = JJ.length,
        sJ = ZJ(eJ, 1) >>> 0;
      const nJ = RJ();
      let WJ = 0;
      for (; WJ < eJ; WJ++) {
        const ZJ = JJ.charCodeAt(WJ);
        if (ZJ > 127) break;
        nJ[sJ + WJ] = ZJ
      }
      if (WJ !== eJ) {
        0 !== WJ && (JJ = JJ.slice(WJ)), sJ = cJ(sJ, eJ, eJ = WJ + 3 * JJ.length, 1) >>> 0;
        const ZJ = RJ().subarray(sJ + WJ, sJ + eJ);
        WJ += bJ.encodeInto(JJ, ZJ).written, sJ = cJ(sJ, eJ, WJ, 1) >>> 0
      }
      return vJ = WJ, sJ
    }

    function IJ(JJ) {
      const ZJ = CJ(JJ);
      return function(JJ) {
        JJ < 1028 || (tJ[JJ] = gJ, gJ = JJ)
      }(JJ), ZJ
    }
    let wJ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wJ.decode();
    const LJ = 2146435072;
    let AJ = 0;
    const bJ = new TextEncoder;
    "encodeInto" in bJ || (bJ.encodeInto = function(JJ, ZJ) {
      const cJ = bJ.encode(JJ);
      return ZJ.set(cJ), {
        read: JJ.length,
        written: cJ.length
      }
    });
    let EJ, HJ, aJ, vJ = 0;

    function zJ(JJ, ZJ) {
      return HJ = JJ, aJ = JJ.exports, EJ = ZJ, FJ = null, SJ = null, aJ.Kgkd(), aJ
    }

    function QJ(JJ) {
      if (void 0 !== aJ) return aJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module: JJ
      } = JJ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ZJ = PJ();
      JJ instanceof WebAssembly.Module || (JJ = new WebAssembly.Module(JJ));
      return zJ(new WebAssembly.Instance(JJ, ZJ), JJ)
    }
    async function VJ(JJ) {
      if (void 0 !== aJ) return aJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module_or_path: JJ
      } = JJ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ZJ = PJ();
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
      return zJ(cJ, eJ)
    }
    var GJ = cJ(2414),
      kJ = cJ(7686);
    class dJ extends Error {
      stage;
      constructor(JJ, ZJ) {
        super((0, GJ.C)(JJ, ZJ), {
          cause: ZJ
        }), this.name = "BloxdAnimWasmError", this.stage = JJ
      }
    }
    let MJ = null,
      YJ = null;

    function uJ() {
      if (YJ) throw YJ
    }
    async function OJ(JJ, ZJ, sJ) {
      uJ();
      const nJ = await (MJ ??= (async () => {
        let JJ;
        try {
          JJ = await (0, GJ.E)(new cJ.U(cJ(55259)), (0, kJ.c)("bloxd_wasm_anim"))
        } catch (ZJ) {
          throw new dJ((0, GJ.J)(ZJ), ZJ)
        }
        try {
          await VJ({
            module_or_path: JJ
          })
        } catch (ZJ) {
          throw new dJ("instantiate", ZJ)
        }
        return eJ
      })(), MJ.catch((() => {
        MJ = null
      })), MJ);
      uJ();
      try {
        return nJ.IPJ(Object.entries(JJ).flat(), [...ZJ.mobTypes], [...ZJ.vehicleTypes], [...ZJ.mobAiStates], [...ZJ.playerPoses], "builtIns" in sJ ? sJ.builtIns : void 0)
      } catch (WJ) {
        const JJ = new dJ("call", WJ);
        throw WJ instanceof WebAssembly.RuntimeError && (YJ = JJ), JJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);