export const id = 89;
export const ids = [89];
export const modules = {
  65152: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_recorder_bg.8a412db71743a86c5b85.wasm"
  },
  65145: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdRecorderWasmError: () => uO,
      RECORDER_MODULE_ID: () => TO,
      loadRecorderModule: () => NO,
      markRecorderTrapped: () => YO,
      prefetchRecorderModule: () => IO,
      recorderMemoryBytes: () => aO,
      unloadRecorderModule: () => XO
    });
    var kO = {};
    EO.r(kO), EO.d(kO, {
      wEO: () => LO,
      GV: () => oO,
      BE: () => zO,
      default: () => sO,
      initSync: () => jO,
      HE: () => nO,
      aOO: () => dO,
      HEO: () => BO
    });
    class LO {
      __destroy_into_raw() {
        this.__wbg_generation !== QO && VO("wEO");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, tO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== QO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        JO.FoQQ(OO, 0)
      }
      busy() {
        this.__wbg_generation !== QO && VO("wEO");
        return 0 !== JO.gTTt(this.__wbg_ptr)
      }
      command(OO, yO) {
        this.__wbg_generation !== QO && VO("wEO");
        return 0 !== JO.rn35(this.__wbg_ptr, OO, yO)
      }
      QEO(OO) {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.N7Lg(this.__wbg_ptr, OO) >>> 0
      }
      BEO() {
        this.__wbg_generation !== QO && VO("wEO"), JO.iDV1(this.__wbg_ptr)
      }
      dEO() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.a8UY(this.__wbg_ptr) >>> 0
      }
      nEO() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.b15S(this.__wbg_ptr)
      }
      VEO() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.Go06(this.__wbg_ptr) >>> 0
      }
      tEO() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.kLWs(this.__wbg_ptr) >>> 0
      }
      feed(OO) {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.Bn7e(this.__wbg_ptr, OO) >>> 0
      }
      constructor() {
        const OO = JO.tGLo();
        return this.__wbg_ptr = OO, this.__wbg_generation = QO, tO.register(this, this.__wbg_ptr, this), this
      }
      hEO() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.sVLG(this.__wbg_ptr) >>> 0
      }
      yLO() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.MRID(this.__wbg_ptr) >>> 0
      }
      zEO(OO, yO, EO) {
        this.__wbg_generation !== QO && VO("wEO");
        return 0 !== JO.eD6L(this.__wbg_ptr, OO, yO, EO)
      }
      stage(OO) {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.YI7c(this.__wbg_ptr, OO) >>> 0
      }
      step() {
        this.__wbg_generation !== QO && VO("wEO");
        return JO.IAAO(this.__wbg_ptr) >>> 0
      }
    }

    function zO(OO, yO) {
      const EO = function(OO, yO, EO) {
          if (void 0 === EO) {
            const EO = GO.encode(OO),
              kO = yO(EO.length, 1) >>> 0;
            return DO().subarray(kO, kO + EO.length).set(EO), pO = EO.length, kO
          }
          let kO = OO.length,
            LO = yO(kO, 1) >>> 0;
          const zO = DO();
          let nO = 0;
          for (; nO < kO; nO++) {
            const yO = OO.charCodeAt(nO);
            if (yO > 127) break;
            zO[LO + nO] = yO
          }
          if (nO !== kO) {
            0 !== nO && (OO = OO.slice(nO)), LO = EO(LO, kO, kO = nO + 3 * OO.length, 1) >>> 0;
            const yO = DO().subarray(LO + nO, LO + kO);
            nO += GO.encodeInto(OO, yO).written, LO = EO(LO, kO, nO, 1) >>> 0
          }
          return pO = nO, LO
        }(OO, JO.asxy, JO.lpBE),
        kO = pO,
        LO = JO.tuhb(EO, kO, yO);
      if (LO[1]) throw KO(LO[0])
    }

    function nO() {
      JO.KAd0()
    }

    function dO() {
      return JO.MHTi() >>> 0
    }

    function BO() {
      return KO(JO.h15d())
    }

    function HO() {
      return {
        __proto__: null,
        VCd4: {
          __proto__: null,
          HHAM: function(OO, yO) {
            return gO(Error(wO(OO, yO)))
          },
          Yl54: function() {
            return gO(JO.memory)
          },
          Pqss: function(OO, yO) {
            throw new Error(wO(OO, yO))
          },
          hvfz: function(OO, yO) {
            console.error(wO(OO, yO))
          },
          eWZt: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (LO.prototype[Symbol.dispose] = LO.prototype.free);
    let QO = 0;

    function hO(OO) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const yO = QO;
      return new FinalizationRegistry((EO => {
        yO === QO && void 0 !== JO && OO(EO)
      }))
    }

    function VO(OO) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${OO} was used after its instance was recycled (__wbg_reset)`)
    }
    let tO = hO((OO => JO.FoQQ(OO, 1)));

    function gO(OO) {
      RO === UO.length && UO.push(UO.length + 1);
      const yO = RO;
      return RO = UO[yO], UO[yO] = OO, yO
    }

    function wO(OO, yO) {
      return function(OO, yO) {
        fO += yO, fO >= FO && (cO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), cO.decode(), fO = yO);
        return cO.decode(DO().subarray(OO, OO + yO))
      }(OO >>> 0, yO)
    }
    let bO = null;

    function DO() {
      return null !== bO && 0 !== bO.byteLength || (bO = new Uint8Array(JO.memory.buffer)), bO
    }
    let UO = new Array(1024).fill(void 0);
    UO.push(void 0, null, !0, !1);
    let RO = UO.length;

    function KO(OO) {
      const yO = function(OO) {
        return UO[OO]
      }(OO);
      return function(OO) {
        OO < 1028 || (UO[OO] = RO, RO = OO)
      }(OO), yO
    }
    let cO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    cO.decode();
    const FO = 2146435072;
    let fO = 0;
    const GO = new TextEncoder;
    "encodeInto" in GO || (GO.encodeInto = function(OO, yO) {
      const EO = GO.encode(OO);
      return yO.set(EO), {
        read: OO.length,
        written: EO.length
      }
    });
    let ZO, vO, JO, pO = 0;

    function mO(OO, yO) {
      return vO = OO, JO = OO.exports, ZO = yO, bO = null, JO.X7r6(), JO
    }

    function jO(OO) {
      if (void 0 !== JO) return JO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const yO = HO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return mO(new WebAssembly.Instance(OO, yO), OO)
    }
    async function sO(OO) {
      if (void 0 !== JO) return JO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const yO = HO();
      ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
      const {
        instance: EO,
        module: kO
      } = await async function(OO, yO) {
        if ("function" === typeof Response && OO instanceof Response) {
          if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(OO, yO)
          } catch (EO) {
            if (! function(OO) {
                switch (OO) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(OO.type) || "application/wasm" === OO.headers.get("Content-Type")) throw EO;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", EO)
          }
          const kO = await OO.arrayBuffer();
          return await WebAssembly.instantiate(kO, yO)
        } {
          const EO = await WebAssembly.instantiate(OO, yO);
          return EO instanceof WebAssembly.Instance ? {
            instance: EO,
            module: OO
          } : EO
        }
      }(await OO, yO);
      return mO(EO, kO)
    }

    function oO() {
      JO = void 0, vO = void 0, bO = null, UO = new Array(1024).fill(void 0), UO.push(void 0, null, !0, !1), RO = UO.length, QO++, tO = hO((OO => JO.FoQQ(OO, 1)))
    }
    var iO = EO(3174),
      lO = EO(9171);
    const TO = 2;
    class uO extends Error {
      stage;
      constructor(OO, yO) {
        super((0, iO.w)(OO, yO), {
          cause: yO
        }), this.name = "BloxdRecorderWasmError", this.stage = OO
      }
    }
    let qO = null;
    const xO = function(OO) {
      let yO = null,
        EO = null,
        kO = null,
        LO = null;
      const zO = async () => {
        let EO = null;
        try {
          return EO = yO ??= (0, iO.x)(OO.url(), (0, lO.e)(OO.name, "optional")), await EO
        } catch (kO) {
          throw yO === EO && (yO = null), OO.error((0, iO.B)(kO), kO)
        }
      };
      return {
        load: () => {
          if (LO) return Promise.reject(LO);
          if (EO) return EO;
          const yO = (async () => {
            const yO = await zO();
            try {
              await OO.init(yO)
            } catch (EO) {
              throw OO.error("instantiate", EO)
            }
            return OO.bindings
          })();
          EO = yO, kO = yO;
          const nO = () => {
            kO === yO && (kO = null)
          };
          return yO.then(nO, (() => {
            nO(), EO === yO && (EO = null)
          })), yO
        },
        prefetch: async () => {
          LO || EO || await zO()
        },
        markTrapped: yO => (LO ??= OO.error("call", yO), LO),
        unload: () => {
          LO || !OO.reset || kO || (OO.reset(), EO = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new EO.U(EO(65152)),
      init: async OO => {
        await sO({
          module_or_path: OO
        }), qO = BO()
      },
      bindings: kO,
      error: (OO, yO) => new uO(OO, yO),
      reset: () => {
        oO(), qO = null
      }
    });

    function NO() {
      return xO.load()
    }

    function IO() {
      return xO.prefetch()
    }

    function YO(OO) {
      return xO.markTrapped(OO)
    }

    function XO() {
      xO.unload()
    }

    function aO() {
      return qO?.buffer.byteLength ?? 0
    }
  },
  9171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(3174);
    const LO = {
      bloxd_wasm: () => "0becbf2fcab4ae63aa95d6d1122e0ddde2d2ba09f9cb84769171a6ef53ebdb5c",
      bloxd_wasm_client: () => "afbca679ee0214b0077dbcc6278411a149f6b40ee1b08dee53938468278cec54",
      bloxd_wasm_workers: () => "78e1798ff8cad3c813c01d2e763ae3692b37819667193fb6e257a27f1089b18c",
      bloxd_wasm_models: () => "670b7b6356431cb55a7a2899bff1dd38d2bf2fd1528b40a6fc115b547c907756",
      bloxd_wasm_webgpu: () => "d9b6d09288632d08d3b9a56c6f72ab04f17a564ae7b5729b39d5e6c57f0f59e3",
      bloxd_wasm_webgl: () => "ffc161399f28fdafd5943f28d1ee9a378a96906ec3db9b2b4fcff1401e7e3aae",
      bloxd_wasm_webgl1: () => "82a12ac5223486bc910e2764ade1716a96fc6a7e420df92058afd5346c2fcadf",
      bloxd_wasm_replay: () => "ec8463b448f1dfc6d202335a885c8a49858a1e449d28f65607741b5027920591",
      bloxd_wasm_recorder: () => "cc263febe8934e870025af424f4636ca3b97b51a78e5ff0a4d722aaf7db3efeb",
      bloxd_wasm_anim: () => "effcbe7a2d441157c9ad69a25bda4362ce049c6058e53a88af1406e1ec266d2e",
      bloxd_wasm_textures: () => "88cf31f4fa68d99e014fa5879a4910116feb71b2cac9ecce4a7249a1205a613a",
      bloxd_wasm_shader_pack: () => "893ed599ab4147cad29fbee47cf87a35de0b80b85876ee423d110f6fbdefc785"
    };
    var zO = EO(7087);

    function nO(OO, yO) {
      const EO = Object.prototype.hasOwnProperty.call(LO, OO) ? LO[OO]() : void 0;
      if (void 0 !== EO) return {
        sha256: EO,
        onMismatch: () => {
          (0, zO.n)(OO, yO)
        },
        onReloaded: () => {
          (0, zO.n)(OO, "reload")
        }
      };
      throw new kO.k(`${OO} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);