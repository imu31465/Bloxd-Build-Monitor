export const id = 155;
export const ids = [155];
export const modules = {
  8105: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      loadPageShaderPackCompiler: () => LX
    });
    var tV = {};
    PV.r(tV), PV.d(tV, {
      cfV: () => pV,
      gJ: () => fV,
      default: () => NV,
      bfV: () => IV,
      kfV: () => SV,
      initSync: () => JV,
      cc: () => gV,
      LJ: () => jV,
      LfV: () => ZV,
      TfV: () => cV,
      JF: () => bV,
      wfV: () => kV,
      ZJ: () => LV,
      nfV: () => TV
    });
    class pV {
      static __wrap(VV) {
        const XV = Object.create(pV.prototype);
        return XV.__wbg_ptr = VV, nV.register(XV, XV.__wbg_ptr, XV), XV
      }
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        hV.hss7(VV, 0)
      }
      get efV() {
        let VV, XV;
        try {
          const PV = hV.oOEG(this.__wbg_ptr);
          return VV = PV[0], XV = PV[1], lV(PV[0], PV[1])
        } finally {
          hV.eio3(VV, XV, 1)
        }
      }
      get features() {
        const VV = hV.u9xP(this.__wbg_ptr);
        var XV = sV(VV[0], VV[1]);
        return hV.eio3(VV[0], 4 * VV[1], 4), XV
      }
      get hooks() {
        const VV = hV.Ywi1(this.__wbg_ptr);
        var XV = YV(VV[0], VV[1]).slice();
        return hV.eio3(VV[0], 1 * VV[1], 1), XV
      }
      mapValidationMessage(VV, XV, PV, tV, pV) {
        let fV, IV;
        try {
          const jV = hV.SC1Z(this.__wbg_ptr, VV, XV, PV, eV(tV), eV(pV));
          var SV = jV[0],
            gV = jV[1];
          if (jV[3]) throw SV = 0, gV = 0, zV(jV[2]);
          return fV = SV, IV = gV, lV(SV, gV)
        } finally {
          hV.eio3(fV, IV, 1)
        }
      }
      get moduleCodes() {
        const VV = hV.M7h6(this.__wbg_ptr);
        var XV = sV(VV[0], VV[1]);
        return hV.eio3(VV[0], 4 * VV[1], 4), XV
      }
      get sfV() {
        let VV, XV;
        try {
          const PV = hV.qgIi(this.__wbg_ptr);
          return VV = PV[0], XV = PV[1], lV(PV[0], PV[1])
        } finally {
          hV.eio3(VV, XV, 1)
        }
      }
      get reads() {
        const VV = hV.DoZO(this.__wbg_ptr);
        var XV = sV(VV[0], VV[1]);
        return hV.eio3(VV[0], 4 * VV[1], 4), XV
      }
      get validationModuleCodes() {
        const VV = hV.mQQ7(this.__wbg_ptr);
        var XV = sV(VV[0], VV[1]);
        return hV.eio3(VV[0], 4 * VV[1], 4), XV
      }
      get validationModuleKeys() {
        const VV = hV.gc6z(this.__wbg_ptr);
        var XV = YV(VV[0], VV[1]).slice();
        return hV.eio3(VV[0], 1 * VV[1], 1), XV
      }
      get variantFlags() {
        const VV = hV.fkYh(this.__wbg_ptr);
        var XV, PV, tV = (XV = VV[0], PV = VV[1], XV >>>= 0, (null !== EV && 0 !== EV.byteLength || (EV = new Uint16Array(hV.memory.buffer)), EV).subarray(XV / 2, XV / 2 + PV)).slice();
        return hV.eio3(VV[0], 2 * VV[1], 2), tV
      }
    }

    function fV(VV, XV, PV, tV, fV, IV, SV) {
      const gV = iV(VV, hV.Vf8r),
        jV = qV,
        ZV = iV(XV, hV.Vf8r),
        cV = qV,
        bV = iV(PV, hV.Vf8r),
        kV = qV,
        LV = aV(tV, hV.Vf8r),
        TV = qV,
        wV = iV(fV, hV.Vf8r),
        nV = qV,
        eV = iV(IV, hV.Vf8r),
        sV = qV,
        YV = iV(SV, hV.Vf8r),
        UV = qV,
        CV = hV.G2I5(gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV);
      if (CV[2]) throw zV(CV[1]);
      return pV.__wrap(CV[0])
    }

    function IV() {
      const VV = hV.crgy();
      var XV = sV(VV[0], VV[1]);
      return hV.eio3(VV[0], 4 * VV[1], 4), XV
    }

    function SV() {
      const VV = hV.fRoD();
      var XV = sV(VV[0], VV[1]);
      return hV.eio3(VV[0], 4 * VV[1], 4), XV
    }

    function gV() {
      hV.C5wV()
    }

    function jV(VV, XV, PV, tV, pV) {
      let fV, IV;
      try {
        const jV = iV(VV, hV.Vf8r),
          ZV = qV,
          cV = aV(XV, hV.Vf8r),
          bV = qV,
          kV = iV(PV, hV.Vf8r),
          LV = qV,
          TV = aV(tV, hV.Vf8r),
          wV = qV,
          nV = function(VV, XV) {
            const PV = XV(1 * VV.length, 1) >>> 0;
            return KV().set(VV, PV / 1), qV = VV.length, PV
          }(pV, hV.Vf8r),
          eV = qV,
          sV = hV.cGxR(jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV);
        var SV = sV[0],
          gV = sV[1];
        if (sV[3]) throw SV = 0, gV = 0, zV(sV[2]);
        return fV = SV, IV = gV, lV(SV, gV)
      } finally {
        hV.eio3(fV, IV, 1)
      }
    }

    function ZV() {
      let VV, XV;
      try {
        const PV = hV.dBhL();
        return VV = PV[0], XV = PV[1], lV(PV[0], PV[1])
      } finally {
        hV.eio3(VV, XV, 1)
      }
    }

    function cV(VV) {
      let XV, PV;
      try {
        const fV = hV.Afvj(VV);
        var tV = fV[0],
          pV = fV[1];
        if (fV[3]) throw tV = 0, pV = 0, zV(fV[2]);
        return XV = tV, PV = pV, lV(tV, pV)
      } finally {
        hV.eio3(XV, PV, 1)
      }
    }

    function bV() {
      return hV.CQor() >>> 0
    }

    function kV() {
      let VV, XV;
      try {
        const PV = hV.kpYo();
        return VV = PV[0], XV = PV[1], lV(PV[0], PV[1])
      } finally {
        hV.eio3(VV, XV, 1)
      }
    }

    function LV(VV, XV) {
      let PV, tV;
      try {
        const IV = iV(VV, hV.Vf8r),
          SV = qV,
          gV = aV(XV, hV.Vf8r),
          jV = qV,
          ZV = hV.H8Fr(IV, SV, gV, jV);
        var pV = ZV[0],
          fV = ZV[1];
        if (ZV[3]) throw pV = 0, fV = 0, zV(ZV[2]);
        return PV = pV, tV = fV, lV(pV, fV)
      } finally {
        hV.eio3(PV, tV, 1)
      }
    }

    function TV(VV) {
      let XV, PV;
      try {
        const fV = hV.ZaEj(eV(VV));
        var tV = fV[0],
          pV = fV[1];
        if (fV[3]) throw tV = 0, pV = 0, zV(fV[2]);
        return XV = tV, PV = pV, lV(tV, pV)
      } finally {
        hV.eio3(XV, PV, 1)
      }
    }

    function wV() {
      return {
        __proto__: null,
        d0dM: {
          __proto__: null,
          QXPg: function(VV, XV) {
            return eV(Error(lV(VV, XV)))
          },
          uUPU: function(VV) {
            return null === rV(VV)
          },
          I4dP: function(VV) {
            return "string" === typeof rV(VV)
          },
          d7NV: function(VV, XV) {
            const PV = rV(XV),
              tV = "string" === typeof PV ? PV : void 0;
            var pV, fV = void 0 === (pV = tV) || null === pV ? 0 : function(VV, XV, PV) {
                if (void 0 === PV) {
                  const PV = BV.encode(VV),
                    tV = XV(PV.length, 1) >>> 0;
                  return KV().subarray(tV, tV + PV.length).set(PV), qV = PV.length, tV
                }
                let tV = VV.length,
                  pV = XV(tV, 1) >>> 0;
                const fV = KV();
                let IV = 0;
                for (; IV < tV; IV++) {
                  const XV = VV.charCodeAt(IV);
                  if (XV > 127) break;
                  fV[pV + IV] = XV
                }
                if (IV !== tV) {
                  0 !== IV && (VV = VV.slice(IV)), pV = PV(pV, tV, tV = IV + 3 * VV.length, 1) >>> 0;
                  const XV = KV().subarray(pV + IV, pV + tV);
                  IV += BV.encodeInto(VV, XV).written, pV = PV(pV, tV, IV, 1) >>> 0
                }
                return qV = IV, pV
              }(tV, hV.Vf8r, hV.jrkQ),
              IV = qV;
            CV().setInt32(VV + 4, IV, !0), CV().setInt32(VV + 0, fV, !0)
          },
          BCWh: function(VV, XV) {
            throw new Error(lV(VV, XV))
          },
          ab9s: function(VV, XV) {
            return rV(VV).charCodeAt(XV >>> 0)
          },
          hji2: function(VV, XV) {
            console.error(lV(VV, XV))
          },
          wdVR: function(VV) {
            return rV(VV).length
          },
          liIl: function(VV, XV) {
            return eV(lV(VV, XV))
          },
          F2xb: function(VV) {
            zV(VV)
          }
        }
      }
    }
    Symbol.dispose && (pV.prototype[Symbol.dispose] = pV.prototype.free);
    const nV = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((VV => hV.hss7(VV, 1)));

    function eV(VV) {
      dV === WV.length && WV.push(WV.length + 1);
      const XV = dV;
      return dV = WV[XV], WV[XV] = VV, XV
    }

    function sV(VV, XV) {
      VV >>>= 0;
      const PV = CV(),
        tV = [];
      for (let pV = VV; pV < VV + 4 * XV; pV += 4) tV.push(zV(PV.getUint32(pV, !0)));
      return tV
    }

    function YV(VV, XV) {
      return VV >>>= 0, KV().subarray(VV / 1, VV / 1 + XV)
    }
    let UV = null;

    function CV() {
      return null !== UV && UV.buffer === hV.memory.buffer || (UV = new DataView(hV.memory.buffer)), UV
    }

    function lV(VV, XV) {
      return function(VV, XV) {
        DV += XV, DV >= vV && (uV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), uV.decode(), DV = XV);
        return uV.decode(KV().subarray(VV, VV + XV))
      }(VV >>> 0, XV)
    }
    let EV = null;
    let OV = null;
    let FV = null;

    function KV() {
      return null !== FV && 0 !== FV.byteLength || (FV = new Uint8Array(hV.memory.buffer)), FV
    }

    function rV(VV) {
      return WV[VV]
    }
    let WV = new Array(1024).fill(void 0);
    WV.push(void 0, null, !0, !1);
    let dV = WV.length;

    function aV(VV, XV) {
      const PV = XV(4 * VV.length, 4) >>> 0;
      return (null !== OV && 0 !== OV.byteLength || (OV = new Uint32Array(hV.memory.buffer)), OV).set(VV, PV / 4), qV = VV.length, PV
    }

    function iV(VV, XV) {
      const PV = XV(4 * VV.length, 4) >>> 0,
        tV = CV();
      for (let pV = 0; pV < VV.length; pV++) tV.setUint32(PV + 4 * pV, eV(VV[pV]), !0);
      return qV = VV.length, PV
    }

    function zV(VV) {
      const XV = rV(VV);
      return function(VV) {
        VV < 1028 || (WV[VV] = dV, dV = VV)
      }(VV), XV
    }
    let uV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    uV.decode();
    const vV = 2146435072;
    let DV = 0;
    const BV = new TextEncoder;
    "encodeInto" in BV || (BV.encodeInto = function(VV, XV) {
      const PV = BV.encode(VV);
      return XV.set(PV), {
        read: VV.length,
        written: PV.length
      }
    });
    let QV, oV, hV, qV = 0;

    function GV(VV, XV) {
      return oV = VV, hV = VV.exports, QV = XV, UV = null, EV = null, OV = null, FV = null, hV.KLGs(), hV
    }

    function JV(VV) {
      if (void 0 !== hV) return hV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const XV = wV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return GV(new WebAssembly.Instance(VV, XV), VV)
    }
    async function NV(VV) {
      if (void 0 !== hV) return hV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const XV = wV();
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
      return GV(PV, tV)
    }
    var RV = PV(2741),
      MV = PV(8108);
    class AV extends Error {
      stage;
      constructor(VV, XV) {
        super((0, RV.w)(VV, XV), {
          cause: XV
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = VV
      }
    }
    let yV = null,
      xV = null;

    function HV() {
      return yV ? Promise.resolve(yV) : (xV || (xV = async function() {
        let VV;
        try {
          VV = await (0, RV.y)(new PV.U(PV(8112)), (0, MV.c)("bloxd_wasm_shader_pack"))
        } catch (XV) {
          throw new AV((0, RV.D)(XV), XV)
        }
        try {
          await NV({
            module_or_path: VV
          })
        } catch (XV) {
          throw new AV("instantiate", XV)
        }
        return yV = tV, yV
      }(), xV.then(void 0, (() => {
        xV = null
      }))), xV)
    }
    var mV = PV(8114);

    function VX(VV) {
      let [XV, PV, tV, pV] = VV;
      const fV = {
        file: XV,
        line: PV,
        message: tV
      };
      return pV && (fV.variants = pV.map(mV.l)), fV
    }

    function XX(VV) {
      return JSON.parse(VV).map(VX)
    }

    function PX(VV, XV) {
      if (!Number.isInteger(VV) || VV < 0 || VV > 4294967295) throw new Error(`${XV} ${VV} is not a whole number from 0 to 4294967295`);
      return VV
    }

    function tX(VV) {
      return [VV.named.map((VV => VV.name)), Uint32Array.from(VV.named, (VV => PX(VV.id, "Texture ID")))]
    }
    const pX = new WeakMap;
    const fX = new WeakMap,
      IX = new WeakSet;

    function SX(VV, XV) {
      if (IX.has(VV)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return XV()
      } catch (PV) {
        throw PV instanceof WebAssembly.RuntimeError && IX.add(VV), PV
      }
    }

    function gX(VV) {
      let XV = fX.get(VV);
      if (!XV) {
        let PV, tV;
        XV = {
          gJ: (XV, PV) => SX(VV, (() => function(VV, XV, PV) {
            const tV = VV.gJ(XV.map((VV => VV.path)), XV.map((VV => VV.source)), ...tX(PV), PV.aliases.map((VV => VV.name)), PV.aliases.map((VV => VV.texture)), PV.aliases.map((VV => VV.kind)));
            let pV = !1;
            try {
              const VV = tV.validationModuleCodes,
                XV = Array.from(tV.validationModuleKeys, ((XV, PV) => ({
                  key: (0, mV.l)(XV),
                  code: VV[PV]
                }))),
                PV = {
                  errors: XX(tV.efV),
                  offInStrict: XX(tV.sfV),
                  variants: (0, mV.g)(tV),
                  validationModules: XV,
                  features: tV.features
                };
              return XV.forEach(((VV, XV) => {
                pX.set(VV, {
                  pack: tV,
                  index: XV
                })
              })), pV = XV.length > 0, PV
            } finally {
              pV || tV.free()
            }
          }(VV, XV, PV))),
          mapValidationMessage: (XV, PV) => {
            const tV = pX.get(XV);
            if (!tV) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return VX(JSON.parse(SX(VV, (() => tV.pack.mapValidationMessage(tV.index, PV.lineNum, PV.linePos, PV.message, PV.type)))))
          },
          LJ: XV => SX(VV, (() => function(VV, XV) {
            const PV = new Int32Array(XV.length),
              tV = [];
            return XV.forEach(((VV, XV) => {
              PV[XV] = VV.variants ? VV.variants.length : -1;
              for (const PV of VV.variants ?? []) tV.push((0, mV.j)(PV))
            })), XX(VV.LJ(XV.map((VV => VV.file)), Uint32Array.from(XV, (VV => PX(VV.line, "Diagnostic line"))), XV.map((VV => VV.message)), PV, Uint8Array.from(tV)))
          }(VV, XV))),
          ZJ: XV => SX(VV, (() => VV.ZJ(...tX(XV)))),
          get SHADER_PACK_HEADER_VERSION() {
            return PV ??= SX(VV, (() => VV.wfV())), PV
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return tV ??= SX(VV, (() => {
              const XV = VV.kfV();
              return VV.bfV().map(((VV, PV) => ({
                path: VV,
                source: XV[PV]
              })))
            })), tV
          },
          nfV: XV => SX(VV, (() => VV.nfV(XV))),
          resolveHeader: XV => SX(VV, (() => VV.TfV((0, mV.j)(XV)))),
          LfV: () => SX(VV, (() => VV.LfV()))
        }, fX.set(VV, XV)
      }
      return XV
    }
    var jX = PV(5048),
      ZX = PV(371),
      cX = PV(4436);
    const bX = "bloxdShaderPackWasmFailureReported";
    let kX = null;

    function LX() {
      return kX ??= async function() {
        if ("undefined" === typeof WebAssembly) return TX("unsupported", "This browser has no WebAssembly"), null;
        const VV = (0, cX.loadShaderPackTextures)().then((() => !0), (VV => (console.error("Could not load the shader pack textures, so shader packs can't run", VV), !1)));
        try {
          await (0, ZX.q)();
          const XV = await async function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HV;
            return gX(await VV())
          }();
          return await VV ? XV : null
        } catch (XV) {
          const VV = XV instanceof Error ? XV.message : String(XV);
          return TX(jX.b[XV instanceof AV ? XV.stage : "instantiate"], VV), null
        }
      }(), kX
    }

    function TX(VV, XV) {
      (0, jX.i)(bX, `Shader pack wasm ${VV}, so shader packs can't run: ${XV}`, XV, `shader_pack_${VV}`)
    }
  },
  8112: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_shader_pack_bg.0fc36b8a27cfce59f33b.wasm"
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
  8114: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => KV,
      g: () => rV,
      j: () => EV,
      l: () => lV
    });
    var tV = PV(8121);
    const pV = 8,
      fV = 3,
      IV = 1,
      SV = 2,
      gV = 4,
      jV = 8,
      ZV = 16,
      cV = 32,
      bV = 64,
      kV = 128,
      LV = 256,
      TV = 512,
      wV = 1024,
      nV = 2048,
      eV = 16384,
      sV = 32768,
      YV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tV.f, tV.e];

    function UV(VV) {
      if (!VV) return 0;
      const XV = YV.indexOf(VV);
      if (XV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
      return XV
    }

    function CV(VV) {
      if (0 === VV) return null;
      const XV = YV[VV];
      if (void 0 === XV) throw new Error(`${VV} is not a shader pack hook function id`);
      return XV
    }

    function lV(VV) {
      const XV = tV.c.length;
      return {
        strict: VV >= XV,
        program: tV.c[VV % XV]
      }
    }

    function EV(VV) {
      return Number(VV.strict) * tV.c.length + tV.c.indexOf(VV.program)
    }

    function OV(VV) {
      return "" === VV ? [] : VV.split(" ")
    }

    function FV(VV) {
      if (null === VV) return 0;
      if (VV === tV.f) return LV;
      if (VV === tV.e) return TV;
      throw new Error(`"${VV}" is not what bloxdSky calls`)
    }

    function KV(VV) {
      const XV = {
        variantFlags: new Uint16Array(pV),
        hooks: new Uint8Array(pV * fV),
        moduleCodes: Array(pV).fill(""),
        reads: Array(2 * pV).fill("")
      };
      for (const PV of VV) {
        const VV = EV(PV.key),
          tV = (VV, XV) => null === PV.hooks.surface || PV.reads.fragment.includes(VV) ? 0 : XV;
        XV.variantFlags[VV] = (PV.sceneDepth ? IV : 0) | (PV.movesVertices ? SV : 0) | (PV.sunShadow ? gV : 0) | (PV.airShadow ? jV : 0) | (PV.discards ? ZV : 0) | tV("localPosition", cV) | tV("enchantSpeed", bV) | tV("enchantTier", kV) | FV(PV.sky) | (PV.noise ? wV : 0) | (PV.stars ? nV : 0) | (PV.texel ? eV : 0) | (PV.skyCells ? sV : 0), XV.hooks[VV * fV] = UV(PV.hooks.vertex), XV.hooks[VV * fV + 1] = UV(PV.hooks.surface), XV.hooks[VV * fV + 2] = UV(PV.hooks.light), XV.moduleCodes[VV] = PV.moduleCode, XV.reads[2 * VV] = PV.reads.vertex.join(" "), XV.reads[2 * VV + 1] = PV.reads.fragment.join(" ")
      }
      return XV
    }

    function rV(VV) {
      const {
        hooks: XV,
        moduleCodes: PV,
        reads: pV
      } = VV;
      return Array.from(VV.variantFlags, ((VV, cV) => {
        const bV = cV * fV;
        return {
          key: lV(cV),
          hooks: {
            vertex: CV(XV[bV]),
            surface: CV(XV[bV + 1]),
            light: CV(XV[bV + 2])
          },
          moduleCode: PV[cV],
          sceneDepth: 0 !== (VV & IV),
          sunShadow: 0 !== (VV & gV),
          airShadow: 0 !== (VV & jV),
          movesVertices: 0 !== (VV & SV),
          discards: 0 !== (VV & ZV),
          sky: 0 !== (VV & LV) ? tV.f : 0 !== (VV & TV) ? tV.e : null,
          noise: 0 !== (VV & wV),
          stars: 0 !== (VV & nV),
          texel: 0 !== (VV & eV),
          skyCells: 0 !== (VV & sV),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(PV[cV]),
          reads: {
            vertex: OV(pV[2 * cV]),
            fragment: OV(pV[2 * cV + 1])
          }
        }
      }))
    }
  },
  8121: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      d: () => fV,
      e: () => IV,
      f: () => pV,
      j: () => jV,
      m: () => ZV,
      o: () => SV,
      r: () => gV
    });
    const tV = ["terrain", "liquid", "model", "sky"],
      pV = "bloxdSkyLight",
      fV = "bloxdSky",
      IV = "bloxdDefaultSkyLight";

    function SV() {
      const VV = [];
      for (const XV of [!1, !0])
        for (const PV of tV) VV.push({
          strict: XV,
          program: PV
        });
      return VV
    }

    function gV(VV) {
      return `${VV.strict?"strict":"allow"}.${VV.program}`
    }

    function jV(VV) {
      return !VV.hooks.vertex && !VV.hooks.surface && !VV.hooks.light
    }

    function ZV(VV, XV) {
      return "off" !== XV && (null === VV || VV.some((VV => VV.key.strict === ("strict" === XV) && !jV(VV))))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);