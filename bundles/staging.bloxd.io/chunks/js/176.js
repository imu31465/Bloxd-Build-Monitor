export const id = 176;
export const ids = [176];
export const modules = {
  9432: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      loadPageShaderPackCompiler: () => oQ
    });
    var lY = {};
    bY.r(lY), bY.d(lY, {
      E_: () => HY,
      rM: () => vY,
      default: () => MY,
      U_: () => qY,
      N_: () => BY,
      initSync: () => nY,
      XQ: () => VY,
      gM: () => yY,
      n_: () => pY,
      T_: () => ZY,
      UW: () => fY,
      S_: () => CY,
      BX: () => oY,
      J_: () => FY
    });
    class HY {
      static __wrap(YY) {
        const QY = Object.create(HY.prototype);
        return QY.__wbg_ptr = YY, KY.register(QY, QY.__wbg_ptr, QY), QY
      }
      __destroy_into_raw() {
        const YY = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KY.unregister(this), YY
      }
      free() {
        const YY = this.__destroy_into_raw();
        NY.sRCA(YY, 0)
      }
      get k_() {
        let YY, QY;
        try {
          const bY = NY.pqJ8(this.__wbg_ptr);
          return YY = bY[0], QY = bY[1], mY(bY[0], bY[1])
        } finally {
          NY.oVTb(YY, QY, 1)
        }
      }
      get features() {
        const YY = NY.H5aU(this.__wbg_ptr);
        var QY = DY(YY[0], YY[1]);
        return NY.oVTb(YY[0], 4 * YY[1], 4), QY
      }
      get hooks() {
        const YY = NY.I49C(this.__wbg_ptr);
        var QY = GY(YY[0], YY[1]).slice();
        return NY.oVTb(YY[0], 1 * YY[1], 1), QY
      }
      mapValidationMessage(YY, QY, bY, lY, HY) {
        let vY, qY;
        try {
          const yY = NY.e7s8(this.__wbg_ptr, YY, QY, bY, eY(lY), eY(HY));
          var BY = yY[0],
            VY = yY[1];
          if (yY[3]) throw BY = 0, VY = 0, iY(yY[2]);
          return vY = BY, qY = VY, mY(BY, VY)
        } finally {
          NY.oVTb(vY, qY, 1)
        }
      }
      get moduleCodes() {
        const YY = NY.vyGn(this.__wbg_ptr);
        var QY = DY(YY[0], YY[1]);
        return NY.oVTb(YY[0], 4 * YY[1], 4), QY
      }
      get N7() {
        let YY, QY;
        try {
          const bY = NY.rKiP(this.__wbg_ptr);
          return YY = bY[0], QY = bY[1], mY(bY[0], bY[1])
        } finally {
          NY.oVTb(YY, QY, 1)
        }
      }
      get reads() {
        const YY = NY.e5bH(this.__wbg_ptr);
        var QY = DY(YY[0], YY[1]);
        return NY.oVTb(YY[0], 4 * YY[1], 4), QY
      }
      get validationModuleCodes() {
        const YY = NY.ASLJ(this.__wbg_ptr);
        var QY = DY(YY[0], YY[1]);
        return NY.oVTb(YY[0], 4 * YY[1], 4), QY
      }
      get validationModuleKeys() {
        const YY = NY.H5dK(this.__wbg_ptr);
        var QY = GY(YY[0], YY[1]).slice();
        return NY.oVTb(YY[0], 1 * YY[1], 1), QY
      }
      get variantFlags() {
        const YY = NY.rv1H(this.__wbg_ptr);
        var QY, bY, lY = (QY = YY[0], bY = YY[1], QY >>>= 0, (null !== PY && 0 !== PY.byteLength || (PY = new Uint16Array(NY.memory.buffer)), PY).subarray(QY / 2, QY / 2 + bY)).slice();
        return NY.oVTb(YY[0], 2 * YY[1], 2), lY
      }
      get YYY() {
        let YY, QY;
        try {
          const bY = NY.VfAD(this.__wbg_ptr);
          return YY = bY[0], QY = bY[1], mY(bY[0], bY[1])
        } finally {
          NY.oVTb(YY, QY, 1)
        }
      }
    }

    function vY(YY, QY, bY, lY, vY, qY, BY) {
      const VY = zY(YY, NY.Z1e1),
        yY = IY,
        pY = zY(QY, NY.Z1e1),
        ZY = IY,
        fY = zY(bY, NY.Z1e1),
        CY = IY,
        oY = gY(lY, NY.Z1e1),
        FY = IY,
        xY = zY(vY, NY.Z1e1),
        KY = IY,
        eY = zY(qY, NY.Z1e1),
        DY = IY,
        GY = zY(BY, NY.Z1e1),
        AY = IY,
        LY = NY.kGD4(VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY, eY, DY, GY, AY);
      if (LY[2]) throw iY(LY[1]);
      return HY.__wrap(LY[0])
    }

    function qY() {
      const YY = NY.yMF4();
      var QY = DY(YY[0], YY[1]);
      return NY.oVTb(YY[0], 4 * YY[1], 4), QY
    }

    function BY() {
      const YY = NY.xoNa();
      var QY = DY(YY[0], YY[1]);
      return NY.oVTb(YY[0], 4 * YY[1], 4), QY
    }

    function VY() {
      NY.G5F7()
    }

    function yY(YY, QY, bY, lY, HY) {
      let vY, qY;
      try {
        const yY = zY(YY, NY.Z1e1),
          pY = IY,
          ZY = gY(QY, NY.Z1e1),
          fY = IY,
          CY = zY(bY, NY.Z1e1),
          oY = IY,
          FY = gY(lY, NY.Z1e1),
          xY = IY,
          KY = function(YY, QY) {
            const bY = QY(1 * YY.length, 1) >>> 0;
            return cY().set(YY, bY / 1), IY = YY.length, bY
          }(HY, NY.Z1e1),
          eY = IY,
          DY = NY.KTtM(yY, pY, ZY, fY, CY, oY, FY, xY, KY, eY);
        var BY = DY[0],
          VY = DY[1];
        if (DY[3]) throw BY = 0, VY = 0, iY(DY[2]);
        return vY = BY, qY = VY, mY(BY, VY)
      } finally {
        NY.oVTb(vY, qY, 1)
      }
    }

    function pY() {
      let YY, QY;
      try {
        const bY = NY.eyb9();
        return YY = bY[0], QY = bY[1], mY(bY[0], bY[1])
      } finally {
        NY.oVTb(YY, QY, 1)
      }
    }

    function ZY(YY) {
      let QY, bY;
      try {
        const vY = NY.lWiV(YY);
        var lY = vY[0],
          HY = vY[1];
        if (vY[3]) throw lY = 0, HY = 0, iY(vY[2]);
        return QY = lY, bY = HY, mY(lY, HY)
      } finally {
        NY.oVTb(QY, bY, 1)
      }
    }

    function fY() {
      return NY.x0S2() >>> 0
    }

    function CY() {
      let YY, QY;
      try {
        const bY = NY.lgxp();
        return YY = bY[0], QY = bY[1], mY(bY[0], bY[1])
      } finally {
        NY.oVTb(YY, QY, 1)
      }
    }

    function oY(YY, QY) {
      let bY, lY;
      try {
        const qY = zY(YY, NY.Z1e1),
          BY = IY,
          VY = gY(QY, NY.Z1e1),
          yY = IY,
          pY = NY.u3v3(qY, BY, VY, yY);
        var HY = pY[0],
          vY = pY[1];
        if (pY[3]) throw HY = 0, vY = 0, iY(pY[2]);
        return bY = HY, lY = vY, mY(HY, vY)
      } finally {
        NY.oVTb(bY, lY, 1)
      }
    }

    function FY(YY) {
      let QY, bY;
      try {
        const vY = NY.FzOM(eY(YY));
        var lY = vY[0],
          HY = vY[1];
        if (vY[3]) throw lY = 0, HY = 0, iY(vY[2]);
        return QY = lY, bY = HY, mY(lY, HY)
      } finally {
        NY.oVTb(QY, bY, 1)
      }
    }

    function xY() {
      return {
        __proto__: null,
        zcJg: {
          __proto__: null,
          oPcO: function(YY, QY) {
            return eY(Error(mY(YY, QY)))
          },
          XudV: function(YY) {
            return null === hY(YY)
          },
          GRQ1: function(YY) {
            return "string" === typeof hY(YY)
          },
          O2so: function(YY, QY) {
            const bY = hY(QY),
              lY = "string" === typeof bY ? bY : void 0;
            var HY, vY = void 0 === (HY = lY) || null === HY ? 0 : function(YY, QY, bY) {
                if (void 0 === bY) {
                  const bY = tY.encode(YY),
                    lY = QY(bY.length, 1) >>> 0;
                  return cY().subarray(lY, lY + bY.length).set(bY), IY = bY.length, lY
                }
                let lY = YY.length,
                  HY = QY(lY, 1) >>> 0;
                const vY = cY();
                let qY = 0;
                for (; qY < lY; qY++) {
                  const QY = YY.charCodeAt(qY);
                  if (QY > 127) break;
                  vY[HY + qY] = QY
                }
                if (qY !== lY) {
                  0 !== qY && (YY = YY.slice(qY)), HY = bY(HY, lY, lY = qY + 3 * YY.length, 1) >>> 0;
                  const QY = cY().subarray(HY + qY, HY + lY);
                  qY += tY.encodeInto(YY, QY).written, HY = bY(HY, lY, qY, 1) >>> 0
                }
                return IY = qY, HY
              }(lY, NY.Z1e1, NY.rB10),
              qY = IY;
            LY().setInt32(YY + 4, qY, !0), LY().setInt32(YY + 0, vY, !0)
          },
          VztI: function(YY, QY) {
            throw new Error(mY(YY, QY))
          },
          HSl5: function(YY, QY) {
            return hY(YY).charCodeAt(QY >>> 0)
          },
          sRRh: function(YY, QY) {
            console.error(mY(YY, QY))
          },
          MCvr: function(YY) {
            return hY(YY).length
          },
          xZS5: function(YY, QY) {
            return eY(mY(YY, QY))
          },
          LguC: function(YY) {
            iY(YY)
          }
        }
      }
    }
    Symbol.dispose && (HY.prototype[Symbol.dispose] = HY.prototype.free);
    const KY = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((YY => NY.sRCA(YY, 1)));

    function eY(YY) {
      dY === wY.length && wY.push(wY.length + 1);
      const QY = dY;
      return dY = wY[QY], wY[QY] = YY, QY
    }

    function DY(YY, QY) {
      YY >>>= 0;
      const bY = LY(),
        lY = [];
      for (let HY = YY; HY < YY + 4 * QY; HY += 4) lY.push(iY(bY.getUint32(HY, !0)));
      return lY
    }

    function GY(YY, QY) {
      return YY >>>= 0, cY().subarray(YY / 1, YY / 1 + QY)
    }
    let AY = null;

    function LY() {
      return null !== AY && AY.buffer === NY.memory.buffer || (AY = new DataView(NY.memory.buffer)), AY
    }

    function mY(YY, QY) {
      return function(YY, QY) {
        WY += QY, WY >= OY && (uY = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), uY.decode(), WY = QY);
        return uY.decode(cY().subarray(YY, YY + QY))
      }(YY >>> 0, QY)
    }
    let PY = null;
    let rY = null;
    let jY = null;

    function cY() {
      return null !== jY && 0 !== jY.byteLength || (jY = new Uint8Array(NY.memory.buffer)), jY
    }

    function hY(YY) {
      return wY[YY]
    }
    let wY = new Array(1024).fill(void 0);
    wY.push(void 0, null, !0, !1);
    let dY = wY.length;

    function gY(YY, QY) {
      const bY = QY(4 * YY.length, 4) >>> 0;
      return (null !== rY && 0 !== rY.byteLength || (rY = new Uint32Array(NY.memory.buffer)), rY).set(YY, bY / 4), IY = YY.length, bY
    }

    function zY(YY, QY) {
      const bY = QY(4 * YY.length, 4) >>> 0,
        lY = LY();
      for (let HY = 0; HY < YY.length; HY++) lY.setUint32(bY + 4 * HY, eY(YY[HY]), !0);
      return IY = YY.length, bY
    }

    function iY(YY) {
      const QY = hY(YY);
      return function(YY) {
        YY < 1028 || (wY[YY] = dY, dY = YY)
      }(YY), QY
    }
    let uY = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    uY.decode();
    const OY = 2146435072;
    let WY = 0;
    const tY = new TextEncoder;
    "encodeInto" in tY || (tY.encodeInto = function(YY, QY) {
      const bY = tY.encode(YY);
      return QY.set(bY), {
        read: YY.length,
        written: bY.length
      }
    });
    let EY, UY, NY, IY = 0;

    function sY(YY, QY) {
      return UY = YY, NY = YY.exports, EY = QY, AY = null, PY = null, rY = null, jY = null, NY.jmSi(), NY
    }

    function nY(YY) {
      if (void 0 !== NY) return NY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module: YY
      } = YY) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const QY = xY();
      YY instanceof WebAssembly.Module || (YY = new WebAssembly.Module(YY));
      return sY(new WebAssembly.Instance(YY, QY), YY)
    }
    async function MY(YY) {
      if (void 0 !== NY) return NY;
      void 0 !== YY && (Object.getPrototypeOf(YY) === Object.prototype ? ({
        module_or_path: YY
      } = YY) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const QY = xY();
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
      return sY(bY, lY)
    }
    var aY = bY(3230),
      XY = bY(9438);
    class TY extends Error {
      stage;
      constructor(YY, QY) {
        super((0, aY.z)(YY, QY), {
          cause: QY
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = YY
      }
    }
    let RY = null,
      SY = null;

    function JY() {
      return RY ? Promise.resolve(RY) : (SY || (SY = async function() {
        let YY;
        try {
          YY = await (0, aY.B)(new bY.U(bY(9445)), (0, XY.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (QY) {
          throw new TY((0, aY.I)(QY), QY)
        }
        try {
          await MY({
            module_or_path: YY
          })
        } catch (QY) {
          throw new TY("instantiate", QY)
        }
        return RY = lY, RY
      }(), SY.then(void 0, (() => {
        SY = null
      }))), SY)
    }
    var kY = bY(9448);

    function YQ(YY) {
      let [QY, bY, lY, HY] = YY;
      const vY = {
        file: QY,
        line: bY,
        message: lY
      };
      return HY && (vY.variants = HY.map(kY.l)), vY
    }

    function QQ(YY) {
      return JSON.parse(YY).map(YQ)
    }

    function bQ(YY, QY) {
      if (!Number.isInteger(YY) || YY < 0 || YY > 4294967295) throw new Error(`${QY} ${YY} is not a whole number from 0 to 4294967295`);
      return YY
    }

    function lQ(YY) {
      return [YY.named.map((YY => YY.name)), Uint32Array.from(YY.named, (YY => bQ(YY.id, "Texture ID")))]
    }
    const HQ = new WeakMap;
    const vQ = new WeakMap,
      qQ = new WeakSet;

    function BQ(YY, QY) {
      if (qQ.has(YY)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return QY()
      } catch (bY) {
        throw bY instanceof WebAssembly.RuntimeError && qQ.add(YY), bY
      }
    }

    function VQ(YY) {
      let QY = vQ.get(YY);
      if (!QY) {
        let bY, lY;
        QY = {
          rM: (QY, bY) => BQ(YY, (() => function(YY, QY, bY) {
            const lY = YY.rM(QY.map((YY => YY.path)), QY.map((YY => YY.source)), ...lQ(bY), bY.aliases.map((YY => YY.name)), bY.aliases.map((YY => YY.texture)), bY.aliases.map((YY => YY.kind)));
            let HY = !1;
            try {
              const YY = lY.validationModuleCodes,
                QY = Array.from(lY.validationModuleKeys, ((QY, bY) => ({
                  key: (0, kY.l)(QY),
                  code: YY[bY]
                }))),
                bY = {
                  errors: QQ(lY.k_),
                  offInStrict: QQ(lY.N7),
                  warnings: QQ(lY.YYY),
                  variants: (0, kY.g)(lY),
                  validationModules: QY,
                  features: lY.features
                };
              return QY.forEach(((YY, QY) => {
                HQ.set(YY, {
                  pack: lY,
                  index: QY
                })
              })), HY = QY.length > 0, bY
            } finally {
              HY || lY.free()
            }
          }(YY, QY, bY))),
          mapValidationMessage: (QY, bY) => {
            const lY = HQ.get(QY);
            if (!lY) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return YQ(JSON.parse(BQ(YY, (() => lY.pack.mapValidationMessage(lY.index, bY.lineNum, bY.linePos, bY.message, bY.type)))))
          },
          gM: QY => BQ(YY, (() => function(YY, QY) {
            const bY = new Int32Array(QY.length),
              lY = [];
            return QY.forEach(((YY, QY) => {
              bY[QY] = YY.variants ? YY.variants.length : -1;
              for (const bY of YY.variants ?? []) lY.push((0, kY.j)(bY))
            })), QQ(YY.gM(QY.map((YY => YY.file)), Uint32Array.from(QY, (YY => bQ(YY.line, "Diagnostic line"))), QY.map((YY => YY.message)), bY, Uint8Array.from(lY)))
          }(YY, QY))),
          BX: QY => BQ(YY, (() => YY.BX(...lQ(QY)))),
          get SHADER_PACK_HEADER_VERSION() {
            return bY ??= BQ(YY, (() => YY.S_())), bY
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return lY ??= BQ(YY, (() => {
              const QY = YY.N_();
              return YY.U_().map(((YY, bY) => ({
                path: YY,
                source: QY[bY]
              })))
            })), lY
          },
          J_: QY => BQ(YY, (() => YY.J_(QY))),
          resolveHeader: QY => BQ(YY, (() => YY.T_((0, kY.j)(QY)))),
          n_: () => BQ(YY, (() => YY.n_()))
        }, vQ.set(YY, QY)
      }
      return QY
    }
    var yQ = bY(5866),
      pQ = bY(1021),
      ZQ = bY(5552);
    const fQ = "bloxdShaderPackWasmFailureReported";
    let CQ = null;

    function oQ() {
      return CQ ??= async function() {
        if ("undefined" === typeof WebAssembly) return FQ("unsupported", "This browser has no WebAssembly"), null;
        const YY = (0, ZQ.e)().then((() => !0), (YY => (console.error("Could not load the shader pack textures, so shader packs can't run", YY), !1)));
        try {
          await (0, pQ.k)();
          const QY = await async function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JY;
            return VQ(await YY())
          }();
          return await YY ? QY : null
        } catch (QY) {
          const YY = QY instanceof Error ? QY.message : String(QY);
          return FQ(yQ.b[QY instanceof TY ? QY.stage : "instantiate"], YY), null
        }
      }(), CQ
    }

    function FQ(YY, QY) {
      (0, yQ.f)(fQ, `Shader pack wasm ${YY}, so shader packs can't run: ${QY}`, QY, `shader_pack_${YY}`)
    }
  },
  9445: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_shader_pack_bg.82513cbeeb1a7f364ec0.wasm"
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
  9448: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => cY,
      g: () => hY,
      j: () => PY,
      l: () => mY
    });
    var lY = bY(5501);
    const HY = 8,
      vY = 3,
      qY = 1,
      BY = 2,
      VY = 4,
      yY = 8,
      pY = 16,
      ZY = 32,
      fY = 64,
      CY = 128,
      oY = 256,
      FY = 512,
      xY = 1024,
      KY = 2048,
      eY = 16384,
      DY = 32768,
      GY = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", lY.g, lY.f];

    function AY(YY) {
      if (!YY) return 0;
      const QY = GY.indexOf(YY);
      if (QY <= 0) throw new Error(`"${YY}" is not a shader pack hook function`);
      return QY
    }

    function LY(YY) {
      if (0 === YY) return null;
      const QY = GY[YY];
      if (void 0 === QY) throw new Error(`${YY} is not a shader pack hook function id`);
      return QY
    }

    function mY(YY) {
      const QY = lY.b.length;
      return {
        strict: YY >= QY,
        program: lY.b[YY % QY]
      }
    }

    function PY(YY) {
      return Number(YY.strict) * lY.b.length + lY.b.indexOf(YY.program)
    }

    function rY(YY) {
      return "" === YY ? [] : YY.split(" ")
    }

    function jY(YY) {
      if (null === YY) return 0;
      if (YY === lY.g) return oY;
      if (YY === lY.f) return FY;
      throw new Error(`"${YY}" is not what bloxdSky calls`)
    }

    function cY(YY) {
      const QY = {
        variantFlags: new Uint16Array(HY),
        hooks: new Uint8Array(HY * vY),
        moduleCodes: Array(HY).fill(""),
        reads: Array(2 * HY).fill("")
      };
      for (const bY of YY) {
        const YY = PY(bY.key),
          lY = (YY, QY) => null === bY.hooks.surface || bY.reads.fragment.includes(YY) ? 0 : QY;
        QY.variantFlags[YY] = (bY.sceneDepth ? qY : 0) | (bY.movesVertices ? BY : 0) | (bY.sunShadow ? VY : 0) | (bY.airShadow ? yY : 0) | (bY.discards ? pY : 0) | lY("localPosition", ZY) | lY("enchantSpeed", fY) | lY("enchantTier", CY) | jY(bY.sky) | (bY.noise ? xY : 0) | (bY.stars ? KY : 0) | (bY.texel ? eY : 0) | (bY.skyCells ? DY : 0), QY.hooks[YY * vY] = AY(bY.hooks.vertex), QY.hooks[YY * vY + 1] = AY(bY.hooks.surface), QY.hooks[YY * vY + 2] = AY(bY.hooks.light), QY.moduleCodes[YY] = bY.moduleCode, QY.reads[2 * YY] = bY.reads.vertex.join(" "), QY.reads[2 * YY + 1] = bY.reads.fragment.join(" ")
      }
      if (YY.some((YY => void 0 !== YY.retryModuleCode))) {
        const bY = Array(HY).fill("");
        for (const QY of YY) bY[PY(QY.key)] = QY.retryModuleCode ?? "";
        QY.moduleCodes.push(...bY)
      }
      return QY
    }

    function hY(YY) {
      const {
        hooks: QY,
        moduleCodes: bY,
        reads: ZY
      } = YY;
      return Array.from(YY.variantFlags, ((YY, fY) => {
        const CY = fY * vY,
          GY = bY[HY + fY];
        return {
          key: mY(fY),
          hooks: {
            vertex: LY(QY[CY]),
            surface: LY(QY[CY + 1]),
            light: LY(QY[CY + 2])
          },
          moduleCode: bY[fY],
          sceneDepth: 0 !== (YY & qY),
          sunShadow: 0 !== (YY & VY),
          airShadow: 0 !== (YY & yY),
          movesVertices: 0 !== (YY & BY),
          discards: 0 !== (YY & pY),
          sky: 0 !== (YY & oY) ? lY.g : 0 !== (YY & FY) ? lY.f : null,
          noise: 0 !== (YY & xY),
          stars: 0 !== (YY & KY),
          texel: 0 !== (YY & eY),
          skyCells: 0 !== (YY & DY),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(bY[fY]),
          reads: {
            vertex: rY(ZY[2 * fY]),
            fragment: rY(ZY[2 * fY + 1])
          },
          ...GY ? {
            retryModuleCode: GY
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);