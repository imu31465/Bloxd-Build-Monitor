export const id = 78;
export const ids = [78];
export const modules = {
  65165: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_recorder_bg.9310756533be3e52cfe3.wasm"
  },
  65162: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdRecorderWasmError: () => ps,
      RECORDER_MODULE_ID: () => Is,
      loadRecorderModule: () => ms,
      markRecorderTrapped: () => Vs,
      prefetchRecorderModule: () => is,
      recorderMemoryBytes: () => zs,
      unloadRecorderModule: () => Es
    });
    var Ts = {};
    fs.r(Ts), fs.d(Ts, {
      Ils: () => ws,
      Kvs: () => ts,
      ll: () => Ds,
      default: () => ds,
      initSync: () => Ls,
      OF: () => Ks,
      cKs: () => ls,
      Lls: () => Fs
    });
    class ws {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Us.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ks.PwhE(ss, 0)
      }
      busy() {
        return 0 !== ks.IGDM(this.__wbg_ptr)
      }
      command(ss, Qs) {
        return 0 !== ks.X1GI(this.__wbg_ptr, ss, Qs)
      }
      dls(ss) {
        return ks.hnEn(this.__wbg_ptr, ss) >>> 0
      }
      Zls() {
        ks.sRoU(this.__wbg_ptr)
      }
      kls() {
        return ks.bU4Y(this.__wbg_ptr) >>> 0
      }
      Cls() {
        return ks.tIEN(this.__wbg_ptr)
      }
      rls() {
        return ks.wC8R(this.__wbg_ptr) >>> 0
      }
      uls() {
        return ks.C5Ol(this.__wbg_ptr) >>> 0
      }
      feed(ss) {
        return ks.xcL5(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = ks.usD2();
        return this.__wbg_ptr = ss, Us.register(this, this.__wbg_ptr, this), this
      }
      Jls() {
        return ks.j3Td(this.__wbg_ptr) >>> 0
      }
      lvs() {
        return ks.hvzD(this.__wbg_ptr) >>> 0
      }
      jls(ss, Qs, fs) {
        return 0 !== ks.vCc4(this.__wbg_ptr, ss, Qs, fs)
      }
      stage(ss) {
        return ks.Giaf(this.__wbg_ptr, ss) >>> 0
      }
      step() {
        return ks.TJOY(this.__wbg_ptr) >>> 0
      }
    }

    function Ds(ss, Qs) {
      const fs = function(ss, Qs, fs) {
          if (void 0 === fs) {
            const fs = cs.encode(ss),
              Ts = Qs(fs.length, 1) >>> 0;
            return Os().subarray(Ts, Ts + fs.length).set(fs), hs = fs.length, Ts
          }
          let Ts = ss.length,
            ws = Qs(Ts, 1) >>> 0;
          const Ds = Os();
          let Ks = 0;
          for (; Ks < Ts; Ks++) {
            const Qs = ss.charCodeAt(Ks);
            if (Qs > 127) break;
            Ds[ws + Ks] = Qs
          }
          if (Ks !== Ts) {
            0 !== Ks && (ss = ss.slice(Ks)), ws = fs(ws, Ts, Ts = Ks + 3 * ss.length, 1) >>> 0;
            const Qs = Os().subarray(ws + Ks, ws + Ts);
            Ks += cs.encodeInto(ss, Qs).written, ws = fs(ws, Ts, Ks, 1) >>> 0
          }
          return hs = Ks, ws
        }(ss, ks.rlFu, ks.FueT),
        Ts = hs,
        ws = ks.AdrB(fs, Ts, Qs);
      if (ws[1]) throw ys(ws[0])
    }

    function Ks() {
      ks.PtkL()
    }

    function ls() {
      return ks.pOeT() >>> 0
    }

    function Fs() {
      return ys(ks.Clfd())
    }

    function vs() {
      return {
        __proto__: null,
        RgOl: {
          __proto__: null,
          UKBs: function(ss, Qs) {
            return Hs(Error(as(ss, Qs)))
          },
          JqQz: function() {
            return Hs(ks.memory)
          },
          LWfE: function(ss, Qs) {
            throw new Error(as(ss, Qs))
          },
          uhvE: function(ss, Qs) {
            console.error(as(ss, Qs))
          },
          C82R: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ws.prototype[Symbol.dispose] = ws.prototype.free);
    const Us = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => ks?.__wbg_recordermodule_free(ss, 1)));

    function Hs(ss) {
      Ms === As.length && As.push(As.length + 1);
      const Qs = Ms;
      return Ms = As[Qs], As[Qs] = ss, Qs
    }

    function as(ss, Qs) {
      return function(ss, Qs) {
        Ns += Qs, Ns >= ns && (es = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), es.decode(), Ns = Qs);
        return es.decode(Os().subarray(ss, ss + Qs))
      }(ss >>> 0, Qs)
    }
    let Bs = null;

    function Os() {
      return null !== Bs && 0 !== Bs.byteLength || (Bs = new Uint8Array(ks.memory.buffer)), Bs
    }
    let As = new Array(1024).fill(void 0);
    As.push(void 0, null, !0, !1);
    let Ms = As.length;

    function ys(ss) {
      const Qs = function(ss) {
        return As[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (As[ss] = Ms, Ms = ss)
      }(ss), Qs
    }
    let es = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    es.decode();
    const ns = 2146435072;
    let Ns = 0;
    const cs = new TextEncoder;
    "encodeInto" in cs || (cs.encodeInto = function(ss, Qs) {
      const fs = cs.encode(ss);
      return Qs.set(fs), {
        read: ss.length,
        written: fs.length
      }
    });
    let Gs, Cs, ks, hs = 0;

    function Zs(ss, Qs) {
      return Cs = ss, ks = ss.exports, Gs = Qs, Bs = null, ks.RwFa(), ks
    }

    function Ls(ss) {
      if (void 0 !== ks) return ks;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qs = vs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Zs(new WebAssembly.Instance(ss, Qs), ss)
    }
    async function ds(ss) {
      if (void 0 !== ks) return ks;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qs = vs();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: fs,
        module: Ts
      } = await async function(ss, Qs) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Qs)
          } catch (fs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw fs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", fs)
          }
          const Ts = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ts, Qs)
        } {
          const fs = await WebAssembly.instantiate(ss, Qs);
          return fs instanceof WebAssembly.Instance ? {
            instance: fs,
            module: ss
          } : fs
        }
      }(await ss, Qs);
      return Zs(fs, Ts)
    }

    function ts() {
      ks = void 0, Cs = void 0, Bs = null, As = new Array(1024).fill(void 0), As.push(void 0, null, !0, !1), Ms = As.length
    }
    var rs = fs(2457),
      us = fs(7785);
    const Is = 2;
    class ps extends Error {
      stage;
      constructor(ss, Qs) {
        super((0, rs.D)(ss, Qs), {
          cause: Qs
        }), this.name = "BloxdRecorderWasmError", this.stage = ss
      }
    }
    let xs = null;
    const qs = function(ss) {
      let Qs = null,
        fs = null,
        Ts = null,
        ws = null;
      const Ds = async () => {
        let fs = null;
        try {
          return fs = Qs ??= (0, rs.F)(ss.url(), (0, us.c)(ss.name)), await fs
        } catch (Ts) {
          throw Qs === fs && (Qs = null), ss.error((0, rs.N)(Ts), Ts)
        }
      };
      return {
        load: () => {
          if (ws) return Promise.reject(ws);
          if (fs) return fs;
          const Qs = (async () => {
            const Qs = await Ds();
            try {
              await ss.init(Qs)
            } catch (fs) {
              throw ss.error("instantiate", fs)
            }
            return ss.bindings
          })();
          fs = Qs, Ts = Qs;
          const Ks = () => {
            Ts === Qs && (Ts = null)
          };
          return Qs.then(Ks, (() => {
            Ks(), fs === Qs && (fs = null)
          })), Qs
        },
        prefetch: async () => {
          ws || fs || await Ds()
        },
        markTrapped: Qs => (ws ??= ss.error("call", Qs), ws),
        unload: () => {
          ws || !ss.reset || Ts || (ss.reset(), fs = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new fs.U(fs(65165)),
      init: async ss => {
        await ds({
          module_or_path: ss
        }), xs = Fs()
      },
      bindings: Ts,
      error: (ss, Qs) => new ps(ss, Qs),
      reset: () => {
        ts(), xs = null
      }
    });

    function ms() {
      return qs.load()
    }

    function is() {
      return qs.prefetch()
    }

    function Vs(ss) {
      return qs.markTrapped(ss)
    }

    function Es() {
      qs.unload()
    }

    function zs() {
      return xs?.buffer.byteLength ?? 0
    }
  },
  7785: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(2457);
    const ws = {
      bloxd_wasm: () => "8927a0f16150c65f747a96f466b449a982dacb9f4a98392336020af2723fdbac",
      bloxd_wasm_client: () => "709374483399e47b3811a4721f728dce1852b3a335da52bdfaaf4e96d9cd9144",
      bloxd_wasm_workers: () => "c9626ac5baded6e9506c3f58a9aa89ee959b55285292dc214b154762a0b0b946",
      bloxd_wasm_models: () => "340731d848029e512f0653bc716db991f8244735cccbfda6a491a1e29e05c456",
      bloxd_wasm_webgpu: () => "3db81f0d8fcd8737364376021ae144312ef87e88a9770dc0429f3749cbd13337",
      bloxd_wasm_webgl: () => "cf4060d31bcf3cb20497230438f4475d7ee2cefb01d2d71292bd27f280af6420",
      bloxd_wasm_webgl1: () => "38771817c517e2137d07e41c0a783b7d8130972203e1ccc0ced933ef4470ff67",
      bloxd_wasm_replay: () => "d2b96004cd5ded153a37d093b00bd813c10b62302484cd051e449df1c00e64a1",
      bloxd_wasm_recorder: () => "b1076587c7cfe693a00c4b57de5524566c3c010833eacc56ec654c768c5fa3cd",
      bloxd_wasm_anim: () => "efb39f1827bd956b52557ff357e3a08cbb2ef08dcd10c8292ca17f6f096dd5b0",
      bloxd_wasm_textures: () => "fb24f6f558c969d5dfc29dde4b76dca32669f968a8ceb9f543708b0f9bd130f0",
      bloxd_wasm_shader_pack: () => "12bc5f8c967f0781ede41d850b898845bac7d3a01c0c261c8b9bee04a53a15bb"
    };
    var Ds = fs(5802);

    function Ks(ss) {
      const Qs = Object.prototype.hasOwnProperty.call(ws, ss) ? ws[ss]() : void 0;
      if (void 0 !== Qs) return {
        sha256: Qs,
        onMismatch: Ds.y
      };
      throw new Ts.h(`${ss} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);