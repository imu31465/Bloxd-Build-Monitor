export const id = 89;
export const ids = [89];
export const modules = {
  65598: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_recorder_bg.577712a8e97221168bc3.wasm"
  },
  65595: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdRecorderWasmError: () => WY,
      RECORDER_MODULE_ID: () => OY,
      loadRecorderModule: () => UY,
      markRecorderTrapped: () => IY,
      prefetchRecorderModule: () => NY,
      recorderMemoryBytes: () => nY,
      unloadRecorderModule: () => sY
    });
    var lY = {};
    bY.r(lY), bY.d(lY, {
      PbY: () => HY,
      Ff: () => zY,
      PQ: () => vY,
      default: () => gY,
      initSync: () => dY,
      XQ: () => qY,
      BQY: () => BY,
      DbY: () => VY
    });
    class HY {
      __destroy_into_raw() {
        this.__wbg_generation !== pY && fY("PbY");
        const YY = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CY.unregister(this), YY
      }
      free() {
        if (this.__wbg_generation !== pY) return void(this.__wbg_ptr = 0);
        const YY = this.__destroy_into_raw();
        cY.UU5c(YY, 0)
      }
      busy() {
        this.__wbg_generation !== pY && fY("PbY");
        return 0 !== cY.mZ1i(this.__wbg_ptr)
      }
      command(YY, QY) {
        this.__wbg_generation !== pY && fY("PbY");
        return 0 !== cY.gldy(this.__wbg_ptr, YY, QY)
      }
      GbY(YY) {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.sfep(this.__wbg_ptr, YY) >>> 0
      }
      ebY() {
        this.__wbg_generation !== pY && fY("PbY"), cY.k9c3(this.__wbg_ptr)
      }
      KbY() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.Qc8G(this.__wbg_ptr) >>> 0
      }
      xbY() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.dN2I(this.__wbg_ptr)
      }
      LbY() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.Gbnb(this.__wbg_ptr) >>> 0
      }
      mbY() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.GawJ(this.__wbg_ptr) >>> 0
      }
      feed(YY) {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.Jjpe(this.__wbg_ptr, YY) >>> 0
      }
      constructor() {
        const YY = cY.oB72();
        return this.__wbg_ptr = YY, this.__wbg_generation = pY, CY.register(this, this.__wbg_ptr, this), this
      }
      AbY() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.KbRN(this.__wbg_ptr) >>> 0
      }
      vHY() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.f2no(this.__wbg_ptr) >>> 0
      }
      FbY(YY, QY, bY) {
        this.__wbg_generation !== pY && fY("PbY");
        return 0 !== cY.AT2j(this.__wbg_ptr, YY, QY, bY)
      }
      stage(YY) {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.UTVD(this.__wbg_ptr, YY) >>> 0
      }
      step() {
        this.__wbg_generation !== pY && fY("PbY");
        return cY.hrXn(this.__wbg_ptr) >>> 0
      }
    }

    function vY(YY, QY) {
      const bY = function(YY, QY, bY) {
          if (void 0 === bY) {
            const bY = PY.encode(YY),
              lY = QY(bY.length, 1) >>> 0;
            return KY().subarray(lY, lY + bY.length).set(bY), hY = bY.length, lY
          }
          let lY = YY.length,
            HY = QY(lY, 1) >>> 0;
          const vY = KY();
          let qY = 0;
          for (; qY < lY; qY++) {
            const QY = YY.charCodeAt(qY);
            if (QY > 127) break;
            vY[HY + qY] = QY
          }
          if (qY !== lY) {
            0 !== qY && (YY = YY.slice(qY)), HY = bY(HY, lY, lY = qY + 3 * YY.length, 1) >>> 0;
            const QY = KY().subarray(HY + qY, HY + lY);
            qY += PY.encodeInto(YY, QY).written, HY = bY(HY, lY, qY, 1) >>> 0
          }
          return hY = qY, HY
        }(YY, cY.APQn, cY.rgC2),
        lY = hY,
        HY = cY.ASCQ(bY, lY, QY);
      if (HY[1]) throw GY(HY[0])
    }

    function qY() {
      cY.NuQD()
    }

    function BY() {
      return cY.Wp6T() >>> 0
    }

    function VY() {
      return GY(cY.uRNx())
    }

    function yY() {
      return {
        __proto__: null,
        uD1j: {
          __proto__: null,
          ywmb: function(YY, QY) {
            return oY(Error(FY(YY, QY)))
          },
          xVAR: function() {
            return oY(cY.memory)
          },
          Qf5f: function(YY, QY) {
            throw new Error(FY(YY, QY))
          },
          l8YF: function(YY, QY) {
            console.error(FY(YY, QY))
          },
          mjDu: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (HY.prototype[Symbol.dispose] = HY.prototype.free);
    let pY = 0;

    function ZY(YY) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const QY = pY;
      return new FinalizationRegistry((bY => {
        QY === pY && void 0 !== cY && YY(bY)
      }))
    }

    function fY(YY) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${YY} was used after its instance was recycled (__wbg_reset)`)
    }
    let CY = ZY((YY => cY.UU5c(YY, 1)));

    function oY(YY) {
      DY === eY.length && eY.push(eY.length + 1);
      const QY = DY;
      return DY = eY[QY], eY[QY] = YY, QY
    }

    function FY(YY, QY) {
      return function(YY, QY) {
        mY += QY, mY >= LY && (AY = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), AY.decode(), mY = QY);
        return AY.decode(KY().subarray(YY, YY + QY))
      }(YY >>> 0, QY)
    }
    let xY = null;

    function KY() {
      return null !== xY && 0 !== xY.byteLength || (xY = new Uint8Array(cY.memory.buffer)), xY
    }
    let eY = new Array(1024).fill(void 0);
    eY.push(void 0, null, !0, !1);
    let DY = eY.length;

    function GY(YY) {
      const QY = function(YY) {
        return eY[YY]
      }(YY);
      return function(YY) {
        YY < 1028 || (eY[YY] = DY, DY = YY)
      }(YY), QY
    }
    let AY = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    AY.decode();
    const LY = 2146435072;
    let mY = 0;
    const PY = new TextEncoder;
    "encodeInto" in PY || (PY.encodeInto = function(YY, QY) {
      const bY = PY.encode(YY);
      return QY.set(bY), {
        read: YY.length,
        written: bY.length
      }
    });
    let rY, jY, cY, hY = 0;

    function wY(YY, QY) {
      return jY = YY, cY = YY.exports, rY = QY, xY = null, cY.yWkT(), cY
    }

    function dY(YY) {
      if (void 0 !== cY) return cY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module: YY
      } = YY) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const QY = yY();
      YY instanceof WebAssembly.Module || (YY = new WebAssembly.Module(YY));
      return wY(new WebAssembly.Instance(YY, QY), YY)
    }
    async function gY(YY) {
      if (void 0 !== cY) return cY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module_or_path: YY
      } = YY) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const QY = yY();
      ("string" === typeof YY || "function" === typeof Request && YY instanceof Request || "function" === typeof URL && YY instanceof URL) && (YY = fetch(YY));
      const {
        instance: bY,
        module: lY
      } = await async function(YY, QY) {
        if ("function" === typeof Response && YY instanceof Response) {
          if (!YY.ok) throw new Error(`failed to fetch Wasm: ${YY.status} ${YY.statusText} fetching '${YY.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(YY, QY)
          } catch (bY) {
            if (! function(YY) {
                switch (YY) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(YY.type) || "application/wasm" === YY.headers.get("Content-Type")) throw bY;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", bY)
          }
          const lY = await YY.arrayBuffer();
          return await WebAssembly.instantiate(lY, QY)
        } {
          const bY = await WebAssembly.instantiate(YY, QY);
          return bY instanceof WebAssembly.Instance ? {
            instance: bY,
            module: YY
          } : bY
        }
      }(await YY, QY);
      return wY(bY, lY)
    }

    function zY() {
      cY = void 0, jY = void 0, xY = null, eY = new Array(1024).fill(void 0), eY.push(void 0, null, !0, !1), DY = eY.length, pY++, CY = ZY((YY => cY.UU5c(YY, 1)))
    }
    var iY = bY(3230),
      uY = bY(9438);
    const OY = 2;
    class WY extends Error {
      stage;
      constructor(YY, QY) {
        super((0, iY.z)(YY, QY), {
          cause: QY
        }), this.name = "BloxdRecorderWasmError", this.stage = YY
      }
    }
    let tY = null;
    const EY = function(YY) {
      let QY = null,
        bY = null,
        lY = null,
        HY = null;
      const vY = async () => {
        let bY = null;
        try {
          return bY = QY ??= (0, iY.B)(YY.url(), (0, uY.c)(YY.name, "optional")), await bY
        } catch (lY) {
          throw QY === bY && (QY = null), YY.error((0, iY.I)(lY), lY)
        }
      };
      return {
        load: () => {
          if (HY) return Promise.reject(HY);
          if (bY) return bY;
          const QY = (async () => {
            const QY = await vY();
            try {
              await YY.init(QY)
            } catch (bY) {
              throw YY.error("instantiate", bY)
            }
            return YY.bindings
          })();
          bY = QY, lY = QY;
          const qY = () => {
            lY === QY && (lY = null)
          };
          return QY.then(qY, (() => {
            qY(), bY === QY && (bY = null)
          })), QY
        },
        prefetch: async () => {
          HY || bY || await vY()
        },
        markTrapped: QY => (HY ??= YY.error("call", QY), HY),
        unload: () => {
          HY || !YY.reset || lY || (YY.reset(), bY = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new bY.U(bY(65598)),
      init: async YY => {
        await gY({
          module_or_path: YY
        }), tY = VY()
      },
      bindings: lY,
      error: (YY, QY) => new WY(YY, QY),
      reset: () => {
        zY(), tY = null
      }
    });

    function UY() {
      return EY.load()
    }

    function NY() {
      return EY.prefetch()
    }

    function IY(YY) {
      return EY.markTrapped(YY)
    }

    function sY() {
      EY.unload()
    }

    function nY() {
      return tY?.buffer.byteLength ?? 0
    }
  },
  9438: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(3230);
    const HY = {
      bloxd_wasm: () => "7f3573e9f7afb2acc6caf120b21c301267375724720917da1b7d4b5d4a507a3c",
      bloxd_wasm_client: () => "b1922ffd6621a4bdfc5eba8176433a765fd6a90e0c07f00b5903cbfb80a43d92",
      bloxd_wasm_workers: () => "09ce7ac5f10604816afc4d1c358e313dc81cc176bea6b865bd32d2f5e6919482",
      bloxd_wasm_models: () => "f6fdaacc81b87fcad534b8ad013367032a7ab86194ccbe669c3a9b5bdff185c0",
      bloxd_wasm_webgpu: () => "ad528ce1cc5e237aa43b21e66ed3cc1c26e70c2652a358ce0f4f09b3c03e5844",
      bloxd_wasm_webgl: () => "5d7fb9495aa4c42817a1f5df99d92aa647bff4db45f9b4c4164509f4d5b57581",
      bloxd_wasm_webgl1: () => "9897639cdbff287b19f3d7158671449eda890a2a49f13d5d451035707a3c8673",
      bloxd_wasm_replay: () => "c110ba8ebef9c6e368bf946fd3b7972f562da29c4bd2e9e930434cde319a9837",
      bloxd_wasm_recorder: () => "e5c9f1ee3f6ed8b915104df993984debe2790995d152e3edbf2787257da970d9",
      bloxd_wasm_anim: () => "4100e1505bc1179a4f171de0a8090658374565b9556afc282f0edfcb6e80649e",
      bloxd_wasm_textures: () => "aeb95a1281ad2e0a85565344bd0b5321c2fb4d9e9564df7be27b8e6c495e7bd9",
      bloxd_wasm_shader_pack: () => "3229dd24b229d54bc5e00b51770ceec933bc2c2591f16cfc04138bdfbad33aff"
    };
    var vY = bY(7289);

    function qY(YY, QY) {
      const bY = Object.prototype.hasOwnProperty.call(HY, YY) ? HY[YY]() : void 0;
      if (void 0 !== bY) return {
        sha256: bY,
        onMismatch: () => {
          (0, vY.m)(YY, QY)
        },
        onReloaded: () => {
          (0, vY.m)(YY, "reload")
        }
      };
      throw new lY.k(`${YY} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);