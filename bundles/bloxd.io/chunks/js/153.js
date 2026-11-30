export const id = 153;
export const ids = [153];
export const modules = {
  7851: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadPageShaderPackCompiler: () => kD
    });
    var oC = {};
    lC.r(oC), lC.d(oC, {
      xAC: () => aC,
      FDC: () => PC,
      default: () => WC,
      uLC: () => AC,
      jLC: () => KC,
      initSync: () => HC,
      ac: () => LC,
      BaC: () => vC,
      SLC: () => bC,
      BLC: () => cC,
      JV: () => hC,
      sLC: () => kC,
      tV: () => QC,
      ZLC: () => rC
    });
    class aC {
      static __wrap(CC) {
        const DC = Object.create(aC.prototype);
        return DC.__wbg_ptr = CC, iC.register(DC, DC.__wbg_ptr, DC), DC
      }
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, iC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        JC.DjIh(CC, 0)
      }
      get ULC() {
        let CC, DC;
        try {
          const lC = JC.hw4u(this.__wbg_ptr);
          return CC = lC[0], DC = lC[1], wC(lC[0], lC[1])
        } finally {
          JC.RJeZ(CC, DC, 1)
        }
      }
      get features() {
        const CC = JC.JLCa(this.__wbg_ptr);
        var DC = RC(CC[0], CC[1]);
        return JC.RJeZ(CC[0], 4 * CC[1], 4), DC
      }
      get hooks() {
        const CC = JC.MOZY(this.__wbg_ptr);
        var DC = EC(CC[0], CC[1]).slice();
        return JC.RJeZ(CC[0], 1 * CC[1], 1), DC
      }
      mapValidationMessage(CC, DC, lC, oC, aC) {
        let PC, AC;
        try {
          const vC = JC.hWbo(this.__wbg_ptr, CC, DC, lC, XC(oC), XC(aC));
          var KC = vC[0],
            LC = vC[1];
          if (vC[3]) throw KC = 0, LC = 0, dC(vC[2]);
          return PC = KC, AC = LC, wC(KC, LC)
        } finally {
          JC.RJeZ(PC, AC, 1)
        }
      }
      get moduleCodes() {
        const CC = JC.JI5F(this.__wbg_ptr);
        var DC = RC(CC[0], CC[1]);
        return JC.RJeZ(CC[0], 4 * CC[1], 4), DC
      }
      get TLC() {
        let CC, DC;
        try {
          const lC = JC.uecF(this.__wbg_ptr);
          return CC = lC[0], DC = lC[1], wC(lC[0], lC[1])
        } finally {
          JC.RJeZ(CC, DC, 1)
        }
      }
      get reads() {
        const CC = JC.ggaa(this.__wbg_ptr);
        var DC = RC(CC[0], CC[1]);
        return JC.RJeZ(CC[0], 4 * CC[1], 4), DC
      }
      get validationModuleCodes() {
        const CC = JC.qay1(this.__wbg_ptr);
        var DC = RC(CC[0], CC[1]);
        return JC.RJeZ(CC[0], 4 * CC[1], 4), DC
      }
      get validationModuleKeys() {
        const CC = JC.izyv(this.__wbg_ptr);
        var DC = EC(CC[0], CC[1]).slice();
        return JC.RJeZ(CC[0], 1 * CC[1], 1), DC
      }
      get variantFlags() {
        const CC = JC.m4oF(this.__wbg_ptr);
        var DC = EC(CC[0], CC[1]).slice();
        return JC.RJeZ(CC[0], 1 * CC[1], 1), DC
      }
    }

    function PC(CC, DC, lC, oC, PC, AC, KC) {
      const LC = TC(CC, JC.Bj1B),
        vC = OC,
        bC = TC(DC, JC.Bj1B),
        cC = OC,
        hC = TC(lC, JC.Bj1B),
        kC = OC,
        QC = UC(oC, JC.Bj1B),
        rC = OC,
        yC = TC(PC, JC.Bj1B),
        iC = OC,
        XC = TC(AC, JC.Bj1B),
        RC = OC,
        EC = TC(KC, JC.Bj1B),
        xC = OC,
        nC = JC.WqbC(LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC);
      if (nC[2]) throw dC(nC[1]);
      return aC.__wrap(nC[0])
    }

    function AC() {
      const CC = JC.aWwe();
      var DC = RC(CC[0], CC[1]);
      return JC.RJeZ(CC[0], 4 * CC[1], 4), DC
    }

    function KC() {
      const CC = JC.h7lq();
      var DC = RC(CC[0], CC[1]);
      return JC.RJeZ(CC[0], 4 * CC[1], 4), DC
    }

    function LC() {
      JC.eec8()
    }

    function vC(CC, DC, lC, oC, aC) {
      let PC, AC;
      try {
        const vC = TC(CC, JC.Bj1B),
          bC = OC,
          cC = UC(DC, JC.Bj1B),
          hC = OC,
          kC = TC(lC, JC.Bj1B),
          QC = OC,
          rC = UC(oC, JC.Bj1B),
          yC = OC,
          iC = function(CC, DC) {
            const lC = DC(1 * CC.length, 1) >>> 0;
            return SC().set(CC, lC / 1), OC = CC.length, lC
          }(aC, JC.Bj1B),
          XC = OC,
          RC = JC.y8Tu(vC, bC, cC, hC, kC, QC, rC, yC, iC, XC);
        var KC = RC[0],
          LC = RC[1];
        if (RC[3]) throw KC = 0, LC = 0, dC(RC[2]);
        return PC = KC, AC = LC, wC(KC, LC)
      } finally {
        JC.RJeZ(PC, AC, 1)
      }
    }

    function bC() {
      let CC, DC;
      try {
        const lC = JC.gLdF();
        return CC = lC[0], DC = lC[1], wC(lC[0], lC[1])
      } finally {
        JC.RJeZ(CC, DC, 1)
      }
    }

    function cC(CC) {
      let DC, lC;
      try {
        const PC = JC.Wcfl(CC);
        var oC = PC[0],
          aC = PC[1];
        if (PC[3]) throw oC = 0, aC = 0, dC(PC[2]);
        return DC = oC, lC = aC, wC(oC, aC)
      } finally {
        JC.RJeZ(DC, lC, 1)
      }
    }

    function hC() {
      return JC.nznM() >>> 0
    }

    function kC() {
      let CC, DC;
      try {
        const lC = JC.EXpJ();
        return CC = lC[0], DC = lC[1], wC(lC[0], lC[1])
      } finally {
        JC.RJeZ(CC, DC, 1)
      }
    }

    function QC(CC, DC) {
      let lC, oC;
      try {
        const AC = TC(CC, JC.Bj1B),
          KC = OC,
          LC = UC(DC, JC.Bj1B),
          vC = OC,
          bC = JC.qsNS(AC, KC, LC, vC);
        var aC = bC[0],
          PC = bC[1];
        if (bC[3]) throw aC = 0, PC = 0, dC(bC[2]);
        return lC = aC, oC = PC, wC(aC, PC)
      } finally {
        JC.RJeZ(lC, oC, 1)
      }
    }

    function rC(CC) {
      let DC, lC;
      try {
        const PC = JC.xZgP(XC(CC));
        var oC = PC[0],
          aC = PC[1];
        if (PC[3]) throw oC = 0, aC = 0, dC(PC[2]);
        return DC = oC, lC = aC, wC(oC, aC)
      } finally {
        JC.RJeZ(DC, lC, 1)
      }
    }

    function yC() {
      return {
        __proto__: null,
        Acin: {
          __proto__: null,
          vlM0: function(CC, DC) {
            return XC(Error(wC(CC, DC)))
          },
          kVl9: function(CC) {
            return null === BC(CC)
          },
          GfKg: function(CC) {
            return "string" === typeof BC(CC)
          },
          PfKt: function(CC, DC) {
            const lC = BC(DC),
              oC = "string" === typeof lC ? lC : void 0;
            var aC, PC = void 0 === (aC = oC) || null === aC ? 0 : function(CC, DC, lC) {
                if (void 0 === lC) {
                  const lC = qC.encode(CC),
                    oC = DC(lC.length, 1) >>> 0;
                  return SC().subarray(oC, oC + lC.length).set(lC), OC = lC.length, oC
                }
                let oC = CC.length,
                  aC = DC(oC, 1) >>> 0;
                const PC = SC();
                let AC = 0;
                for (; AC < oC; AC++) {
                  const DC = CC.charCodeAt(AC);
                  if (DC > 127) break;
                  PC[aC + AC] = DC
                }
                if (AC !== oC) {
                  0 !== AC && (CC = CC.slice(AC)), aC = lC(aC, oC, oC = AC + 3 * CC.length, 1) >>> 0;
                  const DC = SC().subarray(aC + AC, aC + oC);
                  AC += qC.encodeInto(CC, DC).written, aC = lC(aC, oC, AC, 1) >>> 0
                }
                return OC = AC, aC
              }(oC, JC.Bj1B, JC.zwKq),
              AC = OC;
            nC().setInt32(CC + 4, AC, !0), nC().setInt32(CC + 0, PC, !0)
          },
          QJWW: function(CC, DC) {
            throw new Error(wC(CC, DC))
          },
          dcnI: function(CC, DC) {
            return BC(CC).charCodeAt(DC >>> 0)
          },
          JGyR: function(CC, DC) {
            console.error(wC(CC, DC))
          },
          T1GM: function(CC) {
            return BC(CC).length
          },
          c6Sd: function(CC, DC) {
            return XC(wC(CC, DC))
          },
          K3YP: function(CC) {
            dC(CC)
          }
        }
      }
    }
    Symbol.dispose && (aC.prototype[Symbol.dispose] = aC.prototype.free);
    const iC = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((CC => JC.DjIh(CC, 1)));

    function XC(CC) {
      ZC === sC.length && sC.push(sC.length + 1);
      const DC = ZC;
      return ZC = sC[DC], sC[DC] = CC, DC
    }

    function RC(CC, DC) {
      CC >>>= 0;
      const lC = nC(),
        oC = [];
      for (let aC = CC; aC < CC + 4 * DC; aC += 4) oC.push(dC(lC.getUint32(aC, !0)));
      return oC
    }

    function EC(CC, DC) {
      return CC >>>= 0, SC().subarray(CC / 1, CC / 1 + DC)
    }
    let xC = null;

    function nC() {
      return null !== xC && xC.buffer === JC.memory.buffer || (xC = new DataView(JC.memory.buffer)), xC
    }

    function wC(CC, DC) {
      return function(CC, DC) {
        eC += DC, eC >= IC && (MC = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), MC.decode(), eC = DC);
        return MC.decode(SC().subarray(CC, CC + DC))
      }(CC >>> 0, DC)
    }
    let uC = null;
    let jC = null;

    function SC() {
      return null !== jC && 0 !== jC.byteLength || (jC = new Uint8Array(JC.memory.buffer)), jC
    }

    function BC(CC) {
      return sC[CC]
    }
    let sC = new Array(1024).fill(void 0);
    sC.push(void 0, null, !0, !1);
    let ZC = sC.length;

    function UC(CC, DC) {
      const lC = DC(4 * CC.length, 4) >>> 0;
      return (null !== uC && 0 !== uC.byteLength || (uC = new Uint32Array(JC.memory.buffer)), uC).set(CC, lC / 4), OC = CC.length, lC
    }

    function TC(CC, DC) {
      const lC = DC(4 * CC.length, 4) >>> 0,
        oC = nC();
      for (let aC = 0; aC < CC.length; aC++) oC.setUint32(lC + 4 * aC, XC(CC[aC]), !0);
      return OC = CC.length, lC
    }

    function dC(CC) {
      const DC = BC(CC);
      return function(CC) {
        CC < 1028 || (sC[CC] = ZC, ZC = CC)
      }(CC), DC
    }
    let MC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    MC.decode();
    const IC = 2146435072;
    let eC = 0;
    const qC = new TextEncoder;
    "encodeInto" in qC || (qC.encodeInto = function(CC, DC) {
      const lC = qC.encode(CC);
      return DC.set(lC), {
        read: CC.length,
        written: lC.length
      }
    });
    let tC, FC, JC, OC = 0;

    function VC(CC, DC) {
      return FC = CC, JC = CC.exports, tC = DC, xC = null, uC = null, jC = null, JC.QpRq(), JC
    }

    function HC(CC) {
      if (void 0 !== JC) return JC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DC = yC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return VC(new WebAssembly.Instance(CC, DC), CC)
    }
    async function WC(CC) {
      if (void 0 !== JC) return JC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DC = yC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: lC,
        module: oC
      } = await async function(CC, DC) {
        if ("function" === typeof Response && CC instanceof Response) {
          if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(CC, DC)
          } catch (lC) {
            if (! function(CC) {
                switch (CC) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw lC;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", lC)
          }
          const oC = await CC.arrayBuffer();
          return await WebAssembly.instantiate(oC, DC)
        } {
          const lC = await WebAssembly.instantiate(CC, DC);
          return lC instanceof WebAssembly.Instance ? {
            instance: lC,
            module: CC
          } : lC
        }
      }(await CC, DC);
      return VC(lC, oC)
    }
    var mC = lC(2571),
      fC = lC(7854);
    class GC extends Error {
      stage;
      constructor(CC, DC) {
        super((0, mC.K)(CC, DC), {
          cause: DC
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = CC
      }
    }
    let gC = null,
      zC = null;

    function YC() {
      return gC ? Promise.resolve(gC) : (zC || (zC = async function() {
        let CC;
        try {
          CC = await (0, mC.O)(new lC.U(lC(7860)), (0, fC.c)("bloxd_wasm_shader_pack"))
        } catch (DC) {
          throw new GC((0, mC.U)(DC), DC)
        }
        try {
          await WC({
            module_or_path: CC
          })
        } catch (DC) {
          throw new GC("instantiate", DC)
        }
        return gC = oC, gC
      }(), zC.then(void 0, (() => {
        zC = null
      }))), zC)
    }
    var NC = lC(7872);

    function pC(CC) {
      let [DC, lC, oC, aC] = CC;
      const PC = {
        file: DC,
        line: lC,
        message: oC
      };
      return aC && (PC.variants = aC.map(NC.f)), PC
    }

    function CD(CC) {
      return JSON.parse(CC).map(pC)
    }

    function DD(CC, DC) {
      if (!Number.isInteger(CC) || CC < 0 || CC > 4294967295) throw new Error(`${DC} ${CC} is not a whole number from 0 to 4294967295`);
      return CC
    }

    function lD(CC) {
      return [CC.named.map((CC => CC.name)), Uint32Array.from(CC.named, (CC => DD(CC.id, "Texture ID")))]
    }
    const oD = new WeakMap;
    const aD = new WeakMap,
      PD = new WeakSet;

    function AD(CC, DC) {
      if (PD.has(CC)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return DC()
      } catch (lC) {
        throw lC instanceof WebAssembly.RuntimeError && PD.add(CC), lC
      }
    }

    function KD(CC) {
      let DC = aD.get(CC);
      if (!DC) {
        let lC, oC;
        DC = {
          FDC: (DC, lC) => AD(CC, (() => function(CC, DC, lC) {
            const oC = CC.FDC(DC.map((CC => CC.path)), DC.map((CC => CC.source)), ...lD(lC), lC.aliases.map((CC => CC.name)), lC.aliases.map((CC => CC.texture)), lC.aliases.map((CC => CC.kind)));
            let aC = !1;
            try {
              const CC = oC.validationModuleCodes,
                DC = Array.from(oC.validationModuleKeys, ((DC, lC) => ({
                  key: (0, NC.f)(DC),
                  code: CC[lC]
                }))),
                lC = {
                  errors: CD(oC.ULC),
                  offInStrict: CD(oC.TLC),
                  variants: (0, NC.c)(oC),
                  validationModules: DC,
                  features: oC.features
                };
              return DC.forEach(((CC, DC) => {
                oD.set(CC, {
                  pack: oC,
                  index: DC
                })
              })), aC = DC.length > 0, lC
            } finally {
              aC || oC.free()
            }
          }(CC, DC, lC))),
          mapValidationMessage: (DC, lC) => {
            const oC = oD.get(DC);
            if (!oC) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return pC(JSON.parse(AD(CC, (() => oC.pack.mapValidationMessage(oC.index, lC.lineNum, lC.linePos, lC.message, lC.type)))))
          },
          BaC: DC => AD(CC, (() => function(CC, DC) {
            const lC = new Int32Array(DC.length),
              oC = [];
            return DC.forEach(((CC, DC) => {
              lC[DC] = CC.variants ? CC.variants.length : -1;
              for (const lC of CC.variants ?? []) oC.push((0, NC.d)(lC))
            })), CD(CC.BaC(DC.map((CC => CC.file)), Uint32Array.from(DC, (CC => DD(CC.line, "Diagnostic line"))), DC.map((CC => CC.message)), lC, Uint8Array.from(oC)))
          }(CC, DC))),
          tV: DC => AD(CC, (() => CC.tV(...lD(DC)))),
          get SHADER_PACK_HEADER_VERSION() {
            return lC ??= AD(CC, (() => CC.sLC())), lC
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return oC ??= AD(CC, (() => {
              const DC = CC.jLC();
              return CC.uLC().map(((CC, lC) => ({
                path: CC,
                source: DC[lC]
              })))
            })), oC
          },
          ZLC: DC => AD(CC, (() => CC.ZLC(DC))),
          resolveHeader: DC => AD(CC, (() => CC.BLC((0, NC.d)(DC)))),
          SLC: () => AD(CC, (() => CC.SLC()))
        }, aD.set(CC, DC)
      }
      return DC
    }
    var LD = lC(4676),
      vD = lC(346),
      bD = lC(7869);
    const cD = "bloxdShaderPackWasmFailureReported";
    let hD = null;

    function kD() {
      return hD ??= async function() {
        if ("undefined" === typeof WebAssembly) return QD("unsupported", "This browser has no WebAssembly"), null;
        const CC = (0, bD.loadShaderPackTextures)().then((() => !0), (CC => (console.error("Could not load the shader pack textures, so shader packs can't run", CC), !1)));
        try {
          await (0, vD.o)();
          const DC = await async function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YC;
            return KD(await CC())
          }();
          return await CC ? DC : null
        } catch (DC) {
          const CC = DC instanceof Error ? DC.message : String(DC);
          return QD(LD.d[DC instanceof GC ? DC.stage : "instantiate"], CC), null
        }
      }(), hD
    }

    function QD(CC, DC) {
      (0, LD.f)(cD, `Shader pack wasm ${CC}, so shader packs can't run: ${DC}`, DC, `shader_pack_${CC}`)
    }
  },
  7860: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_shader_pack_bg.d2e259f280bda887af27.wasm"
  },
  7854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(2571);
    const aC = {
      bloxd_wasm: () => "57affc645eb6053e64287e9ca4266565d4c6cab41eda46e2c12704568e4f925f",
      bloxd_wasm_client: () => "63e687a46fcfbebea5ec1a240956dc4beff5b2fa2856b469e8e5f379fd59b927",
      bloxd_wasm_workers: () => "2c28f77a3735be9879fc0b8828b642440da2cfb598522a965aae7537d6592810",
      bloxd_wasm_models: () => "7c5724e7c948fa73d91ccfe6cf1dbbe2febe5c9a9e2975221303ac6ced98f0d2",
      bloxd_wasm_webgpu: () => "9434e63f3e1e1f4481f43f8b131d78a077f9112aa318e0bb8ca2f3fc3559af61",
      bloxd_wasm_webgl: () => "654a653724856e91e1772969e53cf3b9a127767659ed83aaac450586d1e51c8d",
      bloxd_wasm_webgl1: () => "8c67b3cbf53c57cccde40b3879d6ef8661126fb21ad96204ecd6da977263e398",
      bloxd_wasm_replay: () => "fb259fcfcf4d82a96a1f9ae5ed875131c0db07a21a2658895890b1dc84daab3c",
      bloxd_wasm_recorder: () => "3d7629f83c1aee3287684263fcabea5cfff9ee892d97e0fce8d13617935f2b8b",
      bloxd_wasm_anim: () => "18e11094c7065d580b3ba6ef75f50eedad610a419fb1120745625381f2b611c7",
      bloxd_wasm_textures: () => "3aaefb0d8067bbd6895e0bf4a615f554ec8f1484641edc1e013ec6c29b274c75",
      bloxd_wasm_shader_pack: () => "973e5c3dc18716af02b1836f182449240b2dc944b40fa73549b69662760c196e"
    };
    var PC = lC(5801);

    function AC(CC) {
      const DC = Object.prototype.hasOwnProperty.call(aC, CC) ? aC[CC]() : void 0;
      if (void 0 !== DC) return {
        sha256: DC,
        onMismatch: PC.z
      };
      throw new oC.j(`${CC} has no release digest, so this build refuses it`)
    }
  },
  7872: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => EC,
      c: () => xC,
      d: () => XC,
      f: () => iC
    });
    var oC = lC(7874);
    const aC = 6,
      PC = 3,
      AC = 1,
      KC = 2,
      LC = 4,
      vC = 8,
      bC = 16,
      cC = 32,
      hC = 64,
      kC = 128,
      QC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function rC(CC) {
      if (!CC) return 0;
      const DC = QC.indexOf(CC);
      if (DC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
      return DC
    }

    function yC(CC) {
      if (0 === CC) return null;
      const DC = QC[CC];
      if (void 0 === DC) throw new Error(`${CC} is not a shader pack hook function id`);
      return DC
    }

    function iC(CC) {
      const DC = oC.d.length;
      return {
        strict: CC >= DC,
        program: oC.d[CC % DC]
      }
    }

    function XC(CC) {
      return Number(CC.strict) * oC.d.length + oC.d.indexOf(CC.program)
    }

    function RC(CC) {
      return "" === CC ? [] : CC.split(" ")
    }

    function EC(CC) {
      const DC = {
        variantFlags: new Uint8Array(aC),
        hooks: new Uint8Array(aC * PC),
        moduleCodes: Array(aC).fill(""),
        reads: Array(2 * aC).fill("")
      };
      for (const lC of CC) {
        const CC = XC(lC.key),
          oC = (CC, DC) => null === lC.hooks.surface || lC.reads.fragment.includes(CC) ? 0 : DC;
        DC.variantFlags[CC] = (lC.sceneDepth ? AC : 0) | (lC.movesVertices ? KC : 0) | (lC.sunShadow ? LC : 0) | (lC.airShadow ? vC : 0) | (lC.discards ? bC : 0) | oC("localPosition", cC) | oC("enchantSpeed", hC) | oC("enchantTier", kC), DC.hooks[CC * PC] = rC(lC.hooks.vertex), DC.hooks[CC * PC + 1] = rC(lC.hooks.surface), DC.hooks[CC * PC + 2] = rC(lC.hooks.light), DC.moduleCodes[CC] = lC.moduleCode, DC.reads[2 * CC] = lC.reads.vertex.join(" "), DC.reads[2 * CC + 1] = lC.reads.fragment.join(" ")
      }
      return DC
    }

    function xC(CC) {
      const {
        hooks: DC,
        moduleCodes: lC,
        reads: oC
      } = CC;
      return Array.from(CC.variantFlags, ((CC, aC) => {
        const cC = aC * PC;
        return {
          key: iC(aC),
          hooks: {
            vertex: yC(DC[cC]),
            surface: yC(DC[cC + 1]),
            light: yC(DC[cC + 2])
          },
          moduleCode: lC[aC],
          sceneDepth: 0 !== (CC & AC),
          sunShadow: 0 !== (CC & LC),
          airShadow: 0 !== (CC & vC),
          movesVertices: 0 !== (CC & KC),
          discards: 0 !== (CC & bC),
          reads: {
            vertex: RC(oC[2 * aC]),
            fragment: RC(oC[2 * aC + 1])
          }
        }
      }))
    }
  },
  7874: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      g: () => AC,
      j: () => KC,
      l: () => aC,
      m: () => PC
    });
    const oC = ["terrain", "liquid", "model"];

    function aC() {
      const CC = [];
      for (const DC of [!1, !0])
        for (const lC of oC) CC.push({
          strict: DC,
          program: lC
        });
      return CC
    }

    function PC(CC) {
      return `${CC.strict?"strict":"allow"}.${CC.program}`
    }

    function AC(CC) {
      return !CC.hooks.vertex && !CC.hooks.surface && !CC.hooks.light
    }

    function KC(CC, DC) {
      return "off" !== DC && (null === CC || CC.some((CC => CC.key.strict === ("strict" === DC) && !AC(CC))))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);