export const id = 164;
export const ids = [164];
export const modules = {
  8718: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      loadPageShaderPackCompiler: () => yJ
    });
    var AP = {};
    RP.r(AP), RP.d(AP, {
      KSP: () => fP,
      gC: () => sP,
      default: () => CP,
      BSP: () => SP,
      QSP: () => GP,
      initSync: () => QP,
      BG: () => lP,
      MSP: () => wP,
      USP: () => IP,
      tSP: () => gP,
      vW: () => jP,
      bSP: () => vP,
      pC: () => yP,
      VSP: () => zP
    });
    class fP {
      static __wrap(PP) {
        const JP = Object.create(fP.prototype);
        return JP.__wbg_ptr = PP, xP.register(JP, JP.__wbg_ptr, JP), JP
      }
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, xP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        dP.E0O5(PP, 0)
      }
      get ESP() {
        let PP, JP;
        try {
          const RP = dP.TEO2(this.__wbg_ptr);
          return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
        } finally {
          dP.L9PO(PP, JP, 1)
        }
      }
      get features() {
        const PP = dP.AFAK(this.__wbg_ptr);
        var JP = HP(PP[0], PP[1]);
        return dP.L9PO(PP[0], 4 * PP[1], 4), JP
      }
      get hooks() {
        const PP = dP.AqJP(this.__wbg_ptr);
        var JP = ZP(PP[0], PP[1]).slice();
        return dP.L9PO(PP[0], 1 * PP[1], 1), JP
      }
      mapValidationMessage(PP, JP, RP, AP, fP) {
        let sP, SP;
        try {
          const wP = dP.jEUS(this.__wbg_ptr, PP, JP, RP, LP(AP), LP(fP));
          var GP = wP[0],
            lP = wP[1];
          if (wP[3]) throw GP = 0, lP = 0, oP(wP[2]);
          return sP = GP, SP = lP, TP(GP, lP)
        } finally {
          dP.L9PO(sP, SP, 1)
        }
      }
      get moduleCodes() {
        const PP = dP.xPCK(this.__wbg_ptr);
        var JP = HP(PP[0], PP[1]);
        return dP.L9PO(PP[0], 4 * PP[1], 4), JP
      }
      get uSP() {
        let PP, JP;
        try {
          const RP = dP.prmd(this.__wbg_ptr);
          return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
        } finally {
          dP.L9PO(PP, JP, 1)
        }
      }
      get reads() {
        const PP = dP.MNJH(this.__wbg_ptr);
        var JP = HP(PP[0], PP[1]);
        return dP.L9PO(PP[0], 4 * PP[1], 4), JP
      }
      get validationModuleCodes() {
        const PP = dP.Z25l(this.__wbg_ptr);
        var JP = HP(PP[0], PP[1]);
        return dP.L9PO(PP[0], 4 * PP[1], 4), JP
      }
      get validationModuleKeys() {
        const PP = dP.KKpE(this.__wbg_ptr);
        var JP = ZP(PP[0], PP[1]).slice();
        return dP.L9PO(PP[0], 1 * PP[1], 1), JP
      }
      get variantFlags() {
        const PP = dP.VQRf(this.__wbg_ptr);
        var JP, RP, AP = (JP = PP[0], RP = PP[1], JP >>>= 0, (null !== hP && 0 !== hP.byteLength || (hP = new Uint16Array(dP.memory.buffer)), hP).subarray(JP / 2, JP / 2 + RP)).slice();
        return dP.L9PO(PP[0], 2 * PP[1], 2), AP
      }
      get PGP() {
        let PP, JP;
        try {
          const RP = dP.W8Wp(this.__wbg_ptr);
          return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
        } finally {
          dP.L9PO(PP, JP, 1)
        }
      }
    }

    function sP(PP, JP, RP, AP, sP, SP, GP) {
      const lP = XP(PP, dP.Cf9h),
        wP = KP,
        IP = XP(JP, dP.Cf9h),
        gP = KP,
        jP = XP(RP, dP.Cf9h),
        vP = KP,
        yP = rP(AP, dP.Cf9h),
        zP = KP,
        pP = XP(sP, dP.Cf9h),
        xP = KP,
        LP = XP(SP, dP.Cf9h),
        HP = KP,
        ZP = XP(GP, dP.Cf9h),
        nP = KP,
        DP = dP.ksRU(lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP);
      if (DP[2]) throw oP(DP[1]);
      return fP.__wrap(DP[0])
    }

    function SP() {
      const PP = dP.YYs4();
      var JP = HP(PP[0], PP[1]);
      return dP.L9PO(PP[0], 4 * PP[1], 4), JP
    }

    function GP() {
      const PP = dP.KVPM();
      var JP = HP(PP[0], PP[1]);
      return dP.L9PO(PP[0], 4 * PP[1], 4), JP
    }

    function lP() {
      dP.qhLw()
    }

    function wP(PP, JP, RP, AP, fP) {
      let sP, SP;
      try {
        const wP = XP(PP, dP.Cf9h),
          IP = KP,
          gP = rP(JP, dP.Cf9h),
          jP = KP,
          vP = XP(RP, dP.Cf9h),
          yP = KP,
          zP = rP(AP, dP.Cf9h),
          pP = KP,
          xP = function(PP, JP) {
            const RP = JP(1 * PP.length, 1) >>> 0;
            return iP().set(PP, RP / 1), KP = PP.length, RP
          }(fP, dP.Cf9h),
          LP = KP,
          HP = dP.HLVz(wP, IP, gP, jP, vP, yP, zP, pP, xP, LP);
        var GP = HP[0],
          lP = HP[1];
        if (HP[3]) throw GP = 0, lP = 0, oP(HP[2]);
        return sP = GP, SP = lP, TP(GP, lP)
      } finally {
        dP.L9PO(sP, SP, 1)
      }
    }

    function IP() {
      let PP, JP;
      try {
        const RP = dP.i9p0();
        return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
      } finally {
        dP.L9PO(PP, JP, 1)
      }
    }

    function gP(PP) {
      let JP, RP;
      try {
        const sP = dP.S10l(PP);
        var AP = sP[0],
          fP = sP[1];
        if (sP[3]) throw AP = 0, fP = 0, oP(sP[2]);
        return JP = AP, RP = fP, TP(AP, fP)
      } finally {
        dP.L9PO(JP, RP, 1)
      }
    }

    function jP() {
      return dP.Ibp3() >>> 0
    }

    function vP() {
      let PP, JP;
      try {
        const RP = dP.Gnj2();
        return PP = RP[0], JP = RP[1], TP(RP[0], RP[1])
      } finally {
        dP.L9PO(PP, JP, 1)
      }
    }

    function yP(PP, JP) {
      let RP, AP;
      try {
        const SP = XP(PP, dP.Cf9h),
          GP = KP,
          lP = rP(JP, dP.Cf9h),
          wP = KP,
          IP = dP.TwuQ(SP, GP, lP, wP);
        var fP = IP[0],
          sP = IP[1];
        if (IP[3]) throw fP = 0, sP = 0, oP(IP[2]);
        return RP = fP, AP = sP, TP(fP, sP)
      } finally {
        dP.L9PO(RP, AP, 1)
      }
    }

    function zP(PP) {
      let JP, RP;
      try {
        const sP = dP.HTBr(LP(PP));
        var AP = sP[0],
          fP = sP[1];
        if (sP[3]) throw AP = 0, fP = 0, oP(sP[2]);
        return JP = AP, RP = fP, TP(AP, fP)
      } finally {
        dP.L9PO(JP, RP, 1)
      }
    }

    function pP() {
      return {
        __proto__: null,
        Qzoj: {
          __proto__: null,
          lQfq: function(PP, JP) {
            return LP(Error(TP(PP, JP)))
          },
          GbQL: function(PP) {
            return null === WP(PP)
          },
          V7Vq: function(PP) {
            return "string" === typeof WP(PP)
          },
          J0Ue: function(PP, JP) {
            const RP = WP(JP),
              AP = "string" === typeof RP ? RP : void 0;
            var fP, sP = void 0 === (fP = AP) || null === fP ? 0 : function(PP, JP, RP) {
                if (void 0 === RP) {
                  const RP = kP.encode(PP),
                    AP = JP(RP.length, 1) >>> 0;
                  return iP().subarray(AP, AP + RP.length).set(RP), KP = RP.length, AP
                }
                let AP = PP.length,
                  fP = JP(AP, 1) >>> 0;
                const sP = iP();
                let SP = 0;
                for (; SP < AP; SP++) {
                  const JP = PP.charCodeAt(SP);
                  if (JP > 127) break;
                  sP[fP + SP] = JP
                }
                if (SP !== AP) {
                  0 !== SP && (PP = PP.slice(SP)), fP = RP(fP, AP, AP = SP + 3 * PP.length, 1) >>> 0;
                  const JP = iP().subarray(fP + SP, fP + AP);
                  SP += kP.encodeInto(PP, JP).written, fP = RP(fP, AP, SP, 1) >>> 0
                }
                return KP = SP, fP
              }(AP, dP.Cf9h, dP.L2Xi),
              SP = KP;
            DP().setInt32(PP + 4, SP, !0), DP().setInt32(PP + 0, sP, !0)
          },
          S8AS: function(PP, JP) {
            throw new Error(TP(PP, JP))
          },
          YHYX: function(PP, JP) {
            return WP(PP).charCodeAt(JP >>> 0)
          },
          CcS9: function(PP, JP) {
            console.error(TP(PP, JP))
          },
          Iuut: function(PP) {
            return WP(PP).length
          },
          oZ9n: function(PP, JP) {
            return LP(TP(PP, JP))
          },
          aaHg: function(PP) {
            oP(PP)
          }
        }
      }
    }
    Symbol.dispose && (fP.prototype[Symbol.dispose] = fP.prototype.free);
    const xP = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((PP => dP.E0O5(PP, 1)));

    function LP(PP) {
      OP === mP.length && mP.push(mP.length + 1);
      const JP = OP;
      return OP = mP[JP], mP[JP] = PP, JP
    }

    function HP(PP, JP) {
      PP >>>= 0;
      const RP = DP(),
        AP = [];
      for (let fP = PP; fP < PP + 4 * JP; fP += 4) AP.push(oP(RP.getUint32(fP, !0)));
      return AP
    }

    function ZP(PP, JP) {
      return PP >>>= 0, iP().subarray(PP / 1, PP / 1 + JP)
    }
    let nP = null;

    function DP() {
      return null !== nP && nP.buffer === dP.memory.buffer || (nP = new DataView(dP.memory.buffer)), nP
    }

    function TP(PP, JP) {
      return function(PP, JP) {
        FP += JP, FP >= cP && (NP = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), NP.decode(), FP = JP);
        return NP.decode(iP().subarray(PP, PP + JP))
      }(PP >>> 0, JP)
    }
    let hP = null;
    let aP = null;
    let YP = null;

    function iP() {
      return null !== YP && 0 !== YP.byteLength || (YP = new Uint8Array(dP.memory.buffer)), YP
    }

    function WP(PP) {
      return mP[PP]
    }
    let mP = new Array(1024).fill(void 0);
    mP.push(void 0, null, !0, !1);
    let OP = mP.length;

    function rP(PP, JP) {
      const RP = JP(4 * PP.length, 4) >>> 0;
      return (null !== aP && 0 !== aP.byteLength || (aP = new Uint32Array(dP.memory.buffer)), aP).set(PP, RP / 4), KP = PP.length, RP
    }

    function XP(PP, JP) {
      const RP = JP(4 * PP.length, 4) >>> 0,
        AP = DP();
      for (let fP = 0; fP < PP.length; fP++) AP.setUint32(RP + 4 * fP, LP(PP[fP]), !0);
      return KP = PP.length, RP
    }

    function oP(PP) {
      const JP = WP(PP);
      return function(PP) {
        PP < 1028 || (mP[PP] = OP, OP = PP)
      }(PP), JP
    }
    let NP = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    NP.decode();
    const cP = 2146435072;
    let FP = 0;
    const kP = new TextEncoder;
    "encodeInto" in kP || (kP.encodeInto = function(PP, JP) {
      const RP = kP.encode(PP);
      return JP.set(RP), {
        read: PP.length,
        written: RP.length
      }
    });
    let qP, eP, dP, KP = 0;

    function BP(PP, JP) {
      return eP = PP, dP = PP.exports, qP = JP, nP = null, hP = null, aP = null, YP = null, dP.QOjV(), dP
    }

    function QP(PP) {
      if (void 0 !== dP) return dP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module: PP
      } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JP = pP();
      PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
      return BP(new WebAssembly.Instance(PP, JP), PP)
    }
    async function CP(PP) {
      if (void 0 !== dP) return dP;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module_or_path: PP
      } = PP) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JP = pP();
      ("string" === typeof PP || "function" === typeof Request && PP instanceof Request || "function" === typeof URL && PP instanceof URL) && (PP = fetch(PP));
      const {
        instance: RP,
        module: AP
      } = await async function(PP, JP) {
        if ("function" === typeof Response && PP instanceof Response) {
          if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(PP, JP)
          } catch (RP) {
            if (! function(PP) {
                switch (PP) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(PP.type) || "application/wasm" === PP.headers.get("Content-Type")) throw RP;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", RP)
          }
          const AP = await PP.arrayBuffer();
          return await WebAssembly.instantiate(AP, JP)
        } {
          const RP = await WebAssembly.instantiate(PP, JP);
          return RP instanceof WebAssembly.Instance ? {
            instance: RP,
            module: PP
          } : RP
        }
      }(await PP, JP);
      return BP(RP, AP)
    }
    var MP = RP(3042),
      UP = RP(8724);
    class tP extends Error {
      stage;
      constructor(PP, JP) {
        super((0, MP.D)(PP, JP), {
          cause: JP
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = PP
      }
    }
    let bP = null,
      VP = null;

    function EP() {
      return bP ? Promise.resolve(bP) : (VP || (VP = async function() {
        let PP;
        try {
          PP = await (0, MP.F)(new RP.U(RP(8728)), (0, UP.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (JP) {
          throw new tP((0, MP.H)(JP), JP)
        }
        try {
          await CP({
            module_or_path: PP
          })
        } catch (JP) {
          throw new tP("instantiate", JP)
        }
        return bP = AP, bP
      }(), VP.then(void 0, (() => {
        VP = null
      }))), VP)
    }
    var uP = RP(8736);

    function PJ(PP) {
      let [JP, RP, AP, fP] = PP;
      const sP = {
        file: JP,
        line: RP,
        message: AP
      };
      return fP && (sP.variants = fP.map(uP.j)), sP
    }

    function JJ(PP) {
      return JSON.parse(PP).map(PJ)
    }

    function RJ(PP, JP) {
      if (!Number.isInteger(PP) || PP < 0 || PP > 4294967295) throw new Error(`${JP} ${PP} is not a whole number from 0 to 4294967295`);
      return PP
    }

    function AJ(PP) {
      return [PP.named.map((PP => PP.name)), Uint32Array.from(PP.named, (PP => RJ(PP.id, "Texture ID")))]
    }
    const fJ = new WeakMap;
    const sJ = new WeakMap,
      SJ = new WeakSet;

    function GJ(PP, JP) {
      if (SJ.has(PP)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return JP()
      } catch (RP) {
        throw RP instanceof WebAssembly.RuntimeError && SJ.add(PP), RP
      }
    }

    function lJ(PP) {
      let JP = sJ.get(PP);
      if (!JP) {
        let RP, AP;
        JP = {
          gC: (JP, RP) => GJ(PP, (() => function(PP, JP, RP) {
            const AP = PP.gC(JP.map((PP => PP.path)), JP.map((PP => PP.source)), ...AJ(RP), RP.aliases.map((PP => PP.name)), RP.aliases.map((PP => PP.texture)), RP.aliases.map((PP => PP.kind)));
            let fP = !1;
            try {
              const PP = AP.validationModuleCodes,
                JP = Array.from(AP.validationModuleKeys, ((JP, RP) => ({
                  key: (0, uP.j)(JP),
                  code: PP[RP]
                }))),
                RP = {
                  errors: JJ(AP.ESP),
                  offInStrict: JJ(AP.uSP),
                  warnings: JJ(AP.PGP),
                  variants: (0, uP.f)(AP),
                  validationModules: JP,
                  features: AP.features
                };
              return JP.forEach(((PP, JP) => {
                fJ.set(PP, {
                  pack: AP,
                  index: JP
                })
              })), fP = JP.length > 0, RP
            } finally {
              fP || AP.free()
            }
          }(PP, JP, RP))),
          mapValidationMessage: (JP, RP) => {
            const AP = fJ.get(JP);
            if (!AP) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return PJ(JSON.parse(GJ(PP, (() => AP.pack.mapValidationMessage(AP.index, RP.lineNum, RP.linePos, RP.message, RP.type)))))
          },
          MSP: JP => GJ(PP, (() => function(PP, JP) {
            const RP = new Int32Array(JP.length),
              AP = [];
            return JP.forEach(((PP, JP) => {
              RP[JP] = PP.variants ? PP.variants.length : -1;
              for (const RP of PP.variants ?? []) AP.push((0, uP.h)(RP))
            })), JJ(PP.MSP(JP.map((PP => PP.file)), Uint32Array.from(JP, (PP => RJ(PP.line, "Diagnostic line"))), JP.map((PP => PP.message)), RP, Uint8Array.from(AP)))
          }(PP, JP))),
          pC: JP => GJ(PP, (() => PP.pC(...AJ(JP)))),
          get SHADER_PACK_HEADER_VERSION() {
            return RP ??= GJ(PP, (() => PP.bSP())), RP
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return AP ??= GJ(PP, (() => {
              const JP = PP.QSP();
              return PP.BSP().map(((PP, RP) => ({
                path: PP,
                source: JP[RP]
              })))
            })), AP
          },
          VSP: JP => GJ(PP, (() => PP.VSP(JP))),
          resolveHeader: JP => GJ(PP, (() => PP.tSP((0, uP.h)(JP)))),
          USP: () => GJ(PP, (() => PP.USP()))
        }, sJ.set(PP, JP)
      }
      return JP
    }
    var wJ = RP(5386),
      IJ = RP(1020),
      gJ = RP(5037);
    const jJ = "bloxdShaderPackWasmFailureReported";
    let vJ = null;

    function yJ() {
      return vJ ??= async function() {
        if ("undefined" === typeof WebAssembly) return zJ("unsupported", "This browser has no WebAssembly"), null;
        const PP = (0, gJ.loadShaderPackTextures)().then((() => !0), (PP => (console.error("Could not load the shader pack textures, so shader packs can't run", PP), !1)));
        try {
          await (0, IJ.m)();
          const JP = await async function() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EP;
            return lJ(await PP())
          }();
          return await PP ? JP : null
        } catch (JP) {
          const PP = JP instanceof Error ? JP.message : String(JP);
          return zJ(wJ.c[JP instanceof tP ? JP.stage : "instantiate"], PP), null
        }
      }(), vJ
    }

    function zJ(PP, JP) {
      (0, wJ.h)(jJ, `Shader pack wasm ${PP}, so shader packs can't run: ${JP}`, JP, `shader_pack_${PP}`)
    }
  },
  8728: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_shader_pack_bg.5b28b0e1ced4389ffc73.wasm"
  },
  8724: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(3042),
      fP = RP(6697),
      sP = RP(6693);

    function SP(PP, JP) {
      const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
      if (void 0 !== RP) return {
        sha256: RP,
        onMismatch: () => {
          (0, sP.B)(PP, JP)
        },
        onReloaded: () => {
          (0, sP.B)(PP, "reload")
        }
      };
      throw new AP.h(`${PP} has no release digest, so this build refuses it`)
    }
  },
  8736: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => iP,
      f: () => WP,
      h: () => hP,
      j: () => TP
    });
    var AP = RP(8741);
    const fP = 8,
      sP = 3,
      SP = 1,
      GP = 2,
      lP = 4,
      wP = 8,
      IP = 16,
      gP = 32,
      jP = 64,
      vP = 128,
      yP = 256,
      zP = 512,
      pP = 1024,
      xP = 2048,
      LP = 16384,
      HP = 32768,
      ZP = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AP.l, AP.i];

    function nP(PP) {
      if (!PP) return 0;
      const JP = ZP.indexOf(PP);
      if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
      return JP
    }

    function DP(PP) {
      if (0 === PP) return null;
      const JP = ZP[PP];
      if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
      return JP
    }

    function TP(PP) {
      const JP = AP.c.length;
      return {
        strict: PP >= JP,
        program: AP.c[PP % JP]
      }
    }

    function hP(PP) {
      return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
    }

    function aP(PP) {
      return "" === PP ? [] : PP.split(" ")
    }

    function YP(PP) {
      if (null === PP) return 0;
      if (PP === AP.l) return yP;
      if (PP === AP.i) return zP;
      throw new Error(`"${PP}" is not what bloxdSky calls`)
    }

    function iP(PP) {
      const JP = {
        variantFlags: new Uint16Array(fP),
        hooks: new Uint8Array(fP * sP),
        moduleCodes: Array(fP).fill(""),
        reads: Array(2 * fP).fill("")
      };
      for (const RP of PP) {
        const PP = hP(RP.key),
          AP = (PP, JP) => null === RP.hooks.surface || RP.reads.fragment.includes(PP) ? 0 : JP;
        JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.stars ? xP : 0) | (RP.texel ? LP : 0) | (RP.skyCells ? HP : 0), JP.hooks[PP * sP] = nP(RP.hooks.vertex), JP.hooks[PP * sP + 1] = nP(RP.hooks.surface), JP.hooks[PP * sP + 2] = nP(RP.hooks.light), JP.moduleCodes[PP] = RP.moduleCode, JP.reads[2 * PP] = RP.reads.vertex.join(" "), JP.reads[2 * PP + 1] = RP.reads.fragment.join(" ")
      }
      if (PP.some((PP => void 0 !== PP.retryModuleCode))) {
        const RP = Array(fP).fill("");
        for (const JP of PP) RP[hP(JP.key)] = JP.retryModuleCode ?? "";
        JP.moduleCodes.push(...RP)
      }
      return JP
    }

    function WP(PP) {
      const {
        hooks: JP,
        moduleCodes: RP,
        reads: gP
      } = PP;
      return Array.from(PP.variantFlags, ((PP, jP) => {
        const vP = jP * sP,
          ZP = RP[fP + jP];
        return {
          key: TP(jP),
          hooks: {
            vertex: DP(JP[vP]),
            surface: DP(JP[vP + 1]),
            light: DP(JP[vP + 2])
          },
          moduleCode: RP[jP],
          sceneDepth: 0 !== (PP & SP),
          sunShadow: 0 !== (PP & lP),
          airShadow: 0 !== (PP & wP),
          movesVertices: 0 !== (PP & GP),
          discards: 0 !== (PP & IP),
          sky: 0 !== (PP & yP) ? AP.l : 0 !== (PP & zP) ? AP.i : null,
          noise: 0 !== (PP & pP),
          stars: 0 !== (PP & xP),
          texel: 0 !== (PP & LP),
          skyCells: 0 !== (PP & HP),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(RP[jP]),
          reads: {
            vertex: aP(gP[2 * jP]),
            fragment: aP(gP[2 * jP + 1])
          },
          ...ZP ? {
            retryModuleCode: ZP
          } : {}
        }
      }))
    }
  },
  8741: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      e: () => sP,
      i: () => SP,
      l: () => fP,
      o: () => wP,
      s: () => IP,
      t: () => GP,
      x: () => lP
    });
    const AP = ["terrain", "liquid", "model", "sky"],
      fP = "bloxdSkyLight",
      sP = "bloxdSky",
      SP = "bloxdDefaultSkyLight";

    function GP() {
      const PP = [];
      for (const JP of [!1, !0])
        for (const RP of AP) PP.push({
          strict: JP,
          program: RP
        });
      return PP
    }

    function lP(PP) {
      return `${PP.strict?"strict":"allow"}.${PP.program}`
    }

    function wP(PP) {
      return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
    }

    function IP(PP, JP) {
      return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);