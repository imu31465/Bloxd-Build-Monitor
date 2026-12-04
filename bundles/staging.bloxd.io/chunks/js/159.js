export const id = 159;
export const ids = [159];
export const modules = {
  38691: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ms,
      e: () => PM,
      g: () => Vs,
      h: () => MM,
      i: () => ws,
      j: () => rs
    });
    var Ps = qs(2794),
      as = qs(2808),
      Ys = qs(8334),
      bs = qs(6364),
      gs = qs(2799),
      vs = qs(2797),
      Fs = qs(38696),
      zs = qs(38702);
    const Xs = Reflect.apply,
      ds = "undefined" === typeof Worker ? void 0 : Worker,
      os = ds?.prototype.postMessage,
      Bs = ds?.prototype.terminate,
      Os = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      is = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      Ds = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ts = function() {
        try {
          return (0, bs.i)(ds, "Worker", !0) && (0, bs.i)(os, "postMessage") && (0, bs.i)(Bs, "terminate") && (0, bs.i)(Ds, "buffer") && void 0 !== Os && void 0 !== is
        } catch {
          return !1
        }
      }();
    let Gs = !1;

    function Zs() {
      return ts && !Gs
    }
    class Us {
      worker = null;
      failed = !1;
      constructor() {
        if (Zs()) try {
          this.worker = Ws(), Xs(Os, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ss = this.worker;
        if (this.worker = null, null !== ss && this.failed) throw Xs(Bs, ss, []), new Error("it did not run");
        return ss
      }
      stop() {
        const ss = this.worker;
        this.worker = null, null !== ss && Xs(Bs, ss, [])
      }
    }
    class Qs {
      decoded;
      worker;
      reject;
      constructor(ss, Ms, qs, Ps, Ys) {
        try {
          this.worker = Ys?.take() ?? Ws()
        } catch (Fs) {
          throw Gs = !0, new Error(`The zstd decoder's worker did not start: ${(0,gs.h)(Fs)}`)
        }
        const bs = this.worker;
        this.decoded = (0, as.l)(((Ms, as) => {
          this.reject = as;
          const Ys = (ss, Ms) => {
            Xs(Os, bs, [ss, Ms])
          };
          Ys("message", (ss => {
            Ps();
            try {
              const Ps = Xs(is, ss, []);
              if (!0 === Ps) Ms();
              else {
                if ("string" === typeof Ps) throw Ps.startsWith(gs.d) && (Gs = !0), new Error(Ps);
                qs(Ps, Xs(vs.t, Ps, []))
              }
            } catch (Fs) {
              as(Fs)
            }
          })), Ys("error", (() => {
            Gs = !0, as(new Error("The zstd decoder's worker did not run"))
          })), Ys("messageerror", (() => {
            as(new Error(`${ss}'s decoder sent a piece that could not be read`))
          }))
        })), (0, vs.P)(this.decoded), Xs(os, bs, [
          [ss, Ms]
        ])
      }
      push(ss) {
        Xs(os, this.worker, [ss, [Xs(Ds, ss, [])]])
      }
      end() {
        Xs(os, this.worker, [null])
      }
      markWorkerFailed() {
        Gs = !0
      }
      fail(ss) {
        this.reject(ss), this.terminate()
      }
      terminate() {
        Xs(Bs, this.worker, [])
      }
    }

    function Ws() {
      if (globalThis.Worker !== ds) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(qs.p + qs.u(87), qs.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Es = Reflect.apply,
      cs = ArrayBuffer,
      Ss = "undefined" === typeof Response ? void 0 : Response,
      ps = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Hs = function() {
        let ss;
        void 0 !== ps && new ps({
          __proto__: null,
          start(Ms) {
            const {
              enqueue: qs,
              close: Ps,
              error: as
            } = Object.getPrototypeOf(Ms);
            ss = {
              enqueue: qs,
              close: Ps,
              error: as
            }
          }
        }, {
          __proto__: null
        });
        return ss
      }(),
      Ks = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Hs && (0, bs.i)(Ss, "Response", !0) && (0, bs.i)(ps, "ReadableStream", !0) && (0, bs.i)(Hs.enqueue, "enqueue") && (0, bs.i)(Hs.close, "close") && (0, bs.i)(Hs.error, "error") && (0, bs.i)(vs.S, "body") && (0, bs.i)(vs.J, "getReader") && (0, bs.i)(vs.Q, "read")
        } catch {
          return !1
        }
      }();
    async function ns(ss, Ms, qs, Ps, Ys, bs, Fs) {
      const zs = new cs(Ms),
        {
          controller: Xs,
          compiled: ds
        } = function(ss) {
          try {
            let ss;
            const Ms = new ps({
                __proto__: null,
                start(Ms) {
                  ss = Ms
                }
              }, {
                __proto__: null
              }),
              qs = new Ss(Ms, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ss,
              compiled: (0, vs.P)((0, vs.A)((0, vs.Z)(qs)))
            }
          } catch (Ms) {
            throw new Error(`${ss} could not be streamed into a compile: ${(0,gs.h)(Ms)}`)
          }
        }(ss),
        {
          enqueue: os,
          close: Bs,
          error: Os
        } = Hs,
        is = ss => {
          try {
            Es(Os, Xs, [ss])
          } catch {}
        };
      let Ds = 0;
      const ts = (qs, Ps) => {
        if (Ds + Ps > Ms) throw new Error(`${ss} decoded past its module's ${Ms} bytes`);
        Es(vs.U, new vs.l(zs), [new vs.l(qs), Ds]);
        try {
          Es(os, Xs, [new vs.l(zs, Ds, Ps)])
        } catch {}
        Ds += Ps
      };
      let Gs, Zs;
      try {
        Gs = new Qs(ss, Ms, ts, Ps, Fs)
      } catch (ns) {
        throw is(ns), ns
      }
      const Us = ss => {
        Gs.fail(ss), void 0 !== Zs && Is(Zs)
      };
      let Ws = !1;
      qs.addEventListener("abort", (() => {
        Ws && Gs.markWorkerFailed(), Us(new Error(`${ss} stalled`))
      }), {
        once: !0
      }), (0, as.x)(ds, (() => {}), Us);
      try {
        let bs;
        try {
          bs = await fetch(ss, {
            signal: qs
          })
        } catch (ns) {
          throw new Error(`Fetching ${ss} failed: ${(0,gs.h)(ns)}`)
        }
        const {
          ok: Fs,
          status: zs,
          body: Xs
        } = function(ss, Ms) {
          try {
            const {
              ok: ss,
              status: qs
            } = Ms;
            return {
              ok: ss,
              status: qs,
              body: Es(vs.S, Ms, [])
            }
          } catch {
            throw new Error(`${ss} came in a response a page script made`)
          }
        }(ss, bs);
        if (!Fs) throw new Error(`Fetching ${ss} failed: HTTP ${zs}`);
        Ps();
        const ds = Es(vs.J, Xs, []);
        Zs = ds;
        const os = () => {
          Is(ds)
        };
        for ((0, as.x)(Gs.decoded, os, os);;) {
          let Ms;
          try {
            Ms = await Es(vs.Q, ds, [])
          } catch (ns) {
            throw new Error(`Downloading ${ss} failed: ${(0,gs.h)(ns)}`)
          }
          if (Ms.done) break;
          Ps(), Gs.push(Ms.value)
        }
        if (Ws = !0, Gs.end(), await Gs.decoded, Ys(), Ds !== Ms) throw new Error(`${ss} ended before its module did`)
      } catch (ns) {
        throw is(ns), Us(ns), ns
      }
      Gs.terminate();
      try {
        Es(Bs, Xs, [])
      } catch {}
      const Ks = await ds;
      return void 0 !== bs && await (0, vs.w)(ss, new vs.l(zs), {
        sha256: bs.sha256,
        onMismatch: () => {}
      }), Ks
    }

    function Is(ss) {
      try {
        (0, vs.P)(ss.cancel())
      } catch {}
    }
    const ks = ".zst.bin",
      xs = 1e3;
    let Ls = null;

    function Ts(ss) {
      return Ls ??= function() {
        const ss = new Map,
          Ms = "bloxd_wasm_webgpu:5634151,bloxd_wasm_webgl:5870844,bloxd_wasm_webgl1:5090481,bloxd_wasm_workers:218803,bloxd_wasm_models:479395,bloxd_wasm_client:3814004";
        for (const qs of Ms?.split(",") ?? []) {
          const [Ms = "", Ps] = qs.split(":"), as = Number(Ps);
          Number.isInteger(as) && as > 0 && ss.set(Ms, as)
        }
        return ss
      }(), Ls.get(ss)
    }
    async function ls(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ps = Ts(ss.name);
      if (void 0 === Ps) return As(await fs(ss, Ms, qs), "cold-wasm");
      const Ys = Ks ? new Us : null;
      let bs;
      try {
        if ((0, zs.e)(ss.url()) && await async function(ss) {
            const Ms = new AbortController;
            let qs;
            const Ps = (0, as.l)((ss => {
              qs = setTimeout((() => {
                Ms.abort(), ss(null)
              }), xs)
            }));
            try {
              const qs = fetch(ss.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Ms.signal
                }),
                Ys = await (0, as.u)([qs, Ps]);
              return !!Ys?.ok && ((0, vs.P)(Ys.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(qs)
            }
          }(ss.url())) return Ys?.stop(), await async function(ss, Ms, qs, Ps) {
          let as = !1;
          const Ys = qs && {
            sha256: qs.sha256,
            onMismatch: () => {
              as = !0
            }
          };
          try {
            return As(await fs(ss, Ys, Ps), "warm")
          } catch (bs) {
            const Ps = await Rs(ss, Ms, qs, null);
            if (null === Ps) throw as && qs.onMismatch(), bs;
            return console.warn(`${ss.url().href} from the HTTP cache failed: ${(0,gs.h)(bs)}: loaded its copy instead`), (0, Fs.h)(ss), As(Ps, as ? "warm-refused" : "warm-broken")
          }
        }(ss, Ps, Ms, qs);
        bs = await Rs(ss, Ps, Ms, Ys)
      } finally {
        Ys?.stop()
      }
      return null !== bs ? ((0, Fs.l)(ss), As(bs, "cold-worker")) : As(await fs(ss, Ms, qs), "cold-wasm")
    }

    function As(ss, Ms) {
      return {
        __proto__: null,
        module: ss,
        path: Ms
      }
    }

    function fs(ss, Ms, qs) {
      return void 0 === Ts(ss.name) ? (0, vs.E)(ss.url(), Ms, qs) : (0, vs.E)(ss.url(), Ms, {
        ...qs,
        hideThen: !0,
        onDownloaded: () => {
          (0, zs.k)(ss.url()), qs.onDownloaded?.()
        }
      })
    }
    async function Rs(ss, Ms, qs, Ps) {
      if (!Ks || !Zs()) return null;
      const as = ss.url(),
        Ys = `${as.href}${ks}`;
      try {
        return await (0, vs.W)(Ys, ((ss, as, bs) => ns(Ys, Ms, ss, as, bs, qs, Ps)))
      } catch (bs) {
        return console.warn(`${(0,gs.h)(bs)}: loading ${as.href} instead`), null
      }
    }
    let ys = null,
      Cs = !1;
    const es = new Map,
      hs = new Map;
    let Ns = null;

    function us(ss) {
      const Ms = Ms => ss.filter((ss => es.get(ss)?.state === Ms)).length,
        qs = Ms("compiled");
      return qs > 0 && qs === ss.length ? "compiled" : qs + Ms("compiling") > 0 ? "compiling" : "none"
    }

    function Vs() {
      return Ns ?? us([...es.keys()])
    }

    function ws(ss, Ms, qs) {
      return null === ys ? ys = sM(ss, Ms, qs?.memoryMaximumBytes) : ss !== ys.build ? console.warn(`Bloxd wasm: ${ss.name} was asked for after ${ys.build.name} started loading, which this thread keeps`) : Ms.name !== ys.workers.name && console.warn(`Bloxd wasm: ${Ms.name} was asked for workers after ${ys.workers.name}, which this thread keeps`), qs?.reloadFailedDownload && !Cs && (0, Ps.fb)() && (Cs = !0, ys = sM(ys.build, ys.workers, ys.memoryMaximumBytes)), ys.loaded
    }

    function rs(ss) {
      return null === ys ? (0, as.l)((ss => {
        ss(!1)
      })) : ((0, Ps.bb)() && (ys = sM(ys.build, ys.workers, ss ?? ys.memoryMaximumBytes)), ys.loaded)
    }

    function ms(ss, Ms) {
      if (null !== ys) return (0, as.h)([]);
      const qs = ss.filter((ss => !es.has(ss.name))).map((ss => {
        const qs = new AbortController,
          Ps = {
            compiled: fs(ss, (0, Ys.c)(ss.name), {
              priority: Ms,
              PM: qs.signal,
              onDownloaded: () => {
                Ps.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  Ps.downloaded = !1, null !== ys && qs.abort()
                }
              }
            }),
            cancel: qs,
            downloaded: !1,
            state: "compiling"
          };
        return es.set(ss.name, Ps), (0, as.l)((Ms => {
          (0, as.x)(Ps.compiled, (() => {
            Ps.downloaded = !0, Ps.state = "compiled", Ms()
          }), (as => {
            Ps.state = "failed", qs.signal.aborted || console.warn(`Bloxd wasm: ${ss.name}'s compile ahead of the load failed: the load compiles it afresh`, as), Ms()
          }))
        }))
      }));
      return (0, as.h)(qs)
    }

    function sM(ss, Ms, qs) {
      Ns ??= us(Ms.name === ss.name ? [ss.name] : [ss.name, Ms.name]);
      const Ys = (0, Ps.I)((async () => {
        (0, bs.z)(), hs.clear();
        const qs = qM(ss),
          Ps = Ms.name === ss.name ? qs : qM(Ms);
        for (const {
            cancel: ss
          }
          of es.values()) ss.abort();
        es.clear(), await (0, as.h)([qs, Ps]);
        const Ys = await qs,
          gs = await Ps;
        return (0, bs.z)(), {
          module: Ys,
          workerModule: gs
        }
      }), ss, qs);
      return {
        build: ss,
        workers: Ms,
        memoryMaximumBytes: qs,
        loaded: Ys
      }
    }

    function MM(ss) {
      return hs.get(ss)
    }

    function qM(ss) {
      const Ms = performance.now(),
        qs = es.get(ss.name);
      es.delete(ss.name);
      const Ps = !0 === qs?.downloaded ? qs : void 0;
      return void 0 !== qs && void 0 === Ps && qs.cancel.abort(), (0, as.l)(((qs, Ys) => {
        const bs = (Ps, as) => {
            hs.set(ss.name, {
              path: as,
              ms: performance.now() - Ms
            }), qs(Ps)
          },
          gs = () => {
            (0, as.x)(aM(ss), (ss => {
              let {
                module: Ms,
                path: qs
              } = ss;
              bs(Ms, qs)
            }), Ys)
          };
        void 0 === Ps ? gs() : (0, as.x)(Ps.compiled, (ss => {
          bs(ss, "ahead")
        }), gs)
      }))
    }
    async function PM(ss, Ms) {
      const {
        module: qs
      } = await aM(ss, {
        retries: Ms
      });
      return qs
    }
    async function aM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await ls(ss, (0, Ys.c)(ss.name), Ms)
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
  },
  38696: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      e: () => Xs,
      h: () => Fs,
      l: () => vs
    });
    var Ps = qs(2799),
      as = qs(2797),
      Ys = qs(38702);
    const bs = new Map;
    let gs = null;

    function vs(ss) {
      const Ms = ss.url();
      bs.set(Ms.href, {
        url: Ms,
        replace: !0 === bs.get(Ms.href)?.replace
      })
    }

    function Fs(ss) {
      const Ms = ss.url();
      (0, Ys.h)(Ms), bs.set(Ms.href, {
        url: Ms,
        replace: !0
      })
    }

    function zs() {
      let ss = 0;
      for (const {
          url: Ms,
          replace: qs
        }
        of bs.values())(0, Ys.g)(Ms, qs) && ss++;
      return {
        due: bs.size - ss,
        filledBefore: ss
      }
    }

    function Xs() {
      return gs ??= async function() {
        const ss = {
          downloaded: 0,
          failed: 0
        };
        for (const [qs, {
            url: gs,
            replace: vs
          }] of [...bs])
          if ((0, Ys.g)(gs, vs)) bs.delete(qs);
          else {
            try {
              await (0, as.G)(gs, {
                priority: "low",
                cache: vs ? "reload" : "default",
                keep: !1
              })
            } catch (Ms) {
              console.warn(`Bloxd wasm: ${qs} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Ps.h)(Ms)}`), ss.failed++;
              continue
            }
            bs.delete(qs), (0, Ys.l)(gs, vs), ss.downloaded++
          } return ss
      }().finally((() => {
        gs = null
      })), gs
    }
  },
  38702: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      g: () => Os,
      h: () => os,
      k: () => ds,
      l: () => is
    });
    const Ps = "bloxd-wasmDownloaded",
      as = "bloxd-wasmFilled",
      Ys = 12;

    function bs(ss) {
      return ss.pathname.slice(ss.pathname.lastIndexOf("/") + 1)
    }

    function gs(ss) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Ms = JSON.parse(localStorage.getItem(ss) ?? "[]");
        return Array.isArray(Ms) ? Ms.filter((ss => "string" === typeof ss)) : []
      } catch (Ms) {
        return console.warn(`Bloxd wasm: the record ${ss} could not be read: taking it as empty`, Ms), null
      }
    }

    function vs(ss, Ms, qs) {
      try {
        localStorage.setItem(ss, JSON.stringify(Ms.slice(-Ys)))
      } catch (Ps) {
        console.warn(`Bloxd wasm: ${qs}`, Ps)
      }
    }

    function Fs(ss, Ms) {
      return ss.filter((ss => ss !== Ms))
    }

    function zs(ss, Ms, qs) {
      const Ps = gs(ss);
      null !== Ps && vs(ss, [...Fs(Ps, Ms), Ms], qs)
    }

    function Xs(ss) {
      return function(ss, Ms) {
        return gs(ss)?.includes(bs(Ms)) ?? !1
      }(Ps, ss)
    }

    function ds(ss) {
      zs(Ps, bs(ss), `${bs(ss)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function os(ss) {
      const Ms = gs(Ps),
        qs = bs(ss);
      !0 === Ms?.includes(qs) && vs(Ps, Fs(Ms, qs), `${qs} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Bs(ss, Ms) {
      return Ms ? `${bs(ss)}#replace` : bs(ss)
    }

    function Os(ss, Ms) {
      return gs(as)?.includes(Bs(ss, Ms)) ?? !1
    }

    function is(ss, Ms) {
      zs(as, Bs(ss, Ms), `${bs(ss)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), ds(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);