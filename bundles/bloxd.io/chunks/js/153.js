export const id = 153;
export const ids = [153];
export const modules = {
  7778: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadPageShaderPackCompiler: () => AQ
    });
    var Ts = {};
    fs.r(Ts), fs.d(Ts, {
      iKs: () => ws,
      ffs: () => Ds,
      default: () => bs,
      bFs: () => Ks,
      WFs: () => ls,
      initSync: () => gs,
      OF: () => Fs,
      Sws: () => vs,
      XFs: () => Us,
      RFs: () => Hs,
      Am: () => as,
      PFs: () => Bs,
      Km: () => Os,
      oFs: () => As
    });
    class ws {
      static __wrap(ss) {
        const Qs = Object.create(ws.prototype);
        return Qs.__wbg_ptr = ss, ys.register(Qs, Qs.__wbg_ptr, Qs), Qs
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ys.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        Es.REwj(ss, 0)
      }
      get SFs() {
        let ss, Qs;
        try {
          const fs = Es.WK4f(this.__wbg_ptr);
          return ss = fs[0], Qs = fs[1], Cs(fs[0], fs[1])
        } finally {
          Es.k3aU(ss, Qs, 1)
        }
      }
      get features() {
        const ss = Es.H9fN(this.__wbg_ptr);
        var Qs = ns(ss[0], ss[1]);
        return Es.k3aU(ss[0], 4 * ss[1], 4), Qs
      }
      get hooks() {
        const ss = Es.gMqk(this.__wbg_ptr);
        var Qs = Ns(ss[0], ss[1]).slice();
        return Es.k3aU(ss[0], 1 * ss[1], 1), Qs
      }
      mapValidationMessage(ss, Qs, fs, Ts, ws) {
        let Ds, Ks;
        try {
          const vs = Es.Wa1J(this.__wbg_ptr, ss, Qs, fs, es(Ts), es(ws));
          var ls = vs[0],
            Fs = vs[1];
          if (vs[3]) throw ls = 0, Fs = 0, Is(vs[2]);
          return Ds = ls, Ks = Fs, Cs(ls, Fs)
        } finally {
          Es.k3aU(Ds, Ks, 1)
        }
      }
      get moduleCodes() {
        const ss = Es.PWzo(this.__wbg_ptr);
        var Qs = ns(ss[0], ss[1]);
        return Es.k3aU(ss[0], 4 * ss[1], 4), Qs
      }
      get Qvs() {
        let ss, Qs;
        try {
          const fs = Es.vYx6(this.__wbg_ptr);
          return ss = fs[0], Qs = fs[1], Cs(fs[0], fs[1])
        } finally {
          Es.k3aU(ss, Qs, 1)
        }
      }
      get reads() {
        const ss = Es.I7BC(this.__wbg_ptr);
        var Qs = ns(ss[0], ss[1]);
        return Es.k3aU(ss[0], 4 * ss[1], 4), Qs
      }
      get validationModuleCodes() {
        const ss = Es.iDHP(this.__wbg_ptr);
        var Qs = ns(ss[0], ss[1]);
        return Es.k3aU(ss[0], 4 * ss[1], 4), Qs
      }
      get validationModuleKeys() {
        const ss = Es.eaxV(this.__wbg_ptr);
        var Qs = Ns(ss[0], ss[1]).slice();
        return Es.k3aU(ss[0], 1 * ss[1], 1), Qs
      }
      get variantFlags() {
        const ss = Es.DTpx(this.__wbg_ptr);
        var Qs = Ns(ss[0], ss[1]).slice();
        return Es.k3aU(ss[0], 1 * ss[1], 1), Qs
      }
    }

    function Ds(ss, Qs, fs, Ts, Ds, Ks, ls) {
      const Fs = us(ss, Es.PGq3),
        vs = zs,
        Us = us(Qs, Es.PGq3),
        Hs = zs,
        as = us(fs, Es.PGq3),
        Bs = zs,
        Os = rs(Ts, Es.PGq3),
        As = zs,
        Ms = us(Ds, Es.PGq3),
        ys = zs,
        es = us(Ks, Es.PGq3),
        ns = zs,
        Ns = us(ls, Es.PGq3),
        cs = zs,
        Gs = Es.NxlR(Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs);
      if (Gs[2]) throw Is(Gs[1]);
      return ws.__wrap(Gs[0])
    }

    function Ks() {
      const ss = Es.UyM7();
      var Qs = ns(ss[0], ss[1]);
      return Es.k3aU(ss[0], 4 * ss[1], 4), Qs
    }

    function ls() {
      const ss = Es.QsZw();
      var Qs = ns(ss[0], ss[1]);
      return Es.k3aU(ss[0], 4 * ss[1], 4), Qs
    }

    function Fs() {
      Es.KNmM()
    }

    function vs(ss, Qs, fs, Ts, ws) {
      let Ds, Ks;
      try {
        const vs = us(ss, Es.PGq3),
          Us = zs,
          Hs = rs(Qs, Es.PGq3),
          as = zs,
          Bs = us(fs, Es.PGq3),
          Os = zs,
          As = rs(Ts, Es.PGq3),
          Ms = zs,
          ys = function(ss, Qs) {
            const fs = Qs(1 * ss.length, 1) >>> 0;
            return Zs().set(ss, fs / 1), zs = ss.length, fs
          }(ws, Es.PGq3),
          es = zs,
          ns = Es.OD8O(vs, Us, Hs, as, Bs, Os, As, Ms, ys, es);
        var ls = ns[0],
          Fs = ns[1];
        if (ns[3]) throw ls = 0, Fs = 0, Is(ns[2]);
        return Ds = ls, Ks = Fs, Cs(ls, Fs)
      } finally {
        Es.k3aU(Ds, Ks, 1)
      }
    }

    function Us() {
      let ss, Qs;
      try {
        const fs = Es.op4h();
        return ss = fs[0], Qs = fs[1], Cs(fs[0], fs[1])
      } finally {
        Es.k3aU(ss, Qs, 1)
      }
    }

    function Hs(ss) {
      let Qs, fs;
      try {
        const Ds = Es.LSAO(ss);
        var Ts = Ds[0],
          ws = Ds[1];
        if (Ds[3]) throw Ts = 0, ws = 0, Is(Ds[2]);
        return Qs = Ts, fs = ws, Cs(Ts, ws)
      } finally {
        Es.k3aU(Qs, fs, 1)
      }
    }

    function as() {
      return Es.ahCc() >>> 0
    }

    function Bs() {
      let ss, Qs;
      try {
        const fs = Es.hhdY();
        return ss = fs[0], Qs = fs[1], Cs(fs[0], fs[1])
      } finally {
        Es.k3aU(ss, Qs, 1)
      }
    }

    function Os(ss, Qs) {
      let fs, Ts;
      try {
        const Ks = us(ss, Es.PGq3),
          ls = zs,
          Fs = rs(Qs, Es.PGq3),
          vs = zs,
          Us = Es.K4WF(Ks, ls, Fs, vs);
        var ws = Us[0],
          Ds = Us[1];
        if (Us[3]) throw ws = 0, Ds = 0, Is(Us[2]);
        return fs = ws, Ts = Ds, Cs(ws, Ds)
      } finally {
        Es.k3aU(fs, Ts, 1)
      }
    }

    function As(ss) {
      let Qs, fs;
      try {
        const Ds = Es.IwM1(es(ss));
        var Ts = Ds[0],
          ws = Ds[1];
        if (Ds[3]) throw Ts = 0, ws = 0, Is(Ds[2]);
        return Qs = Ts, fs = ws, Cs(Ts, ws)
      } finally {
        Es.k3aU(Qs, fs, 1)
      }
    }

    function Ms() {
      return {
        __proto__: null,
        zUki: {
          __proto__: null,
          bIwk: function(ss, Qs) {
            return es(Error(Cs(ss, Qs)))
          },
          oDQu: function(ss) {
            return null === Ls(ss)
          },
          Uzk1: function(ss) {
            return "string" === typeof Ls(ss)
          },
          foAz: function(ss, Qs) {
            const fs = Ls(Qs),
              Ts = "string" === typeof fs ? fs : void 0;
            var ws, Ds = void 0 === (ws = Ts) || null === ws ? 0 : function(ss, Qs, fs) {
                if (void 0 === fs) {
                  const fs = ms.encode(ss),
                    Ts = Qs(fs.length, 1) >>> 0;
                  return Zs().subarray(Ts, Ts + fs.length).set(fs), zs = fs.length, Ts
                }
                let Ts = ss.length,
                  ws = Qs(Ts, 1) >>> 0;
                const Ds = Zs();
                let Ks = 0;
                for (; Ks < Ts; Ks++) {
                  const Qs = ss.charCodeAt(Ks);
                  if (Qs > 127) break;
                  Ds[ws + Ks] = Qs
                }
                if (Ks !== Ts) {
                  0 !== Ks && (ss = ss.slice(Ks)), ws = fs(ws, Ts, Ts = Ks + 3 * ss.length, 1) >>> 0;
                  const Qs = Zs().subarray(ws + Ks, ws + Ts);
                  Ks += ms.encodeInto(ss, Qs).written, ws = fs(ws, Ts, Ks, 1) >>> 0
                }
                return zs = Ks, ws
              }(Ts, Es.PGq3, Es.QURJ),
              Ks = zs;
            Gs().setInt32(ss + 4, Ks, !0), Gs().setInt32(ss + 0, Ds, !0)
          },
          KiMQ: function(ss, Qs) {
            throw new Error(Cs(ss, Qs))
          },
          vyGW: function(ss, Qs) {
            return Ls(ss).charCodeAt(Qs >>> 0)
          },
          a5je: function(ss, Qs) {
            console.error(Cs(ss, Qs))
          },
          KJRQ: function(ss) {
            return Ls(ss).length
          },
          WZcD: function(ss, Qs) {
            return es(Cs(ss, Qs))
          },
          XiQ5: function(ss) {
            Is(ss)
          }
        }
      }
    }
    Symbol.dispose && (ws.prototype[Symbol.dispose] = ws.prototype.free);
    const ys = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => Es.REwj(ss, 1)));

    function es(ss) {
      ts === ds.length && ds.push(ds.length + 1);
      const Qs = ts;
      return ts = ds[Qs], ds[Qs] = ss, Qs
    }

    function ns(ss, Qs) {
      ss >>>= 0;
      const fs = Gs(),
        Ts = [];
      for (let ws = ss; ws < ss + 4 * Qs; ws += 4) Ts.push(Is(fs.getUint32(ws, !0)));
      return Ts
    }

    function Ns(ss, Qs) {
      return ss >>>= 0, Zs().subarray(ss / 1, ss / 1 + Qs)
    }
    let cs = null;

    function Gs() {
      return null !== cs && cs.buffer === Es.memory.buffer || (cs = new DataView(Es.memory.buffer)), cs
    }

    function Cs(ss, Qs) {
      return function(ss, Qs) {
        qs += Qs, qs >= xs && (ps = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ps.decode(), qs = Qs);
        return ps.decode(Zs().subarray(ss, ss + Qs))
      }(ss >>> 0, Qs)
    }
    let ks = null;
    let hs = null;

    function Zs() {
      return null !== hs && 0 !== hs.byteLength || (hs = new Uint8Array(Es.memory.buffer)), hs
    }

    function Ls(ss) {
      return ds[ss]
    }
    let ds = new Array(1024).fill(void 0);
    ds.push(void 0, null, !0, !1);
    let ts = ds.length;

    function rs(ss, Qs) {
      const fs = Qs(4 * ss.length, 4) >>> 0;
      return (null !== ks && 0 !== ks.byteLength || (ks = new Uint32Array(Es.memory.buffer)), ks).set(ss, fs / 4), zs = ss.length, fs
    }

    function us(ss, Qs) {
      const fs = Qs(4 * ss.length, 4) >>> 0,
        Ts = Gs();
      for (let ws = 0; ws < ss.length; ws++) Ts.setUint32(fs + 4 * ws, es(ss[ws]), !0);
      return zs = ss.length, fs
    }

    function Is(ss) {
      const Qs = Ls(ss);
      return function(ss) {
        ss < 1028 || (ds[ss] = ts, ts = ss)
      }(ss), Qs
    }
    let ps = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ps.decode();
    const xs = 2146435072;
    let qs = 0;
    const ms = new TextEncoder;
    "encodeInto" in ms || (ms.encodeInto = function(ss, Qs) {
      const fs = ms.encode(ss);
      return Qs.set(fs), {
        read: ss.length,
        written: fs.length
      }
    });
    let is, Vs, Es, zs = 0;

    function Ys(ss, Qs) {
      return Vs = ss, Es = ss.exports, is = Qs, cs = null, ks = null, hs = null, Es.gkNq(), Es
    }

    function gs(ss) {
      if (void 0 !== Es) return Es;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qs = Ms();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Ys(new WebAssembly.Instance(ss, Qs), ss)
    }
    async function bs(ss) {
      if (void 0 !== Es) return Es;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qs = Ms();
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
      return Ys(fs, Ts)
    }
    var Ws = fs(2457),
      Xs = fs(7785);
    class Rs extends Error {
      stage;
      constructor(ss, Qs) {
        super((0, Ws.D)(ss, Qs), {
          cause: Qs
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ss
      }
    }
    let Ps = null,
      os = null;

    function Ss() {
      return Ps ? Promise.resolve(Ps) : (os || (os = async function() {
        let ss;
        try {
          ss = await (0, Ws.F)(new fs.U(fs(7791)), (0, Xs.c)("bloxd_wasm_shader_pack"))
        } catch (Qs) {
          throw new Rs((0, Ws.N)(Qs), Qs)
        }
        try {
          await bs({
            module_or_path: ss
          })
        } catch (Qs) {
          throw new Rs("instantiate", Qs)
        }
        return Ps = Ts, Ps
      }(), os.then(void 0, (() => {
        os = null
      }))), os)
    }
    var sQ = fs(7806);

    function QQ(ss) {
      let [Qs, fs, Ts, ws] = ss;
      const Ds = {
        file: Qs,
        line: fs,
        message: Ts
      };
      return ws && (Ds.variants = ws.map(sQ.j)), Ds
    }

    function fQ(ss) {
      return JSON.parse(ss).map(QQ)
    }

    function TQ(ss, Qs) {
      if (!Number.isInteger(ss) || ss < 0 || ss > 4294967295) throw new Error(`${Qs} ${ss} is not a whole number from 0 to 4294967295`);
      return ss
    }

    function wQ(ss) {
      return [ss.named.map((ss => ss.name)), Uint32Array.from(ss.named, (ss => TQ(ss.id, "Texture ID")))]
    }
    const DQ = new WeakMap;
    const KQ = new WeakMap,
      lQ = new WeakSet;

    function FQ(ss, Qs) {
      if (lQ.has(ss)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Qs()
      } catch (fs) {
        throw fs instanceof WebAssembly.RuntimeError && lQ.add(ss), fs
      }
    }

    function vQ(ss) {
      let Qs = KQ.get(ss);
      if (!Qs) {
        let fs, Ts;
        Qs = {
          ffs: (Qs, fs) => FQ(ss, (() => function(ss, Qs, fs) {
            const Ts = ss.ffs(Qs.map((ss => ss.path)), Qs.map((ss => ss.source)), ...wQ(fs), fs.aliases.map((ss => ss.name)), fs.aliases.map((ss => ss.texture)), fs.aliases.map((ss => ss.kind)));
            let ws = !1;
            try {
              const ss = Ts.validationModuleCodes,
                Qs = Array.from(Ts.validationModuleKeys, ((Qs, fs) => ({
                  key: (0, sQ.j)(Qs),
                  code: ss[fs]
                }))),
                fs = {
                  errors: fQ(Ts.SFs),
                  offInStrict: fQ(Ts.Qvs),
                  variants: (0, sQ.f)(Ts),
                  validationModules: Qs,
                  features: Ts.features
                };
              return Qs.forEach(((ss, Qs) => {
                DQ.set(ss, {
                  pack: Ts,
                  index: Qs
                })
              })), ws = Qs.length > 0, fs
            } finally {
              ws || Ts.free()
            }
          }(ss, Qs, fs))),
          mapValidationMessage: (Qs, fs) => {
            const Ts = DQ.get(Qs);
            if (!Ts) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return QQ(JSON.parse(FQ(ss, (() => Ts.pack.mapValidationMessage(Ts.index, fs.lineNum, fs.linePos, fs.message, fs.type)))))
          },
          Sws: Qs => FQ(ss, (() => function(ss, Qs) {
            const fs = new Int32Array(Qs.length),
              Ts = [];
            return Qs.forEach(((ss, Qs) => {
              fs[Qs] = ss.variants ? ss.variants.length : -1;
              for (const fs of ss.variants ?? []) Ts.push((0, sQ.h)(fs))
            })), fQ(ss.Sws(Qs.map((ss => ss.file)), Uint32Array.from(Qs, (ss => TQ(ss.line, "Diagnostic line"))), Qs.map((ss => ss.message)), fs, Uint8Array.from(Ts)))
          }(ss, Qs))),
          Km: Qs => FQ(ss, (() => ss.Km(...wQ(Qs)))),
          get SHADER_PACK_HEADER_VERSION() {
            return fs ??= FQ(ss, (() => ss.PFs())), fs
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Ts ??= FQ(ss, (() => {
              const Qs = ss.WFs();
              return ss.bFs().map(((ss, fs) => ({
                path: ss,
                source: Qs[fs]
              })))
            })), Ts
          },
          oFs: Qs => FQ(ss, (() => ss.oFs(Qs))),
          resolveHeader: Qs => FQ(ss, (() => ss.RFs((0, sQ.h)(Qs)))),
          XFs: () => FQ(ss, (() => ss.XFs()))
        }, KQ.set(ss, Qs)
      }
      return Qs
    }
    var UQ = fs(4680),
      HQ = fs(322),
      aQ = fs(7797);
    const BQ = "bloxdShaderPackWasmFailureReported";
    let OQ = null;

    function AQ() {
      return OQ ??= async function() {
        if ("undefined" === typeof WebAssembly) return MQ("unsupported", "This browser has no WebAssembly"), null;
        const ss = (0, aQ.loadShaderPackTextures)().then((() => !0), (ss => (console.error("Could not load the shader pack textures, so shader packs can't run", ss), !1)));
        try {
          await (0, HQ.o)();
          const Qs = await async function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ss;
            return vQ(await ss())
          }();
          return await ss ? Qs : null
        } catch (Qs) {
          const ss = Qs instanceof Error ? Qs.message : String(Qs);
          return MQ(UQ.c[Qs instanceof Rs ? Qs.stage : "instantiate"], ss), null
        }
      }(), OQ
    }

    function MQ(ss, Qs) {
      (0, UQ.g)(BQ, `Shader pack wasm ${ss}, so shader packs can't run: ${Qs}`, Qs, `shader_pack_${ss}`)
    }
  },
  7791: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_shader_pack_bg.73237b2ef60b14caf078.wasm"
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
  7806: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ns,
      f: () => cs,
      h: () => es,
      j: () => ys
    });
    var Ts = fs(7812);
    const ws = 6,
      Ds = 3,
      Ks = 1,
      ls = 2,
      Fs = 4,
      vs = 8,
      Us = 16,
      Hs = 32,
      as = 64,
      Bs = 128,
      Os = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function As(ss) {
      if (!ss) return 0;
      const Qs = Os.indexOf(ss);
      if (Qs <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Qs
    }

    function Ms(ss) {
      if (0 === ss) return null;
      const Qs = Os[ss];
      if (void 0 === Qs) throw new Error(`${ss} is not a shader pack hook function id`);
      return Qs
    }

    function ys(ss) {
      const Qs = Ts.b.length;
      return {
        strict: ss >= Qs,
        program: Ts.b[ss % Qs]
      }
    }

    function es(ss) {
      return Number(ss.strict) * Ts.b.length + Ts.b.indexOf(ss.program)
    }

    function ns(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ns(ss) {
      const Qs = {
        variantFlags: new Uint8Array(ws),
        hooks: new Uint8Array(ws * Ds),
        moduleCodes: Array(ws).fill(""),
        reads: Array(2 * ws).fill("")
      };
      for (const fs of ss) {
        const ss = es(fs.key),
          Ts = (ss, Qs) => null === fs.hooks.surface || fs.reads.fragment.includes(ss) ? 0 : Qs;
        Qs.variantFlags[ss] = (fs.sceneDepth ? Ks : 0) | (fs.movesVertices ? ls : 0) | (fs.sunShadow ? Fs : 0) | (fs.airShadow ? vs : 0) | (fs.discards ? Us : 0) | Ts("localPosition", Hs) | Ts("enchantSpeed", as) | Ts("enchantTier", Bs), Qs.hooks[ss * Ds] = As(fs.hooks.vertex), Qs.hooks[ss * Ds + 1] = As(fs.hooks.surface), Qs.hooks[ss * Ds + 2] = As(fs.hooks.light), Qs.moduleCodes[ss] = fs.moduleCode, Qs.reads[2 * ss] = fs.reads.vertex.join(" "), Qs.reads[2 * ss + 1] = fs.reads.fragment.join(" ")
      }
      return Qs
    }

    function cs(ss) {
      const {
        hooks: Qs,
        moduleCodes: fs,
        reads: Ts
      } = ss;
      return Array.from(ss.variantFlags, ((ss, ws) => {
        const Hs = ws * Ds;
        return {
          key: ys(ws),
          hooks: {
            vertex: Ms(Qs[Hs]),
            surface: Ms(Qs[Hs + 1]),
            light: Ms(Qs[Hs + 2])
          },
          moduleCode: fs[ws],
          sceneDepth: 0 !== (ss & Ks),
          sunShadow: 0 !== (ss & Fs),
          airShadow: 0 !== (ss & vs),
          movesVertices: 0 !== (ss & ls),
          discards: 0 !== (ss & Us),
          reads: {
            vertex: ns(Ts[2 * ws]),
            fragment: ns(Ts[2 * ws + 1])
          }
        }
      }))
    }
  },
  7812: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      d: () => Ks,
      g: () => ls,
      k: () => ws,
      n: () => Ds
    });
    const Ts = ["terrain", "liquid", "model"];

    function ws() {
      const ss = [];
      for (const Qs of [!1, !0])
        for (const fs of Ts) ss.push({
          strict: Qs,
          program: fs
        });
      return ss
    }

    function Ds(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Ks(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function ls(ss, Qs) {
      return "off" !== Qs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Qs) && !Ks(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);