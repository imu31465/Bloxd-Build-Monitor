export const id = 94;
export const ids = [94];
export const modules = {
  66239: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_recorder_bg.74842d81da1f4f228258.wasm"
  },
  66232: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdRecorderWasmError: () => xw,
      RECORDER_MODULE_ID: () => kw,
      loadRecorderModule: () => Cw,
      markRecorderTrapped: () => Rw,
      prefetchRecorderModule: () => yw,
      recorderMemoryBytes: () => Tw,
      unloadRecorderModule: () => Ow
    });
    var Fw = {};
    Uw.r(Fw), Uw.d(Fw, {
      PUw: () => Dw,
      fe: () => Yw,
      VP: () => uw,
      default: () => zw,
      initSync: () => Bw,
      FD: () => jw,
      Yww: () => pw,
      IPw: () => ow
    });
    class Dw {
      __destroy_into_raw() {
        this.__wbg_generation !== Kw && ew("PUw");
        const ww = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Qw.unregister(this), ww
      }
      free() {
        if (this.__wbg_generation !== Kw) return void(this.__wbg_ptr = 0);
        const ww = this.__destroy_into_raw();
        Mw.Z52D(ww, 0)
      }
      busy() {
        this.__wbg_generation !== Kw && ew("PUw");
        return 0 !== Mw.Au7N(this.__wbg_ptr)
      }
      command(ww, Pw) {
        this.__wbg_generation !== Kw && ew("PUw");
        return 0 !== Mw.gn1N(this.__wbg_ptr, ww, Pw)
      }
      XPw(ww) {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.XSFu(this.__wbg_ptr, ww) >>> 0
      }
      rPw() {
        this.__wbg_generation !== Kw && ew("PUw"), Mw.o7CN(this.__wbg_ptr)
      }
      VPw() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.E33P(this.__wbg_ptr) >>> 0
      }
      JPw() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.VWDc(this.__wbg_ptr)
      }
      bPw() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.OpL4(this.__wbg_ptr) >>> 0
      }
      wUw() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.ZYfw(this.__wbg_ptr) >>> 0
      }
      feed(ww) {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.jbsG(this.__wbg_ptr, ww) >>> 0
      }
      constructor() {
        const ww = Mw.ULVR();
        return this.__wbg_ptr = ww, this.__wbg_generation = Kw, Qw.register(this, this.__wbg_ptr, this), this
      }
      NPw() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.QaMh(this.__wbg_ptr) >>> 0
      }
      YFw() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.Yfaa(this.__wbg_ptr) >>> 0
      }
      TPw(ww, Pw, Uw) {
        this.__wbg_generation !== Kw && ew("PUw");
        return 0 !== Mw.sg3I(this.__wbg_ptr, ww, Pw, Uw)
      }
      stage(ww) {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.vUZs(this.__wbg_ptr, ww) >>> 0
      }
      step() {
        this.__wbg_generation !== Kw && ew("PUw");
        return Mw.veUL(this.__wbg_ptr) >>> 0
      }
    }

    function uw(ww, Pw) {
      const Uw = function(ww, Pw, Uw) {
          if (void 0 === Uw) {
            const Uw = dw.encode(ww),
              Fw = Pw(Uw.length, 1) >>> 0;
            return gw().subarray(Fw, Fw + Uw.length).set(Uw), mw = Uw.length, Fw
          }
          let Fw = ww.length,
            Dw = Pw(Fw, 1) >>> 0;
          const uw = gw();
          let jw = 0;
          for (; jw < Fw; jw++) {
            const Pw = ww.charCodeAt(jw);
            if (Pw > 127) break;
            uw[Dw + jw] = Pw
          }
          if (jw !== Fw) {
            0 !== jw && (ww = ww.slice(jw)), Dw = Uw(Dw, Fw, Fw = jw + 3 * ww.length, 1) >>> 0;
            const Pw = gw().subarray(Dw + jw, Dw + Fw);
            jw += dw.encodeInto(ww, Pw).written, Dw = Uw(Dw, Fw, jw, 1) >>> 0
          }
          return mw = jw, Dw
        }(ww, Mw.kLVs, Mw.wH19),
        Fw = mw,
        Dw = Mw.RsRm(Uw, Fw, Pw);
      if (Dw[1]) throw sw(Dw[0])
    }

    function jw() {
      Mw.RbAV()
    }

    function pw() {
      return Mw.Asrf() >>> 0
    }

    function ow() {
      return sw(Mw.UOep())
    }

    function Lw() {
      return {
        __proto__: null,
        yYYR: {
          __proto__: null,
          tWiM: function(ww, Pw) {
            return hw(Error(Ew(ww, Pw)))
          },
          qJqZ: function() {
            return hw(Mw.memory)
          },
          b2fo: function(ww, Pw) {
            throw new Error(Ew(ww, Pw))
          },
          LnKw: function(ww, Pw) {
            console.error(Ew(ww, Pw))
          },
          ThZR: function() {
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
        Pw === Kw && void 0 !== Mw && ww(Uw)
      }))
    }

    function ew(ww) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ww} was used after its instance was recycled (__wbg_reset)`)
    }
    let Qw = tw((ww => Mw.Z52D(ww, 1)));

    function hw(ww) {
      nw === Ww.length && Ww.push(Ww.length + 1);
      const Pw = nw;
      return nw = Ww[Pw], Ww[Pw] = ww, Pw
    }

    function Ew(ww, Pw) {
      return function(ww, Pw) {
        lw += Pw, lw >= Aw && (aw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), aw.decode(), lw = Pw);
        return aw.decode(gw().subarray(ww, ww + Pw))
      }(ww >>> 0, Pw)
    }
    let Zw = null;

    function gw() {
      return null !== Zw && 0 !== Zw.byteLength || (Zw = new Uint8Array(Mw.memory.buffer)), Zw
    }
    let Ww = new Array(1024).fill(void 0);
    Ww.push(void 0, null, !0, !1);
    let nw = Ww.length;

    function sw(ww) {
      const Pw = function(ww) {
        return Ww[ww]
      }(ww);
      return function(ww) {
        ww < 1028 || (Ww[ww] = nw, nw = ww)
      }(ww), Pw
    }
    let aw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    aw.decode();
    const Aw = 2146435072;
    let lw = 0;
    const dw = new TextEncoder;
    "encodeInto" in dw || (dw.encodeInto = function(ww, Pw) {
      const Uw = dw.encode(ww);
      return Pw.set(Uw), {
        read: ww.length,
        written: Uw.length
      }
    });
    let Hw, qw, Mw, mw = 0;

    function fw(ww, Pw) {
      return qw = ww, Mw = ww.exports, Hw = Pw, Zw = null, Mw.Uh7c(), Mw
    }

    function Bw(ww) {
      if (void 0 !== Mw) return Mw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pw = Lw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return fw(new WebAssembly.Instance(ww, Pw), ww)
    }
    async function zw(ww) {
      if (void 0 !== Mw) return Mw;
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
      return fw(Uw, Fw)
    }

    function Yw() {
      Mw = void 0, qw = void 0, Zw = null, Ww = new Array(1024).fill(void 0), Ww.push(void 0, null, !0, !1), nw = Ww.length, Kw++, Qw = tw((ww => Mw.Z52D(ww, 1)))
    }
    var Sw = Uw(3395),
      iw = Uw(9644);
    const kw = 2;
    class xw extends Error {
      stage;
      constructor(ww, Pw) {
        super((0, Sw.t)(ww, Pw), {
          cause: Pw
        }), this.name = "BloxdRecorderWasmError", this.stage = ww
      }
    }
    let Gw = null;
    const vw = function(ww) {
      let Pw = null,
        Uw = null,
        Fw = null,
        Dw = null;
      const uw = async () => {
        let Uw = null;
        try {
          return Uw = Pw ??= (0, Sw.v)(ww.url(), (0, iw.b)(ww.name, "optional")), await Uw
        } catch (Fw) {
          throw Pw === Uw && (Pw = null), ww.error((0, Sw.A)(Fw), Fw)
        }
      };
      return {
        load: () => {
          if (Dw) return Promise.reject(Dw);
          if (Uw) return Uw;
          const Pw = (async () => {
            const Pw = await uw();
            try {
              await ww.init(Pw)
            } catch (Uw) {
              throw ww.error("instantiate", Uw)
            }
            return ww.bindings
          })();
          Uw = Pw, Fw = Pw;
          const jw = () => {
            Fw === Pw && (Fw = null)
          };
          return Pw.then(jw, (() => {
            jw(), Uw === Pw && (Uw = null)
          })), Pw
        },
        prefetch: async () => {
          Dw || Uw || await uw()
        },
        markTrapped: Pw => (Dw ??= ww.error("call", Pw), Dw),
        unload: () => {
          Dw || !ww.reset || Fw || (ww.reset(), Uw = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Uw.U(Uw(66239)),
      init: async ww => {
        await zw({
          module_or_path: ww
        }), Gw = ow()
      },
      bindings: Fw,
      error: (ww, Pw) => new xw(ww, Pw),
      reset: () => {
        Yw(), Gw = null
      }
    });

    function Cw() {
      return vw.load()
    }

    function yw() {
      return vw.prefetch()
    }

    function Rw(ww) {
      return vw.markTrapped(ww)
    }

    function Ow() {
      vw.unload()
    }

    function Tw() {
      return Gw?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);