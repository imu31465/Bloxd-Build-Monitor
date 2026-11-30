export const id = 79;
export const ids = [79];
export const modules = {
  65173: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_replay_bg.308073c719311088da80.wasm"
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
  },
  65169: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdReplayWasmError: () => ps,
      loadReplayModule: () => zs,
      markReplayTrapped: () => bs,
      replayMemoryBytes: () => gs,
      unloadReplayModule: () => Ys
    });
    var Ts = {};
    fs.r(Ts), fs.d(Ts, {
      qls: () => ws,
      Kvs: () => rs,
      ll: () => Ds,
      default: () => ts,
      initSync: () => ds,
      OF: () => Ks,
      cKs: () => ls,
      mls: () => Fs
    });
    class ws {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Us.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        hs.oR01(ss, 0)
      }
      Els(ss, Qs, fs, Ts, ws, Ds) {
        hs.YuRH(this.__wbg_ptr, ss, Qs, fs, Ts, ws, Ds)
      }
      close() {
        hs.lRYX(this.__wbg_ptr)
      }
      crop(ss, Qs) {
        hs.EtyV(this.__wbg_ptr, ss, Qs)
      }
      gls(ss, Qs) {
        hs.bP5B(this.__wbg_ptr, ss, Qs)
      }
      Wls() {
        return hs.pSnw(this.__wbg_ptr) >>> 0
      }
      bls() {
        return hs.TlBu(this.__wbg_ptr) >>> 0
      }
      Xls() {
        return hs.DlKu(this.__wbg_ptr) >>> 0
      }
      Rls() {
        return hs.aErg(this.__wbg_ptr) >>> 0
      }
      Yls(ss, Qs) {
        hs.ftZf(this.__wbg_ptr, ss, Qs)
      }
      constructor() {
        const ss = hs.L9rE();
        return this.__wbg_ptr = ss, Us.register(this, this.__wbg_ptr, this), this
      }
      open() {
        hs.rxuk(this.__wbg_ptr)
      }
      Jls() {
        return hs.jtNM(this.__wbg_ptr) >>> 0
      }
      pause() {
        hs.eSOq(this.__wbg_ptr)
      }
      play() {
        hs.rnAE(this.__wbg_ptr)
      }
      save() {
        return hs.QPDr(this.__wbg_ptr) >>> 0
      }
      ols() {
        hs.OVpf(this.__wbg_ptr)
      }
      seek(ss, Qs) {
        hs.aeZ4(this.__wbg_ptr, ss, Qs)
      }
      sFs(ss) {
        hs.aCUi(this.__wbg_ptr, ss)
      }
      zls(ss, Qs) {
        const fs = function(ss, Qs) {
            const fs = Qs(8 * ss.length, 8) >>> 0;
            return function() {
              null !== as && 0 !== as.byteLength || (as = new Float64Array(hs.memory.buffer));
              return as
            }().set(ss, fs / 8), Zs = ss.length, fs
          }(Qs, hs.H9JF),
          Ts = Zs;
        hs.SJGM(this.__wbg_ptr, ss, fs, Ts)
      }
      Vls(ss, Qs) {
        hs.O5Ou(this.__wbg_ptr, ss, Qs)
      }
      Sls(ss) {
        hs.vsZp(this.__wbg_ptr, ss)
      }
      stage(ss) {
        return hs.HVtt(this.__wbg_ptr, ss) >>> 0
      }
      step(ss, Qs) {
        return hs.YVMd(this.__wbg_ptr, ss, Qs) >>> 0
      }
    }

    function Ds(ss, Qs) {
      const fs = function(ss, Qs, fs) {
          if (void 0 === fs) {
            const fs = Gs.encode(ss),
              Ts = Qs(fs.length, 1) >>> 0;
            return As().subarray(Ts, Ts + fs.length).set(fs), Zs = fs.length, Ts
          }
          let Ts = ss.length,
            ws = Qs(Ts, 1) >>> 0;
          const Ds = As();
          let Ks = 0;
          for (; Ks < Ts; Ks++) {
            const Qs = ss.charCodeAt(Ks);
            if (Qs > 127) break;
            Ds[ws + Ks] = Qs
          }
          if (Ks !== Ts) {
            0 !== Ks && (ss = ss.slice(Ks)), ws = fs(ws, Ts, Ts = Ks + 3 * ss.length, 1) >>> 0;
            const Qs = As().subarray(ws + Ks, ws + Ts);
            Ks += Gs.encodeInto(ss, Qs).written, ws = fs(ws, Ts, Ks, 1) >>> 0
          }
          return Zs = Ks, ws
        }(ss, hs.H9JF, hs.rkFZ),
        Ts = Zs,
        ws = hs.VBMp(fs, Ts, Qs);
      if (ws[1]) throw es(ws[0])
    }

    function Ks() {
      hs.mOrU()
    }

    function ls() {
      return hs.lZPw() >>> 0
    }

    function Fs() {
      return es(hs.efKJ())
    }

    function vs() {
      return {
        __proto__: null,
        EMoD: {
          __proto__: null,
          uOfN: function(ss, Qs) {
            return Hs(Error(Bs(ss, Qs)))
          },
          sEap: function() {
            return Hs(hs.memory)
          },
          Bue1: function(ss, Qs) {
            throw new Error(Bs(ss, Qs))
          },
          VDy9: function(ss, Qs) {
            console.error(Bs(ss, Qs))
          },
          zfpw: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ws.prototype[Symbol.dispose] = ws.prototype.free);
    const Us = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => hs?.__wbg_replaymodule_free(ss, 1)));

    function Hs(ss) {
      ys === Ms.length && Ms.push(Ms.length + 1);
      const Qs = ys;
      return ys = Ms[Qs], Ms[Qs] = ss, Qs
    }
    let as = null;

    function Bs(ss, Qs) {
      return function(ss, Qs) {
        cs += Qs, cs >= Ns && (ns = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ns.decode(), cs = Qs);
        return ns.decode(As().subarray(ss, ss + Qs))
      }(ss >>> 0, Qs)
    }
    let Os = null;

    function As() {
      return null !== Os && 0 !== Os.byteLength || (Os = new Uint8Array(hs.memory.buffer)), Os
    }
    let Ms = new Array(1024).fill(void 0);
    Ms.push(void 0, null, !0, !1);
    let ys = Ms.length;

    function es(ss) {
      const Qs = function(ss) {
        return Ms[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Ms[ss] = ys, ys = ss)
      }(ss), Qs
    }
    let ns = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ns.decode();
    const Ns = 2146435072;
    let cs = 0;
    const Gs = new TextEncoder;
    "encodeInto" in Gs || (Gs.encodeInto = function(ss, Qs) {
      const fs = Gs.encode(ss);
      return Qs.set(fs), {
        read: ss.length,
        written: fs.length
      }
    });
    let Cs, ks, hs, Zs = 0;

    function Ls(ss, Qs) {
      return ks = ss, hs = ss.exports, Cs = Qs, as = null, Os = null, hs.RiV1(), hs
    }

    function ds(ss) {
      if (void 0 !== hs) return hs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qs = vs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Ls(new WebAssembly.Instance(ss, Qs), ss)
    }
    async function ts(ss) {
      if (void 0 !== hs) return hs;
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
      return Ls(fs, Ts)
    }

    function rs() {
      hs = void 0, ks = void 0, as = null, Os = null, Ms = new Array(1024).fill(void 0), Ms.push(void 0, null, !0, !1), ys = Ms.length
    }
    var us = fs(2457),
      Is = fs(7785);
    class ps extends Error {
      stage;
      constructor(ss, Qs) {
        super((0, us.D)(ss, Qs), {
          cause: Qs
        }), this.name = "BloxdReplayWasmError", this.stage = ss
      }
    }
    let xs = null,
      qs = null,
      ms = Promise.resolve(),
      is = 0,
      Vs = null,
      Es = null;

    function zs() {
      if (Es) return Promise.reject(Es);
      if (qs) return qs;
      const ss = is,
        Qs = ms,
        ws = (async () => {
          let ws;
          await Qs, xs ??= (0, us.F)(new fs.U(fs(65173)), (0, Is.c)("bloxd_wasm_replay"));
          try {
            ws = await xs
          } catch (Ds) {
            throw xs = null, new ps((0, us.N)(Ds), Ds)
          }
          if (ss !== is) throw new ps("instantiate", new Error("unloaded while loading"));
          try {
            await ts({
              module_or_path: ws
            })
          } catch (Ds) {
            throw rs(), new ps("instantiate", Ds)
          }
          if (ss !== is) throw rs(), new ps("instantiate", new Error("unloaded while loading"));
          return Vs = Fs(), Ts
        })();
      return qs = ws, ms = ws.catch((() => {})), ws.catch((() => {
        qs === ws && (qs = null)
      })), ws
    }

    function Ys() {
      Es || Ws()
    }

    function gs() {
      return Vs?.buffer.byteLength ?? 0
    }

    function bs(ss) {
      return Es || (Es = new ps("call", ss), Ws()), Es
    }

    function Ws() {
      is++, rs(), qs = null, Vs = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);