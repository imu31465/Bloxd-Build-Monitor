export const id = 157;
export const ids = [157];
export const modules = {
  7582: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadPageShaderPackCompiler: () => PR
    });
    var fX = {};
    CX.r(fX), CX.d(fX, {
      EaX: () => aX,
      bXX: () => nX,
      default: () => IX,
      taX: () => AX,
      raX: () => oX,
      initSync: () => DX,
      ac: () => iX,
      ofX: () => LX,
      XnX: () => cX,
      RnX: () => dX,
      SF: () => hX,
      CnX: () => PX,
      jF: () => GX,
      fnX: () => NX
    });
    class aX {
      static __wrap(XX) {
        const RX = Object.create(aX.prototype);
        return RX.__wbg_ptr = XX, bX.register(RX, RX.__wbg_ptr, RX), RX
      }
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        qX.KNaC(XX, 0)
      }
      get anX() {
        let XX, RX;
        try {
          const CX = qX.caHr(this.__wbg_ptr);
          return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
        } finally {
          qX.EmUT(XX, RX, 1)
        }
      }
      get features() {
        const XX = qX.WVNT(this.__wbg_ptr);
        var RX = TX(XX[0], XX[1]);
        return qX.EmUT(XX[0], 4 * XX[1], 4), RX
      }
      get hooks() {
        const XX = qX.fpQz(this.__wbg_ptr);
        var RX = uX(XX[0], XX[1]).slice();
        return qX.EmUT(XX[0], 1 * XX[1], 1), RX
      }
      mapValidationMessage(XX, RX, CX, fX, aX) {
        let nX, AX;
        try {
          const LX = qX.CMY7(this.__wbg_ptr, XX, RX, CX, QX(fX), QX(aX));
          var oX = LX[0],
            iX = LX[1];
          if (LX[3]) throw oX = 0, iX = 0, FX(LX[2]);
          return nX = oX, AX = iX, zX(oX, iX)
        } finally {
          qX.EmUT(nX, AX, 1)
        }
      }
      get moduleCodes() {
        const XX = qX.lMFb(this.__wbg_ptr);
        var RX = TX(XX[0], XX[1]);
        return qX.EmUT(XX[0], 4 * XX[1], 4), RX
      }
      get nnX() {
        let XX, RX;
        try {
          const CX = qX.kTWv(this.__wbg_ptr);
          return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
        } finally {
          qX.EmUT(XX, RX, 1)
        }
      }
      get reads() {
        const XX = qX.I6m5(this.__wbg_ptr);
        var RX = TX(XX[0], XX[1]);
        return qX.EmUT(XX[0], 4 * XX[1], 4), RX
      }
      get validationModuleCodes() {
        const XX = qX.Az87(this.__wbg_ptr);
        var RX = TX(XX[0], XX[1]);
        return qX.EmUT(XX[0], 4 * XX[1], 4), RX
      }
      get validationModuleKeys() {
        const XX = qX.WVIh(this.__wbg_ptr);
        var RX = uX(XX[0], XX[1]).slice();
        return qX.EmUT(XX[0], 1 * XX[1], 1), RX
      }
      get variantFlags() {
        const XX = qX.gQUp(this.__wbg_ptr);
        var RX = uX(XX[0], XX[1]).slice();
        return qX.EmUT(XX[0], 1 * XX[1], 1), RX
      }
    }

    function nX(XX, RX, CX, fX, nX, AX, oX) {
      const iX = UX(XX, qX.Moel),
        LX = lX,
        cX = UX(RX, qX.Moel),
        dX = lX,
        hX = UX(CX, qX.Moel),
        PX = lX,
        GX = MX(fX, qX.Moel),
        NX = lX,
        eX = UX(nX, qX.Moel),
        bX = lX,
        QX = UX(AX, qX.Moel),
        TX = lX,
        uX = UX(oX, qX.Moel),
        jX = lX,
        SX = qX.HswN(iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX);
      if (SX[2]) throw FX(SX[1]);
      return aX.__wrap(SX[0])
    }

    function AX() {
      const XX = qX.Peue();
      var RX = TX(XX[0], XX[1]);
      return qX.EmUT(XX[0], 4 * XX[1], 4), RX
    }

    function oX() {
      const XX = qX.kIgV();
      var RX = TX(XX[0], XX[1]);
      return qX.EmUT(XX[0], 4 * XX[1], 4), RX
    }

    function iX() {
      qX.mcwT()
    }

    function LX(XX, RX, CX, fX, aX) {
      let nX, AX;
      try {
        const LX = UX(XX, qX.Moel),
          cX = lX,
          dX = MX(RX, qX.Moel),
          hX = lX,
          PX = UX(CX, qX.Moel),
          GX = lX,
          NX = MX(fX, qX.Moel),
          eX = lX,
          bX = function(XX, RX) {
            const CX = RX(1 * XX.length, 1) >>> 0;
            return JX().set(XX, CX / 1), lX = XX.length, CX
          }(aX, qX.Moel),
          QX = lX,
          TX = qX.wMDM(LX, cX, dX, hX, PX, GX, NX, eX, bX, QX);
        var oX = TX[0],
          iX = TX[1];
        if (TX[3]) throw oX = 0, iX = 0, FX(TX[2]);
        return nX = oX, AX = iX, zX(oX, iX)
      } finally {
        qX.EmUT(nX, AX, 1)
      }
    }

    function cX() {
      let XX, RX;
      try {
        const CX = qX.cySS();
        return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
      } finally {
        qX.EmUT(XX, RX, 1)
      }
    }

    function dX(XX) {
      let RX, CX;
      try {
        const nX = qX.JY8p(XX);
        var fX = nX[0],
          aX = nX[1];
        if (nX[3]) throw fX = 0, aX = 0, FX(nX[2]);
        return RX = fX, CX = aX, zX(fX, aX)
      } finally {
        qX.EmUT(RX, CX, 1)
      }
    }

    function hX() {
      return qX.Vv34() >>> 0
    }

    function PX() {
      let XX, RX;
      try {
        const CX = qX.VBk1();
        return XX = CX[0], RX = CX[1], zX(CX[0], CX[1])
      } finally {
        qX.EmUT(XX, RX, 1)
      }
    }

    function GX(XX, RX) {
      let CX, fX;
      try {
        const AX = UX(XX, qX.Moel),
          oX = lX,
          iX = MX(RX, qX.Moel),
          LX = lX,
          cX = qX.zrhH(AX, oX, iX, LX);
        var aX = cX[0],
          nX = cX[1];
        if (cX[3]) throw aX = 0, nX = 0, FX(cX[2]);
        return CX = aX, fX = nX, zX(aX, nX)
      } finally {
        qX.EmUT(CX, fX, 1)
      }
    }

    function NX(XX) {
      let RX, CX;
      try {
        const nX = qX.hld3(QX(XX));
        var fX = nX[0],
          aX = nX[1];
        if (nX[3]) throw fX = 0, aX = 0, FX(nX[2]);
        return RX = fX, CX = aX, zX(fX, aX)
      } finally {
        qX.EmUT(RX, CX, 1)
      }
    }

    function eX() {
      return {
        __proto__: null,
        h2wl: {
          __proto__: null,
          ZcGF: function(XX, RX) {
            return QX(Error(zX(XX, RX)))
          },
          kv0Z: function(XX) {
            return null === pX(XX)
          },
          Pecu: function(XX) {
            return "string" === typeof pX(XX)
          },
          Uf7N: function(XX, RX) {
            const CX = pX(RX),
              fX = "string" === typeof CX ? CX : void 0;
            var aX, nX = void 0 === (aX = fX) || null === aX ? 0 : function(XX, RX, CX) {
                if (void 0 === CX) {
                  const CX = mX.encode(XX),
                    fX = RX(CX.length, 1) >>> 0;
                  return JX().subarray(fX, fX + CX.length).set(CX), lX = CX.length, fX
                }
                let fX = XX.length,
                  aX = RX(fX, 1) >>> 0;
                const nX = JX();
                let AX = 0;
                for (; AX < fX; AX++) {
                  const RX = XX.charCodeAt(AX);
                  if (RX > 127) break;
                  nX[aX + AX] = RX
                }
                if (AX !== fX) {
                  0 !== AX && (XX = XX.slice(AX)), aX = CX(aX, fX, fX = AX + 3 * XX.length, 1) >>> 0;
                  const RX = JX().subarray(aX + AX, aX + fX);
                  AX += mX.encodeInto(XX, RX).written, aX = CX(aX, fX, AX, 1) >>> 0
                }
                return lX = AX, aX
              }(fX, qX.Moel, qX.XYH2),
              AX = lX;
            SX().setInt32(XX + 4, AX, !0), SX().setInt32(XX + 0, nX, !0)
          },
          lacT: function(XX, RX) {
            throw new Error(zX(XX, RX))
          },
          soYM: function(XX, RX) {
            return pX(XX).charCodeAt(RX >>> 0)
          },
          UpNI: function(XX, RX) {
            console.error(zX(XX, RX))
          },
          HMRE: function(XX) {
            return pX(XX).length
          },
          wQnb: function(XX, RX) {
            return QX(zX(XX, RX))
          },
          lYU5: function(XX) {
            FX(XX)
          }
        }
      }
    }
    Symbol.dispose && (aX.prototype[Symbol.dispose] = aX.prototype.free);
    const bX = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((XX => qX.KNaC(XX, 1)));

    function QX(XX) {
      VX === BX.length && BX.push(BX.length + 1);
      const RX = VX;
      return VX = BX[RX], BX[RX] = XX, RX
    }

    function TX(XX, RX) {
      XX >>>= 0;
      const CX = SX(),
        fX = [];
      for (let aX = XX; aX < XX + 4 * RX; aX += 4) fX.push(FX(CX.getUint32(aX, !0)));
      return fX
    }

    function uX(XX, RX) {
      return XX >>>= 0, JX().subarray(XX / 1, XX / 1 + RX)
    }
    let jX = null;

    function SX() {
      return null !== jX && jX.buffer === qX.memory.buffer || (jX = new DataView(qX.memory.buffer)), jX
    }

    function zX(XX, RX) {
      return function(XX, RX) {
        kX += RX, kX >= yX && (xX = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), xX.decode(), kX = RX);
        return xX.decode(JX().subarray(XX, XX + RX))
      }(XX >>> 0, RX)
    }
    let WX = null;
    let ZX = null;

    function JX() {
      return null !== ZX && 0 !== ZX.byteLength || (ZX = new Uint8Array(qX.memory.buffer)), ZX
    }

    function pX(XX) {
      return BX[XX]
    }
    let BX = new Array(1024).fill(void 0);
    BX.push(void 0, null, !0, !1);
    let VX = BX.length;

    function MX(XX, RX) {
      const CX = RX(4 * XX.length, 4) >>> 0;
      return (null !== WX && 0 !== WX.byteLength || (WX = new Uint32Array(qX.memory.buffer)), WX).set(XX, CX / 4), lX = XX.length, CX
    }

    function UX(XX, RX) {
      const CX = RX(4 * XX.length, 4) >>> 0,
        fX = SX();
      for (let aX = 0; aX < XX.length; aX++) fX.setUint32(CX + 4 * aX, QX(XX[aX]), !0);
      return lX = XX.length, CX
    }

    function FX(XX) {
      const RX = pX(XX);
      return function(XX) {
        XX < 1028 || (BX[XX] = VX, VX = XX)
      }(XX), RX
    }
    let xX = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    xX.decode();
    const yX = 2146435072;
    let kX = 0;
    const mX = new TextEncoder;
    "encodeInto" in mX || (mX.encodeInto = function(XX, RX) {
      const CX = mX.encode(XX);
      return RX.set(CX), {
        read: XX.length,
        written: CX.length
      }
    });
    let vX, KX, qX, lX = 0;

    function YX(XX, RX) {
      return KX = XX, qX = XX.exports, vX = RX, jX = null, WX = null, ZX = null, qX.wxKB(), qX
    }

    function DX(XX) {
      if (void 0 !== qX) return qX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module: XX
      } = XX) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RX = eX();
      XX instanceof WebAssembly.Module || (XX = new WebAssembly.Module(XX));
      return YX(new WebAssembly.Instance(XX, RX), XX)
    }
    async function IX(XX) {
      if (void 0 !== qX) return qX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module_or_path: XX
      } = XX) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RX = eX();
      ("string" === typeof XX || "function" === typeof Request && XX instanceof Request || "function" === typeof URL && XX instanceof URL) && (XX = fetch(XX));
      const {
        instance: CX,
        module: fX
      } = await async function(XX, RX) {
        if ("function" === typeof Response && XX instanceof Response) {
          if (!XX.ok) throw new Error(`failed to fetch Wasm: ${XX.status} ${XX.statusText} fetching '${XX.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(XX, RX)
          } catch (CX) {
            if (! function(XX) {
                switch (XX) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(XX.type) || "application/wasm" === XX.headers.get("Content-Type")) throw CX;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", CX)
          }
          const fX = await XX.arrayBuffer();
          return await WebAssembly.instantiate(fX, RX)
        } {
          const CX = await WebAssembly.instantiate(XX, RX);
          return CX instanceof WebAssembly.Instance ? {
            instance: CX,
            module: XX
          } : CX
        }
      }(await XX, RX);
      return YX(CX, fX)
    }
    var wX = CX(2480),
      HX = CX(7590);
    class sX extends Error {
      stage;
      constructor(XX, RX) {
        super((0, wX.F)(XX, RX), {
          cause: RX
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = XX
      }
    }
    let OX = null,
      gX = null;

    function EX() {
      return OX ? Promise.resolve(OX) : (gX || (gX = async function() {
        let XX;
        try {
          XX = await (0, wX.G)(new CX.U(CX(7596)), (0, HX.c)("bloxd_wasm_shader_pack"))
        } catch (RX) {
          throw new sX((0, wX.J)(RX), RX)
        }
        try {
          await IX({
            module_or_path: XX
          })
        } catch (RX) {
          throw new sX("instantiate", RX)
        }
        return OX = fX, OX
      }(), gX.then(void 0, (() => {
        gX = null
      }))), gX)
    }
    var tX = CX(7611);

    function rX(XX) {
      let [RX, CX, fX, aX] = XX;
      const nX = {
        file: RX,
        line: CX,
        message: fX
      };
      return aX && (nX.variants = aX.map(tX.j)), nX
    }

    function XR(XX) {
      return JSON.parse(XX).map(rX)
    }

    function RR(XX, RX) {
      if (!Number.isInteger(XX) || XX < 0 || XX > 4294967295) throw new Error(`${RX} ${XX} is not a whole number from 0 to 4294967295`);
      return XX
    }

    function CR(XX) {
      return [XX.named.map((XX => XX.name)), Uint32Array.from(XX.named, (XX => RR(XX.id, "Texture ID")))]
    }
    const fR = new WeakMap;
    const aR = new WeakMap,
      nR = new WeakSet;

    function AR(XX, RX) {
      if (nR.has(XX)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return RX()
      } catch (CX) {
        throw CX instanceof WebAssembly.RuntimeError && nR.add(XX), CX
      }
    }

    function oR(XX) {
      let RX = aR.get(XX);
      if (!RX) {
        let CX, fX;
        RX = {
          bXX: (RX, CX) => AR(XX, (() => function(XX, RX, CX) {
            const fX = XX.bXX(RX.map((XX => XX.path)), RX.map((XX => XX.source)), ...CR(CX), CX.aliases.map((XX => XX.name)), CX.aliases.map((XX => XX.texture)), CX.aliases.map((XX => XX.kind)));
            let aX = !1;
            try {
              const XX = fX.validationModuleCodes,
                RX = Array.from(fX.validationModuleKeys, ((RX, CX) => ({
                  key: (0, tX.j)(RX),
                  code: XX[CX]
                }))),
                CX = {
                  errors: XR(fX.anX),
                  offInStrict: XR(fX.nnX),
                  variants: (0, tX.g)(fX),
                  validationModules: RX,
                  features: fX.features
                };
              return RX.forEach(((XX, RX) => {
                fR.set(XX, {
                  pack: fX,
                  index: RX
                })
              })), aX = RX.length > 0, CX
            } finally {
              aX || fX.free()
            }
          }(XX, RX, CX))),
          mapValidationMessage: (RX, CX) => {
            const fX = fR.get(RX);
            if (!fX) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return rX(JSON.parse(AR(XX, (() => fX.pack.mapValidationMessage(fX.index, CX.lineNum, CX.linePos, CX.message, CX.type)))))
          },
          ofX: RX => AR(XX, (() => function(XX, RX) {
            const CX = new Int32Array(RX.length),
              fX = [];
            return RX.forEach(((XX, RX) => {
              CX[RX] = XX.variants ? XX.variants.length : -1;
              for (const CX of XX.variants ?? []) fX.push((0, tX.h)(CX))
            })), XR(XX.ofX(RX.map((XX => XX.file)), Uint32Array.from(RX, (XX => RR(XX.line, "Diagnostic line"))), RX.map((XX => XX.message)), CX, Uint8Array.from(fX)))
          }(XX, RX))),
          jF: RX => AR(XX, (() => XX.jF(...CR(RX)))),
          get SHADER_PACK_HEADER_VERSION() {
            return CX ??= AR(XX, (() => XX.CnX())), CX
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return fX ??= AR(XX, (() => {
              const RX = XX.raX();
              return XX.taX().map(((XX, CX) => ({
                path: XX,
                source: RX[CX]
              })))
            })), fX
          },
          fnX: RX => AR(XX, (() => XX.fnX(RX))),
          resolveHeader: RX => AR(XX, (() => XX.RnX((0, tX.h)(RX)))),
          XnX: () => AR(XX, (() => XX.XnX()))
        }, aR.set(XX, RX)
      }
      return RX
    }
    var iR = CX(4444),
      LR = CX(355),
      cR = CX(7604);
    const dR = "bloxdShaderPackWasmFailureReported";
    let hR = null;

    function PR() {
      return hR ??= async function() {
        if ("undefined" === typeof WebAssembly) return GR("unsupported", "This browser has no WebAssembly"), null;
        const XX = (0, cR.loadShaderPackTextures)().then((() => !0), (XX => (console.error("Could not load the shader pack textures, so shader packs can't run", XX), !1)));
        try {
          await (0, LR.j)();
          const RX = await async function() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EX;
            return oR(await XX())
          }();
          return await XX ? RX : null
        } catch (RX) {
          const XX = RX instanceof Error ? RX.message : String(RX);
          return GR(iR.d[RX instanceof sX ? RX.stage : "instantiate"], XX), null
        }
      }(), hR
    }

    function GR(XX, RX) {
      (0, iR.f)(dR, `Shader pack wasm ${XX}, so shader packs can't run: ${RX}`, RX, `shader_pack_${XX}`)
    }
  },
  7596: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_shader_pack_bg.176c65a8b4511f1c0e24.wasm"
  },
  7590: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(2480);
    const aX = {
      bloxd_wasm: () => "06a42a29fe12b2374299299a0478bde99b57265ac64d89d3242ff3b602dcb87b",
      bloxd_wasm_client: () => "9f2209ba1a2a3618e6ca2d5573c56e22ad8d5296c5ba5019c4a9f138c4ae4438",
      bloxd_wasm_workers: () => "42b4a816a7d32a753595969074eb22c438ff1c63d57038cbd584923d6d4ad674",
      bloxd_wasm_models: () => "299d1264403931e692dadc20d029a5f28e769db85905e1e9e741cf7648f27757",
      bloxd_wasm_webgpu: () => "53e79e4e52a416b43a6c9767b82d417085880ad2fd2af5cd5d625268f056a464",
      bloxd_wasm_webgl: () => "6686e6bb08a64ac5b603e7cf7085da4b1697a01c3ebbdf576c8cee1e0cdfb19f",
      bloxd_wasm_webgl1: () => "643e9fa9f5b3b8299dba51fceaeef66482e0e0ae8027a5d2ac53278226d14f20",
      bloxd_wasm_replay: () => "885b5f4c347d0b068be328d0ccc3e269b7d67050892498592dfed3b31f0605d3",
      bloxd_wasm_recorder: () => "d75fc316a926e1f1b957671d925da17105775909d5553cd8e1892371210d9e89",
      bloxd_wasm_anim: () => "778dbf53e9661a13b1688d00838e62c6959ef0f2e9ca9addebed617f99bc3b0e",
      bloxd_wasm_textures: () => "1c927cdfc8943fd166c4bfde3665b39bdbd6ad27a30a32676cfe50b6890672ea",
      bloxd_wasm_shader_pack: () => "1dcbbf72c6db732e998caa3312f557ab13ecd902fb03156b45d6ba325742bcce"
    };
    var nX = CX(5438);

    function AX(XX) {
      const RX = Object.prototype.hasOwnProperty.call(aX, XX) ? aX[XX]() : void 0;
      if (void 0 !== RX) return {
        sha256: RX,
        onMismatch: nX.x
      };
      throw new fX.g(`${XX} has no release digest, so this build refuses it`)
    }
  },
  7611: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => uX,
      g: () => jX,
      h: () => QX,
      j: () => bX
    });
    var fX = CX(7618);
    const aX = 6,
      nX = 3,
      AX = 1,
      oX = 2,
      iX = 4,
      LX = 8,
      cX = 16,
      dX = 32,
      hX = 64,
      PX = 128,
      GX = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function NX(XX) {
      if (!XX) return 0;
      const RX = GX.indexOf(XX);
      if (RX <= 0) throw new Error(`"${XX}" is not a shader pack hook function`);
      return RX
    }

    function eX(XX) {
      if (0 === XX) return null;
      const RX = GX[XX];
      if (void 0 === RX) throw new Error(`${XX} is not a shader pack hook function id`);
      return RX
    }

    function bX(XX) {
      const RX = fX.d.length;
      return {
        strict: XX >= RX,
        program: fX.d[XX % RX]
      }
    }

    function QX(XX) {
      return Number(XX.strict) * fX.d.length + fX.d.indexOf(XX.program)
    }

    function TX(XX) {
      return "" === XX ? [] : XX.split(" ")
    }

    function uX(XX) {
      const RX = {
        variantFlags: new Uint8Array(aX),
        hooks: new Uint8Array(aX * nX),
        moduleCodes: Array(aX).fill(""),
        reads: Array(2 * aX).fill("")
      };
      for (const CX of XX) {
        const XX = QX(CX.key),
          fX = (XX, RX) => null === CX.hooks.surface || CX.reads.fragment.includes(XX) ? 0 : RX;
        RX.variantFlags[XX] = (CX.sceneDepth ? AX : 0) | (CX.movesVertices ? oX : 0) | (CX.sunShadow ? iX : 0) | (CX.airShadow ? LX : 0) | (CX.discards ? cX : 0) | fX("localPosition", dX) | fX("enchantSpeed", hX) | fX("enchantTier", PX), RX.hooks[XX * nX] = NX(CX.hooks.vertex), RX.hooks[XX * nX + 1] = NX(CX.hooks.surface), RX.hooks[XX * nX + 2] = NX(CX.hooks.light), RX.moduleCodes[XX] = CX.moduleCode, RX.reads[2 * XX] = CX.reads.vertex.join(" "), RX.reads[2 * XX + 1] = CX.reads.fragment.join(" ")
      }
      return RX
    }

    function jX(XX) {
      const {
        hooks: RX,
        moduleCodes: CX,
        reads: fX
      } = XX;
      return Array.from(XX.variantFlags, ((XX, aX) => {
        const dX = aX * nX;
        return {
          key: bX(aX),
          hooks: {
            vertex: eX(RX[dX]),
            surface: eX(RX[dX + 1]),
            light: eX(RX[dX + 2])
          },
          moduleCode: CX[aX],
          sceneDepth: 0 !== (XX & AX),
          sunShadow: 0 !== (XX & iX),
          airShadow: 0 !== (XX & LX),
          movesVertices: 0 !== (XX & oX),
          discards: 0 !== (XX & cX),
          reads: {
            vertex: TX(fX[2 * aX]),
            fragment: TX(fX[2 * aX + 1])
          }
        }
      }))
    }
  },
  7618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      e: () => AX,
      h: () => oX,
      l: () => aX,
      n: () => nX
    });
    const fX = ["terrain", "liquid", "model"];

    function aX() {
      const XX = [];
      for (const RX of [!1, !0])
        for (const CX of fX) XX.push({
          strict: RX,
          program: CX
        });
      return XX
    }

    function nX(XX) {
      return `${XX.strict?"strict":"allow"}.${XX.program}`
    }

    function AX(XX) {
      return !XX.hooks.vertex && !XX.hooks.surface && !XX.hooks.light
    }

    function oX(XX, RX) {
      return "off" !== RX && (null === XX || XX.some((XX => XX.key.strict === ("strict" === RX) && !AX(XX))))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);