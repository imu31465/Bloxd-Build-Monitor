export const id = 90;
export const ids = [90];
export const modules = {
  64118: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_replay_bg.304016230abfd89f936b.wasm"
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
  },
  64116: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdReplayWasmError: () => qT,
      loadReplayModule: () => JT,
      markReplayTrapped: () => ZT,
      replayMemoryBytes: () => CT,
      unloadReplayModule: () => OT
    });
    var dT = {};
    NT.r(dT), NT.d(dT, {
      aNT: () => yT,
      sm: () => KT,
      LT: () => rT,
      default: () => cT,
      initSync: () => iT,
      sw: () => xT,
      DwT: () => YT,
      pNT: () => GT
    });
    class yT {
      __destroy_into_raw() {
        this.__wbg_generation !== VT && mT("aNT");
        const TT = this.__wbg_ptr;
        return this.__wbg_ptr = 0, WT.unregister(this), TT
      }
      free() {
        if (this.__wbg_generation !== VT) return void(this.__wbg_ptr = 0);
        const TT = this.__destroy_into_raw();
        eT.CDLl(TT, 0)
      }
      JNT(TT, wT, NT, dT, yT, rT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.H2jo(this.__wbg_ptr, TT, wT, NT, dT, yT, rT)
      }
      close() {
        this.__wbg_generation !== VT && mT("aNT"), eT.EHNP(this.__wbg_ptr)
      }
      crop(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.neyf(this.__wbg_ptr, TT, wT)
      }
      ZNT(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.lTqt(this.__wbg_ptr, TT, wT)
      }
      QNT() {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.wkSP(this.__wbg_ptr) >>> 0
      }
      tNT() {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.PKBk(this.__wbg_ptr) >>> 0
      }
      HNT() {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.Lxyd(this.__wbg_ptr) >>> 0
      }
      TdT() {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.avVP(this.__wbg_ptr) >>> 0
      }
      CNT(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.afxZ(this.__wbg_ptr, TT, wT)
      }
      constructor() {
        const TT = eT.zgzA();
        return this.__wbg_ptr = TT, this.__wbg_generation = VT, WT.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== VT && mT("aNT"), eT.PNS3(this.__wbg_ptr)
      }
      PNT() {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.c7Eb(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== VT && mT("aNT"), eT.LoUN(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== VT && mT("aNT"), eT.eE4q(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.s9NL(this.__wbg_ptr) >>> 0
      }
      wdT() {
        this.__wbg_generation !== VT && mT("aNT"), eT.OGZT(this.__wbg_ptr)
      }
      seek(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.J6Mq(this.__wbg_ptr, TT, wT)
      }
      ddT(TT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.teWF(this.__wbg_ptr, TT)
      }
      nNT(TT) {
        this.__wbg_generation !== VT && mT("aNT");
        const wT = uT(TT, eT.apfW, eT.YtAf),
          NT = LT;
        eT.QpMq(this.__wbg_ptr, wT, NT)
      }
      ONT(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT");
        const NT = function(TT, wT) {
            const NT = wT(8 * TT.length, 8) >>> 0;
            return function() {
              null !== FT && 0 !== FT.byteLength || (FT = new Float64Array(eT.memory.buffer));
              return FT
            }().set(TT, NT / 8), LT = TT.length, NT
          }(wT, eT.apfW),
          dT = LT;
        eT.vvHk(this.__wbg_ptr, TT, NT, dT)
      }
      vNT(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.IU9B(this.__wbg_ptr, TT, wT)
      }
      NdT(TT) {
        this.__wbg_generation !== VT && mT("aNT"), eT.aVzW(this.__wbg_ptr, TT)
      }
      stage(TT) {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.gDIw(this.__wbg_ptr, TT) >>> 0
      }
      step(TT, wT) {
        this.__wbg_generation !== VT && mT("aNT");
        return eT.maSJ(this.__wbg_ptr, TT, wT) >>> 0
      }
    }

    function rT(TT, wT) {
      const NT = uT(TT, eT.apfW, eT.YtAf),
        dT = LT,
        yT = eT.qEXk(NT, dT, wT);
      if (yT[1]) throw fT(yT[0])
    }

    function xT() {
      eT.fmyV()
    }

    function YT() {
      return eT.PQEZ() >>> 0
    }

    function GT() {
      return fT(eT.uL3K())
    }

    function oT() {
      return {
        __proto__: null,
        Vouy: {
          __proto__: null,
          pS2b: function(TT, wT) {
            return BT(Error(RT(TT, wT)))
          },
          ThHU: function() {
            return BT(eT.memory)
          },
          zYBG: function(TT, wT) {
            throw new Error(RT(TT, wT))
          },
          Zyhe: function(TT, wT) {
            console.error(RT(TT, wT))
          },
          ODye: function() {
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
        wT === VT && void 0 !== eT && TT(NT)
      }))
    }

    function mT(TT) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${TT} was used after its instance was recycled (__wbg_reset)`)
    }
    let WT = hT((TT => eT.CDLl(TT, 1)));

    function BT(TT) {
      MT === DT.length && DT.push(DT.length + 1);
      const wT = MT;
      return MT = DT[wT], DT[wT] = TT, wT
    }
    let FT = null;

    function RT(TT, wT) {
      return function(TT, wT) {
        UT += wT, UT >= XT && (kT = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), kT.decode(), UT = wT);
        return kT.decode(AT().subarray(TT, TT + wT))
      }(TT >>> 0, wT)
    }
    let ST = null;

    function AT() {
      return null !== ST && 0 !== ST.byteLength || (ST = new Uint8Array(eT.memory.buffer)), ST
    }
    let DT = new Array(1024).fill(void 0);
    DT.push(void 0, null, !0, !1);
    let MT = DT.length;

    function uT(TT, wT, NT) {
      if (void 0 === NT) {
        const NT = lT.encode(TT),
          dT = wT(NT.length, 1) >>> 0;
        return AT().subarray(dT, dT + NT.length).set(NT), LT = NT.length, dT
      }
      let dT = TT.length,
        yT = wT(dT, 1) >>> 0;
      const rT = AT();
      let xT = 0;
      for (; xT < dT; xT++) {
        const wT = TT.charCodeAt(xT);
        if (wT > 127) break;
        rT[yT + xT] = wT
      }
      if (xT !== dT) {
        0 !== xT && (TT = TT.slice(xT)), yT = NT(yT, dT, dT = xT + 3 * TT.length, 1) >>> 0;
        const wT = AT().subarray(yT + xT, yT + dT);
        xT += lT.encodeInto(TT, wT).written, yT = NT(yT, dT, xT, 1) >>> 0
      }
      return LT = xT, yT
    }

    function fT(TT) {
      const wT = function(TT) {
        return DT[TT]
      }(TT);
      return function(TT) {
        TT < 1028 || (DT[TT] = MT, MT = TT)
      }(TT), wT
    }
    let kT = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    kT.decode();
    const XT = 2146435072;
    let UT = 0;
    const lT = new TextEncoder;
    "encodeInto" in lT || (lT.encodeInto = function(TT, wT) {
      const NT = lT.encode(TT);
      return wT.set(NT), {
        read: TT.length,
        written: NT.length
      }
    });
    let bT, gT, eT, LT = 0;

    function ET(TT, wT) {
      return gT = TT, eT = TT.exports, bT = wT, FT = null, ST = null, eT.zD8I(), eT
    }

    function iT(TT) {
      if (void 0 !== eT) return eT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module: TT
      } = TT) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wT = oT();
      TT instanceof WebAssembly.Module || (TT = new WebAssembly.Module(TT));
      return ET(new WebAssembly.Instance(TT, wT), TT)
    }
    async function cT(TT) {
      if (void 0 !== eT) return eT;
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
      return ET(NT, dT)
    }

    function KT() {
      eT = void 0, gT = void 0, FT = null, ST = null, DT = new Array(1024).fill(void 0), DT.push(void 0, null, !0, !1), MT = DT.length, VT++, WT = hT((TT => eT.CDLl(TT, 1)))
    }
    var jT = NT(3213),
      PT = NT(9040);
    class qT extends Error {
      stage;
      constructor(TT, wT) {
        super((0, jT.E)(TT, wT), {
          cause: wT
        }), this.name = "BloxdReplayWasmError", this.stage = TT
      }
    }
    let zT = null,
      sT = null,
      aT = Promise.resolve(),
      pT = 0,
      nT = null,
      vT = null;

    function JT() {
      if (vT) return Promise.reject(vT);
      if (sT) return sT;
      const TT = pT,
        wT = aT,
        yT = (async () => {
          let yT;
          await wT, zT ??= (0, jT.I)(new NT.U(NT(64118)), (0, PT.b)("bloxd_wasm_replay", "optional"));
          try {
            yT = await zT
          } catch (rT) {
            throw zT = null, new qT((0, jT.O)(rT), rT)
          }
          if (TT !== pT) throw new qT("instantiate", new Error("unloaded while loading"));
          try {
            await cT({
              module_or_path: yT
            })
          } catch (rT) {
            throw KT(), new qT("instantiate", rT)
          }
          if (TT !== pT) throw KT(), new qT("instantiate", new Error("unloaded while loading"));
          return nT = GT(), dT
        })();
      return sT = yT, aT = yT.catch((() => {})), yT.catch((() => {
        sT === yT && (sT = null)
      })), yT
    }

    function OT() {
      vT || IT()
    }

    function CT() {
      return nT?.buffer.byteLength ?? 0
    }

    function ZT(TT) {
      return vT || (vT = new qT("call", TT), IT()), vT
    }

    function IT() {
      pT++, KT(), sT = null, nT = null
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);