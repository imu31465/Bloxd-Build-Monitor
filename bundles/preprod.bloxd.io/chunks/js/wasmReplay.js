export const id = 82;
export const ids = [82];
export const modules = {
  65908: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_replay_bg.efb0a69f1770a1210de1.wasm"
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
  },
  65903: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdReplayWasmError: () => zV,
      loadReplayModule: () => hV,
      markReplayTrapped: () => JV,
      replayMemoryBytes: () => GV,
      unloadReplayModule: () => qV
    });
    var tV = {};
    PV.r(tV), PV.d(tV, {
      JSV: () => pV,
      VjV: () => dV,
      eg: () => fV,
      default: () => WV,
      initSync: () => rV,
      cc: () => IV,
      aIV: () => SV,
      NSV: () => gV
    });
    class pV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ZV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        OV.gxZz(VV, 0)
      }
      MSV(VV, XV, PV, tV, pV, fV) {
        OV.E2dh(this.__wbg_ptr, VV, XV, PV, tV, pV, fV)
      }
      close() {
        OV.RTvl(this.__wbg_ptr)
      }
      crop(VV, XV) {
        OV.ewbr(this.__wbg_ptr, VV, XV)
      }
      xSV(VV, XV) {
        OV.NIPA(this.__wbg_ptr, VV, XV)
      }
      VgV() {
        return OV.UYmS(this.__wbg_ptr) >>> 0
      }
      mSV() {
        return OV.WgV2(this.__wbg_ptr) >>> 0
      }
      XgV() {
        return OV.JTuO(this.__wbg_ptr) >>> 0
      }
      PgV() {
        return OV.mEUX(this.__wbg_ptr) >>> 0
      }
      ySV(VV, XV) {
        OV.ovW8(this.__wbg_ptr, VV, XV)
      }
      constructor() {
        const VV = OV.ST04();
        return this.__wbg_ptr = VV, ZV.register(this, this.__wbg_ptr, this), this
      }
      open() {
        OV.ehy5(this.__wbg_ptr)
      }
      oSV() {
        return OV.nmKF(this.__wbg_ptr) >>> 0
      }
      pause() {
        OV.gXZD(this.__wbg_ptr)
      }
      play() {
        OV.JxbO(this.__wbg_ptr)
      }
      save() {
        return OV.xOHD(this.__wbg_ptr) >>> 0
      }
      tgV() {
        OV.u1aY(this.__wbg_ptr)
      }
      seek(VV, XV) {
        OV.cBD9(this.__wbg_ptr, VV, XV)
      }
      fgV(VV) {
        OV.qOPA(this.__wbg_ptr, VV)
      }
      ASV(VV, XV) {
        const PV = function(VV, XV) {
            const PV = XV(8 * VV.length, 8) >>> 0;
            return function() {
              null !== bV && 0 !== bV.byteLength || (bV = new Float64Array(OV.memory.buffer));
              return bV
            }().set(VV, PV / 8), FV = VV.length, PV
          }(XV, OV.Mvr5),
          tV = FV;
        OV.kf10(this.__wbg_ptr, VV, PV, tV)
      }
      RSV(VV, XV) {
        OV.w9Bx(this.__wbg_ptr, VV, XV)
      }
      pgV(VV) {
        OV.xvbv(this.__wbg_ptr, VV)
      }
      stage(VV) {
        return OV.CY0v(this.__wbg_ptr, VV) >>> 0
      }
      step(VV, XV) {
        return OV.eaOW(this.__wbg_ptr, VV, XV) >>> 0
      }
    }

    function fV(VV, XV) {
      const PV = function(VV, XV, PV) {
          if (void 0 === PV) {
            const PV = CV.encode(VV),
              tV = XV(PV.length, 1) >>> 0;
            return TV().subarray(tV, tV + PV.length).set(PV), FV = PV.length, tV
          }
          let tV = VV.length,
            pV = XV(tV, 1) >>> 0;
          const fV = TV();
          let IV = 0;
          for (; IV < tV; IV++) {
            const XV = VV.charCodeAt(IV);
            if (XV > 127) break;
            fV[pV + IV] = XV
          }
          if (IV !== tV) {
            0 !== IV && (VV = VV.slice(IV)), pV = PV(pV, tV, tV = IV + 3 * VV.length, 1) >>> 0;
            const XV = TV().subarray(pV + IV, pV + tV);
            IV += CV.encodeInto(VV, XV).written, pV = PV(pV, tV, IV, 1) >>> 0
          }
          return FV = IV, pV
        }(VV, OV.Mvr5, OV.tq5V),
        tV = FV,
        pV = OV.RdVa(PV, tV, XV);
      if (pV[1]) throw eV(pV[0])
    }

    function IV() {
      OV.hXDz()
    }

    function SV() {
      return OV.ZkIv() >>> 0
    }

    function gV() {
      return eV(OV.fC1c())
    }

    function jV() {
      return {
        __proto__: null,
        vsvg: {
          __proto__: null,
          qj8h: function(VV, XV) {
            return cV(Error(kV(VV, XV)))
          },
          AspK: function() {
            return cV(OV.memory)
          },
          GdR2: function(VV, XV) {
            throw new Error(kV(VV, XV))
          },
          zhBc: function(VV, XV) {
            console.error(kV(VV, XV))
          },
          cJAK: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (pV.prototype[Symbol.dispose] = pV.prototype.free);
    const ZV = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((VV => OV?.__wbg_replaymodule_free(VV, 1)));

    function cV(VV) {
      nV === wV.length && wV.push(wV.length + 1);
      const XV = nV;
      return nV = wV[XV], wV[XV] = VV, XV
    }
    let bV = null;

    function kV(VV, XV) {
      return function(VV, XV) {
        UV += XV, UV >= YV && (sV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), sV.decode(), UV = XV);
        return sV.decode(TV().subarray(VV, VV + XV))
      }(VV >>> 0, XV)
    }
    let LV = null;

    function TV() {
      return null !== LV && 0 !== LV.byteLength || (LV = new Uint8Array(OV.memory.buffer)), LV
    }
    let wV = new Array(1024).fill(void 0);
    wV.push(void 0, null, !0, !1);
    let nV = wV.length;

    function eV(VV) {
      const XV = function(VV) {
        return wV[VV]
      }(VV);
      return function(VV) {
        VV < 1028 || (wV[VV] = nV, nV = VV)
      }(VV), XV
    }
    let sV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    sV.decode();
    const YV = 2146435072;
    let UV = 0;
    const CV = new TextEncoder;
    "encodeInto" in CV || (CV.encodeInto = function(VV, XV) {
      const PV = CV.encode(VV);
      return XV.set(PV), {
        read: VV.length,
        written: PV.length
      }
    });
    let lV, EV, OV, FV = 0;

    function KV(VV, XV) {
      return EV = VV, OV = VV.exports, lV = XV, bV = null, LV = null, OV.qM7R(), OV
    }

    function rV(VV) {
      if (void 0 !== OV) return OV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const XV = jV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return KV(new WebAssembly.Instance(VV, XV), VV)
    }
    async function WV(VV) {
      if (void 0 !== OV) return OV;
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
      return KV(PV, tV)
    }

    function dV() {
      OV = void 0, EV = void 0, bV = null, LV = null, wV = new Array(1024).fill(void 0), wV.push(void 0, null, !0, !1), nV = wV.length
    }
    var aV = PV(2741),
      iV = PV(8108);
    class zV extends Error {
      stage;
      constructor(VV, XV) {
        super((0, aV.w)(VV, XV), {
          cause: XV
        }), this.name = "BloxdReplayWasmError", this.stage = VV
      }
    }
    let uV = null,
      vV = null,
      DV = Promise.resolve(),
      BV = 0,
      QV = null,
      oV = null;

    function hV() {
      if (oV) return Promise.reject(oV);
      if (vV) return vV;
      const VV = BV,
        XV = DV,
        pV = (async () => {
          let pV;
          await XV, uV ??= (0, aV.y)(new PV.U(PV(65908)), (0, iV.c)("bloxd_wasm_replay"));
          try {
            pV = await uV
          } catch (fV) {
            throw uV = null, new zV((0, aV.D)(fV), fV)
          }
          if (VV !== BV) throw new zV("instantiate", new Error("unloaded while loading"));
          try {
            await WV({
              module_or_path: pV
            })
          } catch (fV) {
            throw dV(), new zV("instantiate", fV)
          }
          if (VV !== BV) throw dV(), new zV("instantiate", new Error("unloaded while loading"));
          return QV = gV(), tV
        })();
      return vV = pV, DV = pV.catch((() => {})), pV.catch((() => {
        vV === pV && (vV = null)
      })), pV
    }

    function qV() {
      oV || NV()
    }

    function GV() {
      return QV?.buffer.byteLength ?? 0
    }

    function JV(VV) {
      return oV || (oV = new zV("call", VV), NV()), oV
    }

    function NV() {
      BV++, dV(), vV = null, QV = null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);