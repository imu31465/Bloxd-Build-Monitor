export const id = 159;
export const ids = [159];
export const modules = {
  38844: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ms,
      e: () => kC,
      i: () => ds,
      m: () => CC,
      p: () => es,
      s: () => Ns
    });
    var ks = ts(2822),
      os = ts(2843),
      Es = ts(8556),
      Ps = ts(6511),
      Os = ts(2834),
      zs = ts(2829),
      hs = ts(38848),
      ps = ts(38856);
    const xs = Reflect.apply,
      Ds = "undefined" === typeof Worker ? void 0 : Worker,
      qs = Ds?.prototype.postMessage,
      fs = Ds?.prototype.terminate,
      Hs = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Ts = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Ms = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ws = function() {
        try {
          return (0, Ps.m)(Ds, "Worker", !0) && (0, Ps.m)(qs, "postMessage") && (0, Ps.m)(fs, "terminate") && (0, Ps.m)(Ms, "buffer") && void 0 !== Hs && void 0 !== Ts
        } catch {
          return !1
        }
      }();
    let Xs = !1;

    function As() {
      return ws && !Xs
    }
    class Ss {
      worker = null;
      failed = !1;
      constructor() {
        if (As()) try {
          this.worker = ns(), xs(Hs, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ss = this.worker;
        if (this.worker = null, null !== ss && this.failed) throw xs(fs, ss, []), new Error("it did not run");
        return ss
      }
      stop() {
        const ss = this.worker;
        this.worker = null, null !== ss && xs(fs, ss, [])
      }
    }
    class us {
      decoded;
      worker;
      reject;
      constructor(ss, Cs, ts, ks, Es) {
        try {
          this.worker = Es?.take() ?? ns()
        } catch (hs) {
          throw Xs = !0, new Error(`The zstd decoder's worker did not start: ${(0,Os.c)(hs)}`)
        }
        const Ps = this.worker;
        this.decoded = (0, os.j)(((Cs, os) => {
          this.reject = os;
          const Es = (ss, Cs) => {
            xs(Hs, Ps, [ss, Cs])
          };
          Es("message", (ss => {
            ks();
            try {
              const ks = xs(Ts, ss, []);
              if (!0 === ks) Cs();
              else {
                if ("string" === typeof ks) throw ks.startsWith(Os.b) && (Xs = !0), new Error(ks);
                ts(ks, xs(zs.w, ks, []))
              }
            } catch (hs) {
              os(hs)
            }
          })), Es("error", (() => {
            Xs = !0, os(new Error("The zstd decoder's worker did not run"))
          })), Es("messageerror", (() => {
            os(new Error(`${ss}'s decoder sent a piece that could not be read`))
          }))
        })), (0, zs.Y)(this.decoded), xs(qs, Ps, [
          [ss, Cs]
        ])
      }
      push(ss) {
        xs(qs, this.worker, [ss, [xs(Ms, ss, [])]])
      }
      end() {
        xs(qs, this.worker, [null])
      }
      markWorkerFailed() {
        Xs = !0
      }
      fail(ss) {
        this.reject(ss), this.terminate()
      }
      terminate() {
        xs(fs, this.worker, [])
      }
    }

    function ns() {
      if (globalThis.Worker !== Ds) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(ts.p + ts.u(87), ts.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const vs = Reflect.apply,
      ls = ArrayBuffer,
      Vs = "undefined" === typeof Response ? void 0 : Response,
      Gs = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      as = function() {
        let ss;
        void 0 !== Gs && new Gs({
          __proto__: null,
          start(Cs) {
            const {
              enqueue: ts,
              close: ks,
              error: os
            } = Object.getPrototypeOf(Cs);
            ss = {
              enqueue: ts,
              close: ks,
              error: os
            }
          }
        }, {
          __proto__: null
        });
        return ss
      }(),
      Fs = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== as && (0, Ps.m)(Vs, "Response", !0) && (0, Ps.m)(Gs, "ReadableStream", !0) && (0, Ps.m)(as.enqueue, "enqueue") && (0, Ps.m)(as.close, "close") && (0, Ps.m)(as.error, "error") && (0, Ps.m)(zs.db, "body") && (0, Ps.m)(zs.R, "getReader") && (0, Ps.m)(zs.$, "read")
        } catch {
          return !1
        }
      }();
    async function Bs(ss, Cs, ts, ks, Es, Ps, hs) {
      const ps = new ls(Cs),
        {
          controller: xs,
          compiled: Ds
        } = function(ss) {
          try {
            let ss;
            const Cs = new Gs({
                __proto__: null,
                start(Cs) {
                  ss = Cs
                }
              }, {
                __proto__: null
              }),
              ts = new Vs(Cs, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ss,
              compiled: (0, zs.Y)((0, zs.C)((0, zs.kb)(ts)))
            }
          } catch (Cs) {
            throw new Error(`${ss} could not be streamed into a compile: ${(0,Os.c)(Cs)}`)
          }
        }(ss),
        {
          enqueue: qs,
          close: fs,
          error: Hs
        } = as,
        Ts = ss => {
          try {
            vs(Hs, xs, [ss])
          } catch {}
        };
      let Ms = 0;
      const ws = (ts, ks) => {
        if (Ms + ks > Cs) throw new Error(`${ss} decoded past its module's ${Cs} bytes`);
        vs(zs.fb, new zs.m(ps), [new zs.m(ts), Ms]);
        try {
          vs(qs, xs, [new zs.m(ps, Ms, ks)])
        } catch {}
        Ms += ks
      };
      let Xs, As;
      try {
        Xs = new us(ss, Cs, ws, ks, hs)
      } catch (Bs) {
        throw Ts(Bs), Bs
      }
      const Ss = ss => {
        Xs.fail(ss), void 0 !== As && bs(As)
      };
      let ns = !1;
      ts.addEventListener("abort", (() => {
        ns && Xs.markWorkerFailed(), Ss(new Error(`${ss} stalled`))
      }), {
        once: !0
      }), (0, os.q)(Ds, (() => {}), Ss);
      try {
        let Ps;
        try {
          Ps = await fetch(ss, {
            signal: ts
          })
        } catch (Bs) {
          throw new Error(`Fetching ${ss} failed: ${(0,Os.c)(Bs)}`)
        }
        const {
          ok: hs,
          status: ps,
          body: xs
        } = function(ss, Cs) {
          try {
            const {
              ok: ss,
              status: ts
            } = Cs;
            return {
              ok: ss,
              status: ts,
              body: vs(zs.db, Cs, [])
            }
          } catch {
            throw new Error(`${ss} came in a response a page script made`)
          }
        }(ss, Ps);
        if (!hs) throw new Error(`Fetching ${ss} failed: HTTP ${ps}`);
        ks();
        const Ds = vs(zs.R, xs, []);
        As = Ds;
        const qs = () => {
          bs(Ds)
        };
        for ((0, os.q)(Xs.decoded, qs, qs);;) {
          let Cs;
          try {
            Cs = await vs(zs.$, Ds, [])
          } catch (Bs) {
            throw new Error(`Downloading ${ss} failed: ${(0,Os.c)(Bs)}`)
          }
          if (Cs.done) break;
          ks(), Xs.push(Cs.value)
        }
        if (ns = !0, Xs.end(), await Xs.decoded, Es(), Ms !== Cs) throw new Error(`${ss} ended before its module did`)
      } catch (Bs) {
        throw Ts(Bs), Ss(Bs), Bs
      }
      Xs.terminate();
      try {
        vs(fs, xs, [])
      } catch {}
      const Fs = await Ds;
      return void 0 !== Ps && await (0, zs.z)(ss, new zs.m(ps), {
        sha256: Ps.sha256,
        onMismatch: () => {}
      }), Fs
    }

    function bs(ss) {
      try {
        (0, zs.Y)(ss.cancel())
      } catch {}
    }
    const cs = ".zst.bin",
      Ks = 1e3;
    let Rs = null;

    function Ls(ss) {
      return Rs ??= function() {
        const ss = new Map,
          Cs = "bloxd_wasm_webgpu:5634151,bloxd_wasm_webgl:5870844,bloxd_wasm_webgl1:5090481,bloxd_wasm_workers:218803,bloxd_wasm_models:479395,bloxd_wasm_client:3814004";
        for (const ts of Cs?.split(",") ?? []) {
          const [Cs = "", ks] = ts.split(":"), os = Number(ks);
          Number.isInteger(os) && os > 0 && ss.set(Cs, os)
        }
        return ss
      }(), Rs.get(ss)
    }
    async function gs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ks = Ls(ss.name);
      if (void 0 === ks) return Us(await ys(ss, Cs, ts), "cold-wasm");
      const Es = Fs ? new Ss : null;
      let Ps;
      try {
        if ((0, ps.b)(ss.url()) && await async function(ss) {
            const Cs = new AbortController;
            let ts;
            const ks = (0, os.j)((ss => {
              ts = setTimeout((() => {
                Cs.abort(), ss(null)
              }), Ks)
            }));
            try {
              const ts = fetch(ss.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Cs.signal
                }),
                Es = await (0, os.p)([ts, ks]);
              return !!Es?.ok && ((0, zs.Y)(Es.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(ts)
            }
          }(ss.url())) return Es?.stop(), await async function(ss, Cs, ts, ks) {
          let os = !1;
          const Es = ts && {
            sha256: ts.sha256,
            onMismatch: () => {
              os = !0
            }
          };
          try {
            return Us(await ys(ss, Es, ks), "warm")
          } catch (Ps) {
            const ks = await Ws(ss, Cs, ts, null);
            if (null === ks) throw os && ts.onMismatch(), Ps;
            return console.warn(`${ss.url().href} from the HTTP cache failed: ${(0,Os.c)(Ps)}: loaded its copy instead`), (0, hs.h)(ss), Us(ks, os ? "warm-refused" : "warm-broken")
          }
        }(ss, ks, Cs, ts);
        Ps = await Ws(ss, ks, Cs, Es)
      } finally {
        Es?.stop()
      }
      return null !== Ps ? ((0, hs.j)(ss), Us(Ps, "cold-worker")) : Us(await ys(ss, Cs, ts), "cold-wasm")
    }

    function Us(ss, Cs) {
      return {
        __proto__: null,
        module: ss,
        path: Cs
      }
    }

    function ys(ss, Cs, ts) {
      return void 0 === Ls(ss.name) ? (0, zs.I)(ss.url(), Cs, ts) : (0, zs.I)(ss.url(), Cs, {
        ...ts,
        hideThen: !0,
        onDownloaded: () => {
          (0, ps.h)(ss.url()), ts.onDownloaded?.()
        }
      })
    }
    async function Ws(ss, Cs, ts, ks) {
      if (!Fs || !As()) return null;
      const os = ss.url(),
        Es = `${os.href}${cs}`;
      try {
        return await (0, zs.jb)(Es, ((ss, os, Ps) => Bs(Es, Cs, ss, os, Ps, ts, ks)))
      } catch (Ps) {
        return console.warn(`${(0,Os.c)(Ps)}: loading ${os.href} instead`), null
      }
    }
    let is = null,
      rs = !1;
    const Zs = new Map,
      Qs = new Map;
    let Is = null;

    function Ys(ss) {
      const Cs = Cs => ss.filter((ss => Zs.get(ss)?.state === Cs)).length,
        ts = Cs("compiled");
      return ts > 0 && ts === ss.length ? "compiled" : ts + Cs("compiling") > 0 ? "compiling" : "none"
    }

    function ds() {
      return Is ?? Ys([...Zs.keys()])
    }

    function es(ss, Cs, ts) {
      return null === is ? is = sC(ss, Cs, ts?.memoryMaximumBytes) : ss !== is.build ? console.warn(`Bloxd wasm: ${ss.name} was asked for after ${is.build.name} started loading, which this thread keeps`) : Cs.name !== is.workers.name && console.warn(`Bloxd wasm: ${Cs.name} was asked for workers after ${is.workers.name}, which this thread keeps`), ts?.reloadFailedDownload && !rs && (0, ks.bb)() && (rs = !0, is = sC(is.build, is.workers, is.memoryMaximumBytes)), is.loaded
    }

    function Ns(ss) {
      return null === is ? (0, os.j)((ss => {
        ss(!1)
      })) : ((0, ks._)() && (is = sC(is.build, is.workers, ss ?? is.memoryMaximumBytes)), is.loaded)
    }

    function ms(ss, Cs) {
      if (null !== is) return (0, os.h)([]);
      const ts = ss.filter((ss => !Zs.has(ss.name))).map((ss => {
        const ts = new AbortController,
          ks = {
            compiled: ys(ss, (0, Es.d)(ss.name), {
              priority: Cs,
              kC: ts.signal,
              onDownloaded: () => {
                ks.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  ks.downloaded = !1, null !== is && ts.abort()
                }
              }
            }),
            cancel: ts,
            downloaded: !1,
            state: "compiling"
          };
        return Zs.set(ss.name, ks), (0, os.j)((Cs => {
          (0, os.q)(ks.compiled, (() => {
            ks.downloaded = !0, ks.state = "compiled", Cs()
          }), (os => {
            ks.state = "failed", ts.signal.aborted || console.warn(`Bloxd wasm: ${ss.name}'s compile ahead of the load failed: the load compiles it afresh`, os), Cs()
          }))
        }))
      }));
      return (0, os.h)(ts)
    }

    function sC(ss, Cs, ts) {
      Is ??= Ys(Cs.name === ss.name ? [ss.name] : [ss.name, Cs.name]);
      const Es = (0, ks.H)((async () => {
        (0, Ps.J)(), Qs.clear();
        const ts = tC(ss),
          ks = Cs.name === ss.name ? ts : tC(Cs);
        for (const {
            cancel: ss
          }
          of Zs.values()) ss.abort();
        Zs.clear(), await (0, os.h)([ts, ks]);
        const Es = await ts,
          Os = await ks;
        return (0, Ps.J)(), {
          module: Es,
          workerModule: Os
        }
      }), ss, ts);
      return {
        build: ss,
        workers: Cs,
        memoryMaximumBytes: ts,
        loaded: Es
      }
    }

    function CC(ss) {
      return Qs.get(ss)
    }

    function tC(ss) {
      const Cs = performance.now(),
        ts = Zs.get(ss.name);
      Zs.delete(ss.name);
      const ks = !0 === ts?.downloaded ? ts : void 0;
      return void 0 !== ts && void 0 === ks && ts.cancel.abort(), (0, os.j)(((ts, Es) => {
        const Ps = (ks, os) => {
            Qs.set(ss.name, {
              path: os,
              ms: performance.now() - Cs
            }), ts(ks)
          },
          Os = () => {
            (0, os.q)(oC(ss), (ss => {
              let {
                module: Cs,
                path: ts
              } = ss;
              Ps(Cs, ts)
            }), Es)
          };
        void 0 === ks ? Os() : (0, os.q)(ks.compiled, (ss => {
          Ps(ss, "ahead")
        }), Os)
      }))
    }
    async function kC(ss, Cs) {
      const {
        module: ts
      } = await oC(ss, {
        retries: Cs
      });
      return ts
    }
    async function oC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await gs(ss, (0, Es.d)(ss.name), Cs)
    }
  },
  8556: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(2829);
    const os = {
      bloxd_wasm: () => "03ca560c2028688e79161ae3ca5d75f36916b3fbe38136a3e8387791f2a99262",
      bloxd_wasm_client: () => "d8cfd2c152402d4d676162884830f651454a7ec308275e1bbb1c524894cff1ce",
      bloxd_wasm_workers: () => "093fdbd078cacbfc2ade74881e5685452306eab850086aa9a7e138f65dc86bbc",
      bloxd_wasm_models: () => "402f4697e0afdc737c65edff1abcee804e4b878a7075cd7bf4aa26c3e8f382cf",
      bloxd_wasm_webgpu: () => "ace36ee56f85d7d3c8b8948fd33c2faa85cc81a6031364597711f33db51de05f",
      bloxd_wasm_webgl: () => "f3ef1f075953b0a7ae4a066e945d2c5751c2ed20cfc384c992c1ae2742bca8f6",
      bloxd_wasm_webgl1: () => "2505eb3e426a9a99013e50d836034412f9bf1ea0660bf74c17319e92987ddf01",
      bloxd_wasm_replay: () => "a4a723931046a91942ed37d4ac3609bc51a81abe5bcc237c53d11569ad52f102",
      bloxd_wasm_recorder: () => "0f1a07f23e273b8f2aad9c484c05a3bae964c5433703c013eafa528122a06a3a",
      bloxd_wasm_anim: () => "8b87fc6b94dbb3e7f459a9d904d212a3f353c716394eaf027dc56f3c6896f6c4",
      bloxd_wasm_textures: () => "1964f4fde3e524aa0a965d5fe37131b0ed341c2fd6ac01a6ef7b59a009293a6c",
      bloxd_wasm_shader_pack: () => "45c76e16e8fb1f74a368f600b1387581226bbe474b23f23e98cc3e37c2b960c2"
    };
    var Es = ts(6511);

    function Ps(ss) {
      const Cs = Object.prototype.hasOwnProperty.call(os, ss) ? os[ss]() : void 0;
      if (void 0 !== Cs) return {
        sha256: Cs,
        onMismatch: Es.F
      };
      throw new ks.i(`${ss} has no release digest, so this build refuses it`)
    }
  },
  38848: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      f: () => xs,
      h: () => hs,
      j: () => zs
    });
    var ks = ts(2834),
      os = ts(2829),
      Es = ts(38856);
    const Ps = new Map;
    let Os = null;

    function zs(ss) {
      const Cs = ss.url();
      Ps.set(Cs.href, {
        url: Cs,
        replace: !0 === Ps.get(Cs.href)?.replace
      })
    }

    function hs(ss) {
      const Cs = ss.url();
      (0, Es.e)(Cs), Ps.set(Cs.href, {
        url: Cs,
        replace: !0
      })
    }

    function ps() {
      let ss = 0;
      for (const {
          url: Cs,
          replace: ts
        }
        of Ps.values())(0, Es.d)(Cs, ts) && ss++;
      return {
        due: Ps.size - ss,
        filledBefore: ss
      }
    }

    function xs() {
      return Os ??= async function() {
        const ss = {
          downloaded: 0,
          failed: 0
        };
        for (const [ts, {
            url: Os,
            replace: zs
          }] of [...Ps])
          if ((0, Es.d)(Os, zs)) Ps.delete(ts);
          else {
            try {
              await (0, os.J)(Os, {
                priority: "low",
                cache: zs ? "reload" : "default",
                keep: !1
              })
            } catch (Cs) {
              console.warn(`Bloxd wasm: ${ts} didn't download for the HTTP cache: its next load takes its copy again: ${(0,ks.c)(Cs)}`), ss.failed++;
              continue
            }
            Ps.delete(ts), (0, Es.j)(Os, zs), ss.downloaded++
          } return ss
      }().finally((() => {
        Os = null
      })), Os
    }
  },
  38856: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs,
      d: () => Hs,
      e: () => qs,
      h: () => Ds,
      j: () => Ts
    });
    const ks = "bloxd-wasmDownloaded",
      os = "bloxd-wasmFilled",
      Es = 12;

    function Ps(ss) {
      return ss.pathname.slice(ss.pathname.lastIndexOf("/") + 1)
    }

    function Os(ss) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Cs = JSON.parse(localStorage.getItem(ss) ?? "[]");
        return Array.isArray(Cs) ? Cs.filter((ss => "string" === typeof ss)) : []
      } catch (Cs) {
        return console.warn(`Bloxd wasm: the record ${ss} could not be read: taking it as empty`, Cs), null
      }
    }

    function zs(ss, Cs, ts) {
      try {
        localStorage.setItem(ss, JSON.stringify(Cs.slice(-Es)))
      } catch (ks) {
        console.warn(`Bloxd wasm: ${ts}`, ks)
      }
    }

    function hs(ss, Cs) {
      return ss.filter((ss => ss !== Cs))
    }

    function ps(ss, Cs, ts) {
      const ks = Os(ss);
      null !== ks && zs(ss, [...hs(ks, Cs), Cs], ts)
    }

    function xs(ss) {
      return function(ss, Cs) {
        return Os(ss)?.includes(Ps(Cs)) ?? !1
      }(ks, ss)
    }

    function Ds(ss) {
      ps(ks, Ps(ss), `${Ps(ss)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function qs(ss) {
      const Cs = Os(ks),
        ts = Ps(ss);
      !0 === Cs?.includes(ts) && zs(ks, hs(Cs, ts), `${ts} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function fs(ss, Cs) {
      return Cs ? `${Ps(ss)}#replace` : Ps(ss)
    }

    function Hs(ss, Cs) {
      return Os(os)?.includes(fs(ss, Cs)) ?? !1
    }

    function Ts(ss, Cs) {
      ps(os, fs(ss, Cs), `${Ps(ss)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Ds(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);