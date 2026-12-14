export const id = 5;
export const ids = [5];
export const modules = {
  45528: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_anim_bg.0fdc2e7178635380eea8.wasm"
  },
  45526: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdAnimWasmError: () => uY,
      compileAnimationPackInWasm: () => EY
    });
    var lY = {};

    function HY(YY, QY, bY, lY, HY, vY) {
      const qY = eY(YY, cY.FN2Z),
        BY = hY,
        VY = eY(QY, cY.FN2Z),
        yY = hY,
        pY = eY(bY, cY.FN2Z),
        ZY = hY,
        fY = eY(lY, cY.FN2Z),
        oY = hY,
        FY = eY(HY, cY.FN2Z),
        xY = hY;
      var DY = KY(vY) ? 0 : function(YY, QY) {
          const bY = QY(1 * YY.length, 1) >>> 0;
          return CY().set(YY, bY / 1), hY = YY.length, bY
        }(vY, cY.FN2Z),
        AY = hY;
      const LY = cY.JKvB(qY, BY, VY, yY, pY, ZY, fY, oY, FY, xY, DY, AY);
      if (LY[3]) throw GY(LY[2]);
      var mY, PY, rY = (mY = LY[0], PY = LY[1], mY >>>= 0, CY().subarray(mY / 1, mY / 1 + PY)).slice();
      return cY.u6t8(LY[0], 1 * LY[1], 1), rY
    }

    function vY(YY, QY) {
      const bY = DY(YY, cY.FN2Z, cY.WiHI),
        lY = hY,
        HY = cY.eg9r(bY, lY, QY);
      if (HY[1]) throw GY(HY[0])
    }

    function qY() {
      cY.xEaB()
    }

    function BY() {
      return {
        __proto__: null,
        UoiM: {
          __proto__: null,
          pwAj: function(YY, QY) {
            return VY(Error(ZY(YY, QY)))
          },
          fnNL: function(YY, QY) {
            const bY = oY(QY),
              lY = "string" === typeof bY ? bY : void 0;
            var HY = KY(lY) ? 0 : DY(lY, cY.FN2Z, cY.WiHI),
              vY = hY;
            pY().setInt32(YY + 4, vY, !0), pY().setInt32(YY + 0, HY, !0)
          },
          IgHM: function(YY, QY) {
            throw new Error(ZY(YY, QY))
          },
          sLMQ: function(YY, QY) {
            console.error(ZY(YY, QY))
          },
          gp7i: function(YY) {
            GY(YY)
          }
        }
      }
    }

    function VY(YY) {
      xY === FY.length && FY.push(FY.length + 1);
      const QY = xY;
      return xY = FY[QY], FY[QY] = YY, QY
    }
    bY.r(lY), bY.d(lY, {
      lbY: () => HY,
      PQ: () => vY,
      default: () => gY,
      initSync: () => dY,
      XQ: () => qY
    });
    let yY = null;

    function pY() {
      return null !== yY && yY.buffer === cY.memory.buffer || (yY = new DataView(cY.memory.buffer)), yY
    }

    function ZY(YY, QY) {
      return function(YY, QY) {
        mY += QY, mY >= LY && (AY = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), AY.decode(), mY = QY);
        return AY.decode(CY().subarray(YY, YY + QY))
      }(YY >>> 0, QY)
    }
    let fY = null;

    function CY() {
      return null !== fY && 0 !== fY.byteLength || (fY = new Uint8Array(cY.memory.buffer)), fY
    }

    function oY(YY) {
      return FY[YY]
    }
    let FY = new Array(1024).fill(void 0);
    FY.push(void 0, null, !0, !1);
    let xY = FY.length;

    function KY(YY) {
      return void 0 === YY || null === YY
    }

    function eY(YY, QY) {
      const bY = QY(4 * YY.length, 4) >>> 0,
        lY = pY();
      for (let HY = 0; HY < YY.length; HY++) lY.setUint32(bY + 4 * HY, VY(YY[HY]), !0);
      return hY = YY.length, bY
    }

    function DY(YY, QY, bY) {
      if (void 0 === bY) {
        const bY = PY.encode(YY),
          lY = QY(bY.length, 1) >>> 0;
        return CY().subarray(lY, lY + bY.length).set(bY), hY = bY.length, lY
      }
      let lY = YY.length,
        HY = QY(lY, 1) >>> 0;
      const vY = CY();
      let qY = 0;
      for (; qY < lY; qY++) {
        const QY = YY.charCodeAt(qY);
        if (QY > 127) break;
        vY[HY + qY] = QY
      }
      if (qY !== lY) {
        0 !== qY && (YY = YY.slice(qY)), HY = bY(HY, lY, lY = qY + 3 * YY.length, 1) >>> 0;
        const QY = CY().subarray(HY + qY, HY + lY);
        qY += PY.encodeInto(YY, QY).written, HY = bY(HY, lY, qY, 1) >>> 0
      }
      return hY = qY, HY
    }

    function GY(YY) {
      const QY = oY(YY);
      return function(YY) {
        YY < 1028 || (FY[YY] = xY, xY = YY)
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
      return jY = YY, cY = YY.exports, rY = QY, yY = null, fY = null, cY.wqEh(), cY
    }

    function dY(YY) {
      if (void 0 !== cY) return cY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module: YY
      } = YY) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const QY = BY();
      YY instanceof WebAssembly.Module || (YY = new WebAssembly.Module(YY));
      return wY(new WebAssembly.Instance(YY, QY), YY)
    }
    async function gY(YY) {
      if (void 0 !== cY) return cY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module_or_path: YY
      } = YY) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const QY = BY();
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
    var zY = bY(3230),
      iY = bY(9438);
    class uY extends Error {
      stage;
      constructor(YY, QY) {
        super((0, zY.z)(YY, QY), {
          cause: QY
        }), this.name = "BloxdAnimWasmError", this.stage = YY
      }
    }
    let OY = null,
      WY = null;

    function tY() {
      if (WY) throw WY
    }
    async function EY(YY, QY, HY) {
      tY();
      const vY = await (OY ??= (async () => {
        let YY;
        try {
          YY = await (0, zY.B)(new bY.U(bY(45528)), (0, iY.c)("bloxd_wasm_anim", "optional"))
        } catch (QY) {
          throw new uY((0, zY.I)(QY), QY)
        }
        try {
          await gY({
            module_or_path: YY
          })
        } catch (QY) {
          throw new uY("instantiate", QY)
        }
        return lY
      })(), OY.catch((() => {
        OY = null
      })), OY);
      tY();
      try {
        return vY.lbY(Object.entries(YY).flat(), [...QY.mobTypes], [...QY.vehicleTypes], [...QY.mobAiStates], [...QY.playerPoses], "builtIns" in HY ? HY.builtIns : void 0)
      } catch (qY) {
        const YY = new uY("call", qY);
        throw qY instanceof WebAssembly.RuntimeError && (WY = YY), YY
      }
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