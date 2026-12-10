export const id = 164;
export const ids = [164];
export const modules = {
  39547: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => sw,
      g: () => nw,
      h: () => As,
      k: () => Gw,
      m: () => ds,
      q: () => is
    });
    var us = Gs(3018),
      ns = Gs(3036),
      cs = Gs(39515),
      Es = Gs(8883),
      Ks = Gs(6900),
      bs = Gs(3029),
      os = Gs(3021),
      Zs = Gs(39556),
      Us = Gs(39563);
    const Ps = Reflect.apply,
      xs = "undefined" === typeof Worker ? void 0 : Worker,
      qs = xs?.prototype.postMessage,
      ks = xs?.prototype.terminate,
      Qs = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Ms = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      ls = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Cs = function() {
        try {
          return (0, Ks.m)(xs, "Worker", !0) && (0, Ks.m)(qs, "postMessage") && (0, Ks.m)(ks, "terminate") && (0, Ks.m)(ls, "buffer") && void 0 !== Qs && void 0 !== Ms
        } catch {
          return !1
        }
      }();
    let ms = !1;

    function gs() {
      return Cs && !ms
    }
    class rs {
      worker = null;
      failed = !1;
      constructor() {
        if (gs()) try {
          this.worker = ys(), Ps(Qs, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ss = this.worker;
        if (this.worker = null, null !== ss && this.failed) throw Ps(ks, ss, []), new Error("it did not run");
        return ss
      }
      stop() {
        const ss = this.worker;
        this.worker = null, null !== ss && Ps(ks, ss, [])
      }
    }
    class Ds {
      decoded;
      worker;
      reject;
      constructor(ss, ws, Gs, us, cs) {
        try {
          this.worker = cs?.take() ?? ys()
        } catch (Ks) {
          throw ms = !0, new Error(`The zstd decoder's worker did not start: ${(0,bs.f)(Ks)}`)
        }
        const Es = this.worker;
        this.decoded = (0, ns.h)(((ws, ns) => {
          this.reject = ns;
          const cs = (ss, ws) => {
            Ps(Qs, Es, [ss, ws])
          };
          cs("message", (ss => {
            us();
            try {
              const us = Ps(Ms, ss, []);
              if (!0 === us) ws();
              else {
                if ("string" === typeof us) throw us.startsWith(bs.b) && (ms = !0), new Error(us);
                Gs(us, Ps(os.p, us, []))
              }
            } catch (Ks) {
              ns(Ks)
            }
          })), cs("error", (() => {
            ms = !0, ns(new Error("The zstd decoder's worker did not run"))
          })), cs("messageerror", (() => {
            ns(new Error(`${ss}'s decoder sent a piece that could not be read`))
          }))
        })), (0, os.Q)(this.decoded), Ps(qs, Es, [
          [ss, ws]
        ])
      }
      push(ss) {
        Ps(qs, this.worker, [ss, [Ps(ls, ss, [])]])
      }
      end() {
        Ps(qs, this.worker, [null])
      }
      markWorkerFailed() {
        ms = !0
      }
      fail(ss) {
        this.reject(ss), this.terminate()
      }
      terminate() {
        Ps(ks, this.worker, [])
      }
    }

    function ys() {
      if (globalThis.Worker !== xs) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Gs.p + Gs.u(89), Gs.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Fs = Reflect.apply,
      zs = ArrayBuffer,
      Os = "undefined" === typeof Response ? void 0 : Response,
      Is = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      es = function() {
        let ss;
        void 0 !== Is && new Is({
          __proto__: null,
          start(ws) {
            const {
              enqueue: Gs,
              close: us,
              error: ns
            } = Object.getPrototypeOf(ws);
            ss = {
              enqueue: Gs,
              close: us,
              error: ns
            }
          }
        }, {
          __proto__: null
        });
        return ss
      }(),
      Bs = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== es && (0, Ks.m)(Os, "Response", !0) && (0, Ks.m)(Is, "ReadableStream", !0) && (0, Ks.m)(es.enqueue, "enqueue") && (0, Ks.m)(es.close, "close") && (0, Ks.m)(es.error, "error") && (0, Ks.m)(os.S, "body") && (0, Ks.m)(os.L, "getReader") && (0, Ks.m)(os.R, "read")
        } catch {
          return !1
        }
      }();
    async function Hs(ss, ws, Gs, us, cs, Es, Ks) {
      const Zs = new zs(ws),
        {
          controller: Us,
          compiled: Ps
        } = function(ss) {
          try {
            let ss;
            const ws = new Is({
                __proto__: null,
                start(ws) {
                  ss = ws
                }
              }, {
                __proto__: null
              }),
              Gs = new Os(ws, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ss,
              compiled: (0, os.Q)((0, os.u)((0, os.$)(Gs)))
            }
          } catch (ws) {
            throw new Error(`${ss} could not be streamed into a compile: ${(0,bs.f)(ws)}`)
          }
        }(ss),
        {
          enqueue: xs,
          close: qs,
          error: ks
        } = es,
        Qs = ss => {
          try {
            Fs(ks, Us, [ss])
          } catch {}
        };
      let Ms = 0;
      const ls = (Gs, us) => {
        if (Ms + us > ws) throw new Error(`${ss} decoded past its module's ${ws} bytes`);
        Fs(os.U, new os.h(Zs), [new os.h(Gs), Ms]);
        try {
          Fs(xs, Us, [new os.h(Zs, Ms, us)])
        } catch {}
        Ms += us
      };
      let Cs, ms;
      try {
        Cs = new Ds(ss, ws, ls, us, Ks)
      } catch (Bs) {
        throw Qs(Bs), Bs
      }
      const gs = ss => {
        Cs.fail(ss), void 0 !== ms && Ts(ms)
      };
      let rs = !1;
      Gs.addEventListener("abort", (() => {
        rs && Cs.markWorkerFailed(), gs(new Error(`${ss} stalled`))
      }), {
        once: !0
      }), (0, ns.r)(Ps, (() => {}), gs);
      try {
        let Es;
        try {
          Es = await fetch(ss, {
            signal: Gs
          })
        } catch (Bs) {
          throw new Error(`Fetching ${ss} failed: ${(0,bs.f)(Bs)}`)
        }
        const {
          ok: Ks,
          status: Zs,
          body: Us
        } = function(ss, ws) {
          try {
            const {
              ok: ss,
              status: Gs
            } = ws;
            return {
              ok: ss,
              status: Gs,
              body: Fs(os.S, ws, [])
            }
          } catch {
            throw new Error(`${ss} came in a response a page script made`)
          }
        }(ss, Es);
        if (!Ks) throw new Error(`Fetching ${ss} failed: HTTP ${Zs}`);
        us();
        const Ps = Fs(os.L, Us, []);
        ms = Ps;
        const xs = () => {
          Ts(Ps)
        };
        for ((0, ns.r)(Cs.decoded, xs, xs);;) {
          let ws;
          try {
            ws = await Fs(os.R, Ps, [])
          } catch (Bs) {
            throw new Error(`Downloading ${ss} failed: ${(0,bs.f)(Bs)}`)
          }
          if (ws.done) break;
          us(), Cs.push(ws.value)
        }
        if (rs = !0, Cs.end(), await Cs.decoded, cs(), Ms !== ws) throw new Error(`${ss} ended before its module did`)
      } catch (Bs) {
        throw Qs(Bs), gs(Bs), Bs
      }
      Cs.terminate();
      try {
        Fs(qs, Us, [])
      } catch {}
      const ys = await Ps;
      return void 0 !== Es && await (0, os.q)(ss, new os.h(Zs), {
        sha256: Es.sha256,
        onMismatch: () => {}
      }), ys
    }

    function Ts(ss) {
      try {
        (0, os.Q)(ss.cancel())
      } catch {}
    }
    const hs = ".zst.bin",
      Ss = 1e3;
    let ts = null;

    function Rs(ss) {
      return ts ??= function() {
        const ss = new Map,
          ws = "bloxd_wasm_webgpu:5800113,bloxd_wasm_webgl:6362095,bloxd_wasm_webgl1:5210713,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3845584";
        for (const Gs of ws?.split(",") ?? []) {
          const [ws = "", us] = Gs.split(":"), ns = Number(us);
          Number.isInteger(ns) && ns > 0 && ss.set(ws, ns)
        }
        return ss
      }(), ts.get(ss)
    }
    async function Ws(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const us = Rs(ss.name);
      if (void 0 === us) return Vs(await Ls(ss, ws, Gs), "cold-wasm");
      const cs = Bs ? new rs : null;
      let Es;
      try {
        if ((0, Us.e)(ss.url()) && await async function(ss) {
            const ws = new AbortController;
            let Gs;
            const us = (0, ns.h)((ss => {
              Gs = setTimeout((() => {
                ws.abort(), ss(null)
              }), Ss)
            }));
            try {
              const Gs = fetch(ss.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: ws.signal
                }),
                cs = await (0, ns.q)([Gs, us]);
              return !!cs?.ok && ((0, os.Q)(cs.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Gs)
            }
          }(ss.url())) return cs?.stop(), await async function(ss, ws, Gs, us) {
          let ns = !1;
          const cs = Gs && {
            sha256: Gs.sha256,
            onMismatch: () => {
              ns = !0
            }
          };
          try {
            return Vs(await Ls(ss, cs, {
              ...us,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Es) {
            const cs = await ps(ss, ws, Gs, null);
            if (null === cs) {
              if (!ns) throw Es;
              console.warn(`${(0,bs.f)(Es)}: downloading it again past the HTTP cache`);
              const ws = await Ls(ss, Gs, {
                ...us,
                reload: !0
              });
              return Gs?.onReloaded?.(), Vs(ws, "warm-reloaded")
            }
            return console.warn(`${ss.url().href} from the HTTP cache failed: ${(0,bs.f)(Es)}: loaded its copy instead`), (0, Zs.g)(ss), Vs(cs, ns ? "warm-refused" : "warm-broken")
          }
        }(ss, us, ws, Gs);
        Es = await ps(ss, us, ws, cs)
      } finally {
        cs?.stop()
      }
      return null !== Es ? ((0, Zs.k)(ss), Vs(Es, "cold-worker")) : Vs(await Ls(ss, ws, Gs), "cold-wasm")
    }

    function Vs(ss, ws) {
      return {
        __proto__: null,
        module: ss,
        path: ws
      }
    }

    function Ls(ss, ws, Gs) {
      return void 0 === Rs(ss.name) ? (0, os.z)(ss.url(), ws, Gs) : (0, os.z)(ss.url(), ws, {
        ...Gs,
        hideThen: !0,
        onDownloaded: () => {
          (0, Us.j)(ss.url()), Gs.onDownloaded?.()
        }
      })
    }
    async function ps(ss, ws, Gs, us) {
      if (!Bs || !gs()) return null;
      const ns = ss.url(),
        cs = `${ns.href}${hs}`;
      try {
        return await (0, os.X)(cs, ((ss, ns, Es) => Hs(cs, ws, ss, ns, Es, Gs, us)))
      } catch (Es) {
        return console.warn(`${(0,bs.f)(Es)}: loading ${ns.href} instead`), null
      }
    }
    let vs = null,
      Ys = !1;
    const as = new Map,
      fs = new Map;
    let Ns = null;

    function Xs(ss) {
      const ws = ws => ss.filter((ss => as.get(ss)?.state === ws)).length,
        Gs = ws("compiled");
      return Gs > 0 && Gs === ss.length ? "compiled" : Gs + ws("compiling") > 0 ? "compiling" : "none"
    }

    function As() {
      return Ns ?? Xs([...as.keys()])
    }

    function ds(ss, ws, Gs) {
      return null === vs ? vs = ww(ss, ws, Gs?.memoryMaximumBytes) : ss !== vs.build ? console.warn(`Bloxd wasm: ${ss.name} was asked for after ${vs.build.name} started loading, which this thread keeps`) : ws.name !== vs.workers.name && console.warn(`Bloxd wasm: ${ws.name} was asked for workers after ${vs.workers.name}, which this thread keeps`), Gs?.reloadFailedDownload && !Ys && (0, us.U)() && (Ys = !0, vs = ww(vs.build, vs.workers, vs.memoryMaximumBytes)), vs.loaded
    }

    function is(ss) {
      return null === vs ? (0, ns.h)((ss => {
        ss(!1)
      })) : ((0, us.T)() && (vs = ww(vs.build, vs.workers, ss ?? vs.memoryMaximumBytes)), vs.loaded)
    }

    function sw(ss, ws) {
      if (null !== vs) return (0, ns.e)([]);
      const Gs = ss.filter((ss => !as.has(ss.name))).map((ss => {
        const Gs = new AbortController,
          us = () => {
            Ks.downloaded = !1, null !== vs && Gs.abort()
          },
          Ks = {
            compiled: (0, cs.b)((() => Ls(ss, (0, Es.e)(ss.name, "ahead"), {
              priority: ws,
              Kc: Gs.signal,
              onDownloaded: () => {
                Ks.downloaded = !0
              },
              onRefetch: us,
              retries: {
                onRetry: us
              }
            }))),
            cancel: Gs,
            downloaded: !1,
            state: "compiling"
          };
        return as.set(ss.name, Ks), (0, ns.h)((ws => {
          (0, ns.r)(Ks.compiled, (() => {
            Ks.downloaded = !0, Ks.state = "compiled", ws()
          }), (us => {
            Ks.state = "failed", Gs.signal.aborted || console.warn(`Bloxd wasm: ${ss.name}'s compile ahead of the load failed: the load compiles it afresh`, us), ws()
          }))
        }))
      }));
      return (0, ns.e)(Gs)
    }

    function ww(ss, ws, Gs) {
      Ns ??= Xs(ws.name === ss.name ? [ss.name] : [ss.name, ws.name]);
      const cs = (0, us.B)((async () => {
        (0, Ks.K)(), fs.clear();
        const Gs = uw(ss),
          us = ws.name === ss.name ? Gs : uw(ws);
        for (const {
            cancel: ss
          }
          of as.values()) ss.abort();
        as.clear(), await (0, ns.e)([Gs, us]);
        const cs = await Gs,
          Es = await us;
        return (0, Ks.K)(), {
          module: cs,
          workerModule: Es
        }
      }), ss, Gs);
      return {
        build: ss,
        workers: ws,
        memoryMaximumBytes: Gs,
        loaded: cs
      }
    }

    function Gw(ss) {
      return fs.get(ss)
    }

    function uw(ss) {
      let ws = performance.now();
      const Gs = as.get(ss.name);
      as.delete(ss.name);
      const us = !0 === Gs?.downloaded ? Gs : void 0;
      return void 0 !== Gs && void 0 === us && Gs.cancel.abort(), (0, ns.h)(((Gs, Es) => {
        const Ks = (us, ns) => {
            fs.set(ss.name, {
              path: ns,
              ms: performance.now() - ws
            }), Gs(us)
          },
          bs = () => {
            (0, ns.r)(Ew(ss, "load", {}, (() => {
              (0, cs.i)() && (ws = performance.now())
            })), (ss => {
              let {
                module: ws,
                path: Gs
              } = ss;
              Ks(ws, Gs)
            }), Es)
          };
        void 0 === us ? bs() : (0, ns.r)(us.compiled, (ss => {
          Ks(ss, "ahead")
        }), bs)
      }))
    }
    async function nw(ss, ws) {
      const {
        module: Gs
      } = await Ew(ss, "optional", {
        retries: ws
      });
      return Gs
    }
    async function Ew(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        us = arguments.length > 3 ? arguments[3] : void 0;
      const ns = () => (us?.(), Ws(ss, (0, Es.e)(ss.name, ws), Gs));
      return await ("optional" === ws ? (0, cs.e)(ns) : (0, cs.b)(ns))
    }
  },
  39515: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      e: () => os,
      i: () => Zs,
      j: () => cs
    });
    var us = Gs(3036);
    let ns = null;

    function cs() {
      if (null === ns) {
        const ss = (0, us.h)((ss => {
          ss()
        }));
        ns = {
          core: ss,
          optional: ss
        }
      }
    }

    function Es(ss) {
      return (0, us.h)((ws => {
        const Gs = () => {
          ws()
        };
        (0, us.r)(ss, Gs, Gs)
      }))
    }

    function Ks(ss, ws) {
      return (0, us.h)(((Gs, ns) => {
        const cs = () => {
          let ss;
          try {
            ss = ws()
          } catch (cs) {
            return void ns(cs)
          }(0, us.r)(ss, Gs, ns)
        };
        (0, us.r)(ss, cs, cs)
      }))
    }

    function bs(ss) {
      if (null === ns) return ss();
      const ws = Ks(ns.core, ss);
      return ns.core = Es(ws), ws
    }

    function os(ss) {
      if (null === ns) return ss();
      const ws = ns.optional,
        Gs = Ks((0, us.h)((ss => {
          const Gs = () => {
              ss()
            },
            cs = () => {
              (0, us.r)((0, us.h)((ss => {
                const ws = () => {
                  const Gs = ns?.core;
                  if (void 0 === Gs) return void ss();
                  const cs = () => {
                    ns?.core === Gs ? ss() : ws()
                  };
                  (0, us.r)(Gs, cs, cs)
                };
                ws()
              })), Gs, Gs)
            };
          (0, us.r)(ws, cs, cs)
        })), ss);
      return ns.optional = Es(Gs), Gs
    }

    function Zs() {
      return null !== ns
    }
  },
  8883: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(3021),
      ns = Gs(6909),
      cs = Gs(6900);

    function Es(ss, ws) {
      const Gs = Object.prototype.hasOwnProperty.call(ns.b, ss) ? ns.b[ss]() : void 0;
      if (void 0 !== Gs) return {
        sha256: Gs,
        onMismatch: () => {
          (0, cs.I)(ss, ws)
        },
        onReloaded: () => {
          (0, cs.I)(ss, "reload")
        }
      };
      throw new us.f(`${ss} has no release digest, so this build refuses it`)
    }
  },
  39556: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      e: () => Us,
      g: () => os,
      k: () => bs
    });
    var us = Gs(3029),
      ns = Gs(3021),
      cs = Gs(39563);
    const Es = new Map;
    let Ks = null;

    function bs(ss) {
      const ws = ss.url();
      Es.set(ws.href, {
        url: ws,
        replace: !0 === Es.get(ws.href)?.replace
      })
    }

    function os(ss) {
      const ws = ss.url();
      (0, cs.h)(ws), Es.set(ws.href, {
        url: ws,
        replace: !0
      })
    }

    function Zs() {
      let ss = 0;
      for (const {
          url: ws,
          replace: Gs
        }
        of Es.values())(0, cs.f)(ws, Gs) && ss++;
      return {
        due: Es.size - ss,
        filledBefore: ss
      }
    }

    function Us() {
      return Ks ??= async function() {
        const ss = {
          downloaded: 0,
          failed: 0
        };
        for (const [Gs, {
            url: Ks,
            replace: bs
          }] of [...Es])
          if ((0, cs.f)(Ks, bs)) Es.delete(Gs);
          else {
            try {
              await (0, ns.D)(Ks, {
                priority: "low",
                cache: bs ? "reload" : "default",
                keep: !1
              })
            } catch (ws) {
              console.warn(`Bloxd wasm: ${Gs} didn't download for the HTTP cache: its next load takes its copy again: ${(0,us.f)(ws)}`), ss.failed++;
              continue
            }
            Es.delete(Gs), (0, cs.n)(Ks, bs), ss.downloaded++
          } return ss
      }().finally((() => {
        Ks = null
      })), Ks
    }
  },
  39563: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Us,
      f: () => ks,
      h: () => xs,
      j: () => Ps,
      n: () => Qs
    });
    const us = "bloxd-wasmDownloaded",
      ns = "bloxd-wasmFilled",
      cs = 12;

    function Es(ss) {
      return ss.pathname.slice(ss.pathname.lastIndexOf("/") + 1)
    }

    function Ks(ss) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ws = JSON.parse(localStorage.getItem(ss) ?? "[]");
        return Array.isArray(ws) ? ws.filter((ss => "string" === typeof ss)) : []
      } catch (ws) {
        return console.warn(`Bloxd wasm: the record ${ss} could not be read: taking it as empty`, ws), null
      }
    }

    function bs(ss, ws, Gs) {
      try {
        localStorage.setItem(ss, JSON.stringify(ws.slice(-cs)))
      } catch (us) {
        console.warn(`Bloxd wasm: ${Gs}`, us)
      }
    }

    function os(ss, ws) {
      return ss.filter((ss => ss !== ws))
    }

    function Zs(ss, ws, Gs) {
      const us = Ks(ss);
      null !== us && bs(ss, [...os(us, ws), ws], Gs)
    }

    function Us(ss) {
      return function(ss, ws) {
        return Ks(ss)?.includes(Es(ws)) ?? !1
      }(us, ss)
    }

    function Ps(ss) {
      Zs(us, Es(ss), `${Es(ss)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function xs(ss) {
      const ws = Ks(us),
        Gs = Es(ss);
      !0 === ws?.includes(Gs) && bs(us, os(ws, Gs), `${Gs} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function qs(ss, ws) {
      return ws ? `${Es(ss)}#replace` : Es(ss)
    }

    function ks(ss, ws) {
      return Ks(ns)?.includes(qs(ss, ws)) ?? !1
    }

    function Qs(ss, ws) {
      Zs(ns, qs(ss, ws), `${Es(ss)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Ps(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);