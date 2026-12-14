export const id = 90;
export const ids = [90];
export const modules = {
  65604: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_replay_bg.380533b64cf83bbcd141.wasm"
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
  },
  65600: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdReplayWasmError: () => tY,
      loadReplayModule: () => MY,
      markReplayTrapped: () => TY,
      replayMemoryBytes: () => XY,
      unloadReplayModule: () => aY
    });
    var lY = {};
    bY.r(lY), bY.d(lY, {
      rbY: () => HY,
      Ff: () => uY,
      PQ: () => vY,
      default: () => iY,
      initSync: () => zY,
      XQ: () => qY,
      BQY: () => BY,
      jbY: () => VY
    });
    class HY {
      __destroy_into_raw() {
        this.__wbg_generation !== pY && fY("rbY");
        const YY = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CY.unregister(this), YY
      }
      free() {
        if (this.__wbg_generation !== pY) return void(this.__wbg_ptr = 0);
        const YY = this.__destroy_into_raw();
        wY.vJRl(YY, 0)
      }
      wbY(YY, QY, bY, lY, HY, vY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.jF2y(this.__wbg_ptr, YY, QY, bY, lY, HY, vY)
      }
      close() {
        this.__wbg_generation !== pY && fY("rbY"), wY.evvW(this.__wbg_ptr)
      }
      crop(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.CSGT(this.__wbg_ptr, YY, QY)
      }
      zbY(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.qifx(this.__wbg_ptr, YY, QY)
      }
      ubY() {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.iDtx(this.__wbg_ptr) >>> 0
      }
      ibY() {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.QMHx(this.__wbg_ptr) >>> 0
      }
      ObY() {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.jTVq(this.__wbg_ptr) >>> 0
      }
      WbY() {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.VYw2(this.__wbg_ptr) >>> 0
      }
      gbY(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.zEGU(this.__wbg_ptr, YY, QY)
      }
      constructor() {
        const YY = wY.zOHs();
        return this.__wbg_ptr = YY, this.__wbg_generation = pY, CY.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== pY && fY("rbY"), wY.OnJy(this.__wbg_ptr)
      }
      AbY() {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.FMXs(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== pY && fY("rbY"), wY.Bg8C(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== pY && fY("rbY"), wY.ewZJ(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.Ujo4(this.__wbg_ptr) >>> 0
      }
      tbY() {
        this.__wbg_generation !== pY && fY("rbY"), wY.srV4(this.__wbg_ptr)
      }
      seek(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.vY1f(this.__wbg_ptr, YY, QY)
      }
      UbY(YY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.U8L9(this.__wbg_ptr, YY)
      }
      cbY(YY) {
        this.__wbg_generation !== pY && fY("rbY");
        const QY = AY(YY, wY.b6Tt, wY.jQdY),
          bY = dY;
        wY.G5it(this.__wbg_ptr, QY, bY)
      }
      dbY(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY");
        const bY = function(YY, QY) {
            const bY = QY(8 * YY.length, 8) >>> 0;
            return function() {
              null !== FY && 0 !== FY.byteLength || (FY = new Float64Array(wY.memory.buffer));
              return FY
            }().set(YY, bY / 8), dY = YY.length, bY
          }(QY, wY.b6Tt),
          lY = dY;
        wY.tZuZ(this.__wbg_ptr, YY, bY, lY)
      }
      hbY(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.t30A(this.__wbg_ptr, YY, QY)
      }
      EbY(YY) {
        this.__wbg_generation !== pY && fY("rbY"), wY.p5ye(this.__wbg_ptr, YY)
      }
      stage(YY) {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.NPcD(this.__wbg_ptr, YY) >>> 0
      }
      step(YY, QY) {
        this.__wbg_generation !== pY && fY("rbY");
        return wY.Rfre(this.__wbg_ptr, YY, QY) >>> 0
      }
    }

    function vY(YY, QY) {
      const bY = AY(YY, wY.b6Tt, wY.jQdY),
        lY = dY,
        HY = wY.kW9X(bY, lY, QY);
      if (HY[1]) throw LY(HY[0])
    }

    function qY() {
      wY.i6nl()
    }

    function BY() {
      return wY.QArM() >>> 0
    }

    function VY() {
      return LY(wY.iUfn())
    }

    function yY() {
      return {
        __proto__: null,
        u7g6: {
          __proto__: null,
          Sr4B: function(YY, QY) {
            return oY(Error(xY(YY, QY)))
          },
          VoT8: function() {
            return oY(wY.memory)
          },
          jIzS: function(YY, QY) {
            throw new Error(xY(YY, QY))
          },
          CSTn: function(YY, QY) {
            console.error(xY(YY, QY))
          },
          GIBz: function() {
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
        QY === pY && void 0 !== wY && YY(bY)
      }))
    }

    function fY(YY) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${YY} was used after its instance was recycled (__wbg_reset)`)
    }
    let CY = ZY((YY => wY.vJRl(YY, 1)));

    function oY(YY) {
      GY === DY.length && DY.push(DY.length + 1);
      const QY = GY;
      return GY = DY[QY], DY[QY] = YY, QY
    }
    let FY = null;

    function xY(YY, QY) {
      return function(YY, QY) {
        rY += QY, rY >= PY && (mY = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), mY.decode(), rY = QY);
        return mY.decode(eY().subarray(YY, YY + QY))
      }(YY >>> 0, QY)
    }
    let KY = null;

    function eY() {
      return null !== KY && 0 !== KY.byteLength || (KY = new Uint8Array(wY.memory.buffer)), KY
    }
    let DY = new Array(1024).fill(void 0);
    DY.push(void 0, null, !0, !1);
    let GY = DY.length;

    function AY(YY, QY, bY) {
      if (void 0 === bY) {
        const bY = jY.encode(YY),
          lY = QY(bY.length, 1) >>> 0;
        return eY().subarray(lY, lY + bY.length).set(bY), dY = bY.length, lY
      }
      let lY = YY.length,
        HY = QY(lY, 1) >>> 0;
      const vY = eY();
      let qY = 0;
      for (; qY < lY; qY++) {
        const QY = YY.charCodeAt(qY);
        if (QY > 127) break;
        vY[HY + qY] = QY
      }
      if (qY !== lY) {
        0 !== qY && (YY = YY.slice(qY)), HY = bY(HY, lY, lY = qY + 3 * YY.length, 1) >>> 0;
        const QY = eY().subarray(HY + qY, HY + lY);
        qY += jY.encodeInto(YY, QY).written, HY = bY(HY, lY, qY, 1) >>> 0
      }
      return dY = qY, HY
    }

    function LY(YY) {
      const QY = function(YY) {
        return DY[YY]
      }(YY);
      return function(YY) {
        YY < 1028 || (DY[YY] = GY, GY = YY)
      }(YY), QY
    }
    let mY = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    mY.decode();
    const PY = 2146435072;
    let rY = 0;
    const jY = new TextEncoder;
    "encodeInto" in jY || (jY.encodeInto = function(YY, QY) {
      const bY = jY.encode(YY);
      return QY.set(bY), {
        read: YY.length,
        written: bY.length
      }
    });
    let cY, hY, wY, dY = 0;

    function gY(YY, QY) {
      return hY = YY, wY = YY.exports, cY = QY, FY = null, KY = null, wY.lxqX(), wY
    }

    function zY(YY) {
      if (void 0 !== wY) return wY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module: YY
      } = YY) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const QY = yY();
      YY instanceof WebAssembly.Module || (YY = new WebAssembly.Module(YY));
      return gY(new WebAssembly.Instance(YY, QY), YY)
    }
    async function iY(YY) {
      if (void 0 !== wY) return wY;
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
      return gY(bY, lY)
    }

    function uY() {
      wY = void 0, hY = void 0, FY = null, KY = null, DY = new Array(1024).fill(void 0), DY.push(void 0, null, !0, !1), GY = DY.length, pY++, CY = ZY((YY => wY.vJRl(YY, 1)))
    }
    var OY = bY(3230),
      WY = bY(9438);
    class tY extends Error {
      stage;
      constructor(YY, QY) {
        super((0, OY.z)(YY, QY), {
          cause: QY
        }), this.name = "BloxdReplayWasmError", this.stage = YY
      }
    }
    let EY = null,
      UY = null,
      NY = Promise.resolve(),
      IY = 0,
      sY = null,
      nY = null;

    function MY() {
      if (nY) return Promise.reject(nY);
      if (UY) return UY;
      const YY = IY,
        QY = NY,
        HY = (async () => {
          let HY;
          await QY, EY ??= (0, OY.B)(new bY.U(bY(65604)), (0, WY.c)("bloxd_wasm_replay", "optional"));
          try {
            HY = await EY
          } catch (vY) {
            throw EY = null, new tY((0, OY.I)(vY), vY)
          }
          if (YY !== IY) throw new tY("instantiate", new Error("unloaded while loading"));
          try {
            await iY({
              module_or_path: HY
            })
          } catch (vY) {
            throw uY(), new tY("instantiate", vY)
          }
          if (YY !== IY) throw uY(), new tY("instantiate", new Error("unloaded while loading"));
          return sY = VY(), lY
        })();
      return UY = HY, NY = HY.catch((() => {})), HY.catch((() => {
        UY === HY && (UY = null)
      })), HY
    }

    function aY() {
      nY || RY()
    }

    function XY() {
      return sY?.buffer.byteLength ?? 0
    }

    function TY(YY) {
      return nY || (nY = new tY("call", YY), RY()), nY
    }

    function RY() {
      IY++, uY(), UY = null, sY = null
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);