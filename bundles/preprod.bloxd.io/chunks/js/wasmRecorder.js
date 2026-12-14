export const id = 89;
export const ids = [89];
export const modules = {
  64113: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_recorder_bg.90a9c54154172a0ad4dc.wasm"
  },
  64108: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdRecorderWasmError: () => PT,
      RECORDER_MODULE_ID: () => jT,
      loadRecorderModule: () => sT,
      markRecorderTrapped: () => pT,
      prefetchRecorderModule: () => aT,
      recorderMemoryBytes: () => vT,
      unloadRecorderModule: () => nT
    });
    var dT = {};
    NT.r(dT), NT.d(dT, {
      sNT: () => yT,
      sm: () => iT,
      LT: () => rT,
      default: () => ET,
      initSync: () => LT,
      sw: () => xT,
      DwT: () => YT,
      KNT: () => GT
    });
    class yT {
      __destroy_into_raw() {
        this.__wbg_generation !== VT && mT("sNT");
        const TT = this.__wbg_ptr;
        return this.__wbg_ptr = 0, WT.unregister(this), TT
      }
      free() {
        if (this.__wbg_generation !== VT) return void(this.__wbg_ptr = 0);
        const TT = this.__destroy_into_raw();
        bT.uD99(TT, 0)
      }
      busy() {
        this.__wbg_generation !== VT && mT("sNT");
        return 0 !== bT.YMqc(this.__wbg_ptr)
      }
      command(TT, wT) {
        this.__wbg_generation !== VT && mT("sNT");
        return 0 !== bT.dOFX(this.__wbg_ptr, TT, wT)
      }
      jNT(TT) {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.dyaT(this.__wbg_ptr, TT) >>> 0
      }
      cNT() {
        this.__wbg_generation !== VT && mT("sNT"), bT.mqPL(this.__wbg_ptr)
      }
      iNT() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.AChP(this.__wbg_ptr) >>> 0
      }
      ENT() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.c9KU(this.__wbg_ptr)
      }
      qNT() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.TRYA(this.__wbg_ptr) >>> 0
      }
      zNT() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.twKi(this.__wbg_ptr) >>> 0
      }
      feed(TT) {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.hAk6(this.__wbg_ptr, TT) >>> 0
      }
      constructor() {
        const TT = bT.DPov();
        return this.__wbg_ptr = TT, this.__wbg_generation = VT, WT.register(this, this.__wbg_ptr, this), this
      }
      PNT() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.o67W(this.__wbg_ptr) >>> 0
      }
      MyT() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.mxTV(this.__wbg_ptr) >>> 0
      }
      LNT(TT, wT, NT) {
        this.__wbg_generation !== VT && mT("sNT");
        return 0 !== bT.CA6n(this.__wbg_ptr, TT, wT, NT)
      }
      stage(TT) {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.cwQb(this.__wbg_ptr, TT) >>> 0
      }
      step() {
        this.__wbg_generation !== VT && mT("sNT");
        return bT.KHYO(this.__wbg_ptr) >>> 0
      }
    }

    function rT(TT, wT) {
      const NT = function(TT, wT, NT) {
          if (void 0 === NT) {
            const NT = XT.encode(TT),
              dT = wT(NT.length, 1) >>> 0;
            return ST().subarray(dT, dT + NT.length).set(NT), gT = NT.length, dT
          }
          let dT = TT.length,
            yT = wT(dT, 1) >>> 0;
          const rT = ST();
          let xT = 0;
          for (; xT < dT; xT++) {
            const wT = TT.charCodeAt(xT);
            if (wT > 127) break;
            rT[yT + xT] = wT
          }
          if (xT !== dT) {
            0 !== xT && (TT = TT.slice(xT)), yT = NT(yT, dT, dT = xT + 3 * TT.length, 1) >>> 0;
            const wT = ST().subarray(yT + xT, yT + dT);
            xT += XT.encodeInto(TT, wT).written, yT = NT(yT, dT, xT, 1) >>> 0
          }
          return gT = xT, yT
        }(TT, bT.BVKv, bT.SnzM),
        dT = gT,
        yT = bT.zoiq(NT, dT, wT);
      if (yT[1]) throw MT(yT[0])
    }

    function xT() {
      bT.P0bn()
    }

    function YT() {
      return bT.hZai() >>> 0
    }

    function GT() {
      return MT(bT.oSfu())
    }

    function oT() {
      return {
        __proto__: null,
        nfse: {
          __proto__: null,
          VZ8R: function(TT, wT) {
            return BT(Error(FT(TT, wT)))
          },
          heUW: function() {
            return BT(bT.memory)
          },
          aIhA: function(TT, wT) {
            throw new Error(FT(TT, wT))
          },
          mrXM: function(TT, wT) {
            console.error(FT(TT, wT))
          },
          v99o: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (yT.prototype[Symbol.dispose] = yT.prototype.free);
    let VT = 0;

    function hT(TT) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const wT = VT;
      return new FinalizationRegistry((NT => {
        wT === VT && void 0 !== bT && TT(NT)
      }))
    }

    function mT(TT) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${TT} was used after its instance was recycled (__wbg_reset)`)
    }
    let WT = hT((TT => bT.uD99(TT, 1)));

    function BT(TT) {
      DT === AT.length && AT.push(AT.length + 1);
      const wT = DT;
      return DT = AT[wT], AT[wT] = TT, wT
    }

    function FT(TT, wT) {
      return function(TT, wT) {
        kT += wT, kT >= fT && (uT = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), uT.decode(), kT = wT);
        return uT.decode(ST().subarray(TT, TT + wT))
      }(TT >>> 0, wT)
    }
    let RT = null;

    function ST() {
      return null !== RT && 0 !== RT.byteLength || (RT = new Uint8Array(bT.memory.buffer)), RT
    }
    let AT = new Array(1024).fill(void 0);
    AT.push(void 0, null, !0, !1);
    let DT = AT.length;

    function MT(TT) {
      const wT = function(TT) {
        return AT[TT]
      }(TT);
      return function(TT) {
        TT < 1028 || (AT[TT] = DT, DT = TT)
      }(TT), wT
    }
    let uT = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    uT.decode();
    const fT = 2146435072;
    let kT = 0;
    const XT = new TextEncoder;
    "encodeInto" in XT || (XT.encodeInto = function(TT, wT) {
      const NT = XT.encode(TT);
      return wT.set(NT), {
        read: TT.length,
        written: NT.length
      }
    });
    let UT, lT, bT, gT = 0;

    function eT(TT, wT) {
      return lT = TT, bT = TT.exports, UT = wT, RT = null, bT.dYbh(), bT
    }

    function LT(TT) {
      if (void 0 !== bT) return bT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module: TT
      } = TT) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wT = oT();
      TT instanceof WebAssembly.Module || (TT = new WebAssembly.Module(TT));
      return eT(new WebAssembly.Instance(TT, wT), TT)
    }
    async function ET(TT) {
      if (void 0 !== bT) return bT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module_or_path: TT
      } = TT) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const wT = oT();
      ("string" === typeof TT || "function" === typeof Request && TT instanceof Request || "function" === typeof URL && TT instanceof URL) && (TT = fetch(TT));
      const {
        instance: NT,
        module: dT
      } = await async function(TT, wT) {
        if ("function" === typeof Response && TT instanceof Response) {
          if (!TT.ok) throw new Error(`failed to fetch Wasm: ${TT.status} ${TT.statusText} fetching '${TT.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(TT, wT)
          } catch (NT) {
            if (! function(TT) {
                switch (TT) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(TT.type) || "application/wasm" === TT.headers.get("Content-Type")) throw NT;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", NT)
          }
          const dT = await TT.arrayBuffer();
          return await WebAssembly.instantiate(dT, wT)
        } {
          const NT = await WebAssembly.instantiate(TT, wT);
          return NT instanceof WebAssembly.Instance ? {
            instance: NT,
            module: TT
          } : NT
        }
      }(await TT, wT);
      return eT(NT, dT)
    }

    function iT() {
      bT = void 0, lT = void 0, RT = null, AT = new Array(1024).fill(void 0), AT.push(void 0, null, !0, !1), DT = AT.length, VT++, WT = hT((TT => bT.uD99(TT, 1)))
    }
    var cT = NT(3213),
      KT = NT(9040);
    const jT = 2;
    class PT extends Error {
      stage;
      constructor(TT, wT) {
        super((0, cT.E)(TT, wT), {
          cause: wT
        }), this.name = "BloxdRecorderWasmError", this.stage = TT
      }
    }
    let qT = null;
    const zT = function(TT) {
      let wT = null,
        NT = null,
        dT = null,
        yT = null;
      const rT = async () => {
        let NT = null;
        try {
          return NT = wT ??= (0, cT.I)(TT.url(), (0, KT.b)(TT.name, "optional")), await NT
        } catch (dT) {
          throw wT === NT && (wT = null), TT.error((0, cT.O)(dT), dT)
        }
      };
      return {
        load: () => {
          if (yT) return Promise.reject(yT);
          if (NT) return NT;
          const wT = (async () => {
            const wT = await rT();
            try {
              await TT.init(wT)
            } catch (NT) {
              throw TT.error("instantiate", NT)
            }
            return TT.bindings
          })();
          NT = wT, dT = wT;
          const xT = () => {
            dT === wT && (dT = null)
          };
          return wT.then(xT, (() => {
            xT(), NT === wT && (NT = null)
          })), wT
        },
        prefetch: async () => {
          yT || NT || await rT()
        },
        markTrapped: wT => (yT ??= TT.error("call", wT), yT),
        unload: () => {
          yT || !TT.reset || dT || (TT.reset(), NT = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new NT.U(NT(64113)),
      init: async TT => {
        await ET({
          module_or_path: TT
        }), qT = GT()
      },
      bindings: dT,
      error: (TT, wT) => new PT(TT, wT),
      reset: () => {
        iT(), qT = null
      }
    });

    function sT() {
      return zT.load()
    }

    function aT() {
      return zT.prefetch()
    }

    function pT(TT) {
      return zT.markTrapped(TT)
    }

    function nT() {
      zT.unload()
    }

    function vT() {
      return qT?.buffer.byteLength ?? 0
    }
  },
  9040: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(3213);
    const yT = {
      bloxd_wasm: () => "e1e324b0046174d92ac81eadc3f7fa21084e8f605feb846766350a1147ae6991",
      bloxd_wasm_client: () => "c3adba44815cd7375b3e8c1b769a15c8ff5187029a3359562847051dfcfda816",
      bloxd_wasm_workers: () => "f349a19b92be1b5ce527a6ad526b98345db6c3dea6e28bddc9f4d64bf69634dd",
      bloxd_wasm_models: () => "31b6a4e0e5290d7371be3e546dcb2d6dd7cbe34da8a39a1a5ba1003345c501c0",
      bloxd_wasm_webgpu: () => "052bced11ac425cf5e49c8c46dbd2a75b00c9244c4f572cc66fd3bc73f15b8bf",
      bloxd_wasm_webgl: () => "0b5d18fd4315d10391e2aa95caf0d74d70cb518b4a1131df9c4895bc60dc97f8",
      bloxd_wasm_webgl1: () => "c9adb5b218e9303fa71328f7ad1466c671871b4481c6ec715cd727aa721bba62",
      bloxd_wasm_replay: () => "5d744fd7043464cfcd7cb0ae3e964464094c1bd22c632b2bccf0498cc8824260",
      bloxd_wasm_recorder: () => "72a9f9814f04a9814720d3bead967caaffc607b7a903af3542c44adad31364db",
      bloxd_wasm_anim: () => "a76decae7c233ff3952c7722a3bc144b05e4b93cf2ab77ddf55c181ae4290ef0",
      bloxd_wasm_textures: () => "feba85286ed92c1779d1cceceaa0f20b75597ce60f2dcee86bb2935552f83da8",
      bloxd_wasm_shader_pack: () => "dac1759497902cec2aace25a4586adf134bf81e5f53481ff83055923c64b7d9f"
    };
    var rT = NT(7086);

    function xT(TT, wT) {
      const NT = Object.prototype.hasOwnProperty.call(yT, TT) ? yT[TT]() : void 0;
      if (void 0 !== NT) return {
        sha256: NT,
        onMismatch: () => {
          (0, rT.p)(TT, wT)
        },
        onReloaded: () => {
          (0, rT.p)(TT, "reload")
        }
      };
      throw new dT.k(`${TT} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);