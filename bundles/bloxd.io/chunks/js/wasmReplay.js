export const id = 90;
export const ids = [90];
export const modules = {
  65166: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_replay_bg.ab45423058c1c2958fa4.wasm"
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
  },
  65157: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdReplayWasmError: () => qO,
      loadReplayModule: () => CO,
      markReplayTrapped: () => WO,
      replayMemoryBytes: () => rO,
      unloadReplayModule: () => PO
    });
    var kO = {};
    EO.r(kO), EO.d(kO, {
      bEO: () => LO,
      GV: () => lO,
      BE: () => zO,
      default: () => iO,
      initSync: () => oO,
      HE: () => nO,
      aOO: () => dO,
      DEO: () => BO
    });
    class LO {
      __destroy_into_raw() {
        this.__wbg_generation !== QO && VO("bEO");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, tO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== QO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        mO.lYDl(OO, 0)
      }
      KEO(OO, yO, EO, kO, LO, zO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.qB1A(this.__wbg_ptr, OO, yO, EO, kO, LO, zO)
      }
      close() {
        this.__wbg_generation !== QO && VO("bEO"), mO.AIB8(this.__wbg_ptr)
      }
      crop(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.oY3t(this.__wbg_ptr, OO, yO)
      }
      fEO(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.gVo9(this.__wbg_ptr, OO, yO)
      }
      ZEO() {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.f3Vr(this.__wbg_ptr) >>> 0
      }
      GEO() {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.rQhZ(this.__wbg_ptr) >>> 0
      }
      vEO() {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.qGo2(this.__wbg_ptr) >>> 0
      }
      JEO() {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.lHgH(this.__wbg_ptr) >>> 0
      }
      FEO(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.Vq0R(this.__wbg_ptr, OO, yO)
      }
      constructor() {
        const OO = mO.nvSE();
        return this.__wbg_ptr = OO, this.__wbg_generation = QO, tO.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== QO && VO("bEO"), mO.uf9l(this.__wbg_ptr)
      }
      hEO() {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.PpJh(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== QO && VO("bEO"), mO.tNmh(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== QO && VO("bEO"), mO.pU8r(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.IlHX(this.__wbg_ptr) >>> 0
      }
      pEO() {
        this.__wbg_generation !== QO && VO("bEO"), mO.EmF8(this.__wbg_ptr)
      }
      seek(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.h4CA(this.__wbg_ptr, OO, yO)
      }
      sEO(OO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.X85F(this.__wbg_ptr, OO)
      }
      UEO(OO) {
        this.__wbg_generation !== QO && VO("bEO");
        const yO = cO(OO, mO.ctrg, mO.feO5),
          EO = jO;
        mO.QkrH(this.__wbg_ptr, yO, EO)
      }
      cEO(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO");
        const EO = function(OO, yO) {
            const EO = yO(8 * OO.length, 8) >>> 0;
            return function() {
              null !== wO && 0 !== wO.byteLength || (wO = new Float64Array(mO.memory.buffer));
              return wO
            }().set(OO, EO / 8), jO = OO.length, EO
          }(yO, mO.ctrg),
          kO = jO;
        mO.xOPj(this.__wbg_ptr, OO, EO, kO)
      }
      REO(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.u5gx(this.__wbg_ptr, OO, yO)
      }
      jEO(OO) {
        this.__wbg_generation !== QO && VO("bEO"), mO.Kwp8(this.__wbg_ptr, OO)
      }
      stage(OO) {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.AZ28(this.__wbg_ptr, OO) >>> 0
      }
      step(OO, yO) {
        this.__wbg_generation !== QO && VO("bEO");
        return mO.tbz5(this.__wbg_ptr, OO, yO) >>> 0
      }
    }

    function zO(OO, yO) {
      const EO = cO(OO, mO.ctrg, mO.feO5),
        kO = jO,
        LO = mO.crRT(EO, kO, yO);
      if (LO[1]) throw FO(LO[0])
    }

    function nO() {
      mO.KAkT()
    }

    function dO() {
      return mO.FCwx() >>> 0
    }

    function BO() {
      return FO(mO.peZ1())
    }

    function HO() {
      return {
        __proto__: null,
        z1f0: {
          __proto__: null,
          qazg: function(OO, yO) {
            return gO(Error(bO(OO, yO)))
          },
          k9Yi: function() {
            return gO(mO.memory)
          },
          nsER: function(OO, yO) {
            throw new Error(bO(OO, yO))
          },
          Sgg9: function(OO, yO) {
            console.error(bO(OO, yO))
          },
          yseo: function() {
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
        yO === QO && void 0 !== mO && OO(EO)
      }))
    }

    function VO(OO) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${OO} was used after its instance was recycled (__wbg_reset)`)
    }
    let tO = hO((OO => mO.lYDl(OO, 1)));

    function gO(OO) {
      KO === RO.length && RO.push(RO.length + 1);
      const yO = KO;
      return KO = RO[yO], RO[yO] = OO, yO
    }
    let wO = null;

    function bO(OO, yO) {
      return function(OO, yO) {
        ZO += yO, ZO >= GO && (fO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), fO.decode(), ZO = yO);
        return fO.decode(UO().subarray(OO, OO + yO))
      }(OO >>> 0, yO)
    }
    let DO = null;

    function UO() {
      return null !== DO && 0 !== DO.byteLength || (DO = new Uint8Array(mO.memory.buffer)), DO
    }
    let RO = new Array(1024).fill(void 0);
    RO.push(void 0, null, !0, !1);
    let KO = RO.length;

    function cO(OO, yO, EO) {
      if (void 0 === EO) {
        const EO = vO.encode(OO),
          kO = yO(EO.length, 1) >>> 0;
        return UO().subarray(kO, kO + EO.length).set(EO), jO = EO.length, kO
      }
      let kO = OO.length,
        LO = yO(kO, 1) >>> 0;
      const zO = UO();
      let nO = 0;
      for (; nO < kO; nO++) {
        const yO = OO.charCodeAt(nO);
        if (yO > 127) break;
        zO[LO + nO] = yO
      }
      if (nO !== kO) {
        0 !== nO && (OO = OO.slice(nO)), LO = EO(LO, kO, kO = nO + 3 * OO.length, 1) >>> 0;
        const yO = UO().subarray(LO + nO, LO + kO);
        nO += vO.encodeInto(OO, yO).written, LO = EO(LO, kO, nO, 1) >>> 0
      }
      return jO = nO, LO
    }

    function FO(OO) {
      const yO = function(OO) {
        return RO[OO]
      }(OO);
      return function(OO) {
        OO < 1028 || (RO[OO] = KO, KO = OO)
      }(OO), yO
    }
    let fO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    fO.decode();
    const GO = 2146435072;
    let ZO = 0;
    const vO = new TextEncoder;
    "encodeInto" in vO || (vO.encodeInto = function(OO, yO) {
      const EO = vO.encode(OO);
      return yO.set(EO), {
        read: OO.length,
        written: EO.length
      }
    });
    let JO, pO, mO, jO = 0;

    function sO(OO, yO) {
      return pO = OO, mO = OO.exports, JO = yO, wO = null, DO = null, mO.HviD(), mO
    }

    function oO(OO) {
      if (void 0 !== mO) return mO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const yO = HO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return sO(new WebAssembly.Instance(OO, yO), OO)
    }
    async function iO(OO) {
      if (void 0 !== mO) return mO;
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
      return sO(EO, kO)
    }

    function lO() {
      mO = void 0, pO = void 0, wO = null, DO = null, RO = new Array(1024).fill(void 0), RO.push(void 0, null, !0, !1), KO = RO.length, QO++, tO = hO((OO => mO.lYDl(OO, 1)))
    }
    var TO = EO(3174),
      uO = EO(9171);
    class qO extends Error {
      stage;
      constructor(OO, yO) {
        super((0, TO.w)(OO, yO), {
          cause: yO
        }), this.name = "BloxdReplayWasmError", this.stage = OO
      }
    }
    let xO = null,
      NO = null,
      IO = Promise.resolve(),
      YO = 0,
      XO = null,
      aO = null;

    function CO() {
      if (aO) return Promise.reject(aO);
      if (NO) return NO;
      const OO = YO,
        yO = IO,
        LO = (async () => {
          let LO;
          await yO, xO ??= (0, TO.x)(new EO.U(EO(65166)), (0, uO.e)("bloxd_wasm_replay", "optional"));
          try {
            LO = await xO
          } catch (zO) {
            throw xO = null, new qO((0, TO.B)(zO), zO)
          }
          if (OO !== YO) throw new qO("instantiate", new Error("unloaded while loading"));
          try {
            await iO({
              module_or_path: LO
            })
          } catch (zO) {
            throw lO(), new qO("instantiate", zO)
          }
          if (OO !== YO) throw lO(), new qO("instantiate", new Error("unloaded while loading"));
          return XO = BO(), kO
        })();
      return NO = LO, IO = LO.catch((() => {})), LO.catch((() => {
        NO === LO && (NO = null)
      })), LO
    }

    function PO() {
      aO || AO()
    }

    function rO() {
      return XO?.buffer.byteLength ?? 0
    }

    function WO(OO) {
      return aO || (aO = new qO("call", OO), AO()), aO
    }

    function AO() {
      YO++, lO(), NO = null, XO = null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);