export const id = 84;
export const ids = [84];
export const modules = {
  67306: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_recorder_bg.4b00da20367898dbbe86.wasm"
  },
  67300: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdRecorderWasmError: () => xs,
      RECORDER_MODULE_ID: () => ks,
      loadRecorderModule: () => ls,
      markRecorderTrapped: () => fs,
      prefetchRecorderModule: () => As,
      recorderMemoryBytes: () => ys,
      unloadRecorderModule: () => Rs
    });
    var Ps = {};
    qs.r(Ps), qs.d(Ps, {
      QFs: () => as,
      kzs: () => Ks,
      EX: () => Ys,
      default: () => Hs,
      initSync: () => ps,
      cX: () => bs,
      dvs: () => gs,
      DFs: () => vs
    });
    class as {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        Es.orwW(ss, 0)
      }
      busy() {
        return 0 !== Es.GyQV(this.__wbg_ptr)
      }
      command(ss, Ms) {
        return 0 !== Es.qGqd(this.__wbg_ptr, ss, Ms)
      }
      tFs(ss) {
        return Es.kiGR(this.__wbg_ptr, ss) >>> 0
      }
      iFs() {
        Es.g1gS(this.__wbg_ptr)
      }
      JFs() {
        return Es.EoVM(this.__wbg_ptr) >>> 0
      }
      OFs() {
        return Es.obRk(this.__wbg_ptr)
      }
      ZFs() {
        return Es.Ct10(this.__wbg_ptr) >>> 0
      }
      UFs() {
        return Es.zaNg(this.__wbg_ptr) >>> 0
      }
      feed(ss) {
        return Es.icSt(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = Es.Lxmq();
        return this.__wbg_ptr = ss, zs.register(this, this.__wbg_ptr, this), this
      }
      GFs() {
        return Es.lIja(this.__wbg_ptr) >>> 0
      }
      xzs() {
        return Es.EVdq(this.__wbg_ptr) >>> 0
      }
      BFs(ss, Ms, qs) {
        return 0 !== Es.b3PN(this.__wbg_ptr, ss, Ms, qs)
      }
      stage(ss) {
        return Es.bwYc(this.__wbg_ptr, ss) >>> 0
      }
      step() {
        return Es.AsGh(this.__wbg_ptr) >>> 0
      }
    }

    function Ys(ss, Ms) {
      const qs = function(ss, Ms, qs) {
          if (void 0 === qs) {
            const qs = Us.encode(ss),
              Ps = Ms(qs.length, 1) >>> 0;
            return Bs().subarray(Ps, Ps + qs.length).set(qs), cs = qs.length, Ps
          }
          let Ps = ss.length,
            as = Ms(Ps, 1) >>> 0;
          const Ys = Bs();
          let bs = 0;
          for (; bs < Ps; bs++) {
            const Ms = ss.charCodeAt(bs);
            if (Ms > 127) break;
            Ys[as + bs] = Ms
          }
          if (bs !== Ps) {
            0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
            const Ms = Bs().subarray(as + bs, as + Ps);
            bs += Us.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
          }
          return cs = bs, as
        }(ss, Es.fIAW, Es.apH1),
        Ps = cs,
        as = Es.AwsV(qs, Ps, Ms);
      if (as[1]) throw Ds(as[0])
    }

    function bs() {
      Es.Z6SX()
    }

    function gs() {
      return Es.BKw4() >>> 0
    }

    function vs() {
      return Ds(Es.JeZ9())
    }

    function Fs() {
      return {
        __proto__: null,
        owDS: {
          __proto__: null,
          PM3A: function(ss, Ms) {
            return Xs(Error(ds(ss, Ms)))
          },
          uLFA: function() {
            return Xs(Es.memory)
          },
          kyrv: function(ss, Ms) {
            throw new Error(ds(ss, Ms))
          },
          BbVm: function(ss, Ms) {
            console.error(ds(ss, Ms))
          },
          G9g6: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (as.prototype[Symbol.dispose] = as.prototype.free);
    const zs = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => Es?.__wbg_recordermodule_free(ss, 1)));

    function Xs(ss) {
      is === Os.length && Os.push(Os.length + 1);
      const Ms = is;
      return is = Os[Ms], Os[Ms] = ss, Ms
    }

    function ds(ss, Ms) {
      return function(ss, Ms) {
        Zs += Ms, Zs >= Gs && (ts = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ts.decode(), Zs = Ms);
        return ts.decode(Bs().subarray(ss, ss + Ms))
      }(ss >>> 0, Ms)
    }
    let os = null;

    function Bs() {
      return null !== os && 0 !== os.byteLength || (os = new Uint8Array(Es.memory.buffer)), os
    }
    let Os = new Array(1024).fill(void 0);
    Os.push(void 0, null, !0, !1);
    let is = Os.length;

    function Ds(ss) {
      const Ms = function(ss) {
        return Os[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Os[ss] = is, is = ss)
      }(ss), Ms
    }
    let ts = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ts.decode();
    const Gs = 2146435072;
    let Zs = 0;
    const Us = new TextEncoder;
    "encodeInto" in Us || (Us.encodeInto = function(ss, Ms) {
      const qs = Us.encode(ss);
      return Ms.set(qs), {
        read: ss.length,
        written: qs.length
      }
    });
    let Qs, Ws, Es, cs = 0;

    function Ss(ss, Ms) {
      return Ws = ss, Es = ss.exports, Qs = Ms, os = null, Es.hmfw(), Es
    }

    function ps(ss) {
      if (void 0 !== Es) return Es;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ms = Fs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Ss(new WebAssembly.Instance(ss, Ms), ss)
    }
    async function Hs(ss) {
      if (void 0 !== Es) return Es;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ms = Fs();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: qs,
        module: Ps
      } = await async function(ss, Ms) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Ms)
          } catch (qs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw qs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", qs)
          }
          const Ps = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ps, Ms)
        } {
          const qs = await WebAssembly.instantiate(ss, Ms);
          return qs instanceof WebAssembly.Instance ? {
            instance: qs,
            module: ss
          } : qs
        }
      }(await ss, Ms);
      return Ss(qs, Ps)
    }

    function Ks() {
      Es = void 0, Ws = void 0, os = null, Os = new Array(1024).fill(void 0), Os.push(void 0, null, !0, !1), is = Os.length
    }
    var ns = qs(2797),
      Is = qs(8334);
    const ks = 2;
    class xs extends Error {
      stage;
      constructor(ss, Ms) {
        super((0, ns.B)(ss, Ms), {
          cause: Ms
        }), this.name = "BloxdRecorderWasmError", this.stage = ss
      }
    }
    let Ls = null;
    const Ts = function(ss) {
      let Ms = null,
        qs = null,
        Ps = null,
        as = null;
      const Ys = async () => {
        let qs = null;
        try {
          return qs = Ms ??= (0, ns.E)(ss.url(), (0, Is.c)(ss.name)), await qs
        } catch (Ps) {
          throw Ms === qs && (Ms = null), ss.error((0, ns.I)(Ps), Ps)
        }
      };
      return {
        load: () => {
          if (as) return Promise.reject(as);
          if (qs) return qs;
          const Ms = (async () => {
            const Ms = await Ys();
            try {
              await ss.init(Ms)
            } catch (qs) {
              throw ss.error("instantiate", qs)
            }
            return ss.bindings
          })();
          qs = Ms, Ps = Ms;
          const bs = () => {
            Ps === Ms && (Ps = null)
          };
          return Ms.then(bs, (() => {
            bs(), qs === Ms && (qs = null)
          })), Ms
        },
        prefetch: async () => {
          as || qs || await Ys()
        },
        markTrapped: Ms => (as ??= ss.error("call", Ms), as),
        unload: () => {
          as || !ss.reset || Ps || (ss.reset(), qs = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new qs.U(qs(67306)),
      init: async ss => {
        await Hs({
          module_or_path: ss
        }), Ls = vs()
      },
      bindings: Ps,
      error: (ss, Ms) => new xs(ss, Ms),
      reset: () => {
        Ks(), Ls = null
      }
    });

    function ls() {
      return Ts.load()
    }

    function As() {
      return Ts.prefetch()
    }

    function fs(ss) {
      return Ts.markTrapped(ss)
    }

    function Rs() {
      Ts.unload()
    }

    function ys() {
      return Ls?.buffer.byteLength ?? 0
    }
  },
  8334: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(2797);
    const as = {
      bloxd_wasm: () => "48be1c4938d3c595adadc0494f20a367540ccec60fa06598ea6f3b752bba69b7",
      bloxd_wasm_client: () => "4ae2ddca78434a26795cd1a70d655b657db31976d4930b797421af66a47dc2c6",
      bloxd_wasm_workers: () => "38e44a5ec948c3b460b5aa62d9028c1f78b8f37ccdbc9ab8e26d15cdda7afaac",
      bloxd_wasm_models: () => "05fca761815eedf618dc64db75d0169d2c919292795f8cb48f88756513e5841b",
      bloxd_wasm_webgpu: () => "ec095a0b640e9faf72a446929ee0e33252a3138b169ec0d0e347d1804614074a",
      bloxd_wasm_webgl: () => "2aa42a672f99462efdcf87f1c49e72abf56ce0f646bd809c20d993d0474cb0f0",
      bloxd_wasm_webgl1: () => "250fb336e46560713346b014ac8493b3174babaca6d66fb568c4f19be595084c",
      bloxd_wasm_replay: () => "22a95994381b2cd0726ea4d562c6d37a6ffa1c153efdca927d753a74367a998d",
      bloxd_wasm_recorder: () => "aec4d7e71137a8dbcd871ed46c49602b2ae9f707edb94e07eb42a1d39b8084bf",
      bloxd_wasm_anim: () => "93596a4c48d47618f6a57790e7d9d1c6c3dc61489334a3ab3bbe76e8b71be750",
      bloxd_wasm_textures: () => "e976dc8c974ceb2f25f0d3827452610b281609ff2be1537b7bee68fdcd339558",
      bloxd_wasm_shader_pack: () => "7065086bc1f68ebd286319b0ce63d213d2f93376f0024736806b3573c7bbea71"
    };
    var Ys = qs(6364);

    function bs(ss) {
      const Ms = Object.prototype.hasOwnProperty.call(as, ss) ? as[ss]() : void 0;
      if (void 0 !== Ms) return {
        sha256: Ms,
        onMismatch: Ys.v
      };
      throw new Ps.g(`${ss} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);