export const id = 197;
export const ids = [197];
export const modules = {
  10217: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      loadPageShaderPackCompiler: () => mP
    });
    var Me = {};
    Ne.r(Me), Ne.d(Me, {
      rG: () => qe,
      fn: () => ye,
      default: () => Ce,
      IG: () => Ye,
      iG: () => te,
      initSync: () => Be,
      We: () => le,
      PU: () => se,
      PB: () => Qe,
      qB: () => xe,
      zk: () => Re,
      YB: () => Le,
      jU: () => me,
      lB: () => he
    });
    class qe {
      static __wrap(ee) {
        const Pe = Object.create(qe.prototype);
        return Pe.__wbg_ptr = ee, He.register(Pe, Pe.__wbg_ptr, Pe), Pe
      }
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, He.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ge.BxDp(ee, 0)
      }
      get uB() {
        let ee, Pe;
        try {
          const Ne = ge.DsBV(this.__wbg_ptr);
          return ee = Ne[0], Pe = Ne[1], Ze(Ne[0], Ne[1])
        } finally {
          ge.TbiV(ee, Pe, 1)
        }
      }
      get features() {
        const ee = ge.ER1i(this.__wbg_ptr);
        var Pe = de(ee[0], ee[1]);
        return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
      }
      get hooks() {
        const ee = ge.zAe3(this.__wbg_ptr);
        var Pe = Ve(ee[0], ee[1]).slice();
        return ge.TbiV(ee[0], 1 * ee[1], 1), Pe
      }
      mapValidationMessage(ee, Pe, Ne, Me, qe) {
        let ye, Ye;
        try {
          const se = ge.hLe1(this.__wbg_ptr, ee, Pe, Ne, Xe(Me), Xe(qe));
          var te = se[0],
            le = se[1];
          if (se[3]) throw te = 0, le = 0, Ae(se[2]);
          return ye = te, Ye = le, Ze(te, le)
        } finally {
          ge.TbiV(ye, Ye, 1)
        }
      }
      get moduleCodes() {
        const ee = ge.vxCG(this.__wbg_ptr);
        var Pe = de(ee[0], ee[1]);
        return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
      }
      get jB() {
        let ee, Pe;
        try {
          const Ne = ge.UI7T(this.__wbg_ptr);
          return ee = Ne[0], Pe = Ne[1], Ze(Ne[0], Ne[1])
        } finally {
          ge.TbiV(ee, Pe, 1)
        }
      }
      get reads() {
        const ee = ge.oR9r(this.__wbg_ptr);
        var Pe = de(ee[0], ee[1]);
        return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
      }
      get validationModuleCodes() {
        const ee = ge.cLB6(this.__wbg_ptr);
        var Pe = de(ee[0], ee[1]);
        return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
      }
      get validationModuleKeys() {
        const ee = ge.xSFv(this.__wbg_ptr);
        var Pe = Ve(ee[0], ee[1]).slice();
        return ge.TbiV(ee[0], 1 * ee[1], 1), Pe
      }
      get variantFlags() {
        const ee = ge.iYEh(this.__wbg_ptr);
        var Pe, Ne, Me = (Pe = ee[0], Ne = ee[1], Pe >>>= 0, (null !== je && 0 !== je.byteLength || (je = new Uint16Array(ge.memory.buffer)), je).subarray(Pe / 2, Pe / 2 + Ne)).slice();
        return ge.TbiV(ee[0], 2 * ee[1], 2), Me
      }
      get zB() {
        let ee, Pe;
        try {
          const Ne = ge.lESL(this.__wbg_ptr);
          return ee = Ne[0], Pe = Ne[1], Ze(Ne[0], Ne[1])
        } finally {
          ge.TbiV(ee, Pe, 1)
        }
      }
    }

    function ye(ee, Pe, Ne, Me, ye, Ye, te) {
      const le = pe(ee, ge.GBeM),
        se = Ge,
        Qe = pe(Pe, ge.GBeM),
        xe = Ge,
        Re = pe(Ne, ge.GBeM),
        Le = Ge,
        me = ve(Me, ge.GBeM),
        he = Ge,
        ue = pe(ye, ge.GBeM),
        He = Ge,
        Xe = pe(Ye, ge.GBeM),
        de = Ge,
        Ve = pe(te, ge.GBeM),
        Fe = Ge,
        Se = ge.Peva(le, se, Qe, xe, Re, Le, me, he, ue, He, Xe, de, Ve, Fe);
      if (Se[2]) throw Ae(Se[1]);
      return qe.__wrap(Se[0])
    }

    function Ye() {
      const ee = ge.pZmz();
      var Pe = de(ee[0], ee[1]);
      return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
    }

    function te() {
      const ee = ge.TxFH();
      var Pe = de(ee[0], ee[1]);
      return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
    }

    function le() {
      ge.vlpa()
    }

    function se(ee, Pe, Ne, Me, qe) {
      let ye, Ye;
      try {
        const se = pe(ee, ge.GBeM),
          Qe = Ge,
          xe = ve(Pe, ge.GBeM),
          Re = Ge,
          Le = pe(Ne, ge.GBeM),
          me = Ge,
          he = ve(Me, ge.GBeM),
          ue = Ge,
          He = function(ee, Pe) {
            const Ne = Pe(1 * ee.length, 1) >>> 0;
            return We().set(ee, Ne / 1), Ge = ee.length, Ne
          }(qe, ge.GBeM),
          Xe = Ge,
          de = ge.cKrA(se, Qe, xe, Re, Le, me, he, ue, He, Xe);
        var te = de[0],
          le = de[1];
        if (de[3]) throw te = 0, le = 0, Ae(de[2]);
        return ye = te, Ye = le, Ze(te, le)
      } finally {
        ge.TbiV(ye, Ye, 1)
      }
    }

    function Qe() {
      let ee, Pe;
      try {
        const Ne = ge.D3Oy();
        return ee = Ne[0], Pe = Ne[1], Ze(Ne[0], Ne[1])
      } finally {
        ge.TbiV(ee, Pe, 1)
      }
    }

    function xe(ee) {
      let Pe, Ne;
      try {
        const ye = ge.UoAC(ee);
        var Me = ye[0],
          qe = ye[1];
        if (ye[3]) throw Me = 0, qe = 0, Ae(ye[2]);
        return Pe = Me, Ne = qe, Ze(Me, qe)
      } finally {
        ge.TbiV(Pe, Ne, 1)
      }
    }

    function Re() {
      return ge.vBnY() >>> 0
    }

    function Le() {
      let ee, Pe;
      try {
        const Ne = ge.qtsl();
        return ee = Ne[0], Pe = Ne[1], Ze(Ne[0], Ne[1])
      } finally {
        ge.TbiV(ee, Pe, 1)
      }
    }

    function me(ee, Pe) {
      let Ne, Me;
      try {
        const Ye = pe(ee, ge.GBeM),
          te = Ge,
          le = ve(Pe, ge.GBeM),
          se = Ge,
          Qe = ge.zxtr(Ye, te, le, se);
        var qe = Qe[0],
          ye = Qe[1];
        if (Qe[3]) throw qe = 0, ye = 0, Ae(Qe[2]);
        return Ne = qe, Me = ye, Ze(qe, ye)
      } finally {
        ge.TbiV(Ne, Me, 1)
      }
    }

    function he(ee) {
      let Pe, Ne;
      try {
        const ye = ge.qKRx(Xe(ee));
        var Me = ye[0],
          qe = ye[1];
        if (ye[3]) throw Me = 0, qe = 0, Ae(ye[2]);
        return Pe = Me, Ne = qe, Ze(Me, qe)
      } finally {
        ge.TbiV(Pe, Ne, 1)
      }
    }

    function ue() {
      return {
        __proto__: null,
        RQ6X: {
          __proto__: null,
          PHhc: function(ee, Pe) {
            return Xe(Error(Ze(ee, Pe)))
          },
          k1nF: function(ee) {
            return null === ke(ee)
          },
          PtIx: function(ee) {
            return "string" === typeof ke(ee)
          },
          e4Tu: function(ee, Pe) {
            const Ne = ke(Pe),
              Me = "string" === typeof Ne ? Ne : void 0;
            var qe, ye = void 0 === (qe = Me) || null === qe ? 0 : function(ee, Pe, Ne) {
                if (void 0 === Ne) {
                  const Ne = Ee.encode(ee),
                    Me = Pe(Ne.length, 1) >>> 0;
                  return We().subarray(Me, Me + Ne.length).set(Ne), Ge = Ne.length, Me
                }
                let Me = ee.length,
                  qe = Pe(Me, 1) >>> 0;
                const ye = We();
                let Ye = 0;
                for (; Ye < Me; Ye++) {
                  const Pe = ee.charCodeAt(Ye);
                  if (Pe > 127) break;
                  ye[qe + Ye] = Pe
                }
                if (Ye !== Me) {
                  0 !== Ye && (ee = ee.slice(Ye)), qe = Ne(qe, Me, Me = Ye + 3 * ee.length, 1) >>> 0;
                  const Pe = We().subarray(qe + Ye, qe + Me);
                  Ye += Ee.encodeInto(ee, Pe).written, qe = Ne(qe, Me, Ye, 1) >>> 0
                }
                return Ge = Ye, qe
              }(Me, ge.GBeM, ge.QURZ),
              Ye = Ge;
            Se().setInt32(ee + 4, Ye, !0), Se().setInt32(ee + 0, ye, !0)
          },
          OLaI: function(ee, Pe) {
            throw new Error(Ze(ee, Pe))
          },
          l4aM: function(ee, Pe) {
            return ke(ee).charCodeAt(Pe >>> 0)
          },
          SANG: function(ee, Pe) {
            console.error(Ze(ee, Pe))
          },
          vv0e: function(ee) {
            return ke(ee).length
          },
          ta3R: function(ee, Pe) {
            return Xe(Ze(ee, Pe))
          },
          rV86: function(ee) {
            Ae(ee)
          }
        }
      }
    }
    Symbol.dispose && (qe.prototype[Symbol.dispose] = qe.prototype.free);
    const He = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => ge.BxDp(ee, 1)));

    function Xe(ee) {
      Je === De.length && De.push(De.length + 1);
      const Pe = Je;
      return Je = De[Pe], De[Pe] = ee, Pe
    }

    function de(ee, Pe) {
      ee >>>= 0;
      const Ne = Se(),
        Me = [];
      for (let qe = ee; qe < ee + 4 * Pe; qe += 4) Me.push(Ae(Ne.getUint32(qe, !0)));
      return Me
    }

    function Ve(ee, Pe) {
      return ee >>>= 0, We().subarray(ee / 1, ee / 1 + Pe)
    }
    let Fe = null;

    function Se() {
      return null !== Fe && Fe.buffer === ge.memory.buffer || (Fe = new DataView(ge.memory.buffer)), Fe
    }

    function Ze(ee, Pe) {
      return function(ee, Pe) {
        we += Pe, we >= Ue && (ne = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ne.decode(), we = Pe);
        return ne.decode(We().subarray(ee, ee + Pe))
      }(ee >>> 0, Pe)
    }
    let je = null;
    let Ke = null;
    let ze = null;

    function We() {
      return null !== ze && 0 !== ze.byteLength || (ze = new Uint8Array(ge.memory.buffer)), ze
    }

    function ke(ee) {
      return De[ee]
    }
    let De = new Array(1024).fill(void 0);
    De.push(void 0, null, !0, !1);
    let Je = De.length;

    function ve(ee, Pe) {
      const Ne = Pe(4 * ee.length, 4) >>> 0;
      return (null !== Ke && 0 !== Ke.byteLength || (Ke = new Uint32Array(ge.memory.buffer)), Ke).set(ee, Ne / 4), Ge = ee.length, Ne
    }

    function pe(ee, Pe) {
      const Ne = Pe(4 * ee.length, 4) >>> 0,
        Me = Se();
      for (let qe = 0; qe < ee.length; qe++) Me.setUint32(Ne + 4 * qe, Xe(ee[qe]), !0);
      return Ge = ee.length, Ne
    }

    function Ae(ee) {
      const Pe = ke(ee);
      return function(ee) {
        ee < 1028 || (De[ee] = Je, Je = ee)
      }(ee), Pe
    }
    let ne = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ne.decode();
    const Ue = 2146435072;
    let we = 0;
    const Ee = new TextEncoder;
    "encodeInto" in Ee || (Ee.encodeInto = function(ee, Pe) {
      const Ne = Ee.encode(ee);
      return Pe.set(Ne), {
        read: ee.length,
        written: Ne.length
      }
    });
    let Te, oe, ge, Ge = 0;

    function re(ee, Pe) {
      return oe = ee, ge = ee.exports, Te = Pe, Fe = null, je = null, Ke = null, ze = null, ge.WKvb(), ge
    }

    function Be(ee) {
      if (void 0 !== ge) return ge;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pe = ue();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return re(new WebAssembly.Instance(ee, Pe), ee)
    }
    async function Ce(ee) {
      if (void 0 !== ge) return ge;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Pe = ue();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: Ne,
        module: Me
      } = await async function(ee, Pe) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Pe)
          } catch (Ne) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw Ne;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ne)
          }
          const Me = await ee.arrayBuffer();
          return await WebAssembly.instantiate(Me, Pe)
        } {
          const Ne = await WebAssembly.instantiate(ee, Pe);
          return Ne instanceof WebAssembly.Instance ? {
            instance: Ne,
            module: ee
          } : Ne
        }
      }(await ee, Pe);
      return re(Ne, Me)
    }
    var fe = Ne(3402),
      Ie = Ne(10224);
    class ie extends Error {
      stage;
      constructor(ee, Pe) {
        super((0, fe.r)(ee, Pe), {
          cause: Pe
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ee
      }
    }
    let Oe = null,
      ce = null;

    function ae() {
      return Oe ? Promise.resolve(Oe) : (ce || (ce = async function() {
        let ee;
        try {
          ee = await (0, fe.v)(new Ne.U(Ne(10228)), (0, Ie.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (Pe) {
          throw new ie((0, fe.A)(Pe), Pe)
        }
        try {
          await Ce({
            module_or_path: ee
          })
        } catch (Pe) {
          throw new ie("instantiate", Pe)
        }
        return Oe = Me, Oe
      }(), ce.then(void 0, (() => {
        ce = null
      }))), ce)
    }
    var be = Ne(10236);

    function eP(ee) {
      let [Pe, Ne, Me, qe] = ee;
      const ye = {
        file: Pe,
        line: Ne,
        message: Me
      };
      return qe && (ye.variants = qe.map(be.k)), ye
    }

    function PP(ee) {
      return JSON.parse(ee).map(eP)
    }

    function NP(ee, Pe) {
      if (!Number.isInteger(ee) || ee < 0 || ee > 4294967295) throw new Error(`${Pe} ${ee} is not a whole number from 0 to 4294967295`);
      return ee
    }

    function MP(ee) {
      return [ee.named.map((ee => ee.name)), Uint32Array.from(ee.named, (ee => NP(ee.id, "Texture ID")))]
    }
    const qP = new WeakMap;
    const yP = new WeakMap,
      YP = new WeakSet;

    function tP(ee, Pe) {
      if (YP.has(ee)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Pe()
      } catch (Ne) {
        throw Ne instanceof WebAssembly.RuntimeError && YP.add(ee), Ne
      }
    }

    function lP(ee) {
      let Pe = yP.get(ee);
      if (!Pe) {
        let Ne, Me;
        Pe = {
          fn: (Pe, Ne) => tP(ee, (() => function(ee, Pe, Ne) {
            const Me = ee.fn(Pe.map((ee => ee.path)), Pe.map((ee => ee.source)), ...MP(Ne), Ne.aliases.map((ee => ee.name)), Ne.aliases.map((ee => ee.texture)), Ne.aliases.map((ee => ee.kind)));
            let qe = !1;
            try {
              const ee = Me.validationModuleCodes,
                Pe = Array.from(Me.validationModuleKeys, ((Pe, Ne) => ({
                  key: (0, be.k)(Pe),
                  code: ee[Ne]
                }))),
                Ne = {
                  errors: PP(Me.uB),
                  offInStrict: PP(Me.jB),
                  warnings: PP(Me.zB),
                  variants: (0, be.d)(Me),
                  validationModules: Pe,
                  features: Me.features
                };
              return Pe.forEach(((ee, Pe) => {
                qP.set(ee, {
                  pack: Me,
                  index: Pe
                })
              })), qe = Pe.length > 0, Ne
            } finally {
              qe || Me.free()
            }
          }(ee, Pe, Ne))),
          mapValidationMessage: (Pe, Ne) => {
            const Me = qP.get(Pe);
            if (!Me) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return eP(JSON.parse(tP(ee, (() => Me.pack.mapValidationMessage(Me.index, Ne.lineNum, Ne.linePos, Ne.message, Ne.type)))))
          },
          PU: Pe => tP(ee, (() => function(ee, Pe) {
            const Ne = new Int32Array(Pe.length),
              Me = [];
            return Pe.forEach(((ee, Pe) => {
              Ne[Pe] = ee.variants ? ee.variants.length : -1;
              for (const Ne of ee.variants ?? []) Me.push((0, be.g)(Ne))
            })), PP(ee.PU(Pe.map((ee => ee.file)), Uint32Array.from(Pe, (ee => NP(ee.line, "Diagnostic line"))), Pe.map((ee => ee.message)), Ne, Uint8Array.from(Me)))
          }(ee, Pe))),
          jU: Pe => tP(ee, (() => ee.jU(...MP(Pe)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Ne ??= tP(ee, (() => ee.YB())), Ne
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Me ??= tP(ee, (() => {
              const Pe = ee.iG();
              return ee.IG().map(((ee, Ne) => ({
                path: ee,
                source: Pe[Ne]
              })))
            })), Me
          },
          lB: Pe => tP(ee, (() => ee.lB(Pe))),
          resolveHeader: Pe => tP(ee, (() => ee.qB((0, be.g)(Pe)))),
          PB: () => tP(ee, (() => ee.PB()))
        }, yP.set(ee, Pe)
      }
      return Pe
    }
    var sP = Ne(6278),
      QP = Ne(1014),
      xP = Ne(5842);
    const RP = "bloxdShaderPackWasmFailureReported";
    let LP = null;

    function mP() {
      return LP ??= async function() {
        if ("undefined" === typeof WebAssembly) return hP("unsupported", "This browser has no WebAssembly"), null;
        const ee = (0, xP.c)().then((() => !0), (ee => (console.error("Could not load the shader pack textures, so shader packs can't run", ee), !1)));
        try {
          await (0, QP.n)();
          const Pe = await async function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae;
            return lP(await ee())
          }();
          return await ee ? Pe : null
        } catch (Pe) {
          const ee = Pe instanceof Error ? Pe.message : String(Pe);
          return hP(sP.c[Pe instanceof ie ? Pe.stage : "instantiate"], ee), null
        }
      }(), LP
    }

    function hP(ee, Pe) {
      (0, sP.h)(RP, `Shader pack wasm ${ee}, so shader packs can't run: ${Pe}`, Pe, `shader_pack_${ee}`)
    }
  },
  10228: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_shader_pack_bg.67c96da3b45bbbfef90e.wasm"
  },
  10224: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(3402);
    const qe = {
      bloxd_wasm: () => "c29cda870fbf8c68c4256b5ea72c13b2b67e5c4b2c167cb6036a7d371e065595",
      bloxd_wasm_client: () => "e316433488805d2c497b619a72c7156abb244aa0cbda935575250f61e6eaa7a0",
      bloxd_wasm_workers: () => "75ca46cf634e7522200aaee11e0b239c751595852561419e0b5d56ef324ede15",
      bloxd_wasm_models: () => "582077d26572e56e7d3c9e2508b97855fc7be2d66b4c521816999b25488b41f6",
      bloxd_wasm_webgpu: () => "57b2d91ff87d1aff48dc696717bdcd8d7b7ccb35eb8152b2dde6821631eb8485",
      bloxd_wasm_webgl: () => "8fe1c74ae90d84f7e5375da766bd11e224e46319ae201902e24cfd85479b9654",
      bloxd_wasm_webgl1: () => "912866e0401b143afb6a5802dd7ca9929468b4b5719dc50ee5dfea682124d788",
      bloxd_wasm_replay: () => "55ea8e13478fe8dc94e9e6b85ec53a948345dbe69be24487aad2d226e2922c34",
      bloxd_wasm_recorder: () => "cdc35545851eb7158cd0db0608dd14827d974fac57bfd0ad96ea36b6da1285d3",
      bloxd_wasm_anim: () => "28862d2ce78c0e16fd17d8ffad415700c021be7f74cdf5781334f547f3d9dd28",
      bloxd_wasm_textures: () => "d457f62bb4b60a6db8d02b7fe0bdfaf67d1383190520ce5b200519f9c93caec7",
      bloxd_wasm_shader_pack: () => "2a1dce98d16f0b33e67c473e7d2d51459807c035552048d268c09d8e34da63b2"
    };
    var ye = Ne(7653);

    function Ye(ee, Pe) {
      const Ne = Object.prototype.hasOwnProperty.call(qe, ee) ? qe[ee]() : void 0;
      if (void 0 !== Ne) return {
        sha256: Ne,
        onMismatch: () => {
          (0, ye.n)(ee, Pe)
        },
        onReloaded: () => {
          (0, ye.n)(ee, "reload")
        }
      };
      throw new Me.e(`${ee} has no release digest, so this build refuses it`)
    }
  },
  10236: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => We,
      d: () => ke,
      g: () => je,
      k: () => Ze
    });
    var Me = Ne(5792);
    const qe = 8,
      ye = 3,
      Ye = 1,
      te = 2,
      le = 4,
      se = 8,
      Qe = 16,
      xe = 32,
      Re = 64,
      Le = 128,
      me = 256,
      he = 512,
      ue = 1024,
      He = 2048,
      Xe = 16384,
      de = 32768,
      Ve = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Me.k, Me.j];

    function Fe(ee) {
      if (!ee) return 0;
      const Pe = Ve.indexOf(ee);
      if (Pe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Pe
    }

    function Se(ee) {
      if (0 === ee) return null;
      const Pe = Ve[ee];
      if (void 0 === Pe) throw new Error(`${ee} is not a shader pack hook function id`);
      return Pe
    }

    function Ze(ee) {
      const Pe = Me.e.length;
      return {
        strict: ee >= Pe,
        program: Me.e[ee % Pe]
      }
    }

    function je(ee) {
      return Number(ee.strict) * Me.e.length + Me.e.indexOf(ee.program)
    }

    function Ke(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ze(ee) {
      if (null === ee) return 0;
      if (ee === Me.k) return me;
      if (ee === Me.j) return he;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function We(ee) {
      const Pe = {
        variantFlags: new Uint16Array(qe),
        hooks: new Uint8Array(qe * ye),
        moduleCodes: Array(qe).fill(""),
        reads: Array(2 * qe).fill("")
      };
      for (const Ne of ee) {
        const ee = je(Ne.key),
          Me = (ee, Pe) => null === Ne.hooks.surface || Ne.reads.fragment.includes(ee) ? 0 : Pe;
        Pe.variantFlags[ee] = (Ne.sceneDepth ? Ye : 0) | (Ne.movesVertices ? te : 0) | (Ne.sunShadow ? le : 0) | (Ne.airShadow ? se : 0) | (Ne.discards ? Qe : 0) | Me("localPosition", xe) | Me("enchantSpeed", Re) | Me("enchantTier", Le) | ze(Ne.sky) | (Ne.noise ? ue : 0) | (Ne.stars ? He : 0) | (Ne.texel ? Xe : 0) | (Ne.skyCells ? de : 0), Pe.hooks[ee * ye] = Fe(Ne.hooks.vertex), Pe.hooks[ee * ye + 1] = Fe(Ne.hooks.surface), Pe.hooks[ee * ye + 2] = Fe(Ne.hooks.light), Pe.moduleCodes[ee] = Ne.moduleCode, Pe.reads[2 * ee] = Ne.reads.vertex.join(" "), Pe.reads[2 * ee + 1] = Ne.reads.fragment.join(" ")
      }
      if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
        const Ne = Array(qe).fill("");
        for (const Pe of ee) Ne[je(Pe.key)] = Pe.retryModuleCode ?? "";
        Pe.moduleCodes.push(...Ne)
      }
      return Pe
    }

    function ke(ee) {
      const {
        hooks: Pe,
        moduleCodes: Ne,
        reads: xe
      } = ee;
      return Array.from(ee.variantFlags, ((ee, Re) => {
        const Le = Re * ye,
          Ve = Ne[qe + Re];
        return {
          key: Ze(Re),
          hooks: {
            vertex: Se(Pe[Le]),
            surface: Se(Pe[Le + 1]),
            light: Se(Pe[Le + 2])
          },
          moduleCode: Ne[Re],
          sceneDepth: 0 !== (ee & Ye),
          sunShadow: 0 !== (ee & le),
          airShadow: 0 !== (ee & se),
          movesVertices: 0 !== (ee & te),
          discards: 0 !== (ee & Qe),
          sky: 0 !== (ee & me) ? Me.k : 0 !== (ee & he) ? Me.j : null,
          noise: 0 !== (ee & ue),
          stars: 0 !== (ee & He),
          texel: 0 !== (ee & Xe),
          skyCells: 0 !== (ee & de),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ne[Re]),
          reads: {
            vertex: Ke(xe[2 * Re]),
            fragment: Ke(xe[2 * Re + 1])
          },
          ...Ve ? {
            retryModuleCode: Ve
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);