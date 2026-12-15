export const id = 182;
export const ids = [182];
export const modules = {
  9478: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      loadPageShaderPackCompiler: () => yJ
    });
    var kD = {};
    FD.r(kD), FD.d(kD, {
      i9: () => sD,
      rY: () => UD,
      default: () => PD,
      N7: () => xD,
      R7: () => dD,
      initSync: () => vD,
      HD: () => uD,
      fY: () => pD,
      Z2: () => zD,
      I5: () => jD,
      pT: () => tD,
      Y5: () => eD,
      VY: () => yD,
      K8: () => hD
    });
    class sD {
      static __wrap(DD) {
        const JD = Object.create(sD.prototype);
        return JD.__wbg_ptr = DD, GD.register(JD, JD.__wbg_ptr, JD), JD
      }
      __destroy_into_raw() {
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, GD.unregister(this), DD
      }
      free() {
        const DD = this.__destroy_into_raw();
        HD.k8mK(DD, 0)
      }
      get W8() {
        let DD, JD;
        try {
          const FD = HD.SRJc(this.__wbg_ptr);
          return DD = FD[0], JD = FD[1], qD(FD[0], FD[1])
        } finally {
          HD.aobZ(DD, JD, 1)
        }
      }
      get features() {
        const DD = HD.SYEU(this.__wbg_ptr);
        var JD = LD(DD[0], DD[1]);
        return HD.aobZ(DD[0], 4 * DD[1], 4), JD
      }
      get hooks() {
        const DD = HD.sIym(this.__wbg_ptr);
        var JD = SD(DD[0], DD[1]).slice();
        return HD.aobZ(DD[0], 1 * DD[1], 1), JD
      }
      mapValidationMessage(DD, JD, FD, kD, sD) {
        let UD, xD;
        try {
          const pD = HD.h30a(this.__wbg_ptr, DD, JD, FD, BD(kD), BD(sD));
          var dD = pD[0],
            uD = pD[1];
          if (pD[3]) throw dD = 0, uD = 0, KD(pD[2]);
          return UD = dD, xD = uD, qD(dD, uD)
        } finally {
          HD.aobZ(UD, xD, 1)
        }
      }
      get moduleCodes() {
        const DD = HD.dn3b(this.__wbg_ptr);
        var JD = LD(DD[0], DD[1]);
        return HD.aobZ(DD[0], 4 * DD[1], 4), JD
      }
      get f4() {
        let DD, JD;
        try {
          const FD = HD.Vr9n(this.__wbg_ptr);
          return DD = FD[0], JD = FD[1], qD(FD[0], FD[1])
        } finally {
          HD.aobZ(DD, JD, 1)
        }
      }
      get reads() {
        const DD = HD.coeU(this.__wbg_ptr);
        var JD = LD(DD[0], DD[1]);
        return HD.aobZ(DD[0], 4 * DD[1], 4), JD
      }
      get validationModuleCodes() {
        const DD = HD.WSPH(this.__wbg_ptr);
        var JD = LD(DD[0], DD[1]);
        return HD.aobZ(DD[0], 4 * DD[1], 4), JD
      }
      get validationModuleKeys() {
        const DD = HD.MmIS(this.__wbg_ptr);
        var JD = SD(DD[0], DD[1]).slice();
        return HD.aobZ(DD[0], 1 * DD[1], 1), JD
      }
      get variantFlags() {
        const DD = HD.fNit(this.__wbg_ptr);
        var JD, FD, kD = (JD = DD[0], FD = DD[1], JD >>>= 0, (null !== ID && 0 !== ID.byteLength || (ID = new Uint16Array(HD.memory.buffer)), ID).subarray(JD / 2, JD / 2 + FD)).slice();
        return HD.aobZ(DD[0], 2 * DD[1], 2), kD
      }
      get q4() {
        let DD, JD;
        try {
          const FD = HD.Xn1Y(this.__wbg_ptr);
          return DD = FD[0], JD = FD[1], qD(FD[0], FD[1])
        } finally {
          HD.aobZ(DD, JD, 1)
        }
      }
    }

    function UD(DD, JD, FD, kD, UD, xD, dD) {
      const uD = mD(DD, HD.sdRi),
        pD = oD,
        zD = mD(JD, HD.sdRi),
        jD = oD,
        tD = mD(FD, HD.sdRi),
        eD = oD,
        yD = iD(kD, HD.sdRi),
        hD = oD,
        rD = mD(UD, HD.sdRi),
        GD = oD,
        BD = mD(xD, HD.sdRi),
        LD = oD,
        SD = mD(dD, HD.sdRi),
        fD = oD,
        nD = HD.JuyF(uD, pD, zD, jD, tD, eD, yD, hD, rD, GD, BD, LD, SD, fD);
      if (nD[2]) throw KD(nD[1]);
      return sD.__wrap(nD[0])
    }

    function xD() {
      const DD = HD.GRkz();
      var JD = LD(DD[0], DD[1]);
      return HD.aobZ(DD[0], 4 * DD[1], 4), JD
    }

    function dD() {
      const DD = HD.OsLw();
      var JD = LD(DD[0], DD[1]);
      return HD.aobZ(DD[0], 4 * DD[1], 4), JD
    }

    function uD() {
      HD.hHhh()
    }

    function pD(DD, JD, FD, kD, sD) {
      let UD, xD;
      try {
        const pD = mD(DD, HD.sdRi),
          zD = oD,
          jD = iD(JD, HD.sdRi),
          tD = oD,
          eD = mD(FD, HD.sdRi),
          yD = oD,
          hD = iD(kD, HD.sdRi),
          rD = oD,
          GD = function(DD, JD) {
            const FD = JD(1 * DD.length, 1) >>> 0;
            return ZD().set(DD, FD / 1), oD = DD.length, FD
          }(sD, HD.sdRi),
          BD = oD,
          LD = HD.r3vq(pD, zD, jD, tD, eD, yD, hD, rD, GD, BD);
        var dD = LD[0],
          uD = LD[1];
        if (LD[3]) throw dD = 0, uD = 0, KD(LD[2]);
        return UD = dD, xD = uD, qD(dD, uD)
      } finally {
        HD.aobZ(UD, xD, 1)
      }
    }

    function zD() {
      let DD, JD;
      try {
        const FD = HD.WgI3();
        return DD = FD[0], JD = FD[1], qD(FD[0], FD[1])
      } finally {
        HD.aobZ(DD, JD, 1)
      }
    }

    function jD(DD) {
      let JD, FD;
      try {
        const UD = HD.Pb6A(DD);
        var kD = UD[0],
          sD = UD[1];
        if (UD[3]) throw kD = 0, sD = 0, KD(UD[2]);
        return JD = kD, FD = sD, qD(kD, sD)
      } finally {
        HD.aobZ(JD, FD, 1)
      }
    }

    function tD() {
      return HD.TlRR() >>> 0
    }

    function eD() {
      let DD, JD;
      try {
        const FD = HD.In8u();
        return DD = FD[0], JD = FD[1], qD(FD[0], FD[1])
      } finally {
        HD.aobZ(DD, JD, 1)
      }
    }

    function yD(DD, JD) {
      let FD, kD;
      try {
        const xD = mD(DD, HD.sdRi),
          dD = oD,
          uD = iD(JD, HD.sdRi),
          pD = oD,
          zD = HD.vk1D(xD, dD, uD, pD);
        var sD = zD[0],
          UD = zD[1];
        if (zD[3]) throw sD = 0, UD = 0, KD(zD[2]);
        return FD = sD, kD = UD, qD(sD, UD)
      } finally {
        HD.aobZ(FD, kD, 1)
      }
    }

    function hD(DD) {
      let JD, FD;
      try {
        const UD = HD.JUTq(BD(DD));
        var kD = UD[0],
          sD = UD[1];
        if (UD[3]) throw kD = 0, sD = 0, KD(UD[2]);
        return JD = kD, FD = sD, qD(kD, sD)
      } finally {
        HD.aobZ(JD, FD, 1)
      }
    }

    function rD() {
      return {
        __proto__: null,
        ii6r: {
          __proto__: null,
          QHH2: function(DD, JD) {
            return BD(Error(qD(DD, JD)))
          },
          Jzxs: function(DD) {
            return null === VD(DD)
          },
          fJ8N: function(DD) {
            return "string" === typeof VD(DD)
          },
          PqDm: function(DD, JD) {
            const FD = VD(JD),
              kD = "string" === typeof FD ? FD : void 0;
            var sD, UD = void 0 === (sD = kD) || null === sD ? 0 : function(DD, JD, FD) {
                if (void 0 === FD) {
                  const FD = ND.encode(DD),
                    kD = JD(FD.length, 1) >>> 0;
                  return ZD().subarray(kD, kD + FD.length).set(FD), oD = FD.length, kD
                }
                let kD = DD.length,
                  sD = JD(kD, 1) >>> 0;
                const UD = ZD();
                let xD = 0;
                for (; xD < kD; xD++) {
                  const JD = DD.charCodeAt(xD);
                  if (JD > 127) break;
                  UD[sD + xD] = JD
                }
                if (xD !== kD) {
                  0 !== xD && (DD = DD.slice(xD)), sD = FD(sD, kD, kD = xD + 3 * DD.length, 1) >>> 0;
                  const JD = ZD().subarray(sD + xD, sD + kD);
                  xD += ND.encodeInto(DD, JD).written, sD = FD(sD, kD, xD, 1) >>> 0
                }
                return oD = xD, sD
              }(kD, HD.sdRi, HD.zUXo),
              xD = oD;
            nD().setInt32(DD + 4, xD, !0), nD().setInt32(DD + 0, UD, !0)
          },
          snTG: function(DD, JD) {
            throw new Error(qD(DD, JD))
          },
          Z3U3: function(DD, JD) {
            return VD(DD).charCodeAt(JD >>> 0)
          },
          nZIP: function(DD, JD) {
            console.error(qD(DD, JD))
          },
          jbBm: function(DD) {
            return VD(DD).length
          },
          gxgr: function(DD, JD) {
            return BD(qD(DD, JD))
          },
          hwQ9: function(DD) {
            KD(DD)
          }
        }
      }
    }
    Symbol.dispose && (sD.prototype[Symbol.dispose] = sD.prototype.free);
    const GD = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((DD => HD.k8mK(DD, 1)));

    function BD(DD) {
      TD === bD.length && bD.push(bD.length + 1);
      const JD = TD;
      return TD = bD[JD], bD[JD] = DD, JD
    }

    function LD(DD, JD) {
      DD >>>= 0;
      const FD = nD(),
        kD = [];
      for (let sD = DD; sD < DD + 4 * JD; sD += 4) kD.push(KD(FD.getUint32(sD, !0)));
      return kD
    }

    function SD(DD, JD) {
      return DD >>>= 0, ZD().subarray(DD / 1, DD / 1 + JD)
    }
    let fD = null;

    function nD() {
      return null !== fD && fD.buffer === HD.memory.buffer || (fD = new DataView(HD.memory.buffer)), fD
    }

    function qD(DD, JD) {
      return function(DD, JD) {
        MD += JD, MD >= YD && (ED = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ED.decode(), MD = JD);
        return ED.decode(ZD().subarray(DD, DD + JD))
      }(DD >>> 0, JD)
    }
    let ID = null;
    let cD = null;
    let CD = null;

    function ZD() {
      return null !== CD && 0 !== CD.byteLength || (CD = new Uint8Array(HD.memory.buffer)), CD
    }

    function VD(DD) {
      return bD[DD]
    }
    let bD = new Array(1024).fill(void 0);
    bD.push(void 0, null, !0, !1);
    let TD = bD.length;

    function iD(DD, JD) {
      const FD = JD(4 * DD.length, 4) >>> 0;
      return (null !== cD && 0 !== cD.byteLength || (cD = new Uint32Array(HD.memory.buffer)), cD).set(DD, FD / 4), oD = DD.length, FD
    }

    function mD(DD, JD) {
      const FD = JD(4 * DD.length, 4) >>> 0,
        kD = nD();
      for (let sD = 0; sD < DD.length; sD++) kD.setUint32(FD + 4 * sD, BD(DD[sD]), !0);
      return oD = DD.length, FD
    }

    function KD(DD) {
      const JD = VD(DD);
      return function(DD) {
        DD < 1028 || (bD[DD] = TD, TD = DD)
      }(DD), JD
    }
    let ED = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ED.decode();
    const YD = 2146435072;
    let MD = 0;
    const ND = new TextEncoder;
    "encodeInto" in ND || (ND.encodeInto = function(DD, JD) {
      const FD = ND.encode(DD);
      return JD.set(FD), {
        read: DD.length,
        written: FD.length
      }
    });
    let aD, RD, HD, oD = 0;

    function gD(DD, JD) {
      return RD = DD, HD = DD.exports, aD = JD, fD = null, ID = null, cD = null, CD = null, HD.tusa(), HD
    }

    function vD(DD) {
      if (void 0 !== HD) return HD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JD = rD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return gD(new WebAssembly.Instance(DD, JD), DD)
    }
    async function PD(DD) {
      if (void 0 !== HD) return HD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JD = rD();
      ("string" === typeof DD || "function" === typeof Request && DD instanceof Request || "function" === typeof URL && DD instanceof URL) && (DD = fetch(DD));
      const {
        instance: FD,
        module: kD
      } = await async function(DD, JD) {
        if ("function" === typeof Response && DD instanceof Response) {
          if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(DD, JD)
          } catch (FD) {
            if (! function(DD) {
                switch (DD) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(DD.type) || "application/wasm" === DD.headers.get("Content-Type")) throw FD;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FD)
          }
          const kD = await DD.arrayBuffer();
          return await WebAssembly.instantiate(kD, JD)
        } {
          const FD = await WebAssembly.instantiate(DD, JD);
          return FD instanceof WebAssembly.Instance ? {
            instance: FD,
            module: DD
          } : FD
        }
      }(await DD, JD);
      return gD(FD, kD)
    }
    var lD = FD(3297),
      OD = FD(9484);
    class QD extends Error {
      stage;
      constructor(DD, JD) {
        super((0, lD.t)(DD, JD), {
          cause: JD
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = DD
      }
    }
    let XD = null,
      wD = null;

    function WD() {
      return XD ? Promise.resolve(XD) : (wD || (wD = async function() {
        let DD;
        try {
          DD = await (0, lD.v)(new FD.U(FD(9487)), (0, OD.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (JD) {
          throw new QD((0, lD.C)(JD), JD)
        }
        try {
          await PD({
            module_or_path: DD
          })
        } catch (JD) {
          throw new QD("instantiate", JD)
        }
        return XD = kD, XD
      }(), wD.then(void 0, (() => {
        wD = null
      }))), wD)
    }
    var AD = FD(9494);

    function DJ(DD) {
      let [JD, FD, kD, sD] = DD;
      const UD = {
        file: JD,
        line: FD,
        message: kD
      };
      return sD && (UD.variants = sD.map(AD.j)), UD
    }

    function JJ(DD) {
      return JSON.parse(DD).map(DJ)
    }

    function FJ(DD, JD) {
      if (!Number.isInteger(DD) || DD < 0 || DD > 4294967295) throw new Error(`${JD} ${DD} is not a whole number from 0 to 4294967295`);
      return DD
    }

    function kJ(DD) {
      return [DD.named.map((DD => DD.name)), Uint32Array.from(DD.named, (DD => FJ(DD.id, "Texture ID")))]
    }
    const sJ = new WeakMap;
    const UJ = new WeakMap,
      xJ = new WeakSet;

    function dJ(DD, JD) {
      if (xJ.has(DD)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return JD()
      } catch (FD) {
        throw FD instanceof WebAssembly.RuntimeError && xJ.add(DD), FD
      }
    }

    function uJ(DD) {
      let JD = UJ.get(DD);
      if (!JD) {
        let FD, kD;
        JD = {
          rY: (JD, FD) => dJ(DD, (() => function(DD, JD, FD) {
            const kD = DD.rY(JD.map((DD => DD.path)), JD.map((DD => DD.source)), ...kJ(FD), FD.aliases.map((DD => DD.name)), FD.aliases.map((DD => DD.texture)), FD.aliases.map((DD => DD.kind)));
            let sD = !1;
            try {
              const DD = kD.validationModuleCodes,
                JD = Array.from(kD.validationModuleKeys, ((JD, FD) => ({
                  key: (0, AD.j)(JD),
                  code: DD[FD]
                }))),
                FD = {
                  errors: JJ(kD.W8),
                  offInStrict: JJ(kD.f4),
                  warnings: JJ(kD.q4),
                  variants: (0, AD.d)(kD),
                  validationModules: JD,
                  features: kD.features
                };
              return JD.forEach(((DD, JD) => {
                sJ.set(DD, {
                  pack: kD,
                  index: JD
                })
              })), sD = JD.length > 0, FD
            } finally {
              sD || kD.free()
            }
          }(DD, JD, FD))),
          mapValidationMessage: (JD, FD) => {
            const kD = sJ.get(JD);
            if (!kD) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return DJ(JSON.parse(dJ(DD, (() => kD.pack.mapValidationMessage(kD.index, FD.lineNum, FD.linePos, FD.message, FD.type)))))
          },
          fY: JD => dJ(DD, (() => function(DD, JD) {
            const FD = new Int32Array(JD.length),
              kD = [];
            return JD.forEach(((DD, JD) => {
              FD[JD] = DD.variants ? DD.variants.length : -1;
              for (const FD of DD.variants ?? []) kD.push((0, AD.f)(FD))
            })), JJ(DD.fY(JD.map((DD => DD.file)), Uint32Array.from(JD, (DD => FJ(DD.line, "Diagnostic line"))), JD.map((DD => DD.message)), FD, Uint8Array.from(kD)))
          }(DD, JD))),
          VY: JD => dJ(DD, (() => DD.VY(...kJ(JD)))),
          get SHADER_PACK_HEADER_VERSION() {
            return FD ??= dJ(DD, (() => DD.Y5())), FD
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return kD ??= dJ(DD, (() => {
              const JD = DD.R7();
              return DD.N7().map(((DD, FD) => ({
                path: DD,
                source: JD[FD]
              })))
            })), kD
          },
          K8: JD => dJ(DD, (() => DD.K8(JD))),
          resolveHeader: JD => dJ(DD, (() => DD.I5((0, AD.f)(JD)))),
          Z2: () => dJ(DD, (() => DD.Z2()))
        }, UJ.set(DD, JD)
      }
      return JD
    }
    var pJ = FD(5982),
      zJ = FD(977),
      jJ = FD(5606);
    const tJ = "bloxdShaderPackWasmFailureReported";
    let eJ = null;

    function yJ() {
      return eJ ??= async function() {
        if ("undefined" === typeof WebAssembly) return hJ("unsupported", "This browser has no WebAssembly"), null;
        const DD = (0, jJ.c)().then((() => !0), (DD => (console.error("Could not load the shader pack textures, so shader packs can't run", DD), !1)));
        try {
          await (0, zJ.l)();
          const JD = await async function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WD;
            return uJ(await DD())
          }();
          return await DD ? JD : null
        } catch (JD) {
          const DD = JD instanceof Error ? JD.message : String(JD);
          return hJ(pJ.e[JD instanceof QD ? JD.stage : "instantiate"], DD), null
        }
      }(), eJ
    }

    function hJ(DD, JD) {
      (0, pJ.j)(tJ, `Shader pack wasm ${DD}, so shader packs can't run: ${JD}`, JD, `shader_pack_${DD}`)
    }
  },
  9487: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_shader_pack_bg.a633310cc4fb92153d23.wasm"
  },
  9484: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(3297);
    const sD = {
      bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
      bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
      bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
      bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
      bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
      bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
      bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
      bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
      bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
      bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
      bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
      bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
    };
    var UD = FD(7353);

    function xD(DD, JD) {
      const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
      if (void 0 !== FD) return {
        sha256: FD,
        onMismatch: () => {
          (0, UD.n)(DD, JD)
        },
        onReloaded: () => {
          (0, UD.n)(DD, "reload")
        }
      };
      throw new kD.f(`${DD} has no release digest, so this build refuses it`)
    }
  },
  9494: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ZD,
      d: () => VD,
      f: () => ID,
      j: () => qD
    });
    var kD = FD(5573);
    const sD = 8,
      UD = 3,
      xD = 1,
      dD = 2,
      uD = 4,
      pD = 8,
      zD = 16,
      jD = 32,
      tD = 64,
      eD = 128,
      yD = 256,
      hD = 512,
      rD = 1024,
      GD = 2048,
      BD = 16384,
      LD = 32768,
      SD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kD.n, kD.j];

    function fD(DD) {
      if (!DD) return 0;
      const JD = SD.indexOf(DD);
      if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
      return JD
    }

    function nD(DD) {
      if (0 === DD) return null;
      const JD = SD[DD];
      if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
      return JD
    }

    function qD(DD) {
      const JD = kD.d.length;
      return {
        strict: DD >= JD,
        program: kD.d[DD % JD]
      }
    }

    function ID(DD) {
      return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
    }

    function cD(DD) {
      return "" === DD ? [] : DD.split(" ")
    }

    function CD(DD) {
      if (null === DD) return 0;
      if (DD === kD.n) return yD;
      if (DD === kD.j) return hD;
      throw new Error(`"${DD}" is not what bloxdSky calls`)
    }

    function ZD(DD) {
      const JD = {
        variantFlags: new Uint16Array(sD),
        hooks: new Uint8Array(sD * UD),
        moduleCodes: Array(sD).fill(""),
        reads: Array(2 * sD).fill("")
      };
      for (const FD of DD) {
        const DD = ID(FD.key),
          kD = (DD, JD) => null === FD.hooks.surface || FD.reads.fragment.includes(DD) ? 0 : JD;
        JD.variantFlags[DD] = (FD.sceneDepth ? xD : 0) | (FD.movesVertices ? dD : 0) | (FD.sunShadow ? uD : 0) | (FD.airShadow ? pD : 0) | (FD.discards ? zD : 0) | kD("localPosition", jD) | kD("enchantSpeed", tD) | kD("enchantTier", eD) | CD(FD.sky) | (FD.noise ? rD : 0) | (FD.stars ? GD : 0) | (FD.texel ? BD : 0) | (FD.skyCells ? LD : 0), JD.hooks[DD * UD] = fD(FD.hooks.vertex), JD.hooks[DD * UD + 1] = fD(FD.hooks.surface), JD.hooks[DD * UD + 2] = fD(FD.hooks.light), JD.moduleCodes[DD] = FD.moduleCode, JD.reads[2 * DD] = FD.reads.vertex.join(" "), JD.reads[2 * DD + 1] = FD.reads.fragment.join(" ")
      }
      if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
        const FD = Array(sD).fill("");
        for (const JD of DD) FD[ID(JD.key)] = JD.retryModuleCode ?? "";
        JD.moduleCodes.push(...FD)
      }
      return JD
    }

    function VD(DD) {
      const {
        hooks: JD,
        moduleCodes: FD,
        reads: jD
      } = DD;
      return Array.from(DD.variantFlags, ((DD, tD) => {
        const eD = tD * UD,
          SD = FD[sD + tD];
        return {
          key: qD(tD),
          hooks: {
            vertex: nD(JD[eD]),
            surface: nD(JD[eD + 1]),
            light: nD(JD[eD + 2])
          },
          moduleCode: FD[tD],
          sceneDepth: 0 !== (DD & xD),
          sunShadow: 0 !== (DD & uD),
          airShadow: 0 !== (DD & pD),
          movesVertices: 0 !== (DD & dD),
          discards: 0 !== (DD & zD),
          sky: 0 !== (DD & yD) ? kD.n : 0 !== (DD & hD) ? kD.j : null,
          noise: 0 !== (DD & rD),
          stars: 0 !== (DD & GD),
          texel: 0 !== (DD & BD),
          skyCells: 0 !== (DD & LD),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FD[tD]),
          reads: {
            vertex: cD(jD[2 * tD]),
            fragment: cD(jD[2 * tD + 1])
          },
          ...SD ? {
            retryModuleCode: SD
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);