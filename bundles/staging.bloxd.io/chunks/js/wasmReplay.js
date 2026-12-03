export const id = 85;
export const ids = [85];
export const modules = {
  67330: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_replay_bg.9b9c714fcc60f2ac1d28.wasm"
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
  },
  67323: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdReplayWasmError: () => jU,
      loadReplayModule: () => XU,
      markReplayTrapped: () => lU,
      replayMemoryBytes: () => fU,
      unloadReplayModule: () => RU
    });
    var tU = {};
    FU.r(tU), FU.d(tU, {
      SNU: () => aU,
      RdU: () => JU,
      fA: () => gU,
      default: () => zU,
      initSync: () => cU,
      Lo: () => pU,
      vnU: () => nU,
      ZNU: () => NU
    });
    class aU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, AU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        hU.NIqg(UU, 0)
      }
      QNU(UU, uU, FU, tU, aU, gU) {
        hU.MJ8G(this.__wbg_ptr, UU, uU, FU, tU, aU, gU)
      }
      close() {
        hU.U8ft(this.__wbg_ptr)
      }
      crop(UU, uU) {
        hU.ULop(this.__wbg_ptr, UU, uU)
      }
      kNU(UU, uU) {
        hU.IT9A(this.__wbg_ptr, UU, uU)
      }
      MNU() {
        return hU.ZYCi(this.__wbg_ptr) >>> 0
      }
      BNU() {
        return hU.KJtI(this.__wbg_ptr) >>> 0
      }
      XNU() {
        return hU.EVTi(this.__wbg_ptr) >>> 0
      }
      RNU() {
        return hU.aBJW(this.__wbg_ptr) >>> 0
      }
      INU(UU, uU) {
        hU.cJsX(this.__wbg_ptr, UU, uU)
      }
      constructor() {
        const UU = hU.QE0P();
        return this.__wbg_ptr = UU, AU.register(this, this.__wbg_ptr, this), this
      }
      open() {
        hU.iM3S(this.__wbg_ptr)
      }
      yNU() {
        return hU.Nfs3(this.__wbg_ptr) >>> 0
      }
      pause() {
        hU.EiFS(this.__wbg_ptr)
      }
      play() {
        hU.FamA(this.__wbg_ptr)
      }
      save() {
        return hU.PVBh(this.__wbg_ptr) >>> 0
      }
      fNU() {
        hU.nAyl(this.__wbg_ptr)
      }
      seek(UU, uU) {
        hU.cSDw(this.__wbg_ptr, UU, uU)
      }
      TNU(UU) {
        hU.KiOn(this.__wbg_ptr, UU)
      }
      rNU(UU, uU) {
        const FU = function(UU, uU) {
            const FU = uU(8 * UU.length, 8) >>> 0;
            return function() {
              null !== WU && 0 !== WU.byteLength || (WU = new Float64Array(hU.memory.buffer));
              return WU
            }().set(UU, FU / 8), EU = UU.length, FU
          }(uU, hU.KsH5),
          tU = EU;
        hU.kqcr(this.__wbg_ptr, UU, FU, tU)
      }
      jNU(UU, uU) {
        hU.fsKy(this.__wbg_ptr, UU, uU)
      }
      lNU(UU) {
        hU.byet(this.__wbg_ptr, UU)
      }
      stage(UU) {
        return hU.n2lQ(this.__wbg_ptr, UU) >>> 0
      }
      step(UU, uU) {
        return hU.zw5m(this.__wbg_ptr, UU, uU) >>> 0
      }
    }

    function gU(UU, uU) {
      const FU = function(UU, uU, FU) {
          if (void 0 === FU) {
            const FU = sU.encode(UU),
              tU = uU(FU.length, 1) >>> 0;
            return LU().subarray(tU, tU + FU.length).set(FU), EU = FU.length, tU
          }
          let tU = UU.length,
            aU = uU(tU, 1) >>> 0;
          const gU = LU();
          let pU = 0;
          for (; pU < tU; pU++) {
            const uU = UU.charCodeAt(pU);
            if (uU > 127) break;
            gU[aU + pU] = uU
          }
          if (pU !== tU) {
            0 !== pU && (UU = UU.slice(pU)), aU = FU(aU, tU, tU = pU + 3 * UU.length, 1) >>> 0;
            const uU = LU().subarray(aU + pU, aU + tU);
            pU += sU.encodeInto(UU, uU).written, aU = FU(aU, tU, pU, 1) >>> 0
          }
          return EU = pU, aU
        }(UU, hU.KsH5, hU.L6Xy),
        tU = EU,
        aU = hU.jOu9(FU, tU, uU);
      if (aU[1]) throw qU(aU[0])
    }

    function pU() {
      hU.FQDr()
    }

    function nU() {
      return hU.oMHK() >>> 0
    }

    function NU() {
      return qU(hU.byzX())
    }

    function dU() {
      return {
        __proto__: null,
        sL68: {
          __proto__: null,
          iYfM: function(UU, uU) {
            return oU(Error(KU(UU, uU)))
          },
          bmiS: function() {
            return oU(hU.memory)
          },
          hd4R: function(UU, uU) {
            throw new Error(KU(UU, uU))
          },
          lnHs: function(UU, uU) {
            console.error(KU(UU, uU))
          },
          cy8L: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aU.prototype[Symbol.dispose] = aU.prototype.free);
    const AU = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((UU => hU?.__wbg_replaymodule_free(UU, 1)));

    function oU(UU) {
      bU === eU.length && eU.push(eU.length + 1);
      const uU = bU;
      return bU = eU[uU], eU[uU] = UU, uU
    }
    let WU = null;

    function KU(UU, uU) {
      return function(UU, uU) {
        iU += uU, iU >= vU && (CU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), CU.decode(), iU = uU);
        return CU.decode(LU().subarray(UU, UU + uU))
      }(UU >>> 0, uU)
    }
    let xU = null;

    function LU() {
      return null !== xU && 0 !== xU.byteLength || (xU = new Uint8Array(hU.memory.buffer)), xU
    }
    let eU = new Array(1024).fill(void 0);
    eU.push(void 0, null, !0, !1);
    let bU = eU.length;

    function qU(UU) {
      const uU = function(UU) {
        return eU[UU]
      }(UU);
      return function(UU) {
        UU < 1028 || (eU[UU] = bU, bU = UU)
      }(UU), uU
    }
    let CU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    CU.decode();
    const vU = 2146435072;
    let iU = 0;
    const sU = new TextEncoder;
    "encodeInto" in sU || (sU.encodeInto = function(UU, uU) {
      const FU = sU.encode(UU);
      return uU.set(FU), {
        read: UU.length,
        written: FU.length
      }
    });
    let GU, PU, hU, EU = 0;

    function yU(UU, uU) {
      return PU = UU, hU = UU.exports, GU = uU, WU = null, xU = null, hU.Ljiv(), hU
    }

    function cU(UU) {
      if (void 0 !== hU) return hU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const uU = dU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return yU(new WebAssembly.Instance(UU, uU), UU)
    }
    async function zU(UU) {
      if (void 0 !== hU) return hU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const uU = dU();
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
      return yU(FU, tU)
    }

    function JU() {
      hU = void 0, PU = void 0, WU = null, xU = null, eU = new Array(1024).fill(void 0), eU.push(void 0, null, !0, !1), bU = eU.length
    }
    var SU = FU(2869),
      ZU = FU(8294);
    class jU extends Error {
      stage;
      constructor(UU, uU) {
        super((0, SU.E)(UU, uU), {
          cause: uU
        }), this.name = "BloxdReplayWasmError", this.stage = UU
      }
    }
    let QU = null,
      rU = null,
      IU = Promise.resolve(),
      kU = 0,
      BU = null,
      MU = null;

    function XU() {
      if (MU) return Promise.reject(MU);
      if (rU) return rU;
      const UU = kU,
        uU = IU,
        aU = (async () => {
          let aU;
          await uU, QU ??= (0, SU.H)(new FU.U(FU(67330)), (0, ZU.d)("bloxd_wasm_replay"));
          try {
            aU = await QU
          } catch (gU) {
            throw QU = null, new jU((0, SU.L)(gU), gU)
          }
          if (UU !== kU) throw new jU("instantiate", new Error("unloaded while loading"));
          try {
            await zU({
              module_or_path: aU
            })
          } catch (gU) {
            throw JU(), new jU("instantiate", gU)
          }
          if (UU !== kU) throw JU(), new jU("instantiate", new Error("unloaded while loading"));
          return BU = NU(), tU
        })();
      return rU = aU, IU = aU.catch((() => {})), aU.catch((() => {
        rU === aU && (rU = null)
      })), aU
    }

    function RU() {
      MU || OU()
    }

    function fU() {
      return BU?.buffer.byteLength ?? 0
    }

    function lU(UU) {
      return MU || (MU = new jU("call", UU), OU()), MU
    }

    function OU() {
      kU++, JU(), rU = null, BU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);