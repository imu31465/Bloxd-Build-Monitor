export const id = 94;
export const ids = [94];
export const modules = {
  66398: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_recorder_bg.ef3a196b4f456fbb9a67.wasm"
  },
  66391: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdRecorderWasmError: () => hU,
      RECORDER_MODULE_ID: () => GU,
      loadRecorderModule: () => iU,
      markRecorderTrapped: () => QU,
      prefetchRecorderModule: () => gU,
      recorderMemoryBytes: () => mU,
      unloadRecorderModule: () => CU
    });
    var nU = {};
    eU.r(nU), eU.d(nU, {
      UeU: () => FU,
      oA: () => rU,
      le: () => OU,
      default: () => ZU,
      initSync: () => BU,
      We: () => pU,
      BUU: () => KU,
      MjU: () => TU
    });
    class FU {
      __destroy_into_raw() {
        this.__wbg_generation !== qU && AU("UeU");
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lU.unregister(this), UU
      }
      free() {
        if (this.__wbg_generation !== qU) return void(this.__wbg_ptr = 0);
        const UU = this.__destroy_into_raw();
        XU.VkpV(UU, 0)
      }
      busy() {
        this.__wbg_generation !== qU && AU("UeU");
        return 0 !== XU.EVQQ(this.__wbg_ptr)
      }
      command(UU, jU) {
        this.__wbg_generation !== qU && AU("UeU");
        return 0 !== XU.ptCY(this.__wbg_ptr, UU, jU)
      }
      xjU(UU) {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.KOum(this.__wbg_ptr, UU) >>> 0
      }
      bjU() {
        this.__wbg_generation !== qU && AU("UeU"), XU.ZsKm(this.__wbg_ptr)
      }
      sjU() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.x9IF(this.__wbg_ptr) >>> 0
      }
      kjU() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.FvOn(this.__wbg_ptr)
      }
      PjU() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.NCJM(this.__wbg_ptr) >>> 0
      }
      djU() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.Vz1O(this.__wbg_ptr) >>> 0
      }
      feed(UU) {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.wRLc(this.__wbg_ptr, UU) >>> 0
      }
      constructor() {
        const UU = XU.KsqZ();
        return this.__wbg_ptr = UU, this.__wbg_generation = qU, lU.register(this, this.__wbg_ptr, this), this
      }
      vjU() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.OGO7(this.__wbg_ptr) >>> 0
      }
      YnU() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.BHH7(this.__wbg_ptr) >>> 0
      }
      mjU(UU, jU, eU) {
        this.__wbg_generation !== qU && AU("UeU");
        return 0 !== XU.wAGk(this.__wbg_ptr, UU, jU, eU)
      }
      stage(UU) {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.eJLN(this.__wbg_ptr, UU) >>> 0
      }
      step() {
        this.__wbg_generation !== qU && AU("UeU");
        return XU.m0Cg(this.__wbg_ptr) >>> 0
      }
    }

    function OU(UU, jU) {
      const eU = function(UU, jU, eU) {
          if (void 0 === eU) {
            const eU = SU.encode(UU),
              nU = jU(eU.length, 1) >>> 0;
            return zU().subarray(nU, nU + eU.length).set(eU), oU = eU.length, nU
          }
          let nU = UU.length,
            FU = jU(nU, 1) >>> 0;
          const OU = zU();
          let pU = 0;
          for (; pU < nU; pU++) {
            const jU = UU.charCodeAt(pU);
            if (jU > 127) break;
            OU[FU + pU] = jU
          }
          if (pU !== nU) {
            0 !== pU && (UU = UU.slice(pU)), FU = eU(FU, nU, nU = pU + 3 * UU.length, 1) >>> 0;
            const jU = zU().subarray(FU + pU, FU + nU);
            pU += SU.encodeInto(UU, jU).written, FU = eU(FU, nU, pU, 1) >>> 0
          }
          return oU = pU, FU
        }(UU, XU.AqY3, XU.FBN1),
        nU = oU,
        FU = XU.w4y9(eU, nU, jU);
      if (FU[1]) throw HU(FU[0])
    }

    function pU() {
      XU.wro0()
    }

    function KU() {
      return XU.TJqR() >>> 0
    }

    function TU() {
      return HU(XU.eiZ2())
    }

    function wU() {
      return {
        __proto__: null,
        WSxp: {
          __proto__: null,
          mdrX: function(UU, jU) {
            return JU(Error(WU(UU, jU)))
          },
          jcTV: function() {
            return JU(XU.memory)
          },
          Wx7O: function(UU, jU) {
            throw new Error(WU(UU, jU))
          },
          IwKo: function(UU, jU) {
            console.error(WU(UU, jU))
          },
          o1Bs: function() {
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
        jU === qU && void 0 !== XU && UU(eU)
      }))
    }

    function AU(UU) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${UU} was used after its instance was recycled (__wbg_reset)`)
    }
    let lU = uU((UU => XU.VkpV(UU, 1)));

    function JU(UU) {
      tU === fU.length && fU.push(fU.length + 1);
      const jU = tU;
      return tU = fU[jU], fU[jU] = UU, jU
    }

    function WU(UU, jU) {
      return function(UU, jU) {
        LU += jU, LU >= RU && (DU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), DU.decode(), LU = jU);
        return DU.decode(zU().subarray(UU, UU + jU))
      }(UU >>> 0, jU)
    }
    let aU = null;

    function zU() {
      return null !== aU && 0 !== aU.byteLength || (aU = new Uint8Array(XU.memory.buffer)), aU
    }
    let fU = new Array(1024).fill(void 0);
    fU.push(void 0, null, !0, !1);
    let tU = fU.length;

    function HU(UU) {
      const jU = function(UU) {
        return fU[UU]
      }(UU);
      return function(UU) {
        UU < 1028 || (fU[UU] = tU, tU = UU)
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
      return NU = UU, XU = UU.exports, cU = jU, aU = null, XU.oBx6(), XU
    }

    function BU(UU) {
      if (void 0 !== XU) return XU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jU = wU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return EU(new WebAssembly.Instance(UU, jU), UU)
    }
    async function ZU(UU) {
      if (void 0 !== XU) return XU;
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
      return EU(eU, nU)
    }

    function rU() {
      XU = void 0, NU = void 0, aU = null, fU = new Array(1024).fill(void 0), fU.push(void 0, null, !0, !1), tU = fU.length, qU++, lU = uU((UU => XU.VkpV(UU, 1)))
    }
    var YU = eU(3470),
      IU = eU(10392);
    const GU = 2;
    class hU extends Error {
      stage;
      constructor(UU, jU) {
        super((0, YU.t)(UU, jU), {
          cause: jU
        }), this.name = "BloxdRecorderWasmError", this.stage = UU
      }
    }
    let VU = null;
    const yU = function(UU) {
      let jU = null,
        eU = null,
        nU = null,
        FU = null;
      const OU = async () => {
        let eU = null;
        try {
          return eU = jU ??= (0, YU.w)(UU.url(), (0, IU.e)(UU.name, "optional")), await eU
        } catch (nU) {
          throw jU === eU && (jU = null), UU.error((0, YU.B)(nU), nU)
        }
      };
      return {
        load: () => {
          if (FU) return Promise.reject(FU);
          if (eU) return eU;
          const jU = (async () => {
            const jU = await OU();
            try {
              await UU.init(jU)
            } catch (eU) {
              throw UU.error("instantiate", eU)
            }
            return UU.bindings
          })();
          eU = jU, nU = jU;
          const pU = () => {
            nU === jU && (nU = null)
          };
          return jU.then(pU, (() => {
            pU(), eU === jU && (eU = null)
          })), jU
        },
        prefetch: async () => {
          FU || eU || await OU()
        },
        markTrapped: jU => (FU ??= UU.error("call", jU), FU),
        unload: () => {
          FU || !UU.reset || nU || (UU.reset(), eU = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new eU.U(eU(66398)),
      init: async UU => {
        await ZU({
          module_or_path: UU
        }), VU = TU()
      },
      bindings: nU,
      error: (UU, jU) => new hU(UU, jU),
      reset: () => {
        rU(), VU = null
      }
    });

    function iU() {
      return yU.load()
    }

    function gU() {
      return yU.prefetch()
    }

    function QU(UU) {
      return yU.markTrapped(UU)
    }

    function CU() {
      yU.unload()
    }

    function mU() {
      return VU?.buffer.byteLength ?? 0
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