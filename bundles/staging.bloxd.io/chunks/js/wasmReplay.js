export const id = 95;
export const ids = [95];
export const modules = {
  66414: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_replay_bg.30cf27d637d72d632420.wasm"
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
  },
  66406: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdReplayWasmError: () => VU,
      loadReplayModule: () => kU,
      markReplayTrapped: () => MU,
      replayMemoryBytes: () => bU,
      unloadReplayModule: () => sU
    });
    var nU = {};
    eU.r(nU), eU.d(nU, {
      jeU: () => FU,
      oA: () => IU,
      le: () => OU,
      default: () => YU,
      initSync: () => rU,
      We: () => pU,
      BUU: () => KU,
      eeU: () => TU
    });
    class FU {
      __destroy_into_raw() {
        this.__wbg_generation !== qU && AU("jeU");
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lU.unregister(this), UU
      }
      free() {
        if (this.__wbg_generation !== qU) return void(this.__wbg_ptr = 0);
        const UU = this.__destroy_into_raw();
        EU.ggVM(UU, 0)
      }
      OeU(UU, jU, eU, nU, FU, OU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.nfA3(this.__wbg_ptr, UU, jU, eU, nU, FU, OU)
      }
      close() {
        this.__wbg_generation !== qU && AU("jeU"), EU.ti8R(this.__wbg_ptr)
      }
      crop(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.TEmZ(this.__wbg_ptr, UU, jU)
      }
      TeU(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.aGHt(this.__wbg_ptr, UU, jU)
      }
      qeU() {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.pS2y(this.__wbg_ptr) >>> 0
      }
      weU() {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.cOvU(this.__wbg_ptr) >>> 0
      }
      ueU() {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.PWTO(this.__wbg_ptr) >>> 0
      }
      AeU() {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.WQR1(this.__wbg_ptr) >>> 0
      }
      KeU(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.FSpH(this.__wbg_ptr, UU, jU)
      }
      constructor() {
        const UU = EU.e8eh();
        return this.__wbg_ptr = UU, this.__wbg_generation = qU, lU.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== qU && AU("jeU"), EU.mcXF(this.__wbg_ptr)
      }
      vjU() {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.tHY0(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== qU && AU("jeU"), EU.Wl64(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== qU && AU("jeU"), EU.Ug6H(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.gznE(this.__wbg_ptr) >>> 0
      }
      leU() {
        this.__wbg_generation !== qU && AU("jeU"), EU.xNNi(this.__wbg_ptr)
      }
      seek(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.L9zH(this.__wbg_ptr, UU, jU)
      }
      WeU(UU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.hf0u(this.__wbg_ptr, UU)
      }
      neU(UU) {
        this.__wbg_generation !== qU && AU("jeU");
        const jU = DU(UU, EU.igxo, EU.FZP1),
          eU = BU;
        EU.zOa1(this.__wbg_ptr, jU, eU)
      }
      peU(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU");
        const eU = function(UU, jU) {
            const eU = jU(8 * UU.length, 8) >>> 0;
            return function() {
              null !== WU && 0 !== WU.byteLength || (WU = new Float64Array(EU.memory.buffer));
              return WU
            }().set(UU, eU / 8), BU = UU.length, eU
          }(jU, EU.igxo),
          nU = BU;
        EU.wO4E(this.__wbg_ptr, UU, eU, nU)
      }
      FeU(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.Vzvw(this.__wbg_ptr, UU, jU)
      }
      JeU(UU) {
        this.__wbg_generation !== qU && AU("jeU"), EU.My06(this.__wbg_ptr, UU)
      }
      stage(UU) {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.LwYr(this.__wbg_ptr, UU) >>> 0
      }
      step(UU, jU) {
        this.__wbg_generation !== qU && AU("jeU");
        return EU.qldw(this.__wbg_ptr, UU, jU) >>> 0
      }
    }

    function OU(UU, jU) {
      const eU = DU(UU, EU.igxo, EU.FZP1),
        nU = BU,
        FU = EU.x1dI(eU, nU, jU);
      if (FU[1]) throw RU(FU[0])
    }

    function pU() {
      EU.xFxx()
    }

    function KU() {
      return EU.evwe() >>> 0
    }

    function TU() {
      return RU(EU.o7Mm())
    }

    function wU() {
      return {
        __proto__: null,
        JtnP: {
          __proto__: null,
          kTJV: function(UU, jU) {
            return JU(Error(aU(UU, jU)))
          },
          yFFy: function() {
            return JU(EU.memory)
          },
          H0dR: function(UU, jU) {
            throw new Error(aU(UU, jU))
          },
          KR5C: function(UU, jU) {
            console.error(aU(UU, jU))
          },
          oHVy: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (FU.prototype[Symbol.dispose] = FU.prototype.free);
    let qU = 0;

    function uU(UU) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const jU = qU;
      return new FinalizationRegistry((eU => {
        jU === qU && void 0 !== EU && UU(eU)
      }))
    }

    function AU(UU) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${UU} was used after its instance was recycled (__wbg_reset)`)
    }
    let lU = uU((UU => EU.ggVM(UU, 1)));

    function JU(UU) {
      HU === tU.length && tU.push(tU.length + 1);
      const jU = HU;
      return HU = tU[jU], tU[jU] = UU, jU
    }
    let WU = null;

    function aU(UU, jU) {
      return function(UU, jU) {
        cU += jU, cU >= SU && (LU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), LU.decode(), cU = jU);
        return LU.decode(fU().subarray(UU, UU + jU))
      }(UU >>> 0, jU)
    }
    let zU = null;

    function fU() {
      return null !== zU && 0 !== zU.byteLength || (zU = new Uint8Array(EU.memory.buffer)), zU
    }
    let tU = new Array(1024).fill(void 0);
    tU.push(void 0, null, !0, !1);
    let HU = tU.length;

    function DU(UU, jU, eU) {
      if (void 0 === eU) {
        const eU = NU.encode(UU),
          nU = jU(eU.length, 1) >>> 0;
        return fU().subarray(nU, nU + eU.length).set(eU), BU = eU.length, nU
      }
      let nU = UU.length,
        FU = jU(nU, 1) >>> 0;
      const OU = fU();
      let pU = 0;
      for (; pU < nU; pU++) {
        const jU = UU.charCodeAt(pU);
        if (jU > 127) break;
        OU[FU + pU] = jU
      }
      if (pU !== nU) {
        0 !== pU && (UU = UU.slice(pU)), FU = eU(FU, nU, nU = pU + 3 * UU.length, 1) >>> 0;
        const jU = fU().subarray(FU + pU, FU + nU);
        pU += NU.encodeInto(UU, jU).written, FU = eU(FU, nU, pU, 1) >>> 0
      }
      return BU = pU, FU
    }

    function RU(UU) {
      const jU = function(UU) {
        return tU[UU]
      }(UU);
      return function(UU) {
        UU < 1028 || (tU[UU] = HU, HU = UU)
      }(UU), jU
    }
    let LU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    LU.decode();
    const SU = 2146435072;
    let cU = 0;
    const NU = new TextEncoder;
    "encodeInto" in NU || (NU.encodeInto = function(UU, jU) {
      const eU = NU.encode(UU);
      return jU.set(eU), {
        read: UU.length,
        written: eU.length
      }
    });
    let XU, oU, EU, BU = 0;

    function ZU(UU, jU) {
      return oU = UU, EU = UU.exports, XU = jU, WU = null, zU = null, EU.Fspd(), EU
    }

    function rU(UU) {
      if (void 0 !== EU) return EU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jU = wU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return ZU(new WebAssembly.Instance(UU, jU), UU)
    }
    async function YU(UU) {
      if (void 0 !== EU) return EU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jU = wU();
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
      return ZU(eU, nU)
    }

    function IU() {
      EU = void 0, oU = void 0, WU = null, zU = null, tU = new Array(1024).fill(void 0), tU.push(void 0, null, !0, !1), HU = tU.length, qU++, lU = uU((UU => EU.ggVM(UU, 1)))
    }
    var GU = eU(3470),
      hU = eU(10392);
    class VU extends Error {
      stage;
      constructor(UU, jU) {
        super((0, GU.t)(UU, jU), {
          cause: jU
        }), this.name = "BloxdReplayWasmError", this.stage = UU
      }
    }
    let yU = null,
      iU = null,
      gU = Promise.resolve(),
      QU = 0,
      CU = null,
      mU = null;

    function kU() {
      if (mU) return Promise.reject(mU);
      if (iU) return iU;
      const UU = QU,
        jU = gU,
        FU = (async () => {
          let FU;
          await jU, yU ??= (0, GU.w)(new eU.U(eU(66414)), (0, hU.e)("bloxd_wasm_replay", "optional"));
          try {
            FU = await yU
          } catch (OU) {
            throw yU = null, new VU((0, GU.B)(OU), OU)
          }
          if (UU !== QU) throw new VU("instantiate", new Error("unloaded while loading"));
          try {
            await YU({
              module_or_path: FU
            })
          } catch (OU) {
            throw IU(), new VU("instantiate", OU)
          }
          if (UU !== QU) throw IU(), new VU("instantiate", new Error("unloaded while loading"));
          return CU = TU(), nU
        })();
      return iU = FU, gU = FU.catch((() => {})), FU.catch((() => {
        iU === FU && (iU = null)
      })), FU
    }

    function sU() {
      mU || xU()
    }

    function bU() {
      return CU?.buffer.byteLength ?? 0
    }

    function MU(UU) {
      return mU || (mU = new VU("call", UU), xU()), mU
    }

    function xU() {
      QU++, IU(), iU = null, CU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);