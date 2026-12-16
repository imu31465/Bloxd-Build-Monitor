export const id = 95;
export const ids = [95];
export const modules = {
  66254: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_replay_bg.691d4643bfb94bd3c718.wasm"
  },
  9644: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(3395);
    const Dw = {
      bloxd_wasm: () => "7074ae63d6c9ec38ee872b10dd79eb9120b2be7e35aa48d5bbe7b12df58bc635",
      bloxd_wasm_client: () => "bfb99498daddad2e13a03c72019a68bcf1c537ed164549832020ef1048b52ec4",
      bloxd_wasm_workers: () => "07bc295ec6f91079f166b04f7835867c3c5c7f5dc0b5133c259b3079debe9bfb",
      bloxd_wasm_models: () => "0a1c68bc6e3d4bdd8eacb695d19cd4d627b24bff11386a971bf0ab82d037cce7",
      bloxd_wasm_webgpu: () => "0741be0c4d90c45bc2fb09b211141fc13fee5fac60dd80be010e83b182dca05c",
      bloxd_wasm_webgl: () => "b3c71fe291f2170e46dd2ea2091a92482aac007d97edd1d6313c2ee1917f46bd",
      bloxd_wasm_webgl1: () => "5f86128f25138d73277e87d69c0095e73d70f0077e2e8cc43f9294b9b0b686cd",
      bloxd_wasm_replay: () => "32c02a4cc56270f5f270b9d764f52b02bbd4d32ec3038bd98e3bc18188dfb656",
      bloxd_wasm_recorder: () => "393ff6a5a7953d49769fe3674d2a00cea10062f0ae465a59ea57136e71e3aab6",
      bloxd_wasm_anim: () => "f344121c33e513bb01818419f3ae5b080ee28cb66292efc2f35e9c8cbb5ed90a",
      bloxd_wasm_textures: () => "238f357e47c91b6ba8456fb5eac6db4223ad3dc7f6f3bc37f456235119420355",
      bloxd_wasm_shader_pack: () => "366f5ec761f0433a3fda722e0d74c7c5423a191e030109632149abd49ccfb6b2"
    };
    var uw = Uw(7592);

    function jw(ww, Pw) {
      const Uw = Object.prototype.hasOwnProperty.call(Dw, ww) ? Dw[ww]() : void 0;
      if (void 0 !== Uw) return {
        sha256: Uw,
        onMismatch: () => {
          (0, uw.m)(ww, Pw)
        },
        onReloaded: () => {
          (0, uw.m)(ww, "reload")
        }
      };
      throw new Fw.i(`${ww} has no release digest, so this build refuses it`)
    }
  },
  66247: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdReplayWasmError: () => Gw,
      loadReplayModule: () => Jw,
      markReplayTrapped: () => Iw,
      replayMemoryBytes: () => rw,
      unloadReplayModule: () => Vw
    });
    var Fw = {};
    Uw.r(Fw), Uw.d(Fw, {
      UUw: () => Dw,
      fe: () => iw,
      VP: () => uw,
      default: () => Sw,
      initSync: () => Yw,
      FD: () => jw,
      Yww: () => pw,
      FUw: () => ow
    });
    class Dw {
      __destroy_into_raw() {
        this.__wbg_generation !== Kw && ew("UUw");
        const ww = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Qw.unregister(this), ww
      }
      free() {
        if (this.__wbg_generation !== Kw) return void(this.__wbg_ptr = 0);
        const ww = this.__destroy_into_raw();
        fw.BprT(ww, 0)
      }
      jUw(ww, Pw, Uw, Fw, Dw, uw) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.NyiG(this.__wbg_ptr, ww, Pw, Uw, Fw, Dw, uw)
      }
      close() {
        this.__wbg_generation !== Kw && ew("UUw"), fw.dPwP(this.__wbg_ptr)
      }
      crop(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.GPLS(this.__wbg_ptr, ww, Pw)
      }
      LUw(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.mRQ6(this.__wbg_ptr, ww, Pw)
      }
      tUw() {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.LA48(this.__wbg_ptr) >>> 0
      }
      KUw() {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.ghOq(this.__wbg_ptr) >>> 0
      }
      eUw() {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.Sm71(this.__wbg_ptr) >>> 0
      }
      QUw() {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.Yvv6(this.__wbg_ptr) >>> 0
      }
      oUw(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.GwGC(this.__wbg_ptr, ww, Pw)
      }
      constructor() {
        const ww = fw.Gt3b();
        return this.__wbg_ptr = ww, this.__wbg_generation = Kw, Qw.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Kw && ew("UUw"), fw.vahx(this.__wbg_ptr)
      }
      NPw() {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.Eu8h(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Kw && ew("UUw"), fw.e3Mu(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Kw && ew("UUw"), fw.SamU(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.pZMz(this.__wbg_ptr) >>> 0
      }
      hUw() {
        this.__wbg_generation !== Kw && ew("UUw"), fw.Rgpr(this.__wbg_ptr)
      }
      seek(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.V8Jb(this.__wbg_ptr, ww, Pw)
      }
      ZUw(ww) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.VLUS(this.__wbg_ptr, ww)
      }
      DUw(ww) {
        this.__wbg_generation !== Kw && ew("UUw");
        const Pw = aw(ww, fw.wn8X, fw.TTNJ),
          Uw = Bw;
        fw.OMSy(this.__wbg_ptr, Pw, Uw)
      }
      pUw(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw");
        const Uw = function(ww, Pw) {
            const Uw = Pw(8 * ww.length, 8) >>> 0;
            return function() {
              null !== Ew && 0 !== Ew.byteLength || (Ew = new Float64Array(fw.memory.buffer));
              return Ew
            }().set(ww, Uw / 8), Bw = ww.length, Uw
          }(Pw, fw.wn8X),
          Fw = Bw;
        fw.PPmK(this.__wbg_ptr, ww, Uw, Fw)
      }
      uUw(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.XjDP(this.__wbg_ptr, ww, Pw)
      }
      EUw(ww) {
        this.__wbg_generation !== Kw && ew("UUw"), fw.I2Tj(this.__wbg_ptr, ww)
      }
      stage(ww) {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.Zj0c(this.__wbg_ptr, ww) >>> 0
      }
      step(ww, Pw) {
        this.__wbg_generation !== Kw && ew("UUw");
        return fw.heev(this.__wbg_ptr, ww, Pw) >>> 0
      }
    }

    function uw(ww, Pw) {
      const Uw = aw(ww, fw.wn8X, fw.TTNJ),
        Fw = Bw,
        Dw = fw.VdoF(Uw, Fw, Pw);
      if (Dw[1]) throw Aw(Dw[0])
    }

    function jw() {
      fw.C09n()
    }

    function pw() {
      return fw.FYEE() >>> 0
    }

    function ow() {
      return Aw(fw.gBkb())
    }

    function Lw() {
      return {
        __proto__: null,
        IHdR: {
          __proto__: null,
          l1qy: function(ww, Pw) {
            return hw(Error(Zw(ww, Pw)))
          },
          RApa: function() {
            return hw(fw.memory)
          },
          TUZB: function(ww, Pw) {
            throw new Error(Zw(ww, Pw))
          },
          lh2E: function(ww, Pw) {
            console.error(Zw(ww, Pw))
          },
          Az1L: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Dw.prototype[Symbol.dispose] = Dw.prototype.free);
    let Kw = 0;

    function tw(ww) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Pw = Kw;
      return new FinalizationRegistry((Uw => {
        Pw === Kw && void 0 !== fw && ww(Uw)
      }))
    }

    function ew(ww) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ww} was used after its instance was recycled (__wbg_reset)`)
    }
    let Qw = tw((ww => fw.BprT(ww, 1)));

    function hw(ww) {
      sw === nw.length && nw.push(nw.length + 1);
      const Pw = sw;
      return sw = nw[Pw], nw[Pw] = ww, Pw
    }
    let Ew = null;

    function Zw(ww, Pw) {
      return function(ww, Pw) {
        Hw += Pw, Hw >= dw && (lw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lw.decode(), Hw = Pw);
        return lw.decode(Ww().subarray(ww, ww + Pw))
      }(ww >>> 0, Pw)
    }
    let gw = null;

    function Ww() {
      return null !== gw && 0 !== gw.byteLength || (gw = new Uint8Array(fw.memory.buffer)), gw
    }
    let nw = new Array(1024).fill(void 0);
    nw.push(void 0, null, !0, !1);
    let sw = nw.length;

    function aw(ww, Pw, Uw) {
      if (void 0 === Uw) {
        const Uw = qw.encode(ww),
          Fw = Pw(Uw.length, 1) >>> 0;
        return Ww().subarray(Fw, Fw + Uw.length).set(Uw), Bw = Uw.length, Fw
      }
      let Fw = ww.length,
        Dw = Pw(Fw, 1) >>> 0;
      const uw = Ww();
      let jw = 0;
      for (; jw < Fw; jw++) {
        const Pw = ww.charCodeAt(jw);
        if (Pw > 127) break;
        uw[Dw + jw] = Pw
      }
      if (jw !== Fw) {
        0 !== jw && (ww = ww.slice(jw)), Dw = Uw(Dw, Fw, Fw = jw + 3 * ww.length, 1) >>> 0;
        const Pw = Ww().subarray(Dw + jw, Dw + Fw);
        jw += qw.encodeInto(ww, Pw).written, Dw = Uw(Dw, Fw, jw, 1) >>> 0
      }
      return Bw = jw, Dw
    }

    function Aw(ww) {
      const Pw = function(ww) {
        return nw[ww]
      }(ww);
      return function(ww) {
        ww < 1028 || (nw[ww] = sw, sw = ww)
      }(ww), Pw
    }
    let lw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lw.decode();
    const dw = 2146435072;
    let Hw = 0;
    const qw = new TextEncoder;
    "encodeInto" in qw || (qw.encodeInto = function(ww, Pw) {
      const Uw = qw.encode(ww);
      return Pw.set(Uw), {
        read: ww.length,
        written: Uw.length
      }
    });
    let Mw, mw, fw, Bw = 0;

    function zw(ww, Pw) {
      return mw = ww, fw = ww.exports, Mw = Pw, Ew = null, gw = null, fw.jFnQ(), fw
    }

    function Yw(ww) {
      if (void 0 !== fw) return fw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pw = Lw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return zw(new WebAssembly.Instance(ww, Pw), ww)
    }
    async function Sw(ww) {
      if (void 0 !== fw) return fw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module_or_path: ww
      } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Pw = Lw();
      ("string" === typeof ww || "function" === typeof Request && ww instanceof Request || "function" === typeof URL && ww instanceof URL) && (ww = fetch(ww));
      const {
        instance: Uw,
        module: Fw
      } = await async function(ww, Pw) {
        if ("function" === typeof Response && ww instanceof Response) {
          if (!ww.ok) throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching '${ww.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ww, Pw)
          } catch (Uw) {
            if (! function(ww) {
                switch (ww) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ww.type) || "application/wasm" === ww.headers.get("Content-Type")) throw Uw;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Uw)
          }
          const Fw = await ww.arrayBuffer();
          return await WebAssembly.instantiate(Fw, Pw)
        } {
          const Uw = await WebAssembly.instantiate(ww, Pw);
          return Uw instanceof WebAssembly.Instance ? {
            instance: Uw,
            module: ww
          } : Uw
        }
      }(await ww, Pw);
      return zw(Uw, Fw)
    }

    function iw() {
      fw = void 0, mw = void 0, Ew = null, gw = null, nw = new Array(1024).fill(void 0), nw.push(void 0, null, !0, !1), sw = nw.length, Kw++, Qw = tw((ww => fw.BprT(ww, 1)))
    }
    var kw = Uw(3395),
      xw = Uw(9644);
    class Gw extends Error {
      stage;
      constructor(ww, Pw) {
        super((0, kw.t)(ww, Pw), {
          cause: Pw
        }), this.name = "BloxdReplayWasmError", this.stage = ww
      }
    }
    let vw = null,
      Cw = null,
      yw = Promise.resolve(),
      Rw = 0,
      Ow = null,
      Tw = null;

    function Jw() {
      if (Tw) return Promise.reject(Tw);
      if (Cw) return Cw;
      const ww = Rw,
        Pw = yw,
        Dw = (async () => {
          let Dw;
          await Pw, vw ??= (0, kw.v)(new Uw.U(Uw(66254)), (0, xw.b)("bloxd_wasm_replay", "optional"));
          try {
            Dw = await vw
          } catch (uw) {
            throw vw = null, new Gw((0, kw.A)(uw), uw)
          }
          if (ww !== Rw) throw new Gw("instantiate", new Error("unloaded while loading"));
          try {
            await Sw({
              module_or_path: Dw
            })
          } catch (uw) {
            throw iw(), new Gw("instantiate", uw)
          }
          if (ww !== Rw) throw iw(), new Gw("instantiate", new Error("unloaded while loading"));
          return Ow = ow(), Fw
        })();
      return Cw = Dw, yw = Dw.catch((() => {})), Dw.catch((() => {
        Cw === Dw && (Cw = null)
      })), Dw
    }

    function Vw() {
      Tw || Xw()
    }

    function rw() {
      return Ow?.buffer.byteLength ?? 0
    }

    function Iw(ww) {
      return Tw || (Tw = new Gw("call", ww), Xw()), Tw
    }

    function Xw() {
      Rw++, iw(), Cw = null, Ow = null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);