export const id = 158;
export const ids = [158];
export const modules = {
  8422: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      loadPageShaderPackCompiler: () => Yc
    });
    var KF = {};
    IF.r(KF), IF.d(KF, {
      ouF: () => sF,
      bZ: () => AF,
      default: () => ZF,
      ruF: () => uF,
      GuF: () => iF,
      initSync: () => nF,
      wG: () => bF,
      kuF: () => oF,
      QuF: () => rF,
      YuF: () => GF,
      bC: () => kF,
      zuF: () => QF,
      HZ: () => YF,
      BuF: () => zF
    });
    class sF {
      static __wrap(FF) {
        const cF = Object.create(sF.prototype);
        return cF.__wbg_ptr = FF, JF.register(cF, cF.__wbg_ptr, cF), cF
      }
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, JF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        UF.GeIM(FF, 0)
      }
      get JuF() {
        let FF, cF;
        try {
          const IF = UF.HJ0d(this.__wbg_ptr);
          return FF = IF[0], cF = IF[1], fF(IF[0], IF[1])
        } finally {
          UF.IBHN(FF, cF, 1)
        }
      }
      get features() {
        const FF = UF.rU3P(this.__wbg_ptr);
        var cF = VF(FF[0], FF[1]);
        return UF.IBHN(FF[0], 4 * FF[1], 4), cF
      }
      get hooks() {
        const FF = UF.L8aV(this.__wbg_ptr);
        var cF = tF(FF[0], FF[1]).slice();
        return UF.IBHN(FF[0], 1 * FF[1], 1), cF
      }
      mapValidationMessage(FF, cF, IF, KF, sF) {
        let AF, uF;
        try {
          const oF = UF.qUew(this.__wbg_ptr, FF, cF, IF, SF(KF), SF(sF));
          var iF = oF[0],
            bF = oF[1];
          if (oF[3]) throw iF = 0, bF = 0, TF(oF[2]);
          return AF = iF, uF = bF, fF(iF, bF)
        } finally {
          UF.IBHN(AF, uF, 1)
        }
      }
      get moduleCodes() {
        const FF = UF.TOFJ(this.__wbg_ptr);
        var cF = VF(FF[0], FF[1]);
        return UF.IBHN(FF[0], 4 * FF[1], 4), cF
      }
      get SuF() {
        let FF, cF;
        try {
          const IF = UF.RPLc(this.__wbg_ptr);
          return FF = IF[0], cF = IF[1], fF(IF[0], IF[1])
        } finally {
          UF.IBHN(FF, cF, 1)
        }
      }
      get reads() {
        const FF = UF.LiQL(this.__wbg_ptr);
        var cF = VF(FF[0], FF[1]);
        return UF.IBHN(FF[0], 4 * FF[1], 4), cF
      }
      get validationModuleCodes() {
        const FF = UF.apbc(this.__wbg_ptr);
        var cF = VF(FF[0], FF[1]);
        return UF.IBHN(FF[0], 4 * FF[1], 4), cF
      }
      get validationModuleKeys() {
        const FF = UF.pYB3(this.__wbg_ptr);
        var cF = tF(FF[0], FF[1]).slice();
        return UF.IBHN(FF[0], 1 * FF[1], 1), cF
      }
      get variantFlags() {
        const FF = UF.dHGA(this.__wbg_ptr);
        var cF, IF, KF = (cF = FF[0], IF = FF[1], cF >>>= 0, (null !== MF && 0 !== MF.byteLength || (MF = new Uint16Array(UF.memory.buffer)), MF).subarray(cF / 2, cF / 2 + IF)).slice();
        return UF.IBHN(FF[0], 2 * FF[1], 2), KF
      }
      get VuF() {
        let FF, cF;
        try {
          const IF = UF.nrp5(this.__wbg_ptr);
          return FF = IF[0], cF = IF[1], fF(IF[0], IF[1])
        } finally {
          UF.IBHN(FF, cF, 1)
        }
      }
    }

    function AF(FF, cF, IF, KF, AF, uF, iF) {
      const bF = PF(FF, UF.hIDs),
        oF = hF,
        rF = PF(cF, UF.hIDs),
        GF = hF,
        kF = PF(IF, UF.hIDs),
        QF = hF,
        YF = qF(KF, UF.hIDs),
        zF = hF,
        BF = PF(AF, UF.hIDs),
        JF = hF,
        SF = PF(uF, UF.hIDs),
        VF = hF,
        tF = PF(iF, UF.hIDs),
        RF = hF,
        pF = UF.GzOt(bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF);
      if (pF[2]) throw TF(pF[1]);
      return sF.__wrap(pF[0])
    }

    function uF() {
      const FF = UF.HeM3();
      var cF = VF(FF[0], FF[1]);
      return UF.IBHN(FF[0], 4 * FF[1], 4), cF
    }

    function iF() {
      const FF = UF.sSMU();
      var cF = VF(FF[0], FF[1]);
      return UF.IBHN(FF[0], 4 * FF[1], 4), cF
    }

    function bF() {
      UF.WErp()
    }

    function oF(FF, cF, IF, KF, sF) {
      let AF, uF;
      try {
        const oF = PF(FF, UF.hIDs),
          rF = hF,
          GF = qF(cF, UF.hIDs),
          kF = hF,
          QF = PF(IF, UF.hIDs),
          YF = hF,
          zF = qF(KF, UF.hIDs),
          BF = hF,
          JF = function(FF, cF) {
            const IF = cF(1 * FF.length, 1) >>> 0;
            return LF().set(FF, IF / 1), hF = FF.length, IF
          }(sF, UF.hIDs),
          SF = hF,
          VF = UF.n0Ah(oF, rF, GF, kF, QF, YF, zF, BF, JF, SF);
        var iF = VF[0],
          bF = VF[1];
        if (VF[3]) throw iF = 0, bF = 0, TF(VF[2]);
        return AF = iF, uF = bF, fF(iF, bF)
      } finally {
        UF.IBHN(AF, uF, 1)
      }
    }

    function rF() {
      let FF, cF;
      try {
        const IF = UF.nR4n();
        return FF = IF[0], cF = IF[1], fF(IF[0], IF[1])
      } finally {
        UF.IBHN(FF, cF, 1)
      }
    }

    function GF(FF) {
      let cF, IF;
      try {
        const AF = UF.bBM6(FF);
        var KF = AF[0],
          sF = AF[1];
        if (AF[3]) throw KF = 0, sF = 0, TF(AF[2]);
        return cF = KF, IF = sF, fF(KF, sF)
      } finally {
        UF.IBHN(cF, IF, 1)
      }
    }

    function kF() {
      return UF.KJaw() >>> 0
    }

    function QF() {
      let FF, cF;
      try {
        const IF = UF.WAEl();
        return FF = IF[0], cF = IF[1], fF(IF[0], IF[1])
      } finally {
        UF.IBHN(FF, cF, 1)
      }
    }

    function YF(FF, cF) {
      let IF, KF;
      try {
        const uF = PF(FF, UF.hIDs),
          iF = hF,
          bF = qF(cF, UF.hIDs),
          oF = hF,
          rF = UF.gS3A(uF, iF, bF, oF);
        var sF = rF[0],
          AF = rF[1];
        if (rF[3]) throw sF = 0, AF = 0, TF(rF[2]);
        return IF = sF, KF = AF, fF(sF, AF)
      } finally {
        UF.IBHN(IF, KF, 1)
      }
    }

    function zF(FF) {
      let cF, IF;
      try {
        const AF = UF.LP0f(SF(FF));
        var KF = AF[0],
          sF = AF[1];
        if (AF[3]) throw KF = 0, sF = 0, TF(AF[2]);
        return cF = KF, IF = sF, fF(KF, sF)
      } finally {
        UF.IBHN(cF, IF, 1)
      }
    }

    function BF() {
      return {
        __proto__: null,
        fXFw: {
          __proto__: null,
          zRf2: function(FF, cF) {
            return SF(Error(fF(FF, cF)))
          },
          nRzH: function(FF) {
            return null === CF(FF)
          },
          LAnZ: function(FF) {
            return "string" === typeof CF(FF)
          },
          ezIs: function(FF, cF) {
            const IF = CF(cF),
              KF = "string" === typeof IF ? IF : void 0;
            var sF, AF = void 0 === (sF = KF) || null === sF ? 0 : function(FF, cF, IF) {
                if (void 0 === IF) {
                  const IF = lF.encode(FF),
                    KF = cF(IF.length, 1) >>> 0;
                  return LF().subarray(KF, KF + IF.length).set(IF), hF = IF.length, KF
                }
                let KF = FF.length,
                  sF = cF(KF, 1) >>> 0;
                const AF = LF();
                let uF = 0;
                for (; uF < KF; uF++) {
                  const cF = FF.charCodeAt(uF);
                  if (cF > 127) break;
                  AF[sF + uF] = cF
                }
                if (uF !== KF) {
                  0 !== uF && (FF = FF.slice(uF)), sF = IF(sF, KF, KF = uF + 3 * FF.length, 1) >>> 0;
                  const cF = LF().subarray(sF + uF, sF + KF);
                  uF += lF.encodeInto(FF, cF).written, sF = IF(sF, KF, uF, 1) >>> 0
                }
                return hF = uF, sF
              }(KF, UF.hIDs, UF.Umio),
              uF = hF;
            pF().setInt32(FF + 4, uF, !0), pF().setInt32(FF + 0, AF, !0)
          },
          qS4G: function(FF, cF) {
            throw new Error(fF(FF, cF))
          },
          lSjp: function(FF, cF) {
            return CF(FF).charCodeAt(cF >>> 0)
          },
          Spjz: function(FF, cF) {
            console.error(fF(FF, cF))
          },
          e54g: function(FF) {
            return CF(FF).length
          },
          NaBX: function(FF, cF) {
            return SF(fF(FF, cF))
          },
          llVm: function(FF) {
            TF(FF)
          }
        }
      }
    }
    Symbol.dispose && (sF.prototype[Symbol.dispose] = sF.prototype.free);
    const JF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => UF.GeIM(FF, 1)));

    function SF(FF) {
      aF === xF.length && xF.push(xF.length + 1);
      const cF = aF;
      return aF = xF[cF], xF[cF] = FF, cF
    }

    function VF(FF, cF) {
      FF >>>= 0;
      const IF = pF(),
        KF = [];
      for (let sF = FF; sF < FF + 4 * cF; sF += 4) KF.push(TF(IF.getUint32(sF, !0)));
      return KF
    }

    function tF(FF, cF) {
      return FF >>>= 0, LF().subarray(FF / 1, FF / 1 + cF)
    }
    let RF = null;

    function pF() {
      return null !== RF && RF.buffer === UF.memory.buffer || (RF = new DataView(UF.memory.buffer)), RF
    }

    function fF(FF, cF) {
      return function(FF, cF) {
        yF += cF, yF >= XF && (dF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), dF.decode(), yF = cF);
        return dF.decode(LF().subarray(FF, FF + cF))
      }(FF >>> 0, cF)
    }
    let MF = null;
    let eF = null;
    let DF = null;

    function LF() {
      return null !== DF && 0 !== DF.byteLength || (DF = new Uint8Array(UF.memory.buffer)), DF
    }

    function CF(FF) {
      return xF[FF]
    }
    let xF = new Array(1024).fill(void 0);
    xF.push(void 0, null, !0, !1);
    let aF = xF.length;

    function qF(FF, cF) {
      const IF = cF(4 * FF.length, 4) >>> 0;
      return (null !== eF && 0 !== eF.byteLength || (eF = new Uint32Array(UF.memory.buffer)), eF).set(FF, IF / 4), hF = FF.length, IF
    }

    function PF(FF, cF) {
      const IF = cF(4 * FF.length, 4) >>> 0,
        KF = pF();
      for (let sF = 0; sF < FF.length; sF++) KF.setUint32(IF + 4 * sF, SF(FF[sF]), !0);
      return hF = FF.length, IF
    }

    function TF(FF) {
      const cF = CF(FF);
      return function(FF) {
        FF < 1028 || (xF[FF] = aF, aF = FF)
      }(FF), cF
    }
    let dF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    dF.decode();
    const XF = 2146435072;
    let yF = 0;
    const lF = new TextEncoder;
    "encodeInto" in lF || (lF.encodeInto = function(FF, cF) {
      const IF = lF.encode(FF);
      return cF.set(IF), {
        read: FF.length,
        written: IF.length
      }
    });
    let HF, OF, UF, hF = 0;

    function mF(FF, cF) {
      return OF = FF, UF = FF.exports, HF = cF, RF = null, MF = null, eF = null, DF = null, UF.p9rI(), UF
    }

    function nF(FF) {
      if (void 0 !== UF) return UF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const cF = BF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return mF(new WebAssembly.Instance(FF, cF), FF)
    }
    async function ZF(FF) {
      if (void 0 !== UF) return UF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const cF = BF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: IF,
        module: KF
      } = await async function(FF, cF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, cF)
          } catch (IF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw IF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", IF)
          }
          const KF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(KF, cF)
        } {
          const IF = await WebAssembly.instantiate(FF, cF);
          return IF instanceof WebAssembly.Instance ? {
            instance: IF,
            module: FF
          } : IF
        }
      }(await FF, cF);
      return mF(IF, KF)
    }
    var jF = IF(2729),
      NF = IF(8427);
    class wF extends Error {
      stage;
      constructor(FF, cF) {
        super((0, jF.B)(FF, cF), {
          cause: cF
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = FF
      }
    }
    let EF = null,
      gF = null;

    function WF() {
      return EF ? Promise.resolve(EF) : (gF || (gF = async function() {
        let FF;
        try {
          FF = await (0, jF.E)(new IF.U(IF(8430)), (0, NF.d)("bloxd_wasm_shader_pack"))
        } catch (cF) {
          throw new wF((0, jF.H)(cF), cF)
        }
        try {
          await ZF({
            module_or_path: FF
          })
        } catch (cF) {
          throw new wF("instantiate", cF)
        }
        return EF = KF, EF
      }(), gF.then(void 0, (() => {
        gF = null
      }))), gF)
    }
    var vF = IF(8437);

    function Fc(FF) {
      let [cF, IF, KF, sF] = FF;
      const AF = {
        file: cF,
        line: IF,
        message: KF
      };
      return sF && (AF.variants = sF.map(vF.k)), AF
    }

    function cc(FF) {
      return JSON.parse(FF).map(Fc)
    }

    function Ic(FF, cF) {
      if (!Number.isInteger(FF) || FF < 0 || FF > 4294967295) throw new Error(`${cF} ${FF} is not a whole number from 0 to 4294967295`);
      return FF
    }

    function Kc(FF) {
      return [FF.named.map((FF => FF.name)), Uint32Array.from(FF.named, (FF => Ic(FF.id, "Texture ID")))]
    }
    const sc = new WeakMap;
    const Ac = new WeakMap,
      uc = new WeakSet;

    function ic(FF, cF) {
      if (uc.has(FF)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return cF()
      } catch (IF) {
        throw IF instanceof WebAssembly.RuntimeError && uc.add(FF), IF
      }
    }

    function bc(FF) {
      let cF = Ac.get(FF);
      if (!cF) {
        let IF, KF;
        cF = {
          bZ: (cF, IF) => ic(FF, (() => function(FF, cF, IF) {
            const KF = FF.bZ(cF.map((FF => FF.path)), cF.map((FF => FF.source)), ...Kc(IF), IF.aliases.map((FF => FF.name)), IF.aliases.map((FF => FF.texture)), IF.aliases.map((FF => FF.kind)));
            let sF = !1;
            try {
              const FF = KF.validationModuleCodes,
                cF = Array.from(KF.validationModuleKeys, ((cF, IF) => ({
                  key: (0, vF.k)(cF),
                  code: FF[IF]
                }))),
                IF = {
                  errors: cc(KF.JuF),
                  offInStrict: cc(KF.SuF),
                  warnings: cc(KF.VuF),
                  variants: (0, vF.d)(KF),
                  validationModules: cF,
                  features: KF.features
                };
              return cF.forEach(((FF, cF) => {
                sc.set(FF, {
                  pack: KF,
                  index: cF
                })
              })), sF = cF.length > 0, IF
            } finally {
              sF || KF.free()
            }
          }(FF, cF, IF))),
          mapValidationMessage: (cF, IF) => {
            const KF = sc.get(cF);
            if (!KF) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Fc(JSON.parse(ic(FF, (() => KF.pack.mapValidationMessage(KF.index, IF.lineNum, IF.linePos, IF.message, IF.type)))))
          },
          kuF: cF => ic(FF, (() => function(FF, cF) {
            const IF = new Int32Array(cF.length),
              KF = [];
            return cF.forEach(((FF, cF) => {
              IF[cF] = FF.variants ? FF.variants.length : -1;
              for (const IF of FF.variants ?? []) KF.push((0, vF.h)(IF))
            })), cc(FF.kuF(cF.map((FF => FF.file)), Uint32Array.from(cF, (FF => Ic(FF.line, "Diagnostic line"))), cF.map((FF => FF.message)), IF, Uint8Array.from(KF)))
          }(FF, cF))),
          HZ: cF => ic(FF, (() => FF.HZ(...Kc(cF)))),
          get SHADER_PACK_HEADER_VERSION() {
            return IF ??= ic(FF, (() => FF.zuF())), IF
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return KF ??= ic(FF, (() => {
              const cF = FF.GuF();
              return FF.ruF().map(((FF, IF) => ({
                path: FF,
                source: cF[IF]
              })))
            })), KF
          },
          BuF: cF => ic(FF, (() => FF.BuF(cF))),
          resolveHeader: cF => ic(FF, (() => FF.YuF((0, vF.h)(cF)))),
          QuF: () => ic(FF, (() => FF.QuF()))
        }, Ac.set(FF, cF)
      }
      return cF
    }
    var oc = IF(5033),
      rc = IF(980),
      Gc = IF(4476);
    const kc = "bloxdShaderPackWasmFailureReported";
    let Qc = null;

    function Yc() {
      return Qc ??= async function() {
        if ("undefined" === typeof WebAssembly) return zc("unsupported", "This browser has no WebAssembly"), null;
        const FF = (0, Gc.loadShaderPackTextures)().then((() => !0), (FF => (console.error("Could not load the shader pack textures, so shader packs can't run", FF), !1)));
        try {
          await (0, rc.n)();
          const cF = await async function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF;
            return bc(await FF())
          }();
          return await FF ? cF : null
        } catch (cF) {
          const FF = cF instanceof Error ? cF.message : String(cF);
          return zc(oc.e[cF instanceof wF ? cF.stage : "instantiate"], FF), null
        }
      }(), Qc
    }

    function zc(FF, cF) {
      (0, oc.k)(kc, `Shader pack wasm ${FF}, so shader packs can't run: ${cF}`, cF, `shader_pack_${FF}`)
    }
  },
  8430: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_shader_pack_bg.80c41e55da9f0f6641c5.wasm"
  },
  8427: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(2729);
    const sF = {
      bloxd_wasm: () => "65b6462f4f21bc3a04e33243a2f3d17a20e97a7f5ef35962437ebdb345aea137",
      bloxd_wasm_client: () => "103f9f9909fcb7e3f109b25deeb0c3e04c92dc779b61b2132aac1fd1d275e828",
      bloxd_wasm_workers: () => "a05f7c5da708570c01406b15071b0e3a7a8b4510302e59d053bbd326079edc0a",
      bloxd_wasm_models: () => "ada32179b2873b037d6e7d34bc6d4cdd4dce73b7f837d408d1a1a7532bd07bca",
      bloxd_wasm_webgpu: () => "d90356f95d63016bcb6036ce46d4d3e20589e5593bcb507771f460c2fae4b49d",
      bloxd_wasm_webgl: () => "7d0a81ac3c6904bb8ebf520e9441b7932d104fd2614d3c5a5bbda7fdb70b77cb",
      bloxd_wasm_webgl1: () => "9aafc3b5e8ee90edd5a128c00739da723a4fab0bc16977b435ae4a27b1772124",
      bloxd_wasm_replay: () => "1cd2024318a57856bd96cf0d151086bfd7fb1662f0d28d023b3bd0e724d49461",
      bloxd_wasm_recorder: () => "3df11430bc8105dc00c7ae5d770724e31e2a010419ea0b66dd9e411987f69b5e",
      bloxd_wasm_anim: () => "a39e1d11f8b8c295335ebdc705ae4adab0ec7edb8d3e01321a439075a8307c71",
      bloxd_wasm_textures: () => "69c8552f80d0db4527ceeaee223d61c715c05bea1799cd54a2ab0e52799838c1",
      bloxd_wasm_shader_pack: () => "46f5d05b409af74fb15dd35a52a471d937fca7e042e7abaa505e97fdb9b708af"
    };
    var AF = IF(6362);

    function uF(FF) {
      const cF = Object.prototype.hasOwnProperty.call(sF, FF) ? sF[FF]() : void 0;
      if (void 0 !== cF) return {
        sha256: cF,
        onMismatch: AF.x
      };
      throw new KF.j(`${FF} has no release digest, so this build refuses it`)
    }
  },
  8437: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => LF,
      d: () => CF,
      h: () => MF,
      k: () => fF
    });
    var KF = IF(8443);
    const sF = 8,
      AF = 3,
      uF = 1,
      iF = 2,
      bF = 4,
      oF = 8,
      rF = 16,
      GF = 32,
      kF = 64,
      QF = 128,
      YF = 256,
      zF = 512,
      BF = 1024,
      JF = 2048,
      SF = 16384,
      VF = 32768,
      tF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", KF.l, KF.i];

    function RF(FF) {
      if (!FF) return 0;
      const cF = tF.indexOf(FF);
      if (cF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return cF
    }

    function pF(FF) {
      if (0 === FF) return null;
      const cF = tF[FF];
      if (void 0 === cF) throw new Error(`${FF} is not a shader pack hook function id`);
      return cF
    }

    function fF(FF) {
      const cF = KF.c.length;
      return {
        strict: FF >= cF,
        program: KF.c[FF % cF]
      }
    }

    function MF(FF) {
      return Number(FF.strict) * KF.c.length + KF.c.indexOf(FF.program)
    }

    function eF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function DF(FF) {
      if (null === FF) return 0;
      if (FF === KF.l) return YF;
      if (FF === KF.i) return zF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function LF(FF) {
      const cF = {
        variantFlags: new Uint16Array(sF),
        hooks: new Uint8Array(sF * AF),
        moduleCodes: Array(sF).fill(""),
        reads: Array(2 * sF).fill("")
      };
      for (const IF of FF) {
        const FF = MF(IF.key),
          KF = (FF, cF) => null === IF.hooks.surface || IF.reads.fragment.includes(FF) ? 0 : cF;
        cF.variantFlags[FF] = (IF.sceneDepth ? uF : 0) | (IF.movesVertices ? iF : 0) | (IF.sunShadow ? bF : 0) | (IF.airShadow ? oF : 0) | (IF.discards ? rF : 0) | KF("localPosition", GF) | KF("enchantSpeed", kF) | KF("enchantTier", QF) | DF(IF.sky) | (IF.noise ? BF : 0) | (IF.stars ? JF : 0) | (IF.texel ? SF : 0) | (IF.skyCells ? VF : 0), cF.hooks[FF * AF] = RF(IF.hooks.vertex), cF.hooks[FF * AF + 1] = RF(IF.hooks.surface), cF.hooks[FF * AF + 2] = RF(IF.hooks.light), cF.moduleCodes[FF] = IF.moduleCode, cF.reads[2 * FF] = IF.reads.vertex.join(" "), cF.reads[2 * FF + 1] = IF.reads.fragment.join(" ")
      }
      if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
        const IF = Array(sF).fill("");
        for (const cF of FF) IF[MF(cF.key)] = cF.retryModuleCode ?? "";
        cF.moduleCodes.push(...IF)
      }
      return cF
    }

    function CF(FF) {
      const {
        hooks: cF,
        moduleCodes: IF,
        reads: GF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, kF) => {
        const QF = kF * AF,
          tF = IF[sF + kF];
        return {
          key: fF(kF),
          hooks: {
            vertex: pF(cF[QF]),
            surface: pF(cF[QF + 1]),
            light: pF(cF[QF + 2])
          },
          moduleCode: IF[kF],
          sceneDepth: 0 !== (FF & uF),
          sunShadow: 0 !== (FF & bF),
          airShadow: 0 !== (FF & oF),
          movesVertices: 0 !== (FF & iF),
          discards: 0 !== (FF & rF),
          sky: 0 !== (FF & YF) ? KF.l : 0 !== (FF & zF) ? KF.i : null,
          noise: 0 !== (FF & BF),
          stars: 0 !== (FF & JF),
          texel: 0 !== (FF & SF),
          skyCells: 0 !== (FF & VF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(IF[kF]),
          reads: {
            vertex: eF(GF[2 * kF]),
            fragment: eF(GF[2 * kF + 1])
          },
          ...tF ? {
            retryModuleCode: tF
          } : {}
        }
      }))
    }
  },
  8443: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      f: () => AF,
      i: () => uF,
      l: () => sF,
      m: () => oF,
      n: () => rF,
      p: () => iF,
      t: () => bF
    });
    const KF = ["terrain", "liquid", "model", "sky"],
      sF = "bloxdSkyLight",
      AF = "bloxdSky",
      uF = "bloxdDefaultSkyLight";

    function iF() {
      const FF = [];
      for (const cF of [!1, !0])
        for (const IF of KF) FF.push({
          strict: cF,
          program: IF
        });
      return FF
    }

    function bF(FF) {
      return `${FF.strict?"strict":"allow"}.${FF.program}`
    }

    function oF(FF) {
      return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
    }

    function rF(FF, cF) {
      return "off" !== cF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === cF) && !oF(FF))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);