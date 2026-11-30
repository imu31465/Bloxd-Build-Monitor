export const id = 154;
export const ids = [154];
export const modules = {
  37948: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => QQ,
      f: () => DQ,
      j: () => os,
      n: () => TQ,
      p: () => Ss,
      t: () => sQ
    });
    var Ts = fs(2454),
      ws = fs(2471),
      Ds = fs(7785),
      Ks = fs(5802),
      ls = fs(2465),
      Fs = fs(2457);
    const vs = "bloxd-wasmDownloaded",
      Us = 12;

    function Hs(ss) {
      return ss.pathname.slice(ss.pathname.lastIndexOf("/") + 1)
    }

    function as() {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ss = JSON.parse(localStorage.getItem(vs) ?? "[]");
        return Array.isArray(ss) ? ss.filter((ss => "string" === typeof ss)) : []
      } catch (ss) {
        return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", ss), null
      }
    }
    const Bs = Reflect.apply,
      Os = "undefined" === typeof Worker ? void 0 : Worker,
      As = Os?.prototype.postMessage,
      Ms = Os?.prototype.terminate,
      ys = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      es = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      ns = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Ns = function() {
        try {
          return (0, Ks.j)(Os, "Worker", !0) && (0, Ks.j)(As, "postMessage") && (0, Ks.j)(Ms, "terminate") && (0, Ks.j)(ns, "buffer") && void 0 !== ys && void 0 !== es
        } catch {
          return !1
        }
      }();
    let cs = !1;

    function Gs() {
      return Ns && !cs
    }
    class Cs {
      worker = null;
      failed = !1;
      constructor() {
        if (Gs()) try {
          this.worker = hs(), Bs(ys, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ss = this.worker;
        if (this.worker = null, null !== ss && this.failed) throw Bs(Ms, ss, []), new Error("it did not run");
        return ss
      }
      stop() {
        const ss = this.worker;
        this.worker = null, null !== ss && Bs(Ms, ss, [])
      }
    }
    class ks {
      decoded;
      worker;
      reject;
      constructor(ss, Qs, fs, Ts, Ds) {
        try {
          this.worker = Ds?.take() ?? hs()
        } catch (vs) {
          throw cs = !0, new Error(`The zstd decoder's worker did not start: ${(0,ls.f)(vs)}`)
        }
        const Ks = this.worker;
        this.decoded = (0, ws.h)(((Qs, ws) => {
          this.reject = ws;
          const Ds = (ss, Qs) => {
            Bs(ys, Ks, [ss, Qs])
          };
          Ds("message", (ss => {
            Ts();
            try {
              const Ts = Bs(es, ss, []);
              if (!0 === Ts) Qs();
              else {
                if ("string" === typeof Ts) throw Ts.startsWith(ls.c) && (cs = !0), new Error(Ts);
                fs(Ts, Bs(Fs.x, Ts, []))
              }
            } catch (vs) {
              ws(vs)
            }
          })), Ds("error", (() => {
            cs = !0, ws(new Error("The zstd decoder's worker did not run"))
          })), Ds("messageerror", (() => {
            ws(new Error(`${ss}'s decoder sent a piece that could not be read`))
          }))
        })), (0, Fs._)(this.decoded), Bs(As, Ks, [
          [ss, Qs]
        ])
      }
      push(ss) {
        Bs(As, this.worker, [ss, [Bs(ns, ss, [])]])
      }
      end() {
        Bs(As, this.worker, [null])
      }
      markWorkerFailed() {
        cs = !0
      }
      fail(ss) {
        this.reject(ss), this.terminate()
      }
      terminate() {
        Bs(Ms, this.worker, [])
      }
    }

    function hs() {
      if (globalThis.Worker !== Os) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(fs.p + fs.u(81), fs.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Zs = Reflect.apply,
      Ls = ArrayBuffer,
      ds = "undefined" === typeof Response ? void 0 : Response,
      ts = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      rs = function() {
        let ss;
        void 0 !== ts && new ts({
          __proto__: null,
          start(Qs) {
            const {
              enqueue: fs,
              close: Ts,
              error: ws
            } = Object.getPrototypeOf(Qs);
            ss = {
              enqueue: fs,
              close: Ts,
              error: ws
            }
          }
        }, {
          __proto__: null
        });
        return ss
      }(),
      us = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== rs && (0, Ks.j)(ds, "Response", !0) && (0, Ks.j)(ts, "ReadableStream", !0) && (0, Ks.j)(rs.enqueue, "enqueue") && (0, Ks.j)(rs.close, "close") && (0, Ks.j)(rs.error, "error") && (0, Ks.j)(Fs.cb, "body") && (0, Ks.j)(Fs.P, "getReader") && (0, Ks.j)(Fs.bb, "read")
        } catch {
          return !1
        }
      }();
    async function Is(ss, Qs, fs, Ts, Ds, Ks, vs) {
      const Us = new Ls(Qs),
        {
          controller: Hs,
          compiled: as
        } = function(ss) {
          try {
            let ss;
            const Qs = new ts({
                __proto__: null,
                start(Qs) {
                  ss = Qs
                }
              }, {
                __proto__: null
              }),
              fs = new ds(Qs, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ss,
              compiled: (0, Fs._)((0, Fs.C)((0, Fs.jb)(fs)))
            }
          } catch (Qs) {
            throw new Error(`${ss} could not be streamed into a compile: ${(0,ls.f)(Qs)}`)
          }
        }(ss),
        {
          enqueue: Bs,
          close: Os,
          error: As
        } = rs,
        Ms = ss => {
          try {
            Zs(As, Hs, [ss])
          } catch {}
        };
      let ys = 0;
      const es = (fs, Ts) => {
        if (ys + Ts > Qs) throw new Error(`${ss} decoded past its module's ${Qs} bytes`);
        Zs(Fs.db, new Fs.n(Us), [new Fs.n(fs), ys]);
        try {
          Zs(Bs, Hs, [new Fs.n(Us, ys, Ts)])
        } catch {}
        ys += Ts
      };
      let ns, Ns;
      try {
        ns = new ks(ss, Qs, es, Ts, vs)
      } catch (hs) {
        throw Ms(hs), hs
      }
      const cs = ss => {
        ns.fail(ss), void 0 !== Ns && ps(Ns)
      };
      let Gs = !1;
      fs.addEventListener("abort", (() => {
        Gs && ns.markWorkerFailed(), cs(new Error(`${ss} stalled`))
      }), {
        once: !0
      }), (0, ws.r)(as, (() => {}), cs);
      try {
        let Ks;
        try {
          Ks = await fetch(ss, {
            signal: fs
          })
        } catch (hs) {
          throw new Error(`Fetching ${ss} failed: ${(0,ls.f)(hs)}`)
        }
        const {
          ok: vs,
          status: Us,
          body: Hs
        } = function(ss, Qs) {
          try {
            const {
              ok: ss,
              status: fs
            } = Qs;
            return {
              ok: ss,
              status: fs,
              body: Zs(Fs.cb, Qs, [])
            }
          } catch {
            throw new Error(`${ss} came in a response a page script made`)
          }
        }(ss, Ks);
        if (!vs) throw new Error(`Fetching ${ss} failed: HTTP ${Us}`);
        Ts();
        const as = Zs(Fs.P, Hs, []);
        Ns = as;
        const Bs = () => {
          ps(as)
        };
        for ((0, ws.r)(ns.decoded, Bs, Bs);;) {
          let Qs;
          try {
            Qs = await Zs(Fs.bb, as, [])
          } catch (hs) {
            throw new Error(`Downloading ${ss} failed: ${(0,ls.f)(hs)}`)
          }
          if (Qs.done) break;
          Ts(), ns.push(Qs.value)
        }
        if (Gs = !0, ns.end(), await ns.decoded, Ds(), ys !== Qs) throw new Error(`${ss} ended before its module did`)
      } catch (hs) {
        throw Ms(hs), cs(hs), hs
      }
      ns.terminate();
      try {
        Zs(Os, Hs, [])
      } catch {}
      const Cs = await as;
      return void 0 !== Ks && await (0, Fs.A)(ss, new Fs.n(Us), {
        sha256: Ks.sha256,
        onMismatch: () => {}
      }), Cs
    }

    function ps(ss) {
      try {
        (0, Fs._)(ss.cancel())
      } catch {}
    }
    const xs = ".zst.bin",
      qs = 1e3;
    let ms = null;

    function is(ss) {
      return ms ??= function() {
        const ss = new Map,
          Qs = "bloxd_wasm_webgpu:5391444,bloxd_wasm_webgl:5845950,bloxd_wasm_webgl1:5082112,bloxd_wasm_workers:218803,bloxd_wasm_models:478499,bloxd_wasm_client:3864452";
        for (const fs of Qs?.split(",") ?? []) {
          const [Qs = "", Ts] = fs.split(":"), ws = Number(Ts);
          Number.isInteger(ws) && ws > 0 && ss.set(Qs, ws)
        }
        return ss
      }(), ms.get(ss)
    }
    async function Vs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ts = is(ss.name);
      if (void 0 === Ts) return Es(await zs(ss, Qs, fs), "cold-wasm");
      const Ds = us ? new Cs : null;
      let Ks;
      try {
        if (vs = ss.url(), as()?.includes(Hs(vs)) && await async function(ss) {
            const Qs = new AbortController;
            let fs;
            const Ts = (0, ws.h)((ss => {
              fs = setTimeout((() => {
                Qs.abort(), ss(null)
              }), qs)
            }));
            try {
              const fs = fetch(ss.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Qs.signal
                }),
                Ds = await (0, ws.q)([fs, Ts]);
              return !!Ds?.ok && ((0, Fs._)(Ds.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(fs)
            }
          }(ss.url())) return Ds?.stop(), await async function(ss, Qs, fs, Ts) {
          let ws = !1;
          const Ds = fs && {
            sha256: fs.sha256,
            onMismatch: () => {
              ws = !0
            }
          };
          try {
            return Es(await zs(ss, Ds, Ts), "warm")
          } catch (Ks) {
            const Ts = await Ys(ss, Qs, fs, null);
            if (null === Ts) throw ws && fs.onMismatch(), Ks;
            return console.warn(`${ss.url().href} from the HTTP cache failed: ${(0,ls.f)(Ks)}: loaded its copy instead`), Es(Ts, ws ? "warm-refused" : "warm-broken")
          }
        }(ss, Ts, Qs, fs);
        Ks = await Ys(ss, Ts, Qs, Ds)
      } finally {
        Ds?.stop()
      }
      var vs;
      return null !== Ks ? Es(Ks, "cold-worker") : Es(await zs(ss, Qs, fs), "cold-wasm")
    }

    function Es(ss, Qs) {
      return {
        __proto__: null,
        module: ss,
        path: Qs
      }
    }

    function zs(ss, Qs, fs) {
      return void 0 === is(ss.name) ? (0, Fs.F)(ss.url(), Qs, fs) : (0, Fs.F)(ss.url(), Qs, {
        ...fs,
        hideThen: !0,
        onDownloaded: () => {
          ! function(ss) {
            const Qs = as();
            if (null === Qs) return;
            const fs = Hs(ss),
              Ts = Qs.filter((ss => ss !== fs));
            Ts.push(fs);
            try {
              localStorage.setItem(vs, JSON.stringify(Ts.slice(-Us)))
            } catch (ws) {
              console.warn(`Bloxd wasm: ${fs} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, ws)
            }
          }(ss.url()), fs.onDownloaded?.()
        }
      })
    }
    async function Ys(ss, Qs, fs, Ts) {
      if (!us || !Gs()) return null;
      const ws = ss.url(),
        Ds = `${ws.href}${xs}`;
      try {
        return await (0, Fs.hb)(Ds, ((ss, ws, Ks) => Is(Ds, Qs, ss, ws, Ks, fs, Ts)))
      } catch (Ks) {
        return console.warn(`${(0,ls.f)(Ks)}: loading ${ws.href} instead`), null
      }
    }
    let gs = null,
      bs = !1;
    const Ws = new Map,
      Xs = new Map;
    let Rs = null;

    function Ps(ss) {
      const Qs = Qs => ss.filter((ss => Ws.get(ss)?.state === Qs)).length,
        fs = Qs("compiled");
      return fs > 0 && fs === ss.length ? "compiled" : fs + Qs("compiling") > 0 ? "compiling" : "none"
    }

    function os() {
      return Rs ?? Ps([...Ws.keys()])
    }

    function Ss(ss, Qs, fs) {
      return null === gs ? gs = fQ(ss, Qs, fs?.memoryMaximumBytes) : ss !== gs.build ? console.warn(`Bloxd wasm: ${ss.name} was asked for after ${gs.build.name} started loading, which this thread keeps`) : Qs.name !== gs.workers.name && console.warn(`Bloxd wasm: ${Qs.name} was asked for workers after ${gs.workers.name}, which this thread keeps`), fs?.reloadFailedDownload && !bs && (0, Ts.jb)() && (bs = !0, gs = fQ(gs.build, gs.workers, gs.memoryMaximumBytes)), gs.loaded
    }

    function sQ(ss) {
      return null === gs ? (0, ws.h)((ss => {
        ss(!1)
      })) : ((0, Ts.fb)() && (gs = fQ(gs.build, gs.workers, ss ?? gs.memoryMaximumBytes)), gs.loaded)
    }

    function QQ(ss, Qs) {
      if (null !== gs) return (0, ws.f)([]);
      const fs = ss.filter((ss => !Ws.has(ss.name))).map((ss => {
        const fs = new AbortController,
          Ts = {
            compiled: zs(ss, (0, Ds.c)(ss.name), {
              priority: Qs,
              wQ: fs.signal,
              onDownloaded: () => {
                Ts.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  Ts.downloaded = !1, null !== gs && fs.abort()
                }
              }
            }),
            cancel: fs,
            downloaded: !1,
            state: "compiling"
          };
        return Ws.set(ss.name, Ts), (0, ws.h)((Qs => {
          (0, ws.r)(Ts.compiled, (() => {
            Ts.downloaded = !0, Ts.state = "compiled", Qs()
          }), (ws => {
            Ts.state = "failed", fs.signal.aborted || console.warn(`Bloxd wasm: ${ss.name}'s compile ahead of the load failed: the load compiles it afresh`, ws), Qs()
          }))
        }))
      }));
      return (0, ws.f)(fs)
    }

    function fQ(ss, Qs, fs) {
      Rs ??= Ps(Qs.name === ss.name ? [ss.name] : [ss.name, Qs.name]);
      const Ds = (0, Ts.L)((async () => {
        (0, Ks.C)(), Xs.clear();
        const fs = wQ(ss),
          Ts = Qs.name === ss.name ? fs : wQ(Qs);
        for (const {
            cancel: ss
          }
          of Ws.values()) ss.abort();
        Ws.clear(), await (0, ws.f)([fs, Ts]);
        const Ds = await fs,
          ls = await Ts;
        return (0, Ks.C)(), {
          module: Ds,
          workerModule: ls
        }
      }), ss, fs);
      return {
        build: ss,
        workers: Qs,
        memoryMaximumBytes: fs,
        loaded: Ds
      }
    }

    function TQ(ss) {
      return Xs.get(ss)
    }

    function wQ(ss) {
      const Qs = performance.now(),
        fs = Ws.get(ss.name);
      Ws.delete(ss.name);
      const Ts = !0 === fs?.downloaded ? fs : void 0;
      return void 0 !== fs && void 0 === Ts && fs.cancel.abort(), (0, ws.h)(((fs, Ds) => {
        const Ks = (Ts, ws) => {
            Xs.set(ss.name, {
              path: ws,
              ms: performance.now() - Qs
            }), fs(Ts)
          },
          ls = () => {
            (0, ws.r)(KQ(ss), (ss => {
              let {
                module: Qs,
                path: fs
              } = ss;
              Ks(Qs, fs)
            }), Ds)
          };
        void 0 === Ts ? ls() : (0, ws.r)(Ts.compiled, (ss => {
          Ks(ss, "ahead")
        }), ls)
      }))
    }
    async function DQ(ss, Qs) {
      const {
        module: fs
      } = await KQ(ss, {
        retries: Qs
      });
      return fs
    }
    async function KQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await Vs(ss, (0, Ds.c)(ss.name), Qs)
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