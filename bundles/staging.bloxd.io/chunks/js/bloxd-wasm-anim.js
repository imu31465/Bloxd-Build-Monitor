export const id = 5;
export const ids = [5];
export const modules = {
  45614: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_anim_bg.8c300b2c6361e9faceca.wasm"
  },
  45611: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdAnimWasmError: () => QU,
      compileAnimationPackInWasm: () => BU
    });
    var tU = {};

    function aU(UU, uU, FU, tU, aU, gU) {
      const pU = qU(UU, yU.f3nN),
        nU = cU,
        NU = qU(uU, yU.f3nN),
        dU = cU,
        AU = qU(FU, yU.f3nN),
        oU = cU,
        WU = qU(tU, yU.f3nN),
        xU = cU,
        LU = qU(aU, yU.f3nN),
        eU = cU;
      var CU = bU(gU) ? 0 : function(UU, uU) {
          const FU = uU(1 * UU.length, 1) >>> 0;
          return KU().set(UU, FU / 1), cU = UU.length, FU
        }(gU, yU.f3nN),
        iU = cU;
      const sU = yU.QmlC(pU, nU, NU, dU, AU, oU, WU, xU, LU, eU, CU, iU);
      if (sU[3]) throw vU(sU[2]);
      var GU, PU, hU = (GU = sU[0], PU = sU[1], GU >>>= 0, KU().subarray(GU / 1, GU / 1 + PU)).slice();
      return yU.iya3(sU[0], 1 * sU[1], 1), hU
    }

    function gU(UU, uU) {
      const FU = CU(UU, yU.f3nN, yU.WkaW),
        tU = cU,
        aU = yU.Xo0F(FU, tU, uU);
      if (aU[1]) throw vU(aU[0])
    }

    function pU() {
      yU.Q8Xg()
    }

    function nU() {
      return {
        __proto__: null,
        Po9k: {
          __proto__: null,
          ofA4: function(UU, uU) {
            return NU(Error(oU(UU, uU)))
          },
          H01P: function(UU, uU) {
            const FU = xU(uU),
              tU = "string" === typeof FU ? FU : void 0;
            var aU = bU(tU) ? 0 : CU(tU, yU.f3nN, yU.WkaW),
              gU = cU;
            AU().setInt32(UU + 4, gU, !0), AU().setInt32(UU + 0, aU, !0)
          },
          Ch5e: function(UU, uU) {
            throw new Error(oU(UU, uU))
          },
          qT9G: function(UU, uU) {
            console.error(oU(UU, uU))
          },
          J5Pj: function(UU) {
            vU(UU)
          }
        }
      }
    }

    function NU(UU) {
      eU === LU.length && LU.push(LU.length + 1);
      const uU = eU;
      return eU = LU[uU], LU[uU] = UU, uU
    }
    FU.r(tU), FU.d(tU, {
      bNU: () => aU,
      fA: () => gU,
      default: () => SU,
      initSync: () => JU,
      Lo: () => pU
    });
    let dU = null;

    function AU() {
      return null !== dU && dU.buffer === yU.memory.buffer || (dU = new DataView(yU.memory.buffer)), dU
    }

    function oU(UU, uU) {
      return function(UU, uU) {
        GU += uU, GU >= sU && (iU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), iU.decode(), GU = uU);
        return iU.decode(KU().subarray(UU, UU + uU))
      }(UU >>> 0, uU)
    }
    let WU = null;

    function KU() {
      return null !== WU && 0 !== WU.byteLength || (WU = new Uint8Array(yU.memory.buffer)), WU
    }

    function xU(UU) {
      return LU[UU]
    }
    let LU = new Array(1024).fill(void 0);
    LU.push(void 0, null, !0, !1);
    let eU = LU.length;

    function bU(UU) {
      return void 0 === UU || null === UU
    }

    function qU(UU, uU) {
      const FU = uU(4 * UU.length, 4) >>> 0,
        tU = AU();
      for (let aU = 0; aU < UU.length; aU++) tU.setUint32(FU + 4 * aU, NU(UU[aU]), !0);
      return cU = UU.length, FU
    }

    function CU(UU, uU, FU) {
      if (void 0 === FU) {
        const FU = PU.encode(UU),
          tU = uU(FU.length, 1) >>> 0;
        return KU().subarray(tU, tU + FU.length).set(FU), cU = FU.length, tU
      }
      let tU = UU.length,
        aU = uU(tU, 1) >>> 0;
      const gU = KU();
      let pU = 0;
      for (; pU < tU; pU++) {
        const uU = UU.charCodeAt(pU);
        if (uU > 127) break;
        gU[aU + pU] = uU
      }
      if (pU !== tU) {
        0 !== pU && (UU = UU.slice(pU)), aU = FU(aU, tU, tU = pU + 3 * UU.length, 1) >>> 0;
        const uU = KU().subarray(aU + pU, aU + tU);
        pU += PU.encodeInto(UU, uU).written, aU = FU(aU, tU, pU, 1) >>> 0
      }
      return cU = pU, aU
    }

    function vU(UU) {
      const uU = xU(UU);
      return function(UU) {
        UU < 1028 || (LU[UU] = eU, eU = UU)
      }(UU), uU
    }
    let iU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    iU.decode();
    const sU = 2146435072;
    let GU = 0;
    const PU = new TextEncoder;
    "encodeInto" in PU || (PU.encodeInto = function(UU, uU) {
      const FU = PU.encode(UU);
      return uU.set(FU), {
        read: UU.length,
        written: FU.length
      }
    });
    let hU, EU, yU, cU = 0;

    function zU(UU, uU) {
      return EU = UU, yU = UU.exports, hU = uU, dU = null, WU = null, yU.cnWu(), yU
    }

    function JU(UU) {
      if (void 0 !== yU) return yU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const uU = nU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return zU(new WebAssembly.Instance(UU, uU), UU)
    }
    async function SU(UU) {
      if (void 0 !== yU) return yU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const uU = nU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: FU,
        module: tU
      } = await async function(UU, uU) {
        if ("function" === typeof Response && UU instanceof Response) {
          if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(UU, uU)
          } catch (FU) {
            if (! function(UU) {
                switch (UU) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw FU;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FU)
          }
          const tU = await UU.arrayBuffer();
          return await WebAssembly.instantiate(tU, uU)
        } {
          const FU = await WebAssembly.instantiate(UU, uU);
          return FU instanceof WebAssembly.Instance ? {
            instance: FU,
            module: UU
          } : FU
        }
      }(await UU, uU);
      return zU(FU, tU)
    }
    var ZU = FU(2869),
      jU = FU(8294);
    class QU extends Error {
      stage;
      constructor(UU, uU) {
        super((0, ZU.E)(UU, uU), {
          cause: uU
        }), this.name = "BloxdAnimWasmError", this.stage = UU
      }
    }
    let rU = null,
      IU = null;

    function kU() {
      if (IU) throw IU
    }
    async function BU(UU, uU, aU) {
      kU();
      const gU = await (rU ??= (async () => {
        let UU;
        try {
          UU = await (0, ZU.H)(new FU.U(FU(45614)), (0, jU.d)("bloxd_wasm_anim"))
        } catch (uU) {
          throw new QU((0, ZU.L)(uU), uU)
        }
        try {
          await SU({
            module_or_path: UU
          })
        } catch (uU) {
          throw new QU("instantiate", uU)
        }
        return tU
      })(), rU.catch((() => {
        rU = null
      })), rU);
      kU();
      try {
        return gU.bNU(Object.entries(UU).flat(), [...uU.mobTypes], [...uU.vehicleTypes], [...uU.mobAiStates], [...uU.playerPoses], "builtIns" in aU ? aU.builtIns : void 0)
      } catch (pU) {
        const UU = new QU("call", pU);
        throw pU instanceof WebAssembly.RuntimeError && (IU = UU), UU
      }
    }
  },
  8294: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(2869);
    const aU = {
      bloxd_wasm: () => "9fecae377af2c2b8633e8da43c7cf23864faf9144a29442a83a71435f38b5ec7",
      bloxd_wasm_client: () => "d499112d90ed84fe9ca31558fd368ab0c7a6db0a50b2ec8c42ebc0b47fc2b512",
      bloxd_wasm_workers: () => "72570fd2798d13a91095acfb4709f2f2c6f799d9022c03bed64568f6b3fc790e",
      bloxd_wasm_models: () => "c2f082b9c25f05b4eba8e92cb8f88b6c859167c98417fc24f960af4e259ed462",
      bloxd_wasm_webgpu: () => "874e60c70299c4fd0f19ab3440b75ef1e80fd97bbaa15c05d17051c6bde8a31e",
      bloxd_wasm_webgl: () => "d59b89598f16915d694e78b995bb039434eefaa93893a69e363370bd33d30209",
      bloxd_wasm_webgl1: () => "1cc4d61233b0407afbaaba33b754233f1f62aaaac3e6731798585c8b0f79e5e8",
      bloxd_wasm_replay: () => "9e780261a5bfd1cf5128ba1bcb96a72ba0b49dc0b5baaa0a54a67a79ac12a3a0",
      bloxd_wasm_recorder: () => "03517a2cad7d090f8fa8a968f9d5a3bce84d4d6496c0f3dc2eee842a06edb6f2",
      bloxd_wasm_anim: () => "741ebf25a7744fc5790c868eb1d1dca22619b6e52457524b5a4c91f02ed8d5e2",
      bloxd_wasm_textures: () => "cf48663e5ea58ccd58550c5e0c7264358b59c2a1c7adfdde29a871a1d902b12b",
      bloxd_wasm_shader_pack: () => "f80dfa56e18e6ed99dc2f27c8718ca4ad66cae91745b97f195c20311b5df41f9"
    };
    var gU = FU(6279);

    function pU(UU) {
      const uU = Object.prototype.hasOwnProperty.call(aU, UU) ? aU[UU]() : void 0;
      if (void 0 !== uU) return {
        sha256: uU,
        onMismatch: gU.x
      };
      throw new tU.i(`${UU} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);