export const id = 5;
export const ids = [5];
export const modules = {
  46736: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_anim_bg.81c2c8a1bb86e0776a9c.wasm"
  },
  46734: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdAnimWasmError: () => IU,
      compileAnimationPackInWasm: () => yU
    });
    var nU = {};

    function FU(UU, jU, eU, nU, FU, OU) {
      const pU = fU(UU, XU.xGzU),
        KU = oU,
        TU = fU(jU, XU.xGzU),
        wU = oU,
        qU = fU(eU, XU.xGzU),
        uU = oU,
        AU = fU(nU, XU.xGzU),
        JU = oU,
        WU = fU(FU, XU.xGzU),
        aU = oU;
      var tU = zU(OU) ? 0 : function(UU, jU) {
          const eU = jU(1 * UU.length, 1) >>> 0;
          return lU().set(UU, eU / 1), oU = UU.length, eU
        }(OU, XU.xGzU),
        DU = oU;
      const RU = XU.sMwL(pU, KU, TU, wU, qU, uU, AU, JU, WU, aU, tU, DU);
      if (RU[3]) throw HU(RU[2]);
      var LU, SU, cU = (LU = RU[0], SU = RU[1], LU >>>= 0, lU().subarray(LU / 1, LU / 1 + SU)).slice();
      return XU.QbrO(RU[0], 1 * RU[1], 1), cU
    }

    function OU(UU, jU) {
      const eU = tU(UU, XU.xGzU, XU.wWhj),
        nU = oU,
        FU = XU.sTqM(eU, nU, jU);
      if (FU[1]) throw HU(FU[0])
    }

    function pU() {
      XU.OmTW()
    }

    function KU() {
      return {
        __proto__: null,
        RR0g: {
          __proto__: null,
          nVow: function(UU, jU) {
            return TU(Error(uU(UU, jU)))
          },
          nMwz: function(UU, jU) {
            const eU = JU(jU),
              nU = "string" === typeof eU ? eU : void 0;
            var FU = zU(nU) ? 0 : tU(nU, XU.xGzU, XU.wWhj),
              OU = oU;
            qU().setInt32(UU + 4, OU, !0), qU().setInt32(UU + 0, FU, !0)
          },
          wZa1: function(UU, jU) {
            throw new Error(uU(UU, jU))
          },
          Rogg: function(UU, jU) {
            console.error(uU(UU, jU))
          },
          ogxr: function(UU) {
            HU(UU)
          }
        }
      }
    }

    function TU(UU) {
      aU === WU.length && WU.push(WU.length + 1);
      const jU = aU;
      return aU = WU[jU], WU[jU] = UU, jU
    }
    eU.r(nU), eU.d(nU, {
      ZjU: () => FU,
      le: () => OU,
      default: () => ZU,
      initSync: () => BU,
      We: () => pU
    });
    let wU = null;

    function qU() {
      return null !== wU && wU.buffer === XU.memory.buffer || (wU = new DataView(XU.memory.buffer)), wU
    }

    function uU(UU, jU) {
      return function(UU, jU) {
        LU += jU, LU >= RU && (DU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), DU.decode(), LU = jU);
        return DU.decode(lU().subarray(UU, UU + jU))
      }(UU >>> 0, jU)
    }
    let AU = null;

    function lU() {
      return null !== AU && 0 !== AU.byteLength || (AU = new Uint8Array(XU.memory.buffer)), AU
    }

    function JU(UU) {
      return WU[UU]
    }
    let WU = new Array(1024).fill(void 0);
    WU.push(void 0, null, !0, !1);
    let aU = WU.length;

    function zU(UU) {
      return void 0 === UU || null === UU
    }

    function fU(UU, jU) {
      const eU = jU(4 * UU.length, 4) >>> 0,
        nU = qU();
      for (let FU = 0; FU < UU.length; FU++) nU.setUint32(eU + 4 * FU, TU(UU[FU]), !0);
      return oU = UU.length, eU
    }

    function tU(UU, jU, eU) {
      if (void 0 === eU) {
        const eU = SU.encode(UU),
          nU = jU(eU.length, 1) >>> 0;
        return lU().subarray(nU, nU + eU.length).set(eU), oU = eU.length, nU
      }
      let nU = UU.length,
        FU = jU(nU, 1) >>> 0;
      const OU = lU();
      let pU = 0;
      for (; pU < nU; pU++) {
        const jU = UU.charCodeAt(pU);
        if (jU > 127) break;
        OU[FU + pU] = jU
      }
      if (pU !== nU) {
        0 !== pU && (UU = UU.slice(pU)), FU = eU(FU, nU, nU = pU + 3 * UU.length, 1) >>> 0;
        const jU = lU().subarray(FU + pU, FU + nU);
        pU += SU.encodeInto(UU, jU).written, FU = eU(FU, nU, pU, 1) >>> 0
      }
      return oU = pU, FU
    }

    function HU(UU) {
      const jU = JU(UU);
      return function(UU) {
        UU < 1028 || (WU[UU] = aU, aU = UU)
      }(UU), jU
    }
    let DU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    DU.decode();
    const RU = 2146435072;
    let LU = 0;
    const SU = new TextEncoder;
    "encodeInto" in SU || (SU.encodeInto = function(UU, jU) {
      const eU = SU.encode(UU);
      return jU.set(eU), {
        read: UU.length,
        written: eU.length
      }
    });
    let cU, NU, XU, oU = 0;

    function EU(UU, jU) {
      return NU = UU, XU = UU.exports, cU = jU, wU = null, AU = null, XU.Iyqi(), XU
    }

    function BU(UU) {
      if (void 0 !== XU) return XU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jU = KU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return EU(new WebAssembly.Instance(UU, jU), UU)
    }
    async function ZU(UU) {
      if (void 0 !== XU) return XU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jU = KU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: eU,
        module: nU
      } = await async function(UU, jU) {
        if ("function" === typeof Response && UU instanceof Response) {
          if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(UU, jU)
          } catch (eU) {
            if (! function(UU) {
                switch (UU) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw eU;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eU)
          }
          const nU = await UU.arrayBuffer();
          return await WebAssembly.instantiate(nU, jU)
        } {
          const eU = await WebAssembly.instantiate(UU, jU);
          return eU instanceof WebAssembly.Instance ? {
            instance: eU,
            module: UU
          } : eU
        }
      }(await UU, jU);
      return EU(eU, nU)
    }
    var rU = eU(3470),
      YU = eU(10392);
    class IU extends Error {
      stage;
      constructor(UU, jU) {
        super((0, rU.t)(UU, jU), {
          cause: jU
        }), this.name = "BloxdAnimWasmError", this.stage = UU
      }
    }
    let GU = null,
      hU = null;

    function VU() {
      if (hU) throw hU
    }
    async function yU(UU, jU, FU) {
      VU();
      const OU = await (GU ??= (async () => {
        let UU;
        try {
          UU = await (0, rU.w)(new eU.U(eU(46736)), (0, YU.e)("bloxd_wasm_anim", "optional"))
        } catch (jU) {
          throw new IU((0, rU.B)(jU), jU)
        }
        try {
          await ZU({
            module_or_path: UU
          })
        } catch (jU) {
          throw new IU("instantiate", jU)
        }
        return nU
      })(), GU.catch((() => {
        GU = null
      })), GU);
      VU();
      try {
        return OU.ZjU(Object.entries(UU).flat(), [...jU.mobTypes], [...jU.vehicleTypes], [...jU.mobAiStates], [...jU.playerPoses], "builtIns" in FU ? FU.builtIns : void 0)
      } catch (pU) {
        const UU = new IU("call", pU);
        throw pU instanceof WebAssembly.RuntimeError && (hU = UU), UU
      }
    }
  },
  10392: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(3470);
    const FU = {
      bloxd_wasm: () => "04815e65ac6080ff34356203111a85921968b1f1a1f568a227df6fc360fab224",
      bloxd_wasm_client: () => "4869ee95b7788304d5f6a5ccda6be8ee777b47fc0d717b19726c4889cd4241ae",
      bloxd_wasm_workers: () => "d1e7f202f860a029489d21387b6f05f2743d9ca7c16b8d5a29cd9c0b21e8a3de",
      bloxd_wasm_models: () => "2ed043414fcb2711ee39f579e2f517ae97263b93f18c573691a47e983e14da69",
      bloxd_wasm_webgpu: () => "7f80a44f345e5c96bb26a842b81749a7344aec15ab3a6b9c7aa4519f58e1ff23",
      bloxd_wasm_webgl: () => "325e49b05ce886ecde2920fdf1034ca75377125db307e6dc2097caaf10f7a1ea",
      bloxd_wasm_webgl1: () => "ec62be1470314d2b0af726d3a980dbb0a38e472f5f8fab2c077f575e4dee77ab",
      bloxd_wasm_replay: () => "8307f2e3943cdebd9e6d2266bcd78b6dc2b63a7af1709267b3c3a1b7ba06bb76",
      bloxd_wasm_recorder: () => "96a6c24ec5ee5e5efc28d2bdee61a14c0f22c2af9f40d86a404521695d8ede1d",
      bloxd_wasm_anim: () => "23645f9a13f6c2ff1cb908ff842b929fd1286399b585a09b40a5bd076a235c31",
      bloxd_wasm_textures: () => "fcecd693921f6752d030aa3309fd8d31529deb37b368626b68ea7d9ab07c6249",
      bloxd_wasm_shader_pack: () => "cde0e35fc1504959a24d3b287604bba92093fdcc34ae3fc5693465c8a5f6fb39"
    };
    var OU = eU(7771);

    function pU(UU, jU) {
      const eU = Object.prototype.hasOwnProperty.call(FU, UU) ? FU[UU]() : void 0;
      if (void 0 !== eU) return {
        sha256: eU,
        onMismatch: () => {
          (0, OU.r)(UU, jU)
        },
        onReloaded: () => {
          (0, OU.r)(UU, "reload")
        }
      };
      throw new nU.h(`${UU} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);