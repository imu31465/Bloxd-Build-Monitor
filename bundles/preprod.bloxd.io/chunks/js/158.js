export const id = 158;
export const ids = [158];
export const modules = {
  7960: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      loadPageShaderPackCompiler: () => lj
    });
    var HF = {};
    pF.r(HF), pF.d(HF, {
      tvF: () => oF,
      YV: () => vF,
      default: () => SF,
      KvF: () => WF,
      zvF: () => tF,
      initSync: () => GF,
      Vq: () => KF,
      mV: () => zF,
      CvF: () => CF,
      qvF: () => qF,
      mY: () => gF,
      gvF: () => iF,
      XV: () => lF,
      ivF: () => sF
    });
    class oF {
      static __wrap(FF) {
        const jF = Object.create(oF.prototype);
        return jF.__wbg_ptr = FF, yF.register(jF, jF.__wbg_ptr, jF), jF
      }
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, yF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        AF.vMC7(FF, 0)
      }
      get lvF() {
        let FF, jF;
        try {
          const pF = AF.CHRe(this.__wbg_ptr);
          return FF = pF[0], jF = pF[1], OF(pF[0], pF[1])
        } finally {
          AF.gBa7(FF, jF, 1)
        }
      }
      get features() {
        const FF = AF.G1Ub(this.__wbg_ptr);
        var jF = RF(FF[0], FF[1]);
        return AF.gBa7(FF[0], 4 * FF[1], 4), jF
      }
      get hooks() {
        const FF = AF.ucPS(this.__wbg_ptr);
        var jF = DF(FF[0], FF[1]).slice();
        return AF.gBa7(FF[0], 1 * FF[1], 1), jF
      }
      mapValidationMessage(FF, jF, pF, HF, oF) {
        let vF, WF;
        try {
          const zF = AF.aAZ3(this.__wbg_ptr, FF, jF, pF, JF(HF), JF(oF));
          var tF = zF[0],
            KF = zF[1];
          if (zF[3]) throw tF = 0, KF = 0, fF(zF[2]);
          return vF = tF, WF = KF, OF(tF, KF)
        } finally {
          AF.gBa7(vF, WF, 1)
        }
      }
      get moduleCodes() {
        const FF = AF.MSpf(this.__wbg_ptr);
        var jF = RF(FF[0], FF[1]);
        return AF.gBa7(FF[0], 4 * FF[1], 4), jF
      }
      get svF() {
        let FF, jF;
        try {
          const pF = AF.SnoM(this.__wbg_ptr);
          return FF = pF[0], jF = pF[1], OF(pF[0], pF[1])
        } finally {
          AF.gBa7(FF, jF, 1)
        }
      }
      get reads() {
        const FF = AF.zuS2(this.__wbg_ptr);
        var jF = RF(FF[0], FF[1]);
        return AF.gBa7(FF[0], 4 * FF[1], 4), jF
      }
      get validationModuleCodes() {
        const FF = AF.XKYK(this.__wbg_ptr);
        var jF = RF(FF[0], FF[1]);
        return AF.gBa7(FF[0], 4 * FF[1], 4), jF
      }
      get validationModuleKeys() {
        const FF = AF.loer(this.__wbg_ptr);
        var jF = DF(FF[0], FF[1]).slice();
        return AF.gBa7(FF[0], 1 * FF[1], 1), jF
      }
      get variantFlags() {
        const FF = AF.cyNT(this.__wbg_ptr);
        var jF, pF, HF = (jF = FF[0], pF = FF[1], jF >>>= 0, (null !== YF && 0 !== YF.byteLength || (YF = new Uint16Array(AF.memory.buffer)), YF).subarray(jF / 2, jF / 2 + pF)).slice();
        return AF.gBa7(FF[0], 2 * FF[1], 2), HF
      }
    }

    function vF(FF, jF, pF, HF, vF, WF, tF) {
      const KF = xF(FF, AF.bGOK),
        zF = UF,
        CF = xF(jF, AF.bGOK),
        qF = UF,
        gF = xF(pF, AF.bGOK),
        iF = UF,
        lF = LF(HF, AF.bGOK),
        sF = UF,
        ZF = xF(vF, AF.bGOK),
        yF = UF,
        JF = xF(WF, AF.bGOK),
        RF = UF,
        DF = xF(tF, AF.bGOK),
        hF = UF,
        bF = AF.SvSp(KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF);
      if (bF[2]) throw fF(bF[1]);
      return oF.__wrap(bF[0])
    }

    function WF() {
      const FF = AF.fc0R();
      var jF = RF(FF[0], FF[1]);
      return AF.gBa7(FF[0], 4 * FF[1], 4), jF
    }

    function tF() {
      const FF = AF.ofvp();
      var jF = RF(FF[0], FF[1]);
      return AF.gBa7(FF[0], 4 * FF[1], 4), jF
    }

    function KF() {
      AF.gLWo()
    }

    function zF(FF, jF, pF, HF, oF) {
      let vF, WF;
      try {
        const zF = xF(FF, AF.bGOK),
          CF = UF,
          qF = LF(jF, AF.bGOK),
          gF = UF,
          iF = xF(pF, AF.bGOK),
          lF = UF,
          sF = LF(HF, AF.bGOK),
          ZF = UF,
          yF = function(FF, jF) {
            const pF = jF(1 * FF.length, 1) >>> 0;
            return mF().set(FF, pF / 1), UF = FF.length, pF
          }(oF, AF.bGOK),
          JF = UF,
          RF = AF.pqjW(zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF);
        var tF = RF[0],
          KF = RF[1];
        if (RF[3]) throw tF = 0, KF = 0, fF(RF[2]);
        return vF = tF, WF = KF, OF(tF, KF)
      } finally {
        AF.gBa7(vF, WF, 1)
      }
    }

    function CF() {
      let FF, jF;
      try {
        const pF = AF.oD96();
        return FF = pF[0], jF = pF[1], OF(pF[0], pF[1])
      } finally {
        AF.gBa7(FF, jF, 1)
      }
    }

    function qF(FF) {
      let jF, pF;
      try {
        const vF = AF.ej1f(FF);
        var HF = vF[0],
          oF = vF[1];
        if (vF[3]) throw HF = 0, oF = 0, fF(vF[2]);
        return jF = HF, pF = oF, OF(HF, oF)
      } finally {
        AF.gBa7(jF, pF, 1)
      }
    }

    function gF() {
      return AF.iaZp() >>> 0
    }

    function iF() {
      let FF, jF;
      try {
        const pF = AF.nBV4();
        return FF = pF[0], jF = pF[1], OF(pF[0], pF[1])
      } finally {
        AF.gBa7(FF, jF, 1)
      }
    }

    function lF(FF, jF) {
      let pF, HF;
      try {
        const WF = xF(FF, AF.bGOK),
          tF = UF,
          KF = LF(jF, AF.bGOK),
          zF = UF,
          CF = AF.MUN3(WF, tF, KF, zF);
        var oF = CF[0],
          vF = CF[1];
        if (CF[3]) throw oF = 0, vF = 0, fF(CF[2]);
        return pF = oF, HF = vF, OF(oF, vF)
      } finally {
        AF.gBa7(pF, HF, 1)
      }
    }

    function sF(FF) {
      let jF, pF;
      try {
        const vF = AF.lBOW(JF(FF));
        var HF = vF[0],
          oF = vF[1];
        if (vF[3]) throw HF = 0, oF = 0, fF(vF[2]);
        return jF = HF, pF = oF, OF(HF, oF)
      } finally {
        AF.gBa7(jF, pF, 1)
      }
    }

    function ZF() {
      return {
        __proto__: null,
        mPsS: {
          __proto__: null,
          SD42: function(FF, jF) {
            return JF(Error(OF(FF, jF)))
          },
          F32T: function(FF) {
            return null === IF(FF)
          },
          iVoQ: function(FF) {
            return "string" === typeof IF(FF)
          },
          PYYG: function(FF, jF) {
            const pF = IF(jF),
              HF = "string" === typeof pF ? pF : void 0;
            var oF, vF = void 0 === (oF = HF) || null === oF ? 0 : function(FF, jF, pF) {
                if (void 0 === pF) {
                  const pF = dF.encode(FF),
                    HF = jF(pF.length, 1) >>> 0;
                  return mF().subarray(HF, HF + pF.length).set(pF), UF = pF.length, HF
                }
                let HF = FF.length,
                  oF = jF(HF, 1) >>> 0;
                const vF = mF();
                let WF = 0;
                for (; WF < HF; WF++) {
                  const jF = FF.charCodeAt(WF);
                  if (jF > 127) break;
                  vF[oF + WF] = jF
                }
                if (WF !== HF) {
                  0 !== WF && (FF = FF.slice(WF)), oF = pF(oF, HF, HF = WF + 3 * FF.length, 1) >>> 0;
                  const jF = mF().subarray(oF + WF, oF + HF);
                  WF += dF.encodeInto(FF, jF).written, oF = pF(oF, HF, WF, 1) >>> 0
                }
                return UF = WF, oF
              }(HF, AF.bGOK, AF.gKVd),
              WF = UF;
            bF().setInt32(FF + 4, WF, !0), bF().setInt32(FF + 0, vF, !0)
          },
          kSx8: function(FF, jF) {
            throw new Error(OF(FF, jF))
          },
          ZEg0: function(FF, jF) {
            return IF(FF).charCodeAt(jF >>> 0)
          },
          Z50r: function(FF, jF) {
            console.error(OF(FF, jF))
          },
          sODH: function(FF) {
            return IF(FF).length
          },
          VgDE: function(FF, jF) {
            return JF(OF(FF, jF))
          },
          SrHS: function(FF) {
            fF(FF)
          }
        }
      }
    }
    Symbol.dispose && (oF.prototype[Symbol.dispose] = oF.prototype.free);
    const yF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => AF.vMC7(FF, 1)));

    function JF(FF) {
      TF === MF.length && MF.push(MF.length + 1);
      const jF = TF;
      return TF = MF[jF], MF[jF] = FF, jF
    }

    function RF(FF, jF) {
      FF >>>= 0;
      const pF = bF(),
        HF = [];
      for (let oF = FF; oF < FF + 4 * jF; oF += 4) HF.push(fF(pF.getUint32(oF, !0)));
      return HF
    }

    function DF(FF, jF) {
      return FF >>>= 0, mF().subarray(FF / 1, FF / 1 + jF)
    }
    let hF = null;

    function bF() {
      return null !== hF && hF.buffer === AF.memory.buffer || (hF = new DataView(AF.memory.buffer)), hF
    }

    function OF(FF, jF) {
      return function(FF, jF) {
        EF += jF, EF >= VF && (aF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), aF.decode(), EF = jF);
        return aF.decode(mF().subarray(FF, FF + jF))
      }(FF >>> 0, jF)
    }
    let YF = null;
    let XF = null;
    let QF = null;

    function mF() {
      return null !== QF && 0 !== QF.byteLength || (QF = new Uint8Array(AF.memory.buffer)), QF
    }

    function IF(FF) {
      return MF[FF]
    }
    let MF = new Array(1024).fill(void 0);
    MF.push(void 0, null, !0, !1);
    let TF = MF.length;

    function LF(FF, jF) {
      const pF = jF(4 * FF.length, 4) >>> 0;
      return (null !== XF && 0 !== XF.byteLength || (XF = new Uint32Array(AF.memory.buffer)), XF).set(FF, pF / 4), UF = FF.length, pF
    }

    function xF(FF, jF) {
      const pF = jF(4 * FF.length, 4) >>> 0,
        HF = bF();
      for (let oF = 0; oF < FF.length; oF++) HF.setUint32(pF + 4 * oF, JF(FF[oF]), !0);
      return UF = FF.length, pF
    }

    function fF(FF) {
      const jF = IF(FF);
      return function(FF) {
        FF < 1028 || (MF[FF] = TF, TF = FF)
      }(FF), jF
    }
    let aF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    aF.decode();
    const VF = 2146435072;
    let EF = 0;
    const dF = new TextEncoder;
    "encodeInto" in dF || (dF.encodeInto = function(FF, jF) {
      const pF = dF.encode(FF);
      return jF.set(pF), {
        read: FF.length,
        written: pF.length
      }
    });
    let nF, BF, AF, UF = 0;

    function eF(FF, jF) {
      return BF = FF, AF = FF.exports, nF = jF, hF = null, YF = null, XF = null, QF = null, AF.azhr(), AF
    }

    function GF(FF) {
      if (void 0 !== AF) return AF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jF = ZF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return eF(new WebAssembly.Instance(FF, jF), FF)
    }
    async function SF(FF) {
      if (void 0 !== AF) return AF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jF = ZF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: pF,
        module: HF
      } = await async function(FF, jF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, jF)
          } catch (pF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw pF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", pF)
          }
          const HF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(HF, jF)
        } {
          const pF = await WebAssembly.instantiate(FF, jF);
          return pF instanceof WebAssembly.Instance ? {
            instance: pF,
            module: FF
          } : pF
        }
      }(await FF, jF);
      return eF(pF, HF)
    }
    var wF = pF(2533),
      cF = pF(7963);
    class uF extends Error {
      stage;
      constructor(FF, jF) {
        super((0, wF.E)(FF, jF), {
          cause: jF
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = FF
      }
    }
    let rF = null,
      kF = null;

    function PF() {
      return rF ? Promise.resolve(rF) : (kF || (kF = async function() {
        let FF;
        try {
          FF = await (0, wF.H)(new pF.U(pF(7972)), (0, cF.e)("bloxd_wasm_shader_pack"))
        } catch (jF) {
          throw new uF((0, wF.M)(jF), jF)
        }
        try {
          await SF({
            module_or_path: FF
          })
        } catch (jF) {
          throw new uF("instantiate", jF)
        }
        return rF = HF, rF
      }(), kF.then(void 0, (() => {
        kF = null
      }))), kF)
    }
    var NF = pF(7979);

    function Fj(FF) {
      let [jF, pF, HF, oF] = FF;
      const vF = {
        file: jF,
        line: pF,
        message: HF
      };
      return oF && (vF.variants = oF.map(NF.k)), vF
    }

    function jj(FF) {
      return JSON.parse(FF).map(Fj)
    }

    function pj(FF, jF) {
      if (!Number.isInteger(FF) || FF < 0 || FF > 4294967295) throw new Error(`${jF} ${FF} is not a whole number from 0 to 4294967295`);
      return FF
    }

    function Hj(FF) {
      return [FF.named.map((FF => FF.name)), Uint32Array.from(FF.named, (FF => pj(FF.id, "Texture ID")))]
    }
    const oj = new WeakMap;
    const vj = new WeakMap,
      Wj = new WeakSet;

    function tj(FF, jF) {
      if (Wj.has(FF)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return jF()
      } catch (pF) {
        throw pF instanceof WebAssembly.RuntimeError && Wj.add(FF), pF
      }
    }

    function Kj(FF) {
      let jF = vj.get(FF);
      if (!jF) {
        let pF, HF;
        jF = {
          YV: (jF, pF) => tj(FF, (() => function(FF, jF, pF) {
            const HF = FF.YV(jF.map((FF => FF.path)), jF.map((FF => FF.source)), ...Hj(pF), pF.aliases.map((FF => FF.name)), pF.aliases.map((FF => FF.texture)), pF.aliases.map((FF => FF.kind)));
            let oF = !1;
            try {
              const FF = HF.validationModuleCodes,
                jF = Array.from(HF.validationModuleKeys, ((jF, pF) => ({
                  key: (0, NF.k)(jF),
                  code: FF[pF]
                }))),
                pF = {
                  errors: jj(HF.lvF),
                  offInStrict: jj(HF.svF),
                  variants: (0, NF.f)(HF),
                  validationModules: jF,
                  features: HF.features
                };
              return jF.forEach(((FF, jF) => {
                oj.set(FF, {
                  pack: HF,
                  index: jF
                })
              })), oF = jF.length > 0, pF
            } finally {
              oF || HF.free()
            }
          }(FF, jF, pF))),
          mapValidationMessage: (jF, pF) => {
            const HF = oj.get(jF);
            if (!HF) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Fj(JSON.parse(tj(FF, (() => HF.pack.mapValidationMessage(HF.index, pF.lineNum, pF.linePos, pF.message, pF.type)))))
          },
          mV: jF => tj(FF, (() => function(FF, jF) {
            const pF = new Int32Array(jF.length),
              HF = [];
            return jF.forEach(((FF, jF) => {
              pF[jF] = FF.variants ? FF.variants.length : -1;
              for (const pF of FF.variants ?? []) HF.push((0, NF.g)(pF))
            })), jj(FF.mV(jF.map((FF => FF.file)), Uint32Array.from(jF, (FF => pj(FF.line, "Diagnostic line"))), jF.map((FF => FF.message)), pF, Uint8Array.from(HF)))
          }(FF, jF))),
          XV: jF => tj(FF, (() => FF.XV(...Hj(jF)))),
          get SHADER_PACK_HEADER_VERSION() {
            return pF ??= tj(FF, (() => FF.gvF())), pF
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return HF ??= tj(FF, (() => {
              const jF = FF.zvF();
              return FF.KvF().map(((FF, pF) => ({
                path: FF,
                source: jF[pF]
              })))
            })), HF
          },
          ivF: jF => tj(FF, (() => FF.ivF(jF))),
          resolveHeader: jF => tj(FF, (() => FF.qvF((0, NF.g)(jF)))),
          CvF: () => tj(FF, (() => FF.CvF()))
        }, vj.set(FF, jF)
      }
      return jF
    }
    var zj = pF(4769),
      Cj = pF(317),
      qj = pF(4129);
    const gj = "bloxdShaderPackWasmFailureReported";
    let ij = null;

    function lj() {
      return ij ??= async function() {
        if ("undefined" === typeof WebAssembly) return sj("unsupported", "This browser has no WebAssembly"), null;
        const FF = (0, qj.loadShaderPackTextures)().then((() => !0), (FF => (console.error("Could not load the shader pack textures, so shader packs can't run", FF), !1)));
        try {
          await (0, Cj.n)();
          const jF = await async function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF;
            return Kj(await FF())
          }();
          return await FF ? jF : null
        } catch (jF) {
          const FF = jF instanceof Error ? jF.message : String(jF);
          return sj(zj.b[jF instanceof uF ? jF.stage : "instantiate"], FF), null
        }
      }(), ij
    }

    function sj(FF, jF) {
      (0, zj.i)(gj, `Shader pack wasm ${FF}, so shader packs can't run: ${jF}`, jF, `shader_pack_${FF}`)
    }
  },
  7972: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_shader_pack_bg.23988099d8c435502d06.wasm"
  },
  7963: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(2533);
    const oF = {
      bloxd_wasm: () => "4ef99a1ea7c443af7eb69887bc22fa1c23920e4fa0f1d714f8b328de0db1b19f",
      bloxd_wasm_client: () => "e0bc2802fed16e5adba07f845c1addd2cb04d3200872330953c5d61d476b1495",
      bloxd_wasm_workers: () => "60b6b2e21352988af43eb645316c514bf518a1029a27f3d24e5c868b23459acc",
      bloxd_wasm_models: () => "ad5776236beb718ac3b9b09ec4fc233bb99d1ae15dc5ff42f4a8f651bec4664e",
      bloxd_wasm_webgpu: () => "0b3797c7a18b48539cd7be2dfff6eae2ec670117bcd2d874a650b17f05a2aa21",
      bloxd_wasm_webgl: () => "80ea3729d43beec0091990fec794209ea26b16ce06a1ef9774641e8a42d096d1",
      bloxd_wasm_webgl1: () => "e51efee239cd3c12d07f2eadc0dc84cb65ceb46a8121cf4f56cc2482dc0d1424",
      bloxd_wasm_replay: () => "892d9f2661aecd10794b0acfc35d8379324aa150db020c743de5c60762998c00",
      bloxd_wasm_recorder: () => "1de89bee09e062a370a08e1ba9153d66282dffccc2094b62f31c5ebec4cd051b",
      bloxd_wasm_anim: () => "37e13531a4d11468dc8c8fe9fa8dc65a211907244ad6898f705e33bbee1c7499",
      bloxd_wasm_textures: () => "d8591e5ab599e7343ec3b4cde5eb403ebb5ae64ffd9444a5543a9ec2fa12cb15",
      bloxd_wasm_shader_pack: () => "15780da8382838323f048e2150c1e8bfcfa1e0724c01ac6232a54d6c16de7c1f"
    };
    var vF = pF(5933);

    function WF(FF) {
      const jF = Object.prototype.hasOwnProperty.call(oF, FF) ? oF[FF]() : void 0;
      if (void 0 !== jF) return {
        sha256: jF,
        onMismatch: vF.y
      };
      throw new HF.f(`${FF} has no release digest, so this build refuses it`)
    }
  },
  7979: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => mF,
      f: () => IF,
      g: () => YF,
      k: () => OF
    });
    var HF = pF(7985);
    const oF = 8,
      vF = 3,
      WF = 1,
      tF = 2,
      KF = 4,
      zF = 8,
      CF = 16,
      qF = 32,
      gF = 64,
      iF = 128,
      lF = 256,
      sF = 512,
      ZF = 1024,
      yF = 2048,
      JF = 16384,
      RF = 32768,
      DF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", HF.j, HF.g];

    function hF(FF) {
      if (!FF) return 0;
      const jF = DF.indexOf(FF);
      if (jF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return jF
    }

    function bF(FF) {
      if (0 === FF) return null;
      const jF = DF[FF];
      if (void 0 === jF) throw new Error(`${FF} is not a shader pack hook function id`);
      return jF
    }

    function OF(FF) {
      const jF = HF.d.length;
      return {
        strict: FF >= jF,
        program: HF.d[FF % jF]
      }
    }

    function YF(FF) {
      return Number(FF.strict) * HF.d.length + HF.d.indexOf(FF.program)
    }

    function XF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function QF(FF) {
      if (null === FF) return 0;
      if (FF === HF.j) return lF;
      if (FF === HF.g) return sF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function mF(FF) {
      const jF = {
        variantFlags: new Uint16Array(oF),
        hooks: new Uint8Array(oF * vF),
        moduleCodes: Array(oF).fill(""),
        reads: Array(2 * oF).fill("")
      };
      for (const pF of FF) {
        const FF = YF(pF.key),
          HF = (FF, jF) => null === pF.hooks.surface || pF.reads.fragment.includes(FF) ? 0 : jF;
        jF.variantFlags[FF] = (pF.sceneDepth ? WF : 0) | (pF.movesVertices ? tF : 0) | (pF.sunShadow ? KF : 0) | (pF.airShadow ? zF : 0) | (pF.discards ? CF : 0) | HF("localPosition", qF) | HF("enchantSpeed", gF) | HF("enchantTier", iF) | QF(pF.sky) | (pF.noise ? ZF : 0) | (pF.stars ? yF : 0) | (pF.texel ? JF : 0) | (pF.skyCells ? RF : 0), jF.hooks[FF * vF] = hF(pF.hooks.vertex), jF.hooks[FF * vF + 1] = hF(pF.hooks.surface), jF.hooks[FF * vF + 2] = hF(pF.hooks.light), jF.moduleCodes[FF] = pF.moduleCode, jF.reads[2 * FF] = pF.reads.vertex.join(" "), jF.reads[2 * FF + 1] = pF.reads.fragment.join(" ")
      }
      return jF
    }

    function IF(FF) {
      const {
        hooks: jF,
        moduleCodes: pF,
        reads: oF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, qF) => {
        const gF = qF * vF;
        return {
          key: OF(qF),
          hooks: {
            vertex: bF(jF[gF]),
            surface: bF(jF[gF + 1]),
            light: bF(jF[gF + 2])
          },
          moduleCode: pF[qF],
          sceneDepth: 0 !== (FF & WF),
          sunShadow: 0 !== (FF & KF),
          airShadow: 0 !== (FF & zF),
          movesVertices: 0 !== (FF & tF),
          discards: 0 !== (FF & CF),
          sky: 0 !== (FF & lF) ? HF.j : 0 !== (FF & sF) ? HF.g : null,
          noise: 0 !== (FF & ZF),
          stars: 0 !== (FF & yF),
          texel: 0 !== (FF & JF),
          skyCells: 0 !== (FF & RF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(pF[qF]),
          reads: {
            vertex: XF(oF[2 * qF]),
            fragment: XF(oF[2 * qF + 1])
          }
        }
      }))
    }
  },
  7985: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      e: () => vF,
      g: () => WF,
      j: () => oF,
      l: () => zF,
      m: () => CF,
      n: () => tF,
      q: () => KF
    });
    const HF = ["terrain", "liquid", "model", "sky"],
      oF = "bloxdSkyLight",
      vF = "bloxdSky",
      WF = "bloxdDefaultSkyLight";

    function tF() {
      const FF = [];
      for (const jF of [!1, !0])
        for (const pF of HF) FF.push({
          strict: jF,
          program: pF
        });
      return FF
    }

    function KF(FF) {
      return `${FF.strict?"strict":"allow"}.${FF.program}`
    }

    function zF(FF) {
      return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
    }

    function CF(FF, jF) {
      return "off" !== jF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === jF) && !zF(FF))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);