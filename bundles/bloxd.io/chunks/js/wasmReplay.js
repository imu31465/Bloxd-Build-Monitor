export const id = 95;
export const ids = [95];
export const modules = {
  65878: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_replay_bg.4df2ed4bebf81458a831.wasm"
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
  65872: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdReplayWasmError: () => Ee,
      loadReplayModule: () => Ce,
      markReplayTrapped: () => ie,
      replayMemoryBytes: () => Ie,
      unloadReplayModule: () => fe
    });
    var Me = {};
    Ne.r(Me), Ne.d(Me, {
      uNe: () => qe,
      iR: () => ne,
      me: () => ye,
      default: () => Ae,
      initSync: () => pe,
      We: () => Ye,
      wee: () => te,
      HNe: () => le
    });
    class qe {
      __destroy_into_raw() {
        this.__wbg_generation !== Qe && Re("uNe");
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Le.unregister(this), ee
      }
      free() {
        if (this.__wbg_generation !== Qe) return void(this.__wbg_ptr = 0);
        const ee = this.__destroy_into_raw();
        De.BWf5(ee, 0)
      }
      VNe(ee, Pe, Ne, Me, qe, ye) {
        this.__wbg_generation !== Qe && Re("uNe"), De.Wl49(this.__wbg_ptr, ee, Pe, Ne, Me, qe, ye)
      }
      close() {
        this.__wbg_generation !== Qe && Re("uNe"), De.gTVc(this.__wbg_ptr)
      }
      crop(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe"), De.aEs9(this.__wbg_ptr, ee, Pe)
      }
      ZNe(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe"), De.ELJD(this.__wbg_ptr, ee, Pe)
      }
      KNe() {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.LxRb(this.__wbg_ptr) >>> 0
      }
      jNe() {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.cOlc(this.__wbg_ptr) >>> 0
      }
      zNe() {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.Nlsc(this.__wbg_ptr) >>> 0
      }
      WNe() {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.fNsr(this.__wbg_ptr) >>> 0
      }
      SNe(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe"), De.n5Eb(this.__wbg_ptr, ee, Pe)
      }
      constructor() {
        const ee = De.PKpU();
        return this.__wbg_ptr = ee, this.__wbg_generation = Qe, Le.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Qe && Re("uNe"), De.TQvQ(this.__wbg_ptr)
      }
      LNe() {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.HTMr(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Qe && Re("uNe"), De.JhX5(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Qe && Re("uNe"), De.rOUx(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.v0pD(this.__wbg_ptr) >>> 0
      }
      kNe() {
        this.__wbg_generation !== Qe && Re("uNe"), De.fYLm(this.__wbg_ptr)
      }
      seek(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe"), De.wmFU(this.__wbg_ptr, ee, Pe)
      }
      JNe(ee) {
        this.__wbg_generation !== Qe && Re("uNe"), De.rvS9(this.__wbg_ptr, ee)
      }
      XNe(ee) {
        this.__wbg_generation !== Qe && Re("uNe");
        const Pe = Fe(ee, De.qLSF, De.ztLJ),
          Ne = Je;
        De.Q0d1(this.__wbg_ptr, Pe, Ne)
      }
      FNe(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe");
        const Ne = function(ee, Pe) {
            const Ne = Pe(8 * ee.length, 8) >>> 0;
            return function() {
              null !== he && 0 !== he.byteLength || (he = new Float64Array(De.memory.buffer));
              return he
            }().set(ee, Ne / 8), Je = ee.length, Ne
          }(Pe, De.qLSF),
          Me = Je;
        De.FRjN(this.__wbg_ptr, ee, Ne, Me)
      }
      dNe(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe"), De.DMTu(this.__wbg_ptr, ee, Pe)
      }
      DNe(ee) {
        this.__wbg_generation !== Qe && Re("uNe"), De.KhRm(this.__wbg_ptr, ee)
      }
      stage(ee) {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.U5xK(this.__wbg_ptr, ee) >>> 0
      }
      step(ee, Pe) {
        this.__wbg_generation !== Qe && Re("uNe");
        return De.GrEZ(this.__wbg_ptr, ee, Pe) >>> 0
      }
    }

    function ye(ee, Pe) {
      const Ne = Fe(ee, De.qLSF, De.ztLJ),
        Me = Je,
        qe = De.yfz7(Ne, Me, Pe);
      if (qe[1]) throw Se(qe[0])
    }

    function Ye() {
      De.OxJw()
    }

    function te() {
      return De.gCcl() >>> 0
    }

    function le() {
      return Se(De.vBJk())
    }

    function se() {
      return {
        __proto__: null,
        Daf0: {
          __proto__: null,
          Fyqz: function(ee, Pe) {
            return me(Error(ue(ee, Pe)))
          },
          kzBm: function() {
            return me(De.memory)
          },
          mEze: function(ee, Pe) {
            throw new Error(ue(ee, Pe))
          },
          FPVr: function(ee, Pe) {
            console.error(ue(ee, Pe))
          },
          zupx: function() {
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
        Pe === Qe && void 0 !== De && ee(Ne)
      }))
    }

    function Re(ee) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ee} was used after its instance was recycled (__wbg_reset)`)
    }
    let Le = xe((ee => De.BWf5(ee, 1)));

    function me(ee) {
      Ve === de.length && de.push(de.length + 1);
      const Pe = Ve;
      return Ve = de[Pe], de[Pe] = ee, Pe
    }
    let he = null;

    function ue(ee, Pe) {
      return function(ee, Pe) {
        Ke += Pe, Ke >= je && (Ze = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ze.decode(), Ke = Pe);
        return Ze.decode(Xe().subarray(ee, ee + Pe))
      }(ee >>> 0, Pe)
    }
    let He = null;

    function Xe() {
      return null !== He && 0 !== He.byteLength || (He = new Uint8Array(De.memory.buffer)), He
    }
    let de = new Array(1024).fill(void 0);
    de.push(void 0, null, !0, !1);
    let Ve = de.length;

    function Fe(ee, Pe, Ne) {
      if (void 0 === Ne) {
        const Ne = ze.encode(ee),
          Me = Pe(Ne.length, 1) >>> 0;
        return Xe().subarray(Me, Me + Ne.length).set(Ne), Je = Ne.length, Me
      }
      let Me = ee.length,
        qe = Pe(Me, 1) >>> 0;
      const ye = Xe();
      let Ye = 0;
      for (; Ye < Me; Ye++) {
        const Pe = ee.charCodeAt(Ye);
        if (Pe > 127) break;
        ye[qe + Ye] = Pe
      }
      if (Ye !== Me) {
        0 !== Ye && (ee = ee.slice(Ye)), qe = Ne(qe, Me, Me = Ye + 3 * ee.length, 1) >>> 0;
        const Pe = Xe().subarray(qe + Ye, qe + Me);
        Ye += ze.encodeInto(ee, Pe).written, qe = Ne(qe, Me, Ye, 1) >>> 0
      }
      return Je = Ye, qe
    }

    function Se(ee) {
      const Pe = function(ee) {
        return de[ee]
      }(ee);
      return function(ee) {
        ee < 1028 || (de[ee] = Ve, Ve = ee)
      }(ee), Pe
    }
    let Ze = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ze.decode();
    const je = 2146435072;
    let Ke = 0;
    const ze = new TextEncoder;
    "encodeInto" in ze || (ze.encodeInto = function(ee, Pe) {
      const Ne = ze.encode(ee);
      return Pe.set(Ne), {
        read: ee.length,
        written: Ne.length
      }
    });
    let We, ke, De, Je = 0;

    function ve(ee, Pe) {
      return ke = ee, De = ee.exports, We = Pe, he = null, He = null, De.XTkq(), De
    }

    function pe(ee) {
      if (void 0 !== De) return De;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pe = se();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return ve(new WebAssembly.Instance(ee, Pe), ee)
    }
    async function Ae(ee) {
      if (void 0 !== De) return De;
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
      return ve(Ne, Me)
    }

    function ne() {
      De = void 0, ke = void 0, he = null, He = null, de = new Array(1024).fill(void 0), de.push(void 0, null, !0, !1), Ve = de.length, Qe++, Le = xe((ee => De.BWf5(ee, 1)))
    }
    var Ue = Ne(3402),
      we = Ne(10224);
    class Ee extends Error {
      stage;
      constructor(ee, Pe) {
        super((0, Ue.r)(ee, Pe), {
          cause: Pe
        }), this.name = "BloxdReplayWasmError", this.stage = ee
      }
    }
    let Te = null,
      oe = null,
      ge = Promise.resolve(),
      Ge = 0,
      re = null,
      Be = null;

    function Ce() {
      if (Be) return Promise.reject(Be);
      if (oe) return oe;
      const ee = Ge,
        Pe = ge,
        qe = (async () => {
          let qe;
          await Pe, Te ??= (0, Ue.v)(new Ne.U(Ne(65878)), (0, we.e)("bloxd_wasm_replay", "optional"));
          try {
            qe = await Te
          } catch (ye) {
            throw Te = null, new Ee((0, Ue.A)(ye), ye)
          }
          if (ee !== Ge) throw new Ee("instantiate", new Error("unloaded while loading"));
          try {
            await Ae({
              module_or_path: qe
            })
          } catch (ye) {
            throw ne(), new Ee("instantiate", ye)
          }
          if (ee !== Ge) throw ne(), new Ee("instantiate", new Error("unloaded while loading"));
          return re = le(), Me
        })();
      return oe = qe, ge = qe.catch((() => {})), qe.catch((() => {
        oe === qe && (oe = null)
      })), qe
    }

    function fe() {
      Be || Oe()
    }

    function Ie() {
      return re?.buffer.byteLength ?? 0
    }

    function ie(ee) {
      return Be || (Be = new Ee("call", ee), Oe()), Be
    }

    function Oe() {
      Ge++, ne(), oe = null, re = null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);