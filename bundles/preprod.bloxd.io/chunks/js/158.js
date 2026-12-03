export const id = 158;
export const ids = [158];
export const modules = {
  8387: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      loadPageShaderPackCompiler: () => JR
    });
    var WI = {};
    sI.r(WI), sI.d(WI, {
      yTI: () => QI,
      bY: () => TI,
      default: () => GI,
      hTI: () => eI,
      IeI: () => gI,
      initSync: () => UI,
      wg: () => MI,
      ReI: () => OI,
      seI: () => lI,
      WeI: () => AI,
      sL: () => cI,
      QeI: () => zI,
      pY: () => JI,
      TeI: () => qI
    });
    class QI {
      static __wrap(II) {
        const RI = Object.create(QI.prototype);
        return RI.__wbg_ptr = II, wI.register(RI, RI.__wbg_ptr, RI), RI
      }
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, wI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        tI.QIew(II, 0)
      }
      get eeI() {
        let II, RI;
        try {
          const sI = tI.viiF(this.__wbg_ptr);
          return II = sI[0], RI = sI[1], HI(sI[0], sI[1])
        } finally {
          tI.OZo6(II, RI, 1)
        }
      }
      get features() {
        const II = tI.eINC(this.__wbg_ptr);
        var RI = kI(II[0], II[1]);
        return tI.OZo6(II[0], 4 * II[1], 4), RI
      }
      get hooks() {
        const II = tI.VM3O(this.__wbg_ptr);
        var RI = bI(II[0], II[1]).slice();
        return tI.OZo6(II[0], 1 * II[1], 1), RI
      }
      mapValidationMessage(II, RI, sI, WI, QI) {
        let TI, eI;
        try {
          const OI = tI.gm3F(this.__wbg_ptr, II, RI, sI, EI(WI), EI(QI));
          var gI = OI[0],
            MI = OI[1];
          if (OI[3]) throw gI = 0, MI = 0, CI(OI[2]);
          return TI = gI, eI = MI, HI(gI, MI)
        } finally {
          tI.OZo6(TI, eI, 1)
        }
      }
      get moduleCodes() {
        const II = tI.MZiS(this.__wbg_ptr);
        var RI = kI(II[0], II[1]);
        return tI.OZo6(II[0], 4 * II[1], 4), RI
      }
      get geI() {
        let II, RI;
        try {
          const sI = tI.uIEi(this.__wbg_ptr);
          return II = sI[0], RI = sI[1], HI(sI[0], sI[1])
        } finally {
          tI.OZo6(II, RI, 1)
        }
      }
      get reads() {
        const II = tI.sV4q(this.__wbg_ptr);
        var RI = kI(II[0], II[1]);
        return tI.OZo6(II[0], 4 * II[1], 4), RI
      }
      get validationModuleCodes() {
        const II = tI.UCp7(this.__wbg_ptr);
        var RI = kI(II[0], II[1]);
        return tI.OZo6(II[0], 4 * II[1], 4), RI
      }
      get validationModuleKeys() {
        const II = tI.CrQ6(this.__wbg_ptr);
        var RI = bI(II[0], II[1]).slice();
        return tI.OZo6(II[0], 1 * II[1], 1), RI
      }
      get variantFlags() {
        const II = tI.soTh(this.__wbg_ptr);
        var RI, sI, WI = (RI = II[0], sI = II[1], RI >>>= 0, (null !== pI && 0 !== pI.byteLength || (pI = new Uint16Array(tI.memory.buffer)), pI).subarray(RI / 2, RI / 2 + sI)).slice();
        return tI.OZo6(II[0], 2 * II[1], 2), WI
      }
    }

    function TI(II, RI, sI, WI, TI, eI, gI) {
      const MI = LI(II, tI.da4p),
        OI = fI,
        lI = LI(RI, tI.da4p),
        AI = fI,
        cI = LI(sI, tI.da4p),
        zI = fI,
        JI = ZI(WI, tI.da4p),
        qI = fI,
        XI = LI(TI, tI.da4p),
        wI = fI,
        EI = LI(eI, tI.da4p),
        kI = fI,
        bI = LI(gI, tI.da4p),
        xI = fI,
        SI = tI.lltf(MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI);
      if (SI[2]) throw CI(SI[1]);
      return QI.__wrap(SI[0])
    }

    function eI() {
      const II = tI.cE21();
      var RI = kI(II[0], II[1]);
      return tI.OZo6(II[0], 4 * II[1], 4), RI
    }

    function gI() {
      const II = tI.UKCS();
      var RI = kI(II[0], II[1]);
      return tI.OZo6(II[0], 4 * II[1], 4), RI
    }

    function MI() {
      tI.rVWZ()
    }

    function OI(II, RI, sI, WI, QI) {
      let TI, eI;
      try {
        const OI = LI(II, tI.da4p),
          lI = fI,
          AI = ZI(RI, tI.da4p),
          cI = fI,
          zI = LI(sI, tI.da4p),
          JI = fI,
          qI = ZI(WI, tI.da4p),
          XI = fI,
          wI = function(II, RI) {
            const sI = RI(1 * II.length, 1) >>> 0;
            return rI().set(II, sI / 1), fI = II.length, sI
          }(QI, tI.da4p),
          EI = fI,
          kI = tI.QfLl(OI, lI, AI, cI, zI, JI, qI, XI, wI, EI);
        var gI = kI[0],
          MI = kI[1];
        if (kI[3]) throw gI = 0, MI = 0, CI(kI[2]);
        return TI = gI, eI = MI, HI(gI, MI)
      } finally {
        tI.OZo6(TI, eI, 1)
      }
    }

    function lI() {
      let II, RI;
      try {
        const sI = tI.tEfH();
        return II = sI[0], RI = sI[1], HI(sI[0], sI[1])
      } finally {
        tI.OZo6(II, RI, 1)
      }
    }

    function AI(II) {
      let RI, sI;
      try {
        const TI = tI.TIHI(II);
        var WI = TI[0],
          QI = TI[1];
        if (TI[3]) throw WI = 0, QI = 0, CI(TI[2]);
        return RI = WI, sI = QI, HI(WI, QI)
      } finally {
        tI.OZo6(RI, sI, 1)
      }
    }

    function cI() {
      return tI.peAD() >>> 0
    }

    function zI() {
      let II, RI;
      try {
        const sI = tI.WzS8();
        return II = sI[0], RI = sI[1], HI(sI[0], sI[1])
      } finally {
        tI.OZo6(II, RI, 1)
      }
    }

    function JI(II, RI) {
      let sI, WI;
      try {
        const eI = LI(II, tI.da4p),
          gI = fI,
          MI = ZI(RI, tI.da4p),
          OI = fI,
          lI = tI.lhLk(eI, gI, MI, OI);
        var QI = lI[0],
          TI = lI[1];
        if (lI[3]) throw QI = 0, TI = 0, CI(lI[2]);
        return sI = QI, WI = TI, HI(QI, TI)
      } finally {
        tI.OZo6(sI, WI, 1)
      }
    }

    function qI(II) {
      let RI, sI;
      try {
        const TI = tI.lqWo(EI(II));
        var WI = TI[0],
          QI = TI[1];
        if (TI[3]) throw WI = 0, QI = 0, CI(TI[2]);
        return RI = WI, sI = QI, HI(WI, QI)
      } finally {
        tI.OZo6(RI, sI, 1)
      }
    }

    function XI() {
      return {
        __proto__: null,
        qWfi: {
          __proto__: null,
          i8sk: function(II, RI) {
            return EI(Error(HI(II, RI)))
          },
          XLC8: function(II) {
            return null === dI(II)
          },
          eLi8: function(II) {
            return "string" === typeof dI(II)
          },
          gtsD: function(II, RI) {
            const sI = dI(RI),
              WI = "string" === typeof sI ? sI : void 0;
            var QI, TI = void 0 === (QI = WI) || null === QI ? 0 : function(II, RI, sI) {
                if (void 0 === sI) {
                  const sI = VI.encode(II),
                    WI = RI(sI.length, 1) >>> 0;
                  return rI().subarray(WI, WI + sI.length).set(sI), fI = sI.length, WI
                }
                let WI = II.length,
                  QI = RI(WI, 1) >>> 0;
                const TI = rI();
                let eI = 0;
                for (; eI < WI; eI++) {
                  const RI = II.charCodeAt(eI);
                  if (RI > 127) break;
                  TI[QI + eI] = RI
                }
                if (eI !== WI) {
                  0 !== eI && (II = II.slice(eI)), QI = sI(QI, WI, WI = eI + 3 * II.length, 1) >>> 0;
                  const RI = rI().subarray(QI + eI, QI + WI);
                  eI += VI.encodeInto(II, RI).written, QI = sI(QI, WI, eI, 1) >>> 0
                }
                return fI = eI, QI
              }(WI, tI.da4p, tI.SCKk),
              eI = fI;
            SI().setInt32(II + 4, eI, !0), SI().setInt32(II + 0, TI, !0)
          },
          GUgC: function(II, RI) {
            throw new Error(HI(II, RI))
          },
          bodW: function(II, RI) {
            return dI(II).charCodeAt(RI >>> 0)
          },
          hAtT: function(II, RI) {
            console.error(HI(II, RI))
          },
          dsN5: function(II) {
            return dI(II).length
          },
          TFxK: function(II, RI) {
            return EI(HI(II, RI))
          },
          adRU: function(II) {
            CI(II)
          }
        }
      }
    }
    Symbol.dispose && (QI.prototype[Symbol.dispose] = QI.prototype.free);
    const wI = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => tI.QIew(II, 1)));

    function EI(II) {
      nI === jI.length && jI.push(jI.length + 1);
      const RI = nI;
      return nI = jI[RI], jI[RI] = II, RI
    }

    function kI(II, RI) {
      II >>>= 0;
      const sI = SI(),
        WI = [];
      for (let QI = II; QI < II + 4 * RI; QI += 4) WI.push(CI(sI.getUint32(QI, !0)));
      return WI
    }

    function bI(II, RI) {
      return II >>>= 0, rI().subarray(II / 1, II / 1 + RI)
    }
    let xI = null;

    function SI() {
      return null !== xI && xI.buffer === tI.memory.buffer || (xI = new DataView(tI.memory.buffer)), xI
    }

    function HI(II, RI) {
      return function(II, RI) {
        mI += RI, mI >= iI && (FI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), FI.decode(), mI = RI);
        return FI.decode(rI().subarray(II, II + RI))
      }(II >>> 0, RI)
    }
    let pI = null;
    let vI = null;
    let KI = null;

    function rI() {
      return null !== KI && 0 !== KI.byteLength || (KI = new Uint8Array(tI.memory.buffer)), KI
    }

    function dI(II) {
      return jI[II]
    }
    let jI = new Array(1024).fill(void 0);
    jI.push(void 0, null, !0, !1);
    let nI = jI.length;

    function ZI(II, RI) {
      const sI = RI(4 * II.length, 4) >>> 0;
      return (null !== vI && 0 !== vI.byteLength || (vI = new Uint32Array(tI.memory.buffer)), vI).set(II, sI / 4), fI = II.length, sI
    }

    function LI(II, RI) {
      const sI = RI(4 * II.length, 4) >>> 0,
        WI = SI();
      for (let QI = 0; QI < II.length; QI++) WI.setUint32(sI + 4 * QI, EI(II[QI]), !0);
      return fI = II.length, sI
    }

    function CI(II) {
      const RI = dI(II);
      return function(II) {
        II < 1028 || (jI[II] = nI, nI = II)
      }(II), RI
    }
    let FI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    FI.decode();
    const iI = 2146435072;
    let mI = 0;
    const VI = new TextEncoder;
    "encodeInto" in VI || (VI.encodeInto = function(II, RI) {
      const sI = VI.encode(II);
      return RI.set(sI), {
        read: II.length,
        written: sI.length
      }
    });
    let DI, BI, tI, fI = 0;

    function YI(II, RI) {
      return BI = II, tI = II.exports, DI = RI, xI = null, pI = null, vI = null, KI = null, tI.qllL(), tI
    }

    function UI(II) {
      if (void 0 !== tI) return tI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RI = XI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return YI(new WebAssembly.Instance(II, RI), II)
    }
    async function GI(II) {
      if (void 0 !== tI) return tI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RI = XI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: sI,
        module: WI
      } = await async function(II, RI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, RI)
          } catch (sI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw sI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", sI)
          }
          const WI = await II.arrayBuffer();
          return await WebAssembly.instantiate(WI, RI)
        } {
          const sI = await WebAssembly.instantiate(II, RI);
          return sI instanceof WebAssembly.Instance ? {
            instance: sI,
            module: II
          } : sI
        }
      }(await II, RI);
      return YI(sI, WI)
    }
    var uI = sI(2872),
      NI = sI(8390);
    class aI extends Error {
      stage;
      constructor(II, RI) {
        super((0, uI.J)(II, RI), {
          cause: RI
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = II
      }
    }
    let oI = null,
      PI = null;

    function yI() {
      return oI ? Promise.resolve(oI) : (PI || (PI = async function() {
        let II;
        try {
          II = await (0, uI.K)(new sI.U(sI(8398)), (0, NI.e)("bloxd_wasm_shader_pack"))
        } catch (RI) {
          throw new aI((0, uI.P)(RI), RI)
        }
        try {
          await GI({
            module_or_path: II
          })
        } catch (RI) {
          throw new aI("instantiate", RI)
        }
        return oI = WI, oI
      }(), PI.then(void 0, (() => {
        PI = null
      }))), PI)
    }
    var hI = sI(8407);

    function IR(II) {
      let [RI, sI, WI, QI] = II;
      const TI = {
        file: RI,
        line: sI,
        message: WI
      };
      return QI && (TI.variants = QI.map(hI.n)), TI
    }

    function RR(II) {
      return JSON.parse(II).map(IR)
    }

    function sR(II, RI) {
      if (!Number.isInteger(II) || II < 0 || II > 4294967295) throw new Error(`${RI} ${II} is not a whole number from 0 to 4294967295`);
      return II
    }

    function WR(II) {
      return [II.named.map((II => II.name)), Uint32Array.from(II.named, (II => sR(II.id, "Texture ID")))]
    }
    const QR = new WeakMap;
    const TR = new WeakMap,
      eR = new WeakSet;

    function gR(II, RI) {
      if (eR.has(II)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return RI()
      } catch (sI) {
        throw sI instanceof WebAssembly.RuntimeError && eR.add(II), sI
      }
    }

    function MR(II) {
      let RI = TR.get(II);
      if (!RI) {
        let sI, WI;
        RI = {
          bY: (RI, sI) => gR(II, (() => function(II, RI, sI) {
            const WI = II.bY(RI.map((II => II.path)), RI.map((II => II.source)), ...WR(sI), sI.aliases.map((II => II.name)), sI.aliases.map((II => II.texture)), sI.aliases.map((II => II.kind)));
            let QI = !1;
            try {
              const II = WI.validationModuleCodes,
                RI = Array.from(WI.validationModuleKeys, ((RI, sI) => ({
                  key: (0, hI.n)(RI),
                  code: II[sI]
                }))),
                sI = {
                  errors: RR(WI.eeI),
                  offInStrict: RR(WI.geI),
                  variants: (0, hI.h)(WI),
                  validationModules: RI,
                  features: WI.features
                };
              return RI.forEach(((II, RI) => {
                QR.set(II, {
                  pack: WI,
                  index: RI
                })
              })), QI = RI.length > 0, sI
            } finally {
              QI || WI.free()
            }
          }(II, RI, sI))),
          mapValidationMessage: (RI, sI) => {
            const WI = QR.get(RI);
            if (!WI) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return IR(JSON.parse(gR(II, (() => WI.pack.mapValidationMessage(WI.index, sI.lineNum, sI.linePos, sI.message, sI.type)))))
          },
          ReI: RI => gR(II, (() => function(II, RI) {
            const sI = new Int32Array(RI.length),
              WI = [];
            return RI.forEach(((II, RI) => {
              sI[RI] = II.variants ? II.variants.length : -1;
              for (const sI of II.variants ?? []) WI.push((0, hI.j)(sI))
            })), RR(II.ReI(RI.map((II => II.file)), Uint32Array.from(RI, (II => sR(II.line, "Diagnostic line"))), RI.map((II => II.message)), sI, Uint8Array.from(WI)))
          }(II, RI))),
          pY: RI => gR(II, (() => II.pY(...WR(RI)))),
          get SHADER_PACK_HEADER_VERSION() {
            return sI ??= gR(II, (() => II.QeI())), sI
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return WI ??= gR(II, (() => {
              const RI = II.IeI();
              return II.hTI().map(((II, sI) => ({
                path: II,
                source: RI[sI]
              })))
            })), WI
          },
          TeI: RI => gR(II, (() => II.TeI(RI))),
          resolveHeader: RI => gR(II, (() => II.WeI((0, hI.j)(RI)))),
          seI: () => gR(II, (() => II.seI()))
        }, TR.set(II, RI)
      }
      return RI
    }
    var OR = sI(5167),
      lR = sI(389),
      AR = sI(4561);
    const cR = "bloxdShaderPackWasmFailureReported";
    let zR = null;

    function JR() {
      return zR ??= async function() {
        if ("undefined" === typeof WebAssembly) return qR("unsupported", "This browser has no WebAssembly"), null;
        const II = (0, AR.loadShaderPackTextures)().then((() => !0), (II => (console.error("Could not load the shader pack textures, so shader packs can't run", II), !1)));
        try {
          await (0, lR.o)();
          const RI = await async function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yI;
            return MR(await II())
          }();
          return await II ? RI : null
        } catch (RI) {
          const II = RI instanceof Error ? RI.message : String(RI);
          return qR(OR.d[RI instanceof aI ? RI.stage : "instantiate"], II), null
        }
      }(), zR
    }

    function qR(II, RI) {
      (0, OR.h)(cR, `Shader pack wasm ${II}, so shader packs can't run: ${RI}`, RI, `shader_pack_${II}`)
    }
  },
  8398: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_shader_pack_bg.b430a23043223f3f839c.wasm"
  },
  8390: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(2872);
    const QI = {
      bloxd_wasm: () => "53ff6ddf8d4f1fd885ed231809c65d5162c5e65baef43db083ddd73b4cb1e6c7",
      bloxd_wasm_client: () => "3a30e1a8a74f02add670c17b2225d30218b8e0eb07d63186a8cdc51366f709f0",
      bloxd_wasm_workers: () => "deb9dbbec0647ff45ff5d681a5cecd498943090159658c45b066b9a859b48b26",
      bloxd_wasm_models: () => "e4f9b24e702d7c2c34730afc0deb051b8fe99d83a66e686ef3b0c898c490c3b7",
      bloxd_wasm_webgpu: () => "4c291dfcf5eee5cbcd24ea5132c8387fc45d7154bda1cd84ba129f19a98c600f",
      bloxd_wasm_webgl: () => "8984e01d8a3fa8f845f3dc484e4c7d0a1f77a590970c2ffeb424e28421936b67",
      bloxd_wasm_webgl1: () => "cf751e7df0afb454dd452af5cf357b40ea0319d24e8d4706ecc1b70a02a610d2",
      bloxd_wasm_replay: () => "11795ecc0d397ca689d1854e3c42fb84a78099507d61ae976c69479701f2926c",
      bloxd_wasm_recorder: () => "40275a59022d91c83122c1f33d89090bd4da857f9b1153b27c90386efdf8ff4b",
      bloxd_wasm_anim: () => "363ceafa7edcd2bfdc750699ff9611fcf707369f84f4b44418e29168ce2b668f",
      bloxd_wasm_textures: () => "d9f68c0b2cb74b80e7cdbb522aaf8d6da7866c003666476585d3aa12edbcfe3a",
      bloxd_wasm_shader_pack: () => "9218cc971f7f3d3bce761bdd01ddf825dbf87c1e7ebe383b6d9ceaa99c40d668"
    };
    var TI = sI(6280);

    function eI(II) {
      const RI = Object.prototype.hasOwnProperty.call(QI, II) ? QI[II]() : void 0;
      if (void 0 !== RI) return {
        sha256: RI,
        onMismatch: TI.B
      };
      throw new WI.m(`${II} has no release digest, so this build refuses it`)
    }
  },
  8407: (II, RI, sI) => {
    sI.d(RI, {
      e: () => rI,
      h: () => dI,
      j: () => pI,
      n: () => HI
    });
    var WI = sI(8410);
    const QI = 8,
      TI = 3,
      eI = 1,
      gI = 2,
      MI = 4,
      OI = 8,
      lI = 16,
      AI = 32,
      cI = 64,
      zI = 128,
      JI = 256,
      qI = 512,
      XI = 1024,
      wI = 2048,
      EI = 16384,
      kI = 32768,
      bI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", WI.j, WI.f];

    function xI(II) {
      if (!II) return 0;
      const RI = bI.indexOf(II);
      if (RI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return RI
    }

    function SI(II) {
      if (0 === II) return null;
      const RI = bI[II];
      if (void 0 === RI) throw new Error(`${II} is not a shader pack hook function id`);
      return RI
    }

    function HI(II) {
      const RI = WI.b.length;
      return {
        strict: II >= RI,
        program: WI.b[II % RI]
      }
    }

    function pI(II) {
      return Number(II.strict) * WI.b.length + WI.b.indexOf(II.program)
    }

    function vI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function KI(II) {
      if (null === II) return 0;
      if (II === WI.j) return JI;
      if (II === WI.f) return qI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function rI(II) {
      const RI = {
        variantFlags: new Uint16Array(QI),
        hooks: new Uint8Array(QI * TI),
        moduleCodes: Array(QI).fill(""),
        reads: Array(2 * QI).fill("")
      };
      for (const sI of II) {
        const II = pI(sI.key),
          WI = (II, RI) => null === sI.hooks.surface || sI.reads.fragment.includes(II) ? 0 : RI;
        RI.variantFlags[II] = (sI.sceneDepth ? eI : 0) | (sI.movesVertices ? gI : 0) | (sI.sunShadow ? MI : 0) | (sI.airShadow ? OI : 0) | (sI.discards ? lI : 0) | WI("localPosition", AI) | WI("enchantSpeed", cI) | WI("enchantTier", zI) | KI(sI.sky) | (sI.noise ? XI : 0) | (sI.stars ? wI : 0) | (sI.texel ? EI : 0) | (sI.skyCells ? kI : 0), RI.hooks[II * TI] = xI(sI.hooks.vertex), RI.hooks[II * TI + 1] = xI(sI.hooks.surface), RI.hooks[II * TI + 2] = xI(sI.hooks.light), RI.moduleCodes[II] = sI.moduleCode, RI.reads[2 * II] = sI.reads.vertex.join(" "), RI.reads[2 * II + 1] = sI.reads.fragment.join(" ")
      }
      return RI
    }

    function dI(II) {
      const {
        hooks: RI,
        moduleCodes: sI,
        reads: QI
      } = II;
      return Array.from(II.variantFlags, ((II, AI) => {
        const cI = AI * TI;
        return {
          key: HI(AI),
          hooks: {
            vertex: SI(RI[cI]),
            surface: SI(RI[cI + 1]),
            light: SI(RI[cI + 2])
          },
          moduleCode: sI[AI],
          sceneDepth: 0 !== (II & eI),
          sunShadow: 0 !== (II & MI),
          airShadow: 0 !== (II & OI),
          movesVertices: 0 !== (II & gI),
          discards: 0 !== (II & lI),
          sky: 0 !== (II & JI) ? WI.j : 0 !== (II & qI) ? WI.f : null,
          noise: 0 !== (II & XI),
          stars: 0 !== (II & wI),
          texel: 0 !== (II & EI),
          skyCells: 0 !== (II & kI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(sI[AI]),
          reads: {
            vertex: vI(QI[2 * AI]),
            fragment: vI(QI[2 * AI + 1])
          }
        }
      }))
    }
  },
  8410: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      e: () => TI,
      f: () => eI,
      j: () => QI,
      n: () => OI,
      q: () => lI,
      s: () => gI,
      t: () => MI
    });
    const WI = ["terrain", "liquid", "model", "sky"],
      QI = "bloxdSkyLight",
      TI = "bloxdSky",
      eI = "bloxdDefaultSkyLight";

    function gI() {
      const II = [];
      for (const RI of [!1, !0])
        for (const sI of WI) II.push({
          strict: RI,
          program: sI
        });
      return II
    }

    function MI(II) {
      return `${II.strict?"strict":"allow"}.${II.program}`
    }

    function OI(II) {
      return !II.hooks.vertex && !II.hooks.surface && !II.hooks.light
    }

    function lI(II, RI) {
      return "off" !== RI && (null === II || II.some((II => II.key.strict === ("strict" === RI) && !OI(II))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);