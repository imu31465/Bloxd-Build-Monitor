export const id = 86;
export const ids = [86];
export const modules = {
  68189: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_recorder_bg.878f387154c93b8a3be5.wasm"
  },
  68181: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdRecorderWasmError: () => qe,
      RECORDER_MODULE_ID: () => Ue,
      loadRecorderModule: () => Ce,
      markRecorderTrapped: () => Ie,
      prefetchRecorderModule: () => ye,
      recorderMemoryBytes: () => se,
      unloadRecorderModule: () => He
    });
    var le = {};
    je.r(le), je.d(le, {
      wre: () => Me,
      Joe: () => ze,
      Lo: () => ae,
      default: () => Be,
      initSync: () => te,
      Do: () => Re,
      lYe: () => ne,
      nre: () => Ye
    });
    class Me {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, oe.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        Ge.W28y(ee, 0)
      }
      busy() {
        return 0 !== Ge.ZZaF(this.__wbg_ptr)
      }
      command(ee, Qe) {
        return 0 !== Ge.t6Wo(this.__wbg_ptr, ee, Qe)
      }
      Yre(ee) {
        return Ge.JDtS(this.__wbg_ptr, ee) >>> 0
      }
      Rre() {
        Ge.yPRI(this.__wbg_ptr)
      }
      Mre() {
        return Ge.iJeB(this.__wbg_ptr) >>> 0
      }
      lre() {
        return Ge.cE2S(this.__wbg_ptr)
      }
      Kre() {
        return Ge.nNWX(this.__wbg_ptr) >>> 0
      }
      ire() {
        return Ge.eeLo(this.__wbg_ptr) >>> 0
      }
      feed(ee) {
        return Ge.jsyh(this.__wbg_ptr, ee) >>> 0
      }
      constructor() {
        const ee = Ge.Xz9s();
        return this.__wbg_ptr = ee, oe.register(this, this.__wbg_ptr, this), this
      }
      rre() {
        return Ge.wqsL(this.__wbg_ptr) >>> 0
      }
      Woe() {
        return Ge.rZYW(this.__wbg_ptr) >>> 0
      }
      jre(ee, Qe, je) {
        return 0 !== Ge.lGKG(this.__wbg_ptr, ee, Qe, je)
      }
      stage(ee) {
        return Ge.plAh(this.__wbg_ptr, ee) >>> 0
      }
      step() {
        return Ge.Nzgy(this.__wbg_ptr) >>> 0
      }
    }

    function ae(ee, Qe) {
      const je = function(ee, Qe, je) {
          if (void 0 === je) {
            const je = ve.encode(ee),
              le = Qe(je.length, 1) >>> 0;
            return we().subarray(le, le + je.length).set(je), Fe = je.length, le
          }
          let le = ee.length,
            Me = Qe(le, 1) >>> 0;
          const ae = we();
          let Re = 0;
          for (; Re < le; Re++) {
            const Qe = ee.charCodeAt(Re);
            if (Qe > 127) break;
            ae[Me + Re] = Qe
          }
          if (Re !== le) {
            0 !== Re && (ee = ee.slice(Re)), Me = je(Me, le, le = Re + 3 * ee.length, 1) >>> 0;
            const Qe = we().subarray(Me + Re, Me + le);
            Re += ve.encodeInto(ee, Qe).written, Me = je(Me, le, Re, 1) >>> 0
          }
          return Fe = Re, Me
        }(ee, Ge.cwoG, Ge.MQvt),
        le = Fe,
        Me = Ge.uvNp(je, le, Qe);
      if (Me[1]) throw Pe(Me[0])
    }

    function Re() {
      Ge.v8jy()
    }

    function ne() {
      return Ge.ROqB() >>> 0
    }

    function Ye() {
      return Pe(Ge.nc66())
    }

    function re() {
      return {
        __proto__: null,
        bRrY: {
          __proto__: null,
          cqDY: function(ee, Qe) {
            return Ke(Error(ie(ee, Qe)))
          },
          ZxYZ: function() {
            return Ke(Ge.memory)
          },
          mgvG: function(ee, Qe) {
            throw new Error(ie(ee, Qe))
          },
          CCU0: function(ee, Qe) {
            console.error(ie(ee, Qe))
          },
          qYRv: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Me.prototype[Symbol.dispose] = Me.prototype.free);
    const oe = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => Ge?.__wbg_recordermodule_free(ee, 1)));

    function Ke(ee) {
      Ne === fe.length && fe.push(fe.length + 1);
      const Qe = Ne;
      return Ne = fe[Qe], fe[Qe] = ee, Qe
    }

    function ie(ee, Qe) {
      return function(ee, Qe) {
        ce += Qe, ce >= pe && (me = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), me.decode(), ce = Qe);
        return me.decode(we().subarray(ee, ee + Qe))
      }(ee >>> 0, Qe)
    }
    let Ae = null;

    function we() {
      return null !== Ae && 0 !== Ae.byteLength || (Ae = new Uint8Array(Ge.memory.buffer)), Ae
    }
    let fe = new Array(1024).fill(void 0);
    fe.push(void 0, null, !0, !1);
    let Ne = fe.length;

    function Pe(ee) {
      const Qe = function(ee) {
        return fe[ee]
      }(ee);
      return function(ee) {
        ee < 1028 || (fe[ee] = Ne, Ne = ee)
      }(ee), Qe
    }
    let me = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    me.decode();
    const pe = 2146435072;
    let ce = 0;
    const ve = new TextEncoder;
    "encodeInto" in ve || (ve.encodeInto = function(ee, Qe) {
      const je = ve.encode(ee);
      return Qe.set(je), {
        read: ee.length,
        written: je.length
      }
    });
    let Se, he, Ge, Fe = 0;

    function ge(ee, Qe) {
      return he = ee, Ge = ee.exports, Se = Qe, Ae = null, Ge.VI9R(), Ge
    }

    function te(ee) {
      if (void 0 !== Ge) return Ge;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qe = re();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return ge(new WebAssembly.Instance(ee, Qe), ee)
    }
    async function Be(ee) {
      if (void 0 !== Ge) return Ge;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qe = re();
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
      return ge(je, le)
    }

    function ze() {
      Ge = void 0, he = void 0, Ae = null, fe = new Array(1024).fill(void 0), fe.push(void 0, null, !0, !1), Ne = fe.length
    }
    var Le = je(3003),
      Te = je(8658);
    const Ue = 2;
    class qe extends Error {
      stage;
      constructor(ee, Qe) {
        super((0, Le.E)(ee, Qe), {
          cause: Qe
        }), this.name = "BloxdRecorderWasmError", this.stage = ee
      }
    }
    let Je = null;
    const We = function(ee) {
      let Qe = null,
        je = null,
        le = null,
        Me = null;
      const ae = async () => {
        let je = null;
        try {
          return je = Qe ??= (0, Le.F)(ee.url(), (0, Te.e)(ee.name, "optional")), await je
        } catch (le) {
          throw Qe === je && (Qe = null), ee.error((0, Le.I)(le), le)
        }
      };
      return {
        load: () => {
          if (Me) return Promise.reject(Me);
          if (je) return je;
          const Qe = (async () => {
            const Qe = await ae();
            try {
              await ee.init(Qe)
            } catch (je) {
              throw ee.error("instantiate", je)
            }
            return ee.bindings
          })();
          je = Qe, le = Qe;
          const Re = () => {
            le === Qe && (le = null)
          };
          return Qe.then(Re, (() => {
            Re(), je === Qe && (je = null)
          })), Qe
        },
        prefetch: async () => {
          Me || je || await ae()
        },
        markTrapped: Qe => (Me ??= ee.error("call", Qe), Me),
        unload: () => {
          Me || !ee.reset || le || (ee.reset(), je = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new je.U(je(68189)),
      init: async ee => {
        await Be({
          module_or_path: ee
        }), Je = Ye()
      },
      bindings: le,
      error: (ee, Qe) => new qe(ee, Qe),
      reset: () => {
        ze(), Je = null
      }
    });

    function Ce() {
      return We.load()
    }

    function ye() {
      return We.prefetch()
    }

    function Ie(ee) {
      return We.markTrapped(ee)
    }

    function He() {
      We.unload()
    }

    function se() {
      return Je?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);