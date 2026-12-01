export const id = 158;
export const ids = [158];
export const modules = {
  7827: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      loadPageShaderPackCompiler: () => dM
    });
    var Be = {};
    Pe.r(Be), Pe.d(Be, {
      rEe: () => fe,
      nC: () => Ee,
      default: () => qe,
      IEe: () => Ne,
      DEe: () => Qe,
      initSync: () => He,
      eg: () => Fe,
      lC: () => ge,
      vEe: () => Ue,
      nEe: () => Ke,
      VJ: () => ke,
      AEe: () => ie,
      JC: () => de,
      aEe: () => me
    });
    class fe {
      static __wrap(ee) {
        const Me = Object.create(fe.prototype);
        return Me.__wbg_ptr = ee, Re.register(Me, Me.__wbg_ptr, Me), Me
      }
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Re.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        Ye.aqDG(ee, 0)
      }
      get oEe() {
        let ee, Me;
        try {
          const Pe = Ye.RB1W(this.__wbg_ptr);
          return ee = Pe[0], Me = Pe[1], De(Pe[0], Pe[1])
        } finally {
          Ye.v6Bd(ee, Me, 1)
        }
      }
      get features() {
        const ee = Ye.Mfnq(this.__wbg_ptr);
        var Me = Ze(ee[0], ee[1]);
        return Ye.v6Bd(ee[0], 4 * ee[1], 4), Me
      }
      get hooks() {
        const ee = Ye.JRE6(this.__wbg_ptr);
        var Me = Se(ee[0], ee[1]).slice();
        return Ye.v6Bd(ee[0], 1 * ee[1], 1), Me
      }
      mapValidationMessage(ee, Me, Pe, Be, fe) {
        let Ee, Ne;
        try {
          const ge = Ye.siQg(this.__wbg_ptr, ee, Me, Pe, ue(Be), ue(fe));
          var Qe = ge[0],
            Fe = ge[1];
          if (ge[3]) throw Qe = 0, Fe = 0, le(ge[2]);
          return Ee = Qe, Ne = Fe, De(Qe, Fe)
        } finally {
          Ye.v6Bd(Ee, Ne, 1)
        }
      }
      get moduleCodes() {
        const ee = Ye.nLHN(this.__wbg_ptr);
        var Me = Ze(ee[0], ee[1]);
        return Ye.v6Bd(ee[0], 4 * ee[1], 4), Me
      }
      get wEe() {
        let ee, Me;
        try {
          const Pe = Ye.KOv1(this.__wbg_ptr);
          return ee = Pe[0], Me = Pe[1], De(Pe[0], Pe[1])
        } finally {
          Ye.v6Bd(ee, Me, 1)
        }
      }
      get reads() {
        const ee = Ye.ca8K(this.__wbg_ptr);
        var Me = Ze(ee[0], ee[1]);
        return Ye.v6Bd(ee[0], 4 * ee[1], 4), Me
      }
      get validationModuleCodes() {
        const ee = Ye.dN61(this.__wbg_ptr);
        var Me = Ze(ee[0], ee[1]);
        return Ye.v6Bd(ee[0], 4 * ee[1], 4), Me
      }
      get validationModuleKeys() {
        const ee = Ye.S0vr(this.__wbg_ptr);
        var Me = Se(ee[0], ee[1]).slice();
        return Ye.v6Bd(ee[0], 1 * ee[1], 1), Me
      }
      get variantFlags() {
        const ee = Ye.BtdB(this.__wbg_ptr);
        var Me, Pe, Be = (Me = ee[0], Pe = ee[1], Me >>>= 0, (null !== be && 0 !== be.byteLength || (be = new Uint16Array(Ye.memory.buffer)), be).subarray(Me / 2, Me / 2 + Pe)).slice();
        return Ye.v6Bd(ee[0], 2 * ee[1], 2), Be
      }
    }

    function Ee(ee, Me, Pe, Be, Ee, Ne, Qe) {
      const Fe = Xe(ee, Ye.IlJ2),
        ge = Te,
        Ue = Xe(Me, Ye.IlJ2),
        Ke = Te,
        ke = Xe(Pe, Ye.IlJ2),
        ie = Te,
        de = Je(Be, Ye.IlJ2),
        me = Te,
        Oe = Xe(Ee, Ye.IlJ2),
        Re = Te,
        ue = Xe(Ne, Ye.IlJ2),
        Ze = Te,
        Se = Xe(Qe, Ye.IlJ2),
        re = Te,
        Ie = Ye.Q6M8(Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re);
      if (Ie[2]) throw le(Ie[1]);
      return fe.__wrap(Ie[0])
    }

    function Ne() {
      const ee = Ye.bN54();
      var Me = Ze(ee[0], ee[1]);
      return Ye.v6Bd(ee[0], 4 * ee[1], 4), Me
    }

    function Qe() {
      const ee = Ye.v2uo();
      var Me = Ze(ee[0], ee[1]);
      return Ye.v6Bd(ee[0], 4 * ee[1], 4), Me
    }

    function Fe() {
      Ye.zw6E()
    }

    function ge(ee, Me, Pe, Be, fe) {
      let Ee, Ne;
      try {
        const ge = Xe(ee, Ye.IlJ2),
          Ue = Te,
          Ke = Je(Me, Ye.IlJ2),
          ke = Te,
          ie = Xe(Pe, Ye.IlJ2),
          de = Te,
          me = Je(Be, Ye.IlJ2),
          Oe = Te,
          Re = function(ee, Me) {
            const Pe = Me(1 * ee.length, 1) >>> 0;
            return Ae().set(ee, Pe / 1), Te = ee.length, Pe
          }(fe, Ye.IlJ2),
          ue = Te,
          Ze = Ye.XNDX(ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue);
        var Qe = Ze[0],
          Fe = Ze[1];
        if (Ze[3]) throw Qe = 0, Fe = 0, le(Ze[2]);
        return Ee = Qe, Ne = Fe, De(Qe, Fe)
      } finally {
        Ye.v6Bd(Ee, Ne, 1)
      }
    }

    function Ue() {
      let ee, Me;
      try {
        const Pe = Ye.sFJ6();
        return ee = Pe[0], Me = Pe[1], De(Pe[0], Pe[1])
      } finally {
        Ye.v6Bd(ee, Me, 1)
      }
    }

    function Ke(ee) {
      let Me, Pe;
      try {
        const Ee = Ye.Jfxm(ee);
        var Be = Ee[0],
          fe = Ee[1];
        if (Ee[3]) throw Be = 0, fe = 0, le(Ee[2]);
        return Me = Be, Pe = fe, De(Be, fe)
      } finally {
        Ye.v6Bd(Me, Pe, 1)
      }
    }

    function ke() {
      return Ye.c3qh() >>> 0
    }

    function ie() {
      let ee, Me;
      try {
        const Pe = Ye.nK0A();
        return ee = Pe[0], Me = Pe[1], De(Pe[0], Pe[1])
      } finally {
        Ye.v6Bd(ee, Me, 1)
      }
    }

    function de(ee, Me) {
      let Pe, Be;
      try {
        const Ne = Xe(ee, Ye.IlJ2),
          Qe = Te,
          Fe = Je(Me, Ye.IlJ2),
          ge = Te,
          Ue = Ye.BUgU(Ne, Qe, Fe, ge);
        var fe = Ue[0],
          Ee = Ue[1];
        if (Ue[3]) throw fe = 0, Ee = 0, le(Ue[2]);
        return Pe = fe, Be = Ee, De(fe, Ee)
      } finally {
        Ye.v6Bd(Pe, Be, 1)
      }
    }

    function me(ee) {
      let Me, Pe;
      try {
        const Ee = Ye.AQE4(ue(ee));
        var Be = Ee[0],
          fe = Ee[1];
        if (Ee[3]) throw Be = 0, fe = 0, le(Ee[2]);
        return Me = Be, Pe = fe, De(Be, fe)
      } finally {
        Ye.v6Bd(Me, Pe, 1)
      }
    }

    function Oe() {
      return {
        __proto__: null,
        NXb4: {
          __proto__: null,
          aCcZ: function(ee, Me) {
            return ue(Error(De(ee, Me)))
          },
          j3Xw: function(ee) {
            return null === ae(ee)
          },
          Iz8K: function(ee) {
            return "string" === typeof ae(ee)
          },
          FYCf: function(ee, Me) {
            const Pe = ae(Me),
              Be = "string" === typeof Pe ? Pe : void 0;
            var fe, Ee = void 0 === (fe = Be) || null === fe ? 0 : function(ee, Me, Pe) {
                if (void 0 === Pe) {
                  const Pe = Le.encode(ee),
                    Be = Me(Pe.length, 1) >>> 0;
                  return Ae().subarray(Be, Be + Pe.length).set(Pe), Te = Pe.length, Be
                }
                let Be = ee.length,
                  fe = Me(Be, 1) >>> 0;
                const Ee = Ae();
                let Ne = 0;
                for (; Ne < Be; Ne++) {
                  const Me = ee.charCodeAt(Ne);
                  if (Me > 127) break;
                  Ee[fe + Ne] = Me
                }
                if (Ne !== Be) {
                  0 !== Ne && (ee = ee.slice(Ne)), fe = Pe(fe, Be, Be = Ne + 3 * ee.length, 1) >>> 0;
                  const Me = Ae().subarray(fe + Ne, fe + Be);
                  Ne += Le.encodeInto(ee, Me).written, fe = Pe(fe, Be, Ne, 1) >>> 0
                }
                return Te = Ne, fe
              }(Be, Ye.IlJ2, Ye.naTP),
              Ne = Te;
            Ie().setInt32(ee + 4, Ne, !0), Ie().setInt32(ee + 0, Ee, !0)
          },
          vrF1: function(ee, Me) {
            throw new Error(De(ee, Me))
          },
          gNgu: function(ee, Me) {
            return ae(ee).charCodeAt(Me >>> 0)
          },
          iqUq: function(ee, Me) {
            console.error(De(ee, Me))
          },
          JFtE: function(ee) {
            return ae(ee).length
          },
          VkGs: function(ee, Me) {
            return ue(De(ee, Me))
          },
          Dpob: function(ee) {
            le(ee)
          }
        }
      }
    }
    Symbol.dispose && (fe.prototype[Symbol.dispose] = fe.prototype.free);
    const Re = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => Ye.aqDG(ee, 1)));

    function ue(ee) {
      we === oe.length && oe.push(oe.length + 1);
      const Me = we;
      return we = oe[Me], oe[Me] = ee, Me
    }

    function Ze(ee, Me) {
      ee >>>= 0;
      const Pe = Ie(),
        Be = [];
      for (let fe = ee; fe < ee + 4 * Me; fe += 4) Be.push(le(Pe.getUint32(fe, !0)));
      return Be
    }

    function Se(ee, Me) {
      return ee >>>= 0, Ae().subarray(ee / 1, ee / 1 + Me)
    }
    let re = null;

    function Ie() {
      return null !== re && re.buffer === Ye.memory.buffer || (re = new DataView(Ye.memory.buffer)), re
    }

    function De(ee, Me) {
      return function(ee, Me) {
        ye += Me, ye >= Ve && (Ge = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ge.decode(), ye = Me);
        return Ge.decode(Ae().subarray(ee, ee + Me))
      }(ee >>> 0, Me)
    }
    let be = null;
    let ve = null;
    let ne = null;

    function Ae() {
      return null !== ne && 0 !== ne.byteLength || (ne = new Uint8Array(Ye.memory.buffer)), ne
    }

    function ae(ee) {
      return oe[ee]
    }
    let oe = new Array(1024).fill(void 0);
    oe.push(void 0, null, !0, !1);
    let we = oe.length;

    function Je(ee, Me) {
      const Pe = Me(4 * ee.length, 4) >>> 0;
      return (null !== ve && 0 !== ve.byteLength || (ve = new Uint32Array(Ye.memory.buffer)), ve).set(ee, Pe / 4), Te = ee.length, Pe
    }

    function Xe(ee, Me) {
      const Pe = Me(4 * ee.length, 4) >>> 0,
        Be = Ie();
      for (let fe = 0; fe < ee.length; fe++) Be.setUint32(Pe + 4 * fe, ue(ee[fe]), !0);
      return Te = ee.length, Pe
    }

    function le(ee) {
      const Me = ae(ee);
      return function(ee) {
        ee < 1028 || (oe[ee] = we, we = ee)
      }(ee), Me
    }
    let Ge = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ge.decode();
    const Ve = 2146435072;
    let ye = 0;
    const Le = new TextEncoder;
    "encodeInto" in Le || (Le.encodeInto = function(ee, Me) {
      const Pe = Le.encode(ee);
      return Me.set(Pe), {
        read: ee.length,
        written: Pe.length
      }
    });
    let Ce, We, Ye, Te = 0;

    function xe(ee, Me) {
      return We = ee, Ye = ee.exports, Ce = Me, re = null, be = null, ve = null, ne = null, Ye.Iont(), Ye
    }

    function He(ee) {
      if (void 0 !== Ye) return Ye;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Me = Oe();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return xe(new WebAssembly.Instance(ee, Me), ee)
    }
    async function qe(ee) {
      if (void 0 !== Ye) return Ye;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Me = Oe();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: Pe,
        module: Be
      } = await async function(ee, Me) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Me)
          } catch (Pe) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw Pe;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Pe)
          }
          const Be = await ee.arrayBuffer();
          return await WebAssembly.instantiate(Be, Me)
        } {
          const Pe = await WebAssembly.instantiate(ee, Me);
          return Pe instanceof WebAssembly.Instance ? {
            instance: Pe,
            module: ee
          } : Pe
        }
      }(await ee, Me);
      return xe(Pe, Be)
    }
    var ze = Pe(2614),
      pe = Pe(7834);
    class ce extends Error {
      stage;
      constructor(ee, Me) {
        super((0, ze.A)(ee, Me), {
          cause: Me
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ee
      }
    }
    let je = null,
      se = null;

    function he() {
      return je ? Promise.resolve(je) : (se || (se = async function() {
        let ee;
        try {
          ee = await (0, ze.B)(new Pe.U(Pe(7841)), (0, pe.d)("bloxd_wasm_shader_pack"))
        } catch (Me) {
          throw new ce((0, ze.F)(Me), Me)
        }
        try {
          await qe({
            module_or_path: ee
          })
        } catch (Me) {
          throw new ce("instantiate", Me)
        }
        return je = Be, je
      }(), se.then(void 0, (() => {
        se = null
      }))), se)
    }
    var te = Pe(7849);

    function eM(ee) {
      let [Me, Pe, Be, fe] = ee;
      const Ee = {
        file: Me,
        line: Pe,
        message: Be
      };
      return fe && (Ee.variants = fe.map(te.l)), Ee
    }

    function MM(ee) {
      return JSON.parse(ee).map(eM)
    }

    function PM(ee, Me) {
      if (!Number.isInteger(ee) || ee < 0 || ee > 4294967295) throw new Error(`${Me} ${ee} is not a whole number from 0 to 4294967295`);
      return ee
    }

    function BM(ee) {
      return [ee.named.map((ee => ee.name)), Uint32Array.from(ee.named, (ee => PM(ee.id, "Texture ID")))]
    }
    const fM = new WeakMap;
    const EM = new WeakMap,
      NM = new WeakSet;

    function QM(ee, Me) {
      if (NM.has(ee)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Me()
      } catch (Pe) {
        throw Pe instanceof WebAssembly.RuntimeError && NM.add(ee), Pe
      }
    }

    function FM(ee) {
      let Me = EM.get(ee);
      if (!Me) {
        let Pe, Be;
        Me = {
          nC: (Me, Pe) => QM(ee, (() => function(ee, Me, Pe) {
            const Be = ee.nC(Me.map((ee => ee.path)), Me.map((ee => ee.source)), ...BM(Pe), Pe.aliases.map((ee => ee.name)), Pe.aliases.map((ee => ee.texture)), Pe.aliases.map((ee => ee.kind)));
            let fe = !1;
            try {
              const ee = Be.validationModuleCodes,
                Me = Array.from(Be.validationModuleKeys, ((Me, Pe) => ({
                  key: (0, te.l)(Me),
                  code: ee[Pe]
                }))),
                Pe = {
                  errors: MM(Be.oEe),
                  offInStrict: MM(Be.wEe),
                  variants: (0, te.e)(Be),
                  validationModules: Me,
                  features: Be.features
                };
              return Me.forEach(((ee, Me) => {
                fM.set(ee, {
                  pack: Be,
                  index: Me
                })
              })), fe = Me.length > 0, Pe
            } finally {
              fe || Be.free()
            }
          }(ee, Me, Pe))),
          mapValidationMessage: (Me, Pe) => {
            const Be = fM.get(Me);
            if (!Be) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return eM(JSON.parse(QM(ee, (() => Be.pack.mapValidationMessage(Be.index, Pe.lineNum, Pe.linePos, Pe.message, Pe.type)))))
          },
          lC: Me => QM(ee, (() => function(ee, Me) {
            const Pe = new Int32Array(Me.length),
              Be = [];
            return Me.forEach(((ee, Me) => {
              Pe[Me] = ee.variants ? ee.variants.length : -1;
              for (const Pe of ee.variants ?? []) Be.push((0, te.h)(Pe))
            })), MM(ee.lC(Me.map((ee => ee.file)), Uint32Array.from(Me, (ee => PM(ee.line, "Diagnostic line"))), Me.map((ee => ee.message)), Pe, Uint8Array.from(Be)))
          }(ee, Me))),
          JC: Me => QM(ee, (() => ee.JC(...BM(Me)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Pe ??= QM(ee, (() => ee.AEe())), Pe
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Be ??= QM(ee, (() => {
              const Me = ee.DEe();
              return ee.IEe().map(((ee, Pe) => ({
                path: ee,
                source: Me[Pe]
              })))
            })), Be
          },
          aEe: Me => QM(ee, (() => ee.aEe(Me))),
          resolveHeader: Me => QM(ee, (() => ee.nEe((0, te.h)(Me)))),
          vEe: () => QM(ee, (() => ee.vEe()))
        }, EM.set(ee, Me)
      }
      return Me
    }
    var gM = Pe(4672),
      UM = Pe(322),
      KM = Pe(4086);
    const kM = "bloxdShaderPackWasmFailureReported";
    let iM = null;

    function dM() {
      return iM ??= async function() {
        if ("undefined" === typeof WebAssembly) return mM("unsupported", "This browser has no WebAssembly"), null;
        const ee = (0, KM.loadShaderPackTextures)().then((() => !0), (ee => (console.error("Could not load the shader pack textures, so shader packs can't run", ee), !1)));
        try {
          await (0, UM.l)();
          const Me = await async function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : he;
            return FM(await ee())
          }();
          return await ee ? Me : null
        } catch (Me) {
          const ee = Me instanceof Error ? Me.message : String(Me);
          return mM(gM.b[Me instanceof ce ? Me.stage : "instantiate"], ee), null
        }
      }(), iM
    }

    function mM(ee, Me) {
      (0, gM.e)(kM, `Shader pack wasm ${ee}, so shader packs can't run: ${Me}`, Me, `shader_pack_${ee}`)
    }
  },
  7841: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_shader_pack_bg.25c7f4c17e704be53ffc.wasm"
  },
  7834: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2614);
    const fe = {
      bloxd_wasm: () => "e36da4f347a4cdf15e1c486f9ab0b0ebadf2927405c9dded92b4907ccba3e6a6",
      bloxd_wasm_client: () => "38434259442abca1856e54e5ba703850af961fcbea79500ff1d27fdf980e0733",
      bloxd_wasm_workers: () => "de385409e7598c5b6e2b039afbd364b7f8e2a149b61c141d11e276e239f85976",
      bloxd_wasm_models: () => "d7a51568624918c7303e2cef9c6734251ab4d31a7b3255c2b2fb8dbfa0d2bb03",
      bloxd_wasm_webgpu: () => "297feab5cf8db4f469011614aa036d4d5a7823158900c7b990164a05aa253612",
      bloxd_wasm_webgl: () => "52c5ed60f69b07db1c62ee7762d9ac14af44ab14e0d32e4a9460a0b16fe442ef",
      bloxd_wasm_webgl1: () => "468befb9d242d35a15925884691028de10a920425dad4afdacc73bcb07360d51",
      bloxd_wasm_replay: () => "a9110246bbf3dae3f8a806ddb80a9b9844f794ffcb077f909dee7505c31638d6",
      bloxd_wasm_recorder: () => "43be0e1863799411ced9ca50fb70bdfa3f7583fd2e4700f1efb62ff9c30eb0a5",
      bloxd_wasm_anim: () => "5ec6de570a98327b0f188a447024a3157e6e530bfc1c5f37edc9ccd653162340",
      bloxd_wasm_textures: () => "65080962da6fb7f0d06b27831cebab72658ef72ef25ad40a603eac704691dd6b",
      bloxd_wasm_shader_pack: () => "4ef604d31c8c09b5410d3a27413b8987dd99bf5901b02333ecd90b6120e49adb"
    };
    var Ee = Pe(5785);

    function Ne(ee) {
      const Me = Object.prototype.hasOwnProperty.call(fe, ee) ? fe[ee]() : void 0;
      if (void 0 !== Me) return {
        sha256: Me,
        onMismatch: Ee.A
      };
      throw new Be.h(`${ee} has no release digest, so this build refuses it`)
    }
  },
  7849: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ae,
      e: () => ae,
      h: () => be,
      l: () => De
    });
    var Be = Pe(7852);
    const fe = 8,
      Ee = 3,
      Ne = 1,
      Qe = 2,
      Fe = 4,
      ge = 8,
      Ue = 16,
      Ke = 32,
      ke = 64,
      ie = 128,
      de = 256,
      me = 512,
      Oe = 1024,
      Re = 2048,
      ue = 16384,
      Ze = 32768,
      Se = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Be.g, Be.e];

    function re(ee) {
      if (!ee) return 0;
      const Me = Se.indexOf(ee);
      if (Me <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Me
    }

    function Ie(ee) {
      if (0 === ee) return null;
      const Me = Se[ee];
      if (void 0 === Me) throw new Error(`${ee} is not a shader pack hook function id`);
      return Me
    }

    function De(ee) {
      const Me = Be.b.length;
      return {
        strict: ee >= Me,
        program: Be.b[ee % Me]
      }
    }

    function be(ee) {
      return Number(ee.strict) * Be.b.length + Be.b.indexOf(ee.program)
    }

    function ve(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ne(ee) {
      if (null === ee) return 0;
      if (ee === Be.g) return de;
      if (ee === Be.e) return me;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function Ae(ee) {
      const Me = {
        variantFlags: new Uint16Array(fe),
        hooks: new Uint8Array(fe * Ee),
        moduleCodes: Array(fe).fill(""),
        reads: Array(2 * fe).fill("")
      };
      for (const Pe of ee) {
        const ee = be(Pe.key),
          Be = (ee, Me) => null === Pe.hooks.surface || Pe.reads.fragment.includes(ee) ? 0 : Me;
        Me.variantFlags[ee] = (Pe.sceneDepth ? Ne : 0) | (Pe.movesVertices ? Qe : 0) | (Pe.sunShadow ? Fe : 0) | (Pe.airShadow ? ge : 0) | (Pe.discards ? Ue : 0) | Be("localPosition", Ke) | Be("enchantSpeed", ke) | Be("enchantTier", ie) | ne(Pe.sky) | (Pe.noise ? Oe : 0) | (Pe.stars ? Re : 0) | (Pe.texel ? ue : 0) | (Pe.skyCells ? Ze : 0), Me.hooks[ee * Ee] = re(Pe.hooks.vertex), Me.hooks[ee * Ee + 1] = re(Pe.hooks.surface), Me.hooks[ee * Ee + 2] = re(Pe.hooks.light), Me.moduleCodes[ee] = Pe.moduleCode, Me.reads[2 * ee] = Pe.reads.vertex.join(" "), Me.reads[2 * ee + 1] = Pe.reads.fragment.join(" ")
      }
      return Me
    }

    function ae(ee) {
      const {
        hooks: Me,
        moduleCodes: Pe,
        reads: fe
      } = ee;
      return Array.from(ee.variantFlags, ((ee, Ke) => {
        const ke = Ke * Ee;
        return {
          key: De(Ke),
          hooks: {
            vertex: Ie(Me[ke]),
            surface: Ie(Me[ke + 1]),
            light: Ie(Me[ke + 2])
          },
          moduleCode: Pe[Ke],
          sceneDepth: 0 !== (ee & Ne),
          sunShadow: 0 !== (ee & Fe),
          airShadow: 0 !== (ee & ge),
          movesVertices: 0 !== (ee & Qe),
          discards: 0 !== (ee & Ue),
          sky: 0 !== (ee & de) ? Be.g : 0 !== (ee & me) ? Be.e : null,
          noise: 0 !== (ee & Oe),
          stars: 0 !== (ee & Re),
          texel: 0 !== (ee & ue),
          skyCells: 0 !== (ee & Ze),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Pe[Ke]),
          reads: {
            vertex: ve(fe[2 * Ke]),
            fragment: ve(fe[2 * Ke + 1])
          }
        }
      }))
    }
  },
  7852: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      d: () => Ee,
      e: () => Ne,
      g: () => fe,
      i: () => ge,
      m: () => Ue,
      n: () => Qe,
      p: () => Fe
    });
    const Be = ["terrain", "liquid", "model", "sky"],
      fe = "bloxdSkyLight",
      Ee = "bloxdSky",
      Ne = "bloxdDefaultSkyLight";

    function Qe() {
      const ee = [];
      for (const Me of [!1, !0])
        for (const Pe of Be) ee.push({
          strict: Me,
          program: Pe
        });
      return ee
    }

    function Fe(ee) {
      return `${ee.strict?"strict":"allow"}.${ee.program}`
    }

    function ge(ee) {
      return !ee.hooks.vertex && !ee.hooks.surface && !ee.hooks.light
    }

    function Ue(ee, Me) {
      return "off" !== Me && (null === ee || ee.some((ee => ee.key.strict === ("strict" === Me) && !ge(ee))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);