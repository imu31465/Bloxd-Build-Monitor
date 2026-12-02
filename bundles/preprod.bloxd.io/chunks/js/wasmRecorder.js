export const id = 81;
export const ids = [81];
export const modules = {
  65897: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_recorder_bg.6dc2721e3e25065c2017.wasm"
  },
  65888: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdRecorderWasmError: () => zV,
      RECORDER_MODULE_ID: () => iV,
      loadRecorderModule: () => DV,
      markRecorderTrapped: () => QV,
      prefetchRecorderModule: () => BV,
      recorderMemoryBytes: () => hV,
      unloadRecorderModule: () => oV
    });
    var tV = {};
    PV.r(tV), PV.d(tV, {
      GSV: () => pV,
      VjV: () => WV,
      eg: () => fV,
      default: () => rV,
      initSync: () => KV,
      cc: () => IV,
      aIV: () => SV,
      BSV: () => gV
    });
    class pV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ZV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        EV.Mkpo(VV, 0)
      }
      busy() {
        return 0 !== EV.WuBv(this.__wbg_ptr)
      }
      command(VV, XV) {
        return 0 !== EV.dtnu(this.__wbg_ptr, VV, XV)
      }
      QSV(VV) {
        return EV.OdL0(this.__wbg_ptr, VV) >>> 0
      }
      DSV() {
        EV.kXlf(this.__wbg_ptr)
      }
      vSV() {
        return EV.px7L(this.__wbg_ptr) >>> 0
      }
      uSV() {
        return EV.Wccq(this.__wbg_ptr)
      }
      hSV() {
        return EV.NWbN(this.__wbg_ptr) >>> 0
      }
      qSV() {
        return EV.PFcB(this.__wbg_ptr) >>> 0
      }
      feed(VV) {
        return EV.eIzN(this.__wbg_ptr, VV) >>> 0
      }
      constructor() {
        const VV = EV.CyHt();
        return this.__wbg_ptr = VV, ZV.register(this, this.__wbg_ptr, this), this
      }
      oSV() {
        return EV.qVuZ(this.__wbg_ptr) >>> 0
      }
      XjV() {
        return EV.eNW4(this.__wbg_ptr) >>> 0
      }
      zSV(VV, XV, PV) {
        return 0 !== EV.uTA4(this.__wbg_ptr, VV, XV, PV)
      }
      stage(VV) {
        return EV.Q86A(this.__wbg_ptr, VV) >>> 0
      }
      step() {
        return EV.b5CZ(this.__wbg_ptr) >>> 0
      }
    }

    function fV(VV, XV) {
      const PV = function(VV, XV, PV) {
          if (void 0 === PV) {
            const PV = UV.encode(VV),
              tV = XV(PV.length, 1) >>> 0;
            return LV().subarray(tV, tV + PV.length).set(PV), OV = PV.length, tV
          }
          let tV = VV.length,
            pV = XV(tV, 1) >>> 0;
          const fV = LV();
          let IV = 0;
          for (; IV < tV; IV++) {
            const XV = VV.charCodeAt(IV);
            if (XV > 127) break;
            fV[pV + IV] = XV
          }
          if (IV !== tV) {
            0 !== IV && (VV = VV.slice(IV)), pV = PV(pV, tV, tV = IV + 3 * VV.length, 1) >>> 0;
            const XV = LV().subarray(pV + IV, pV + tV);
            IV += UV.encodeInto(VV, XV).written, pV = PV(pV, tV, IV, 1) >>> 0
          }
          return OV = IV, pV
        }(VV, EV.n1sT, EV.Xu1A),
        tV = OV,
        pV = EV.N8nJ(PV, tV, XV);
      if (pV[1]) throw nV(pV[0])
    }

    function IV() {
      EV.STnH()
    }

    function SV() {
      return EV.SVTR() >>> 0
    }

    function gV() {
      return nV(EV.SmZn())
    }

    function jV() {
      return {
        __proto__: null,
        SqVm: {
          __proto__: null,
          zoLc: function(VV, XV) {
            return cV(Error(bV(VV, XV)))
          },
          Re2k: function() {
            return cV(EV.memory)
          },
          ARwA: function(VV, XV) {
            throw new Error(bV(VV, XV))
          },
          zl0G: function(VV, XV) {
            console.error(bV(VV, XV))
          },
          FvTy: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (pV.prototype[Symbol.dispose] = pV.prototype.free);
    const ZV = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((VV => EV?.__wbg_recordermodule_free(VV, 1)));

    function cV(VV) {
      wV === TV.length && TV.push(TV.length + 1);
      const XV = wV;
      return wV = TV[XV], TV[XV] = VV, XV
    }

    function bV(VV, XV) {
      return function(VV, XV) {
        YV += XV, YV >= sV && (eV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), eV.decode(), YV = XV);
        return eV.decode(LV().subarray(VV, VV + XV))
      }(VV >>> 0, XV)
    }
    let kV = null;

    function LV() {
      return null !== kV && 0 !== kV.byteLength || (kV = new Uint8Array(EV.memory.buffer)), kV
    }
    let TV = new Array(1024).fill(void 0);
    TV.push(void 0, null, !0, !1);
    let wV = TV.length;

    function nV(VV) {
      const XV = function(VV) {
        return TV[VV]
      }(VV);
      return function(VV) {
        VV < 1028 || (TV[VV] = wV, wV = VV)
      }(VV), XV
    }
    let eV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    eV.decode();
    const sV = 2146435072;
    let YV = 0;
    const UV = new TextEncoder;
    "encodeInto" in UV || (UV.encodeInto = function(VV, XV) {
      const PV = UV.encode(VV);
      return XV.set(PV), {
        read: VV.length,
        written: PV.length
      }
    });
    let CV, lV, EV, OV = 0;

    function FV(VV, XV) {
      return lV = VV, EV = VV.exports, CV = XV, kV = null, EV.Eqt9(), EV
    }

    function KV(VV) {
      if (void 0 !== EV) return EV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const XV = jV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return FV(new WebAssembly.Instance(VV, XV), VV)
    }
    async function rV(VV) {
      if (void 0 !== EV) return EV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const XV = jV();
      ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
      const {
        instance: PV,
        module: tV
      } = await async function(VV, XV) {
        if ("function" === typeof Response && VV instanceof Response) {
          if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(VV, XV)
          } catch (PV) {
            if (! function(VV) {
                switch (VV) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(VV.type) || "application/wasm" === VV.headers.get("Content-Type")) throw PV;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", PV)
          }
          const tV = await VV.arrayBuffer();
          return await WebAssembly.instantiate(tV, XV)
        } {
          const PV = await WebAssembly.instantiate(VV, XV);
          return PV instanceof WebAssembly.Instance ? {
            instance: PV,
            module: VV
          } : PV
        }
      }(await VV, XV);
      return FV(PV, tV)
    }

    function WV() {
      EV = void 0, lV = void 0, kV = null, TV = new Array(1024).fill(void 0), TV.push(void 0, null, !0, !1), wV = TV.length
    }
    var dV = PV(2741),
      aV = PV(8108);
    const iV = 2;
    class zV extends Error {
      stage;
      constructor(VV, XV) {
        super((0, dV.w)(VV, XV), {
          cause: XV
        }), this.name = "BloxdRecorderWasmError", this.stage = VV
      }
    }
    let uV = null;
    const vV = function(VV) {
      let XV = null,
        PV = null,
        tV = null,
        pV = null;
      const fV = async () => {
        let PV = null;
        try {
          return PV = XV ??= (0, dV.y)(VV.url(), (0, aV.c)(VV.name)), await PV
        } catch (tV) {
          throw XV === PV && (XV = null), VV.error((0, dV.D)(tV), tV)
        }
      };
      return {
        load: () => {
          if (pV) return Promise.reject(pV);
          if (PV) return PV;
          const XV = (async () => {
            const XV = await fV();
            try {
              await VV.init(XV)
            } catch (PV) {
              throw VV.error("instantiate", PV)
            }
            return VV.bindings
          })();
          PV = XV, tV = XV;
          const IV = () => {
            tV === XV && (tV = null)
          };
          return XV.then(IV, (() => {
            IV(), PV === XV && (PV = null)
          })), XV
        },
        prefetch: async () => {
          pV || PV || await fV()
        },
        markTrapped: XV => (pV ??= VV.error("call", XV), pV),
        unload: () => {
          pV || !VV.reset || tV || (VV.reset(), PV = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new PV.U(PV(65897)),
      init: async VV => {
        await rV({
          module_or_path: VV
        }), uV = gV()
      },
      bindings: tV,
      error: (VV, XV) => new zV(VV, XV),
      reset: () => {
        WV(), uV = null
      }
    });

    function DV() {
      return vV.load()
    }

    function BV() {
      return vV.prefetch()
    }

    function QV(VV) {
      return vV.markTrapped(VV)
    }

    function oV() {
      vV.unload()
    }

    function hV() {
      return uV?.buffer.byteLength ?? 0
    }
  },
  8108: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(2741);
    const pV = {
      bloxd_wasm: () => "b6fb4d60eb768c74a4aff6623995128faa8249e2657347cca0bd3d9e27aac3af",
      bloxd_wasm_client: () => "518998ad9c6c8725666b761a3665e47940659f6056430c8daaa6294f8e9ef698",
      bloxd_wasm_workers: () => "0494b81f3d7b90da70292de1a1c052cc749ea567dc2d80264adf0dd18625a09f",
      bloxd_wasm_models: () => "56f1634c04429eec9cce4d0cfd29e22206c3580b5c0b0348e908d64612a71e20",
      bloxd_wasm_webgpu: () => "85a659a9d74209d3fa22f0e8ad42ad1a6bd63d9f6f3243376c227edb68f02339",
      bloxd_wasm_webgl: () => "c1e636700dd7a6f2bf394d44626845cec1d6e389891b284cc7368f296a118ab2",
      bloxd_wasm_webgl1: () => "d1c9f38844c53a79c52ae26d40b820e9609bc86d067f3f4ea580c48c25402837",
      bloxd_wasm_replay: () => "ee6ca64c2040430be0cdcef895604d71f81a5659ab8b91c56697bdc0984ae021",
      bloxd_wasm_recorder: () => "6ba6f3c1bd9b86112e5816810d05b1e1e61c909e747c33911fe8ca77d4255aac",
      bloxd_wasm_anim: () => "278e206a60a3e742d65ea14eefd6c33c9c57430786f0944a5f2a03350d2377b5",
      bloxd_wasm_textures: () => "0ed7bc3899d2098f292f7693bddd19ee59c1420752937dd8b5c8f5875142c5a6",
      bloxd_wasm_shader_pack: () => "0066ecf5e369f8532291239c997407a95b2a5eaff77ee40e1c4f9cb4ac4c2241"
    };
    var fV = PV(6085);

    function IV(VV) {
      const XV = Object.prototype.hasOwnProperty.call(pV, VV) ? pV[VV]() : void 0;
      if (void 0 !== XV) return {
        sha256: XV,
        onMismatch: fV.G
      };
      throw new tV.f(`${VV} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);