export const id = 5;
export const ids = [5];
export const modules = {
  44938: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_anim_bg.f3120d34dff752a6e72b.wasm"
  },
  44929: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdAnimWasmError: () => uV,
      compileAnimationPackInWasm: () => QV
    });
    var tV = {};

    function pV(VV, XV, PV, tV, pV, fV) {
      const IV = eV(VV, KV.j239),
        SV = rV,
        gV = eV(XV, KV.j239),
        jV = rV,
        ZV = eV(PV, KV.j239),
        cV = rV,
        bV = eV(tV, KV.j239),
        LV = rV,
        TV = eV(pV, KV.j239),
        wV = rV;
      var sV = nV(fV) ? 0 : function(VV, XV) {
          const PV = XV(1 * VV.length, 1) >>> 0;
          return kV().set(VV, PV / 1), rV = VV.length, PV
        }(fV, KV.j239),
        UV = rV;
      const CV = KV.KprK(IV, SV, gV, jV, ZV, cV, bV, LV, TV, wV, sV, UV);
      if (CV[3]) throw YV(CV[2]);
      var lV, EV, OV = (lV = CV[0], EV = CV[1], lV >>>= 0, kV().subarray(lV / 1, lV / 1 + EV)).slice();
      return KV.Z1zE(CV[0], 1 * CV[1], 1), OV
    }

    function fV(VV, XV) {
      const PV = sV(VV, KV.j239, KV.dnHW),
        tV = rV,
        pV = KV.oOiM(PV, tV, XV);
      if (pV[1]) throw YV(pV[0])
    }

    function IV() {
      KV.HpQN()
    }

    function SV() {
      return {
        __proto__: null,
        aUi0: {
          __proto__: null,
          NgsV: function(VV, XV) {
            return gV(Error(cV(VV, XV)))
          },
          s6Wr: function(VV, XV) {
            const PV = LV(XV),
              tV = "string" === typeof PV ? PV : void 0;
            var pV = nV(tV) ? 0 : sV(tV, KV.j239, KV.dnHW),
              fV = rV;
            ZV().setInt32(VV + 4, fV, !0), ZV().setInt32(VV + 0, pV, !0)
          },
          onu3: function(VV, XV) {
            throw new Error(cV(VV, XV))
          },
          KxAV: function(VV, XV) {
            console.error(cV(VV, XV))
          },
          KHmv: function(VV) {
            YV(VV)
          }
        }
      }
    }

    function gV(VV) {
      wV === TV.length && TV.push(TV.length + 1);
      const XV = wV;
      return wV = TV[XV], TV[XV] = VV, XV
    }
    PV.r(tV), PV.d(tV, {
      dSV: () => pV,
      eg: () => fV,
      default: () => aV,
      initSync: () => dV,
      cc: () => IV
    });
    let jV = null;

    function ZV() {
      return null !== jV && jV.buffer === KV.memory.buffer || (jV = new DataView(KV.memory.buffer)), jV
    }

    function cV(VV, XV) {
      return function(VV, XV) {
        lV += XV, lV >= CV && (UV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), UV.decode(), lV = XV);
        return UV.decode(kV().subarray(VV, VV + XV))
      }(VV >>> 0, XV)
    }
    let bV = null;

    function kV() {
      return null !== bV && 0 !== bV.byteLength || (bV = new Uint8Array(KV.memory.buffer)), bV
    }

    function LV(VV) {
      return TV[VV]
    }
    let TV = new Array(1024).fill(void 0);
    TV.push(void 0, null, !0, !1);
    let wV = TV.length;

    function nV(VV) {
      return void 0 === VV || null === VV
    }

    function eV(VV, XV) {
      const PV = XV(4 * VV.length, 4) >>> 0,
        tV = ZV();
      for (let pV = 0; pV < VV.length; pV++) tV.setUint32(PV + 4 * pV, gV(VV[pV]), !0);
      return rV = VV.length, PV
    }

    function sV(VV, XV, PV) {
      if (void 0 === PV) {
        const PV = EV.encode(VV),
          tV = XV(PV.length, 1) >>> 0;
        return kV().subarray(tV, tV + PV.length).set(PV), rV = PV.length, tV
      }
      let tV = VV.length,
        pV = XV(tV, 1) >>> 0;
      const fV = kV();
      let IV = 0;
      for (; IV < tV; IV++) {
        const XV = VV.charCodeAt(IV);
        if (XV > 127) break;
        fV[pV + IV] = XV
      }
      if (IV !== tV) {
        0 !== IV && (VV = VV.slice(IV)), pV = PV(pV, tV, tV = IV + 3 * VV.length, 1) >>> 0;
        const XV = kV().subarray(pV + IV, pV + tV);
        IV += EV.encodeInto(VV, XV).written, pV = PV(pV, tV, IV, 1) >>> 0
      }
      return rV = IV, pV
    }

    function YV(VV) {
      const XV = LV(VV);
      return function(VV) {
        VV < 1028 || (TV[VV] = wV, wV = VV)
      }(VV), XV
    }
    let UV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    UV.decode();
    const CV = 2146435072;
    let lV = 0;
    const EV = new TextEncoder;
    "encodeInto" in EV || (EV.encodeInto = function(VV, XV) {
      const PV = EV.encode(VV);
      return XV.set(PV), {
        read: VV.length,
        written: PV.length
      }
    });
    let OV, FV, KV, rV = 0;

    function WV(VV, XV) {
      return FV = VV, KV = VV.exports, OV = XV, jV = null, bV = null, KV.DUn3(), KV
    }

    function dV(VV) {
      if (void 0 !== KV) return KV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const XV = SV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return WV(new WebAssembly.Instance(VV, XV), VV)
    }
    async function aV(VV) {
      if (void 0 !== KV) return KV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const XV = SV();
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
      return WV(PV, tV)
    }
    var iV = PV(2741),
      zV = PV(8108);
    class uV extends Error {
      stage;
      constructor(VV, XV) {
        super((0, iV.w)(VV, XV), {
          cause: XV
        }), this.name = "BloxdAnimWasmError", this.stage = VV
      }
    }
    let vV = null,
      DV = null;

    function BV() {
      if (DV) throw DV
    }
    async function QV(VV, XV, pV) {
      BV();
      const fV = await (vV ??= (async () => {
        let VV;
        try {
          VV = await (0, iV.y)(new PV.U(PV(44938)), (0, zV.c)("bloxd_wasm_anim"))
        } catch (XV) {
          throw new uV((0, iV.D)(XV), XV)
        }
        try {
          await aV({
            module_or_path: VV
          })
        } catch (XV) {
          throw new uV("instantiate", XV)
        }
        return tV
      })(), vV.catch((() => {
        vV = null
      })), vV);
      BV();
      try {
        return fV.dSV(Object.entries(VV).flat(), [...XV.mobTypes], [...XV.vehicleTypes], [...XV.mobAiStates], [...XV.playerPoses], "builtIns" in pV ? pV.builtIns : void 0)
      } catch (IV) {
        const VV = new uV("call", IV);
        throw IV instanceof WebAssembly.RuntimeError && (DV = VV), VV
      }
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