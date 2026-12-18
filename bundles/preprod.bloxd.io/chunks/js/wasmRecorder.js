export const id = 94;
export const ids = [94];
export const modules = {
  65866: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_recorder_bg.ccb7b57fe03742cdbe18.wasm"
  },
  65859: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdRecorderWasmError: () => we,
      RECORDER_MODULE_ID: () => Ue,
      loadRecorderModule: () => oe,
      markRecorderTrapped: () => Ge,
      prefetchRecorderModule: () => ge,
      recorderMemoryBytes: () => Be,
      unloadRecorderModule: () => re
    });
    var Me = {};
    Ne.r(Me), Ne.d(Me, {
      RNe: () => qe,
      iR: () => pe,
      me: () => ye,
      default: () => ve,
      initSync: () => Je,
      We: () => Ye,
      wee: () => te,
      QNe: () => le
    });
    class qe {
      __destroy_into_raw() {
        this.__wbg_generation !== Qe && Re("RNe");
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Le.unregister(this), ee
      }
      free() {
        if (this.__wbg_generation !== Qe) return void(this.__wbg_ptr = 0);
        const ee = this.__destroy_into_raw();
        We.LbRm(ee, 0)
      }
      busy() {
        this.__wbg_generation !== Qe && Re("RNe");
        return 0 !== We.k7nP(this.__wbg_ptr)
      }
      command(ee, Pe) {
        this.__wbg_generation !== Qe && Re("RNe");
        return 0 !== We.HwK8(this.__wbg_ptr, ee, Pe)
      }
      xNe(ee) {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.YJDC(this.__wbg_ptr, ee) >>> 0
      }
      sNe() {
        this.__wbg_generation !== Qe && Re("RNe"), We.izXH(this.__wbg_ptr)
      }
      lNe() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.y4Vs(this.__wbg_ptr) >>> 0
      }
      tNe() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.yQLX(this.__wbg_ptr)
      }
      mNe() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.wBLj(this.__wbg_ptr) >>> 0
      }
      hNe() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.cW8b(this.__wbg_ptr) >>> 0
      }
      feed(ee) {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.wxpu(this.__wbg_ptr, ee) >>> 0
      }
      constructor() {
        const ee = We.kiFE();
        return this.__wbg_ptr = ee, this.__wbg_generation = Qe, Le.register(this, this.__wbg_ptr, this), this
      }
      LNe() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.uynT(this.__wbg_ptr) >>> 0
      }
      cMe() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.rR5Y(this.__wbg_ptr) >>> 0
      }
      YNe(ee, Pe, Ne) {
        this.__wbg_generation !== Qe && Re("RNe");
        return 0 !== We.ESkk(this.__wbg_ptr, ee, Pe, Ne)
      }
      stage(ee) {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.mIWs(this.__wbg_ptr, ee) >>> 0
      }
      step() {
        this.__wbg_generation !== Qe && Re("RNe");
        return We.PJyo(this.__wbg_ptr) >>> 0
      }
    }

    function ye(ee, Pe) {
      const Ne = function(ee, Pe, Ne) {
          if (void 0 === Ne) {
            const Ne = je.encode(ee),
              Me = Pe(Ne.length, 1) >>> 0;
            return He().subarray(Me, Me + Ne.length).set(Ne), ke = Ne.length, Me
          }
          let Me = ee.length,
            qe = Pe(Me, 1) >>> 0;
          const ye = He();
          let Ye = 0;
          for (; Ye < Me; Ye++) {
            const Pe = ee.charCodeAt(Ye);
            if (Pe > 127) break;
            ye[qe + Ye] = Pe
          }
          if (Ye !== Me) {
            0 !== Ye && (ee = ee.slice(Ye)), qe = Ne(qe, Me, Me = Ye + 3 * ee.length, 1) >>> 0;
            const Pe = He().subarray(qe + Ye, qe + Me);
            Ye += je.encodeInto(ee, Pe).written, qe = Ne(qe, Me, Ye, 1) >>> 0
          }
          return ke = Ye, qe
        }(ee, We.chNT, We.dgTg),
        Me = ke,
        qe = We.Min6(Ne, Me, Pe);
      if (qe[1]) throw Ve(qe[0])
    }

    function Ye() {
      We.uFQW()
    }

    function te() {
      return We.fBeC() >>> 0
    }

    function le() {
      return Ve(We.h38F())
    }

    function se() {
      return {
        __proto__: null,
        WUh7: {
          __proto__: null,
          hl7v: function(ee, Pe) {
            return me(Error(he(ee, Pe)))
          },
          FaGT: function() {
            return me(We.memory)
          },
          KHTy: function(ee, Pe) {
            throw new Error(he(ee, Pe))
          },
          buWw: function(ee, Pe) {
            console.error(he(ee, Pe))
          },
          nG4N: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (qe.prototype[Symbol.dispose] = qe.prototype.free);
    let Qe = 0;

    function xe(ee) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Pe = Qe;
      return new FinalizationRegistry((Ne => {
        Pe === Qe && void 0 !== We && ee(Ne)
      }))
    }

    function Re(ee) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ee} was used after its instance was recycled (__wbg_reset)`)
    }
    let Le = xe((ee => We.LbRm(ee, 1)));

    function me(ee) {
      de === Xe.length && Xe.push(Xe.length + 1);
      const Pe = de;
      return de = Xe[Pe], Xe[Pe] = ee, Pe
    }

    function he(ee, Pe) {
      return function(ee, Pe) {
        Ze += Pe, Ze >= Se && (Fe = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Fe.decode(), Ze = Pe);
        return Fe.decode(He().subarray(ee, ee + Pe))
      }(ee >>> 0, Pe)
    }
    let ue = null;

    function He() {
      return null !== ue && 0 !== ue.byteLength || (ue = new Uint8Array(We.memory.buffer)), ue
    }
    let Xe = new Array(1024).fill(void 0);
    Xe.push(void 0, null, !0, !1);
    let de = Xe.length;

    function Ve(ee) {
      const Pe = function(ee) {
        return Xe[ee]
      }(ee);
      return function(ee) {
        ee < 1028 || (Xe[ee] = de, de = ee)
      }(ee), Pe
    }
    let Fe = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Fe.decode();
    const Se = 2146435072;
    let Ze = 0;
    const je = new TextEncoder;
    "encodeInto" in je || (je.encodeInto = function(ee, Pe) {
      const Ne = je.encode(ee);
      return Pe.set(Ne), {
        read: ee.length,
        written: Ne.length
      }
    });
    let Ke, ze, We, ke = 0;

    function De(ee, Pe) {
      return ze = ee, We = ee.exports, Ke = Pe, ue = null, We.N5nj(), We
    }

    function Je(ee) {
      if (void 0 !== We) return We;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pe = se();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return De(new WebAssembly.Instance(ee, Pe), ee)
    }
    async function ve(ee) {
      if (void 0 !== We) return We;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Pe = se();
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
      return De(Ne, Me)
    }

    function pe() {
      We = void 0, ze = void 0, ue = null, Xe = new Array(1024).fill(void 0), Xe.push(void 0, null, !0, !1), de = Xe.length, Qe++, Le = xe((ee => We.LbRm(ee, 1)))
    }
    var Ae = Ne(3402),
      ne = Ne(10224);
    const Ue = 2;
    class we extends Error {
      stage;
      constructor(ee, Pe) {
        super((0, Ae.r)(ee, Pe), {
          cause: Pe
        }), this.name = "BloxdRecorderWasmError", this.stage = ee
      }
    }
    let Ee = null;
    const Te = function(ee) {
      let Pe = null,
        Ne = null,
        Me = null,
        qe = null;
      const ye = async () => {
        let Ne = null;
        try {
          return Ne = Pe ??= (0, Ae.v)(ee.url(), (0, ne.e)(ee.name, "optional")), await Ne
        } catch (Me) {
          throw Pe === Ne && (Pe = null), ee.error((0, Ae.A)(Me), Me)
        }
      };
      return {
        load: () => {
          if (qe) return Promise.reject(qe);
          if (Ne) return Ne;
          const Pe = (async () => {
            const Pe = await ye();
            try {
              await ee.init(Pe)
            } catch (Ne) {
              throw ee.error("instantiate", Ne)
            }
            return ee.bindings
          })();
          Ne = Pe, Me = Pe;
          const Ye = () => {
            Me === Pe && (Me = null)
          };
          return Pe.then(Ye, (() => {
            Ye(), Ne === Pe && (Ne = null)
          })), Pe
        },
        prefetch: async () => {
          qe || Ne || await ye()
        },
        markTrapped: Pe => (qe ??= ee.error("call", Pe), qe),
        unload: () => {
          qe || !ee.reset || Me || (ee.reset(), Ne = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Ne.U(Ne(65866)),
      init: async ee => {
        await ve({
          module_or_path: ee
        }), Ee = le()
      },
      bindings: Me,
      error: (ee, Pe) => new we(ee, Pe),
      reset: () => {
        pe(), Ee = null
      }
    });

    function oe() {
      return Te.load()
    }

    function ge() {
      return Te.prefetch()
    }

    function Ge(ee) {
      return Te.markTrapped(ee)
    }

    function re() {
      Te.unload()
    }

    function Be() {
      return Ee?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);