export const id = 164;
export const ids = [164];
export const modules = {
  8649: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      loadPageShaderPackCompiler: () => wQ
    });
    var le = {};
    je.r(le), je.d(le, {
      TRe: () => Me,
      Wk: () => ae,
      default: () => Oe,
      URe: () => Re,
      qRe: () => ne,
      initSync: () => ke,
      Do: () => Ye,
      JRe: () => re,
      WRe: () => oe,
      CRe: () => Ke,
      jU: () => ie,
      yRe: () => Ae,
      Zk: () => we,
      IRe: () => fe
    });
    class Me {
      static __wrap(ee) {
        const Qe = Object.create(Me.prototype);
        return Qe.__wbg_ptr = ee, Pe.register(Qe, Qe.__wbg_ptr, Qe), Qe
      }
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Pe.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        se.hlI4(ee, 0)
      }
      get HRe() {
        let ee, Qe;
        try {
          const je = se.Fvnz(this.__wbg_ptr);
          return ee = je[0], Qe = je[1], he(je[0], je[1])
        } finally {
          se.OiXv(ee, Qe, 1)
        }
      }
      get features() {
        const ee = se.GNCi(this.__wbg_ptr);
        var Qe = pe(ee[0], ee[1]);
        return se.OiXv(ee[0], 4 * ee[1], 4), Qe
      }
      get hooks() {
        const ee = se.YtEP(this.__wbg_ptr);
        var Qe = ce(ee[0], ee[1]).slice();
        return se.OiXv(ee[0], 1 * ee[1], 1), Qe
      }
      mapValidationMessage(ee, Qe, je, le, Me) {
        let ae, Re;
        try {
          const re = se.gWbu(this.__wbg_ptr, ee, Qe, je, me(le), me(Me));
          var ne = re[0],
            Ye = re[1];
          if (re[3]) throw ne = 0, Ye = 0, qe(re[2]);
          return ae = ne, Re = Ye, he(ne, Ye)
        } finally {
          se.OiXv(ae, Re, 1)
        }
      }
      get moduleCodes() {
        const ee = se.JKZM(this.__wbg_ptr);
        var Qe = pe(ee[0], ee[1]);
        return se.OiXv(ee[0], 4 * ee[1], 4), Qe
      }
      get sRe() {
        let ee, Qe;
        try {
          const je = se.w3I1(this.__wbg_ptr);
          return ee = je[0], Qe = je[1], he(je[0], je[1])
        } finally {
          se.OiXv(ee, Qe, 1)
        }
      }
      get reads() {
        const ee = se.fsWH(this.__wbg_ptr);
        var Qe = pe(ee[0], ee[1]);
        return se.OiXv(ee[0], 4 * ee[1], 4), Qe
      }
      get validationModuleCodes() {
        const ee = se.HQNj(this.__wbg_ptr);
        var Qe = pe(ee[0], ee[1]);
        return se.OiXv(ee[0], 4 * ee[1], 4), Qe
      }
      get validationModuleKeys() {
        const ee = se.KP7Z(this.__wbg_ptr);
        var Qe = ce(ee[0], ee[1]).slice();
        return se.OiXv(ee[0], 1 * ee[1], 1), Qe
      }
      get variantFlags() {
        const ee = se.qLyw(this.__wbg_ptr);
        var Qe, je, le = (Qe = ee[0], je = ee[1], Qe >>>= 0, (null !== Ge && 0 !== Ge.byteLength || (Ge = new Uint16Array(se.memory.buffer)), Ge).subarray(Qe / 2, Qe / 2 + je)).slice();
        return se.OiXv(ee[0], 2 * ee[1], 2), le
      }
      get bRe() {
        let ee, Qe;
        try {
          const je = se.CU9P(this.__wbg_ptr);
          return ee = je[0], Qe = je[1], he(je[0], je[1])
        } finally {
          se.OiXv(ee, Qe, 1)
        }
      }
    }

    function ae(ee, Qe, je, le, ae, Re, ne) {
      const Ye = Ue(ee, se.q05Z),
        re = be,
        oe = Ue(Qe, se.q05Z),
        Ke = be,
        ie = Ue(je, se.q05Z),
        Ae = be,
        we = Te(le, se.q05Z),
        fe = be,
        Ne = Ue(ae, se.q05Z),
        Pe = be,
        me = Ue(Re, se.q05Z),
        pe = be,
        ce = Ue(ne, se.q05Z),
        ve = be,
        Se = se.udgI(Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve);
      if (Se[2]) throw qe(Se[1]);
      return Me.__wrap(Se[0])
    }

    function Re() {
      const ee = se.qqxY();
      var Qe = pe(ee[0], ee[1]);
      return se.OiXv(ee[0], 4 * ee[1], 4), Qe
    }

    function ne() {
      const ee = se.trNv();
      var Qe = pe(ee[0], ee[1]);
      return se.OiXv(ee[0], 4 * ee[1], 4), Qe
    }

    function Ye() {
      se.AUB7()
    }

    function re(ee, Qe, je, le, Me) {
      let ae, Re;
      try {
        const re = Ue(ee, se.q05Z),
          oe = be,
          Ke = Te(Qe, se.q05Z),
          ie = be,
          Ae = Ue(je, se.q05Z),
          we = be,
          fe = Te(le, se.q05Z),
          Ne = be,
          Pe = function(ee, Qe) {
            const je = Qe(1 * ee.length, 1) >>> 0;
            return te().set(ee, je / 1), be = ee.length, je
          }(Me, se.q05Z),
          me = be,
          pe = se.ayBR(re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me);
        var ne = pe[0],
          Ye = pe[1];
        if (pe[3]) throw ne = 0, Ye = 0, qe(pe[2]);
        return ae = ne, Re = Ye, he(ne, Ye)
      } finally {
        se.OiXv(ae, Re, 1)
      }
    }

    function oe() {
      let ee, Qe;
      try {
        const je = se.qUiF();
        return ee = je[0], Qe = je[1], he(je[0], je[1])
      } finally {
        se.OiXv(ee, Qe, 1)
      }
    }

    function Ke(ee) {
      let Qe, je;
      try {
        const ae = se.WCDz(ee);
        var le = ae[0],
          Me = ae[1];
        if (ae[3]) throw le = 0, Me = 0, qe(ae[2]);
        return Qe = le, je = Me, he(le, Me)
      } finally {
        se.OiXv(Qe, je, 1)
      }
    }

    function ie() {
      return se.ezse() >>> 0
    }

    function Ae() {
      let ee, Qe;
      try {
        const je = se.AJBf();
        return ee = je[0], Qe = je[1], he(je[0], je[1])
      } finally {
        se.OiXv(ee, Qe, 1)
      }
    }

    function we(ee, Qe) {
      let je, le;
      try {
        const Re = Ue(ee, se.q05Z),
          ne = be,
          Ye = Te(Qe, se.q05Z),
          re = be,
          oe = se.xQq7(Re, ne, Ye, re);
        var Me = oe[0],
          ae = oe[1];
        if (oe[3]) throw Me = 0, ae = 0, qe(oe[2]);
        return je = Me, le = ae, he(Me, ae)
      } finally {
        se.OiXv(je, le, 1)
      }
    }

    function fe(ee) {
      let Qe, je;
      try {
        const ae = se.lCNy(me(ee));
        var le = ae[0],
          Me = ae[1];
        if (ae[3]) throw le = 0, Me = 0, qe(ae[2]);
        return Qe = le, je = Me, he(le, Me)
      } finally {
        se.OiXv(Qe, je, 1)
      }
    }

    function Ne() {
      return {
        __proto__: null,
        HioJ: {
          __proto__: null,
          xzMx: function(ee, Qe) {
            return me(Error(he(ee, Qe)))
          },
          sCOG: function(ee) {
            return null === Be(ee)
          },
          Vklk: function(ee) {
            return "string" === typeof Be(ee)
          },
          lsEj: function(ee, Qe) {
            const je = Be(Qe),
              le = "string" === typeof je ? je : void 0;
            var Me, ae = void 0 === (Me = le) || null === Me ? 0 : function(ee, Qe, je) {
                if (void 0 === je) {
                  const je = ye.encode(ee),
                    le = Qe(je.length, 1) >>> 0;
                  return te().subarray(le, le + je.length).set(je), be = je.length, le
                }
                let le = ee.length,
                  Me = Qe(le, 1) >>> 0;
                const ae = te();
                let Re = 0;
                for (; Re < le; Re++) {
                  const Qe = ee.charCodeAt(Re);
                  if (Qe > 127) break;
                  ae[Me + Re] = Qe
                }
                if (Re !== le) {
                  0 !== Re && (ee = ee.slice(Re)), Me = je(Me, le, le = Re + 3 * ee.length, 1) >>> 0;
                  const Qe = te().subarray(Me + Re, Me + le);
                  Re += ye.encodeInto(ee, Qe).written, Me = je(Me, le, Re, 1) >>> 0
                }
                return be = Re, Me
              }(le, se.q05Z, se.qmT9),
              Re = be;
            Se().setInt32(ee + 4, Re, !0), Se().setInt32(ee + 0, ae, !0)
          },
          QzDg: function(ee, Qe) {
            throw new Error(he(ee, Qe))
          },
          uPEy: function(ee, Qe) {
            return Be(ee).charCodeAt(Qe >>> 0)
          },
          mEBP: function(ee, Qe) {
            console.error(he(ee, Qe))
          },
          kdtG: function(ee) {
            return Be(ee).length
          },
          le65: function(ee, Qe) {
            return me(he(ee, Qe))
          },
          FrOV: function(ee) {
            qe(ee)
          }
        }
      }
    }
    Symbol.dispose && (Me.prototype[Symbol.dispose] = Me.prototype.free);
    const Pe = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => se.hlI4(ee, 1)));

    function me(ee) {
      Le === ze.length && ze.push(ze.length + 1);
      const Qe = Le;
      return Le = ze[Qe], ze[Qe] = ee, Qe
    }

    function pe(ee, Qe) {
      ee >>>= 0;
      const je = Se(),
        le = [];
      for (let Me = ee; Me < ee + 4 * Qe; Me += 4) le.push(qe(je.getUint32(Me, !0)));
      return le
    }

    function ce(ee, Qe) {
      return ee >>>= 0, te().subarray(ee / 1, ee / 1 + Qe)
    }
    let ve = null;

    function Se() {
      return null !== ve && ve.buffer === se.memory.buffer || (ve = new DataView(se.memory.buffer)), ve
    }

    function he(ee, Qe) {
      return function(ee, Qe) {
        Ce += Qe, Ce >= We && (Je = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Je.decode(), Ce = Qe);
        return Je.decode(te().subarray(ee, ee + Qe))
      }(ee >>> 0, Qe)
    }
    let Ge = null;
    let Fe = null;
    let ge = null;

    function te() {
      return null !== ge && 0 !== ge.byteLength || (ge = new Uint8Array(se.memory.buffer)), ge
    }

    function Be(ee) {
      return ze[ee]
    }
    let ze = new Array(1024).fill(void 0);
    ze.push(void 0, null, !0, !1);
    let Le = ze.length;

    function Te(ee, Qe) {
      const je = Qe(4 * ee.length, 4) >>> 0;
      return (null !== Fe && 0 !== Fe.byteLength || (Fe = new Uint32Array(se.memory.buffer)), Fe).set(ee, je / 4), be = ee.length, je
    }

    function Ue(ee, Qe) {
      const je = Qe(4 * ee.length, 4) >>> 0,
        le = Se();
      for (let Me = 0; Me < ee.length; Me++) le.setUint32(je + 4 * Me, me(ee[Me]), !0);
      return be = ee.length, je
    }

    function qe(ee) {
      const Qe = Be(ee);
      return function(ee) {
        ee < 1028 || (ze[ee] = Le, Le = ee)
      }(ee), Qe
    }
    let Je = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Je.decode();
    const We = 2146435072;
    let Ce = 0;
    const ye = new TextEncoder;
    "encodeInto" in ye || (ye.encodeInto = function(ee, Qe) {
      const je = ye.encode(ee);
      return Qe.set(je), {
        read: ee.length,
        written: je.length
      }
    });
    let Ie, He, se, be = 0;

    function de(ee, Qe) {
      return He = ee, se = ee.exports, Ie = Qe, ve = null, Ge = null, Fe = null, ge = null, se.AjOE(), se
    }

    function ke(ee) {
      if (void 0 !== se) return se;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qe = Ne();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return de(new WebAssembly.Instance(ee, Qe), ee)
    }
    async function Oe(ee) {
      if (void 0 !== se) return se;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qe = Ne();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: je,
        module: le
      } = await async function(ee, Qe) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Qe)
          } catch (je) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw je;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", je)
          }
          const le = await ee.arrayBuffer();
          return await WebAssembly.instantiate(le, Qe)
        } {
          const je = await WebAssembly.instantiate(ee, Qe);
          return je instanceof WebAssembly.Instance ? {
            instance: je,
            module: ee
          } : je
        }
      }(await ee, Qe);
      return de(je, le)
    }
    var Xe = je(3003),
      xe = je(8658);
    class Ee extends Error {
      stage;
      constructor(ee, Qe) {
        super((0, Xe.E)(ee, Qe), {
          cause: Qe
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ee
      }
    }
    let Ve = null,
      ue = null;

    function Ze() {
      return Ve ? Promise.resolve(Ve) : (ue || (ue = async function() {
        let ee;
        try {
          ee = await (0, Xe.F)(new je.U(je(8667)), (0, xe.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (Qe) {
          throw new Ee((0, Xe.I)(Qe), Qe)
        }
        try {
          await Oe({
            module_or_path: ee
          })
        } catch (Qe) {
          throw new Ee("instantiate", Qe)
        }
        return Ve = le, Ve
      }(), ue.then(void 0, (() => {
        ue = null
      }))), ue)
    }
    var De = je(8669);

    function eQ(ee) {
      let [Qe, je, le, Me] = ee;
      const ae = {
        file: Qe,
        line: je,
        message: le
      };
      return Me && (ae.variants = Me.map(De.i)), ae
    }

    function QQ(ee) {
      return JSON.parse(ee).map(eQ)
    }

    function jQ(ee, Qe) {
      if (!Number.isInteger(ee) || ee < 0 || ee > 4294967295) throw new Error(`${Qe} ${ee} is not a whole number from 0 to 4294967295`);
      return ee
    }

    function lQ(ee) {
      return [ee.named.map((ee => ee.name)), Uint32Array.from(ee.named, (ee => jQ(ee.id, "Texture ID")))]
    }
    const MQ = new WeakMap;
    const aQ = new WeakMap,
      RQ = new WeakSet;

    function nQ(ee, Qe) {
      if (RQ.has(ee)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Qe()
      } catch (je) {
        throw je instanceof WebAssembly.RuntimeError && RQ.add(ee), je
      }
    }

    function YQ(ee) {
      let Qe = aQ.get(ee);
      if (!Qe) {
        let je, le;
        Qe = {
          Wk: (Qe, je) => nQ(ee, (() => function(ee, Qe, je) {
            const le = ee.Wk(Qe.map((ee => ee.path)), Qe.map((ee => ee.source)), ...lQ(je), je.aliases.map((ee => ee.name)), je.aliases.map((ee => ee.texture)), je.aliases.map((ee => ee.kind)));
            let Me = !1;
            try {
              const ee = le.validationModuleCodes,
                Qe = Array.from(le.validationModuleKeys, ((Qe, je) => ({
                  key: (0, De.i)(Qe),
                  code: ee[je]
                }))),
                je = {
                  errors: QQ(le.HRe),
                  offInStrict: QQ(le.sRe),
                  warnings: QQ(le.bRe),
                  variants: (0, De.c)(le),
                  validationModules: Qe,
                  features: le.features
                };
              return Qe.forEach(((ee, Qe) => {
                MQ.set(ee, {
                  pack: le,
                  index: Qe
                })
              })), Me = Qe.length > 0, je
            } finally {
              Me || le.free()
            }
          }(ee, Qe, je))),
          mapValidationMessage: (Qe, je) => {
            const le = MQ.get(Qe);
            if (!le) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return eQ(JSON.parse(nQ(ee, (() => le.pack.mapValidationMessage(le.index, je.lineNum, je.linePos, je.message, je.type)))))
          },
          JRe: Qe => nQ(ee, (() => function(ee, Qe) {
            const je = new Int32Array(Qe.length),
              le = [];
            return Qe.forEach(((ee, Qe) => {
              je[Qe] = ee.variants ? ee.variants.length : -1;
              for (const je of ee.variants ?? []) le.push((0, De.e)(je))
            })), QQ(ee.JRe(Qe.map((ee => ee.file)), Uint32Array.from(Qe, (ee => jQ(ee.line, "Diagnostic line"))), Qe.map((ee => ee.message)), je, Uint8Array.from(le)))
          }(ee, Qe))),
          Zk: Qe => nQ(ee, (() => ee.Zk(...lQ(Qe)))),
          get SHADER_PACK_HEADER_VERSION() {
            return je ??= nQ(ee, (() => ee.yRe())), je
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return le ??= nQ(ee, (() => {
              const Qe = ee.qRe();
              return ee.URe().map(((ee, je) => ({
                path: ee,
                source: Qe[je]
              })))
            })), le
          },
          IRe: Qe => nQ(ee, (() => ee.IRe(Qe))),
          resolveHeader: Qe => nQ(ee, (() => ee.CRe((0, De.e)(Qe)))),
          WRe: () => nQ(ee, (() => ee.WRe()))
        }, aQ.set(ee, Qe)
      }
      return Qe
    }
    var rQ = je(5372),
      oQ = je(976),
      KQ = je(5014);
    const iQ = "bloxdShaderPackWasmFailureReported";
    let AQ = null;

    function wQ() {
      return AQ ??= async function() {
        if ("undefined" === typeof WebAssembly) return fQ("unsupported", "This browser has no WebAssembly"), null;
        const ee = (0, KQ.loadShaderPackTextures)().then((() => !0), (ee => (console.error("Could not load the shader pack textures, so shader packs can't run", ee), !1)));
        try {
          await (0, oQ.o)();
          const Qe = await async function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ze;
            return YQ(await ee())
          }();
          return await ee ? Qe : null
        } catch (Qe) {
          const ee = Qe instanceof Error ? Qe.message : String(Qe);
          return fQ(rQ.b[Qe instanceof Ee ? Qe.stage : "instantiate"], ee), null
        }
      }(), AQ
    }

    function fQ(ee, Qe) {
      (0, rQ.g)(iQ, `Shader pack wasm ${ee}, so shader packs can't run: ${Qe}`, Qe, `shader_pack_${ee}`)
    }
  },
  8667: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_shader_pack_bg.10a78bacc9d03747c7d5.wasm"
  },
  8658: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(3003),
      Me = je(6681),
      ae = je(6669);

    function Re(ee, Qe) {
      const je = Object.prototype.hasOwnProperty.call(Me.e, ee) ? Me.e[ee]() : void 0;
      if (void 0 !== je) return {
        sha256: je,
        onMismatch: () => {
          (0, ae.x)(ee, Qe)
        },
        onReloaded: () => {
          (0, ae.x)(ee, "reload")
        }
      };
      throw new le.h(`${ee} has no release digest, so this build refuses it`)
    }
  },
  8669: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => te,
      c: () => Be,
      e: () => Ge,
      i: () => he
    });
    var le = je(8677);
    const Me = 8,
      ae = 3,
      Re = 1,
      ne = 2,
      Ye = 4,
      re = 8,
      oe = 16,
      Ke = 32,
      ie = 64,
      Ae = 128,
      we = 256,
      fe = 512,
      Ne = 1024,
      Pe = 2048,
      me = 16384,
      pe = 32768,
      ce = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", le.m, le.k];

    function ve(ee) {
      if (!ee) return 0;
      const Qe = ce.indexOf(ee);
      if (Qe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Qe
    }

    function Se(ee) {
      if (0 === ee) return null;
      const Qe = ce[ee];
      if (void 0 === Qe) throw new Error(`${ee} is not a shader pack hook function id`);
      return Qe
    }

    function he(ee) {
      const Qe = le.e.length;
      return {
        strict: ee >= Qe,
        program: le.e[ee % Qe]
      }
    }

    function Ge(ee) {
      return Number(ee.strict) * le.e.length + le.e.indexOf(ee.program)
    }

    function Fe(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ge(ee) {
      if (null === ee) return 0;
      if (ee === le.m) return we;
      if (ee === le.k) return fe;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function te(ee) {
      const Qe = {
        variantFlags: new Uint16Array(Me),
        hooks: new Uint8Array(Me * ae),
        moduleCodes: Array(Me).fill(""),
        reads: Array(2 * Me).fill("")
      };
      for (const je of ee) {
        const ee = Ge(je.key),
          le = (ee, Qe) => null === je.hooks.surface || je.reads.fragment.includes(ee) ? 0 : Qe;
        Qe.variantFlags[ee] = (je.sceneDepth ? Re : 0) | (je.movesVertices ? ne : 0) | (je.sunShadow ? Ye : 0) | (je.airShadow ? re : 0) | (je.discards ? oe : 0) | le("localPosition", Ke) | le("enchantSpeed", ie) | le("enchantTier", Ae) | ge(je.sky) | (je.noise ? Ne : 0) | (je.stars ? Pe : 0) | (je.texel ? me : 0) | (je.skyCells ? pe : 0), Qe.hooks[ee * ae] = ve(je.hooks.vertex), Qe.hooks[ee * ae + 1] = ve(je.hooks.surface), Qe.hooks[ee * ae + 2] = ve(je.hooks.light), Qe.moduleCodes[ee] = je.moduleCode, Qe.reads[2 * ee] = je.reads.vertex.join(" "), Qe.reads[2 * ee + 1] = je.reads.fragment.join(" ")
      }
      if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
        const je = Array(Me).fill("");
        for (const Qe of ee) je[Ge(Qe.key)] = Qe.retryModuleCode ?? "";
        Qe.moduleCodes.push(...je)
      }
      return Qe
    }

    function Be(ee) {
      const {
        hooks: Qe,
        moduleCodes: je,
        reads: Ke
      } = ee;
      return Array.from(ee.variantFlags, ((ee, ie) => {
        const Ae = ie * ae,
          ce = je[Me + ie];
        return {
          key: he(ie),
          hooks: {
            vertex: Se(Qe[Ae]),
            surface: Se(Qe[Ae + 1]),
            light: Se(Qe[Ae + 2])
          },
          moduleCode: je[ie],
          sceneDepth: 0 !== (ee & Re),
          sunShadow: 0 !== (ee & Ye),
          airShadow: 0 !== (ee & re),
          movesVertices: 0 !== (ee & ne),
          discards: 0 !== (ee & oe),
          sky: 0 !== (ee & we) ? le.m : 0 !== (ee & fe) ? le.k : null,
          noise: 0 !== (ee & Ne),
          stars: 0 !== (ee & Pe),
          texel: 0 !== (ee & me),
          skyCells: 0 !== (ee & pe),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(je[ie]),
          reads: {
            vertex: Fe(Ke[2 * ie]),
            fragment: Fe(Ke[2 * ie + 1])
          },
          ...ce ? {
            retryModuleCode: ce
          } : {}
        }
      }))
    }
  },
  8677: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      h: () => ae,
      k: () => Re,
      m: () => Me,
      q: () => re,
      r: () => oe,
      t: () => ne,
      x: () => Ye
    });
    const le = ["terrain", "liquid", "model", "sky"],
      Me = "bloxdSkyLight",
      ae = "bloxdSky",
      Re = "bloxdDefaultSkyLight";

    function ne() {
      const ee = [];
      for (const Qe of [!1, !0])
        for (const je of le) ee.push({
          strict: Qe,
          program: je
        });
      return ee
    }

    function Ye(ee) {
      return `${ee.strict?"strict":"allow"}.${ee.program}`
    }

    function re(ee) {
      return !ee.hooks.vertex && !ee.hooks.surface && !ee.hooks.light
    }

    function oe(ee, Qe) {
      return "off" !== Qe && (null === ee || ee.some((ee => ee.key.strict === ("strict" === Qe) && !re(ee))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);