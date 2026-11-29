export const id = 78;
export const ids = [78];
export const modules = {
  65006: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_replay_bg.2510e0e48488106bfa9c.wasm"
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
  65001: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdReplayWasmError: () => xX,
      loadReplayModule: () => lX,
      markReplayTrapped: () => IX,
      replayMemoryBytes: () => DX,
      unloadReplayModule: () => YX
    });
    var fX = {};
    CX.r(fX), CX.d(fX, {
      lnX: () => aX,
      doX: () => MX,
      SL: () => nX,
      default: () => VX,
      initSync: () => BX,
      ac: () => AX,
      mnX: () => oX,
      YnX: () => iX
    });
    class aX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, cX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        ZX.hOay(XX, 0)
      }
      HnX(XX, RX, CX, fX, aX, nX) {
        ZX.ppRr(this.__wbg_ptr, XX, RX, CX, fX, aX, nX)
      }
      close() {
        ZX.GJvG(this.__wbg_ptr)
      }
      crop(XX, RX) {
        ZX.GRW2(this.__wbg_ptr, XX, RX)
      }
      gnX(XX, RX) {
        ZX.fkaW(this.__wbg_ptr, XX, RX)
      }
      tnX() {
        return ZX.kPC5(this.__wbg_ptr) >>> 0
      }
      EnX() {
        return ZX.ZVPy(this.__wbg_ptr) >>> 0
      }
      rnX() {
        return ZX.ncTk(this.__wbg_ptr) >>> 0
      }
      XAX() {
        return ZX.ajy8(this.__wbg_ptr) >>> 0
      }
      OnX(XX, RX) {
        ZX.f8Z6(this.__wbg_ptr, XX, RX)
      }
      constructor() {
        const XX = ZX.PRaI();
        return this.__wbg_ptr = XX, cX.register(this, this.__wbg_ptr, this), this
      }
      open() {
        ZX.KPuq(this.__wbg_ptr)
      }
      FnX() {
        return ZX.qk7P(this.__wbg_ptr) >>> 0
      }
      pause() {
        ZX.b725(this.__wbg_ptr)
      }
      play() {
        ZX.juqH(this.__wbg_ptr)
      }
      save() {
        return ZX.M3S7(this.__wbg_ptr) >>> 0
      }
      RAX() {
        ZX.n46v(this.__wbg_ptr)
      }
      seek(XX, RX) {
        ZX.PTcO(this.__wbg_ptr, XX, RX)
      }
      fAX(XX) {
        ZX.PAJO(this.__wbg_ptr, XX)
      }
      snX(XX, RX) {
        const CX = function(XX, RX) {
            const CX = RX(8 * XX.length, 8) >>> 0;
            return function() {
              null !== hX && 0 !== hX.byteLength || (hX = new Float64Array(ZX.memory.buffer));
              return hX
            }().set(XX, CX / 8), JX = XX.length, CX
          }(RX, ZX.eKPD),
          fX = JX;
        ZX.ikPQ(this.__wbg_ptr, XX, CX, fX)
      }
      wnX(XX, RX) {
        ZX.yiSR(this.__wbg_ptr, XX, RX)
      }
      CAX(XX) {
        ZX.sK26(this.__wbg_ptr, XX)
      }
      stage(XX) {
        return ZX.DfRW(this.__wbg_ptr, XX) >>> 0
      }
      step(XX, RX) {
        return ZX.By8J(this.__wbg_ptr, XX, RX) >>> 0
      }
    }

    function nX(XX, RX) {
      const CX = function(XX, RX, CX) {
          if (void 0 === CX) {
            const CX = SX.encode(XX),
              fX = RX(CX.length, 1) >>> 0;
            return NX().subarray(fX, fX + CX.length).set(CX), JX = CX.length, fX
          }
          let fX = XX.length,
            aX = RX(fX, 1) >>> 0;
          const nX = NX();
          let AX = 0;
          for (; AX < fX; AX++) {
            const RX = XX.charCodeAt(AX);
            if (RX > 127) break;
            nX[aX + AX] = RX
          }
          if (AX !== fX) {
            0 !== AX && (XX = XX.slice(AX)), aX = CX(aX, fX, fX = AX + 3 * XX.length, 1) >>> 0;
            const RX = NX().subarray(aX + AX, aX + fX);
            AX += SX.encodeInto(XX, RX).written, aX = CX(aX, fX, AX, 1) >>> 0
          }
          return JX = AX, aX
        }(XX, ZX.eKPD, ZX.z7eJ),
        fX = JX,
        aX = ZX.vLIj(CX, fX, RX);
      if (aX[1]) throw QX(aX[0])
    }

    function AX() {
      ZX.vILM()
    }

    function oX() {
      return ZX.asZK() >>> 0
    }

    function iX() {
      return QX(ZX.HsXw())
    }

    function LX() {
      return {
        __proto__: null,
        eWmX: {
          __proto__: null,
          QHQJ: function(XX, RX) {
            return dX(Error(PX(XX, RX)))
          },
          fMS0: function() {
            return dX(ZX.memory)
          },
          NEwN: function(XX, RX) {
            throw new Error(PX(XX, RX))
          },
          IL9O: function(XX, RX) {
            console.error(PX(XX, RX))
          },
          bOYN: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aX.prototype[Symbol.dispose] = aX.prototype.free);
    const cX = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((XX => ZX?.__wbg_replaymodule_free(XX, 1)));

    function dX(XX) {
      bX === eX.length && eX.push(eX.length + 1);
      const RX = bX;
      return bX = eX[RX], eX[RX] = XX, RX
    }
    let hX = null;

    function PX(XX, RX) {
      return function(XX, RX) {
        jX += RX, jX >= uX && (TX = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), TX.decode(), jX = RX);
        return TX.decode(NX().subarray(XX, XX + RX))
      }(XX >>> 0, RX)
    }
    let GX = null;

    function NX() {
      return null !== GX && 0 !== GX.byteLength || (GX = new Uint8Array(ZX.memory.buffer)), GX
    }
    let eX = new Array(1024).fill(void 0);
    eX.push(void 0, null, !0, !1);
    let bX = eX.length;

    function QX(XX) {
      const RX = function(XX) {
        return eX[XX]
      }(XX);
      return function(XX) {
        XX < 1028 || (eX[XX] = bX, bX = XX)
      }(XX), RX
    }
    let TX = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    TX.decode();
    const uX = 2146435072;
    let jX = 0;
    const SX = new TextEncoder;
    "encodeInto" in SX || (SX.encodeInto = function(XX, RX) {
      const CX = SX.encode(XX);
      return RX.set(CX), {
        read: XX.length,
        written: CX.length
      }
    });
    let zX, WX, ZX, JX = 0;

    function pX(XX, RX) {
      return WX = XX, ZX = XX.exports, zX = RX, hX = null, GX = null, ZX.mLPY(), ZX
    }

    function BX(XX) {
      if (void 0 !== ZX) return ZX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module: XX
      } = XX) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RX = LX();
      XX instanceof WebAssembly.Module || (XX = new WebAssembly.Module(XX));
      return pX(new WebAssembly.Instance(XX, RX), XX)
    }
    async function VX(XX) {
      if (void 0 !== ZX) return ZX;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module_or_path: XX
      } = XX) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RX = LX();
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
      return pX(CX, fX)
    }

    function MX() {
      ZX = void 0, WX = void 0, hX = null, GX = null, eX = new Array(1024).fill(void 0), eX.push(void 0, null, !0, !1), bX = eX.length
    }
    var UX = CX(2480),
      FX = CX(7590);
    class xX extends Error {
      stage;
      constructor(XX, RX) {
        super((0, UX.F)(XX, RX), {
          cause: RX
        }), this.name = "BloxdReplayWasmError", this.stage = XX
      }
    }
    let yX = null,
      kX = null,
      mX = Promise.resolve(),
      vX = 0,
      KX = null,
      qX = null;

    function lX() {
      if (qX) return Promise.reject(qX);
      if (kX) return kX;
      const XX = vX,
        RX = mX,
        aX = (async () => {
          let aX;
          await RX, yX ??= (0, UX.G)(new CX.U(CX(65006)), (0, FX.c)("bloxd_wasm_replay"));
          try {
            aX = await yX
          } catch (nX) {
            throw yX = null, new xX((0, UX.J)(nX), nX)
          }
          if (XX !== vX) throw new xX("instantiate", new Error("unloaded while loading"));
          try {
            await VX({
              module_or_path: aX
            })
          } catch (nX) {
            throw MX(), new xX("instantiate", nX)
          }
          if (XX !== vX) throw MX(), new xX("instantiate", new Error("unloaded while loading"));
          return KX = iX(), fX
        })();
      return kX = aX, mX = aX.catch((() => {})), aX.catch((() => {
        kX === aX && (kX = null)
      })), aX
    }

    function YX() {
      qX || wX()
    }

    function DX() {
      return KX?.buffer.byteLength ?? 0
    }

    function IX(XX) {
      return qX || (qX = new xX("call", XX), wX()), qX
    }

    function wX() {
      vX++, MX(), kX = null, KX = null
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);