export const id = 159;
export const ids = [159];
export const modules = {
  38903: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ds,
      i: () => xj,
      l: () => Ms,
      p: () => jj,
      t: () => ts,
      x: () => hs
    });
    var fs = xs(2822),
      Bs = xs(2839),
      Gs = xs(8398),
      Ys = xs(6460),
      Xs = xs(2833),
      rs = xs(2827),
      Es = xs(38911),
      qs = xs(38918);
    const Ns = Reflect.apply,
      Ks = "undefined" === typeof Worker ? void 0 : Worker,
      ws = Ks?.prototype.postMessage,
      Ls = Ks?.prototype.terminate,
      Vs = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      Fs = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      is = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      Os = function() {
        try {
          return (0, Ys.i)(Ks, "Worker", !0) && (0, Ys.i)(ws, "postMessage") && (0, Ys.i)(Ls, "terminate") && (0, Ys.i)(is, "buffer") && void 0 !== Vs && void 0 !== Fs
        } catch {
          return !1
        }
      }();
    let ps = !1;

    function us() {
      return Os && !ps
    }
    class gs {
      worker = null;
      failed = !1;
      constructor() {
        if (us()) try {
          this.worker = Rs(), Ns(Vs, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const ss = this.worker;
        if (this.worker = null, null !== ss && this.failed) throw Ns(Ls, ss, []), new Error("it did not run");
        return ss
      }
      stop() {
        const ss = this.worker;
        this.worker = null, null !== ss && Ns(Ls, ss, [])
      }
    }
    class es {
      decoded;
      worker;
      reject;
      constructor(ss, ds, xs, fs, Gs) {
        try {
          this.worker = Gs?.take() ?? Rs()
        } catch (Es) {
          throw ps = !0, new Error(`The zstd decoder's worker did not start: ${(0,Xs.f)(Es)}`)
        }
        const Ys = this.worker;
        this.decoded = (0, Bs.j)(((ds, Bs) => {
          this.reject = Bs;
          const Gs = (ss, ds) => {
            Ns(Vs, Ys, [ss, ds])
          };
          Gs("message", (ss => {
            fs();
            try {
              const fs = Ns(Fs, ss, []);
              if (!0 === fs) ds();
              else {
                if ("string" === typeof fs) throw fs.startsWith(Xs.b) && (ps = !0), new Error(fs);
                xs(fs, Ns(rs.y, fs, []))
              }
            } catch (Es) {
              Bs(Es)
            }
          })), Gs("error", (() => {
            ps = !0, Bs(new Error("The zstd decoder's worker did not run"))
          })), Gs("messageerror", (() => {
            Bs(new Error(`${ss}'s decoder sent a piece that could not be read`))
          }))
        })), (0, rs.W)(this.decoded), Ns(ws, Ys, [
          [ss, ds]
        ])
      }
      push(ss) {
        Ns(ws, this.worker, [ss, [Ns(is, ss, [])]])
      }
      end() {
        Ns(ws, this.worker, [null])
      }
      markWorkerFailed() {
        ps = !0
      }
      fail(ss) {
        this.reject(ss), this.terminate()
      }
      terminate() {
        Ns(Ls, this.worker, [])
      }
    }

    function Rs() {
      if (globalThis.Worker !== Ks) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(xs.p + xs.u(87), xs.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Ss = Reflect.apply,
      bs = ArrayBuffer,
      Ws = "undefined" === typeof Response ? void 0 : Response,
      cs = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Hs = function() {
        let ss;
        void 0 !== cs && new cs({
          __proto__: null,
          start(ds) {
            const {
              enqueue: xs,
              close: fs,
              error: Bs
            } = Object.getPrototypeOf(ds);
            ss = {
              enqueue: xs,
              close: fs,
              error: Bs
            }
          }
        }, {
          __proto__: null
        });
        return ss
      }(),
      vs = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Hs && (0, Ys.i)(Ws, "Response", !0) && (0, Ys.i)(cs, "ReadableStream", !0) && (0, Ys.i)(Hs.enqueue, "enqueue") && (0, Ys.i)(Hs.close, "close") && (0, Ys.i)(Hs.error, "error") && (0, Ys.i)(rs.Z, "body") && (0, Ys.i)(rs.P, "getReader") && (0, Ys.i)(rs.Y, "read")
        } catch {
          return !1
        }
      }();
    async function Us(ss, ds, xs, fs, Gs, Ys, Es) {
      const qs = new bs(ds),
        {
          controller: Ns,
          compiled: Ks
        } = function(ss) {
          try {
            let ss;
            const ds = new cs({
                __proto__: null,
                start(ds) {
                  ss = ds
                }
              }, {
                __proto__: null
              }),
              xs = new Ws(ds, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: ss,
              compiled: (0, rs.W)((0, rs.B)((0, rs.gb)(xs)))
            }
          } catch (ds) {
            throw new Error(`${ss} could not be streamed into a compile: ${(0,Xs.f)(ds)}`)
          }
        }(ss),
        {
          enqueue: ws,
          close: Ls,
          error: Vs
        } = Hs,
        Fs = ss => {
          try {
            Ss(Vs, Ns, [ss])
          } catch {}
        };
      let is = 0;
      const Os = (xs, fs) => {
        if (is + fs > ds) throw new Error(`${ss} decoded past its module's ${ds} bytes`);
        Ss(rs.ab, new rs.m(qs), [new rs.m(xs), is]);
        try {
          Ss(ws, Ns, [new rs.m(qs, is, fs)])
        } catch {}
        is += fs
      };
      let ps, us;
      try {
        ps = new es(ss, ds, Os, fs, Es)
      } catch (Us) {
        throw Fs(Us), Us
      }
      const gs = ss => {
        ps.fail(ss), void 0 !== us && Ts(us)
      };
      let Rs = !1;
      xs.addEventListener("abort", (() => {
        Rs && ps.markWorkerFailed(), gs(new Error(`${ss} stalled`))
      }), {
        once: !0
      }), (0, Bs.u)(Ks, (() => {}), gs);
      try {
        let Ys;
        try {
          Ys = await fetch(ss, {
            signal: xs
          })
        } catch (Us) {
          throw new Error(`Fetching ${ss} failed: ${(0,Xs.f)(Us)}`)
        }
        const {
          ok: Es,
          status: qs,
          body: Ns
        } = function(ss, ds) {
          try {
            const {
              ok: ss,
              status: xs
            } = ds;
            return {
              ok: ss,
              status: xs,
              body: Ss(rs.Z, ds, [])
            }
          } catch {
            throw new Error(`${ss} came in a response a page script made`)
          }
        }(ss, Ys);
        if (!Es) throw new Error(`Fetching ${ss} failed: HTTP ${qs}`);
        fs();
        const Ks = Ss(rs.P, Ns, []);
        us = Ks;
        const ws = () => {
          Ts(Ks)
        };
        for ((0, Bs.u)(ps.decoded, ws, ws);;) {
          let ds;
          try {
            ds = await Ss(rs.Y, Ks, [])
          } catch (Us) {
            throw new Error(`Downloading ${ss} failed: ${(0,Xs.f)(Us)}`)
          }
          if (ds.done) break;
          fs(), ps.push(ds.value)
        }
        if (Rs = !0, ps.end(), await ps.decoded, Gs(), is !== ds) throw new Error(`${ss} ended before its module did`)
      } catch (Us) {
        throw Fs(Us), gs(Us), Us
      }
      ps.terminate();
      try {
        Ss(Ls, Ns, [])
      } catch {}
      const vs = await Ks;
      return void 0 !== Ys && await (0, rs.A)(ss, new rs.m(qs), {
        sha256: Ys.sha256,
        onMismatch: () => {}
      }), vs
    }

    function Ts(ss) {
      try {
        (0, rs.W)(ss.cancel())
      } catch {}
    }
    const ys = ".zst.bin",
      Zs = 1e3;
    let Cs = null;

    function As(ss) {
      return Cs ??= function() {
        const ss = new Map,
          ds = "bloxd_wasm_webgpu:5628954,bloxd_wasm_webgl:5865658,bloxd_wasm_webgl1:5085286,bloxd_wasm_workers:218803,bloxd_wasm_models:479353,bloxd_wasm_client:3808889";
        for (const xs of ds?.split(",") ?? []) {
          const [ds = "", fs] = xs.split(":"), Bs = Number(fs);
          Number.isInteger(Bs) && Bs > 0 && ss.set(ds, Bs)
        }
        return ss
      }(), Cs.get(ss)
    }
    async function zs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fs = As(ss.name);
      if (void 0 === fs) return as(await ls(ss, ds, xs), "cold-wasm");
      const Gs = vs ? new gs : null;
      let Ys;
      try {
        if ((0, qs.e)(ss.url()) && await async function(ss) {
            const ds = new AbortController;
            let xs;
            const fs = (0, Bs.j)((ss => {
              xs = setTimeout((() => {
                ds.abort(), ss(null)
              }), Zs)
            }));
            try {
              const xs = fetch(ss.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: ds.signal
                }),
                Gs = await (0, Bs.s)([xs, fs]);
              return !!Gs?.ok && ((0, rs.W)(Gs.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(xs)
            }
          }(ss.url())) return Gs?.stop(), await async function(ss, ds, xs, fs) {
          let Bs = !1;
          const Gs = xs && {
            sha256: xs.sha256,
            onMismatch: () => {
              Bs = !0
            }
          };
          try {
            return as(await ls(ss, Gs, fs), "warm")
          } catch (Ys) {
            const fs = await os(ss, ds, xs, null);
            if (null === fs) throw Bs && xs.onMismatch(), Ys;
            return console.warn(`${ss.url().href} from the HTTP cache failed: ${(0,Xs.f)(Ys)}: loaded its copy instead`), (0, Es.i)(ss), as(fs, Bs ? "warm-refused" : "warm-broken")
          }
        }(ss, fs, ds, xs);
        Ys = await os(ss, fs, ds, Gs)
      } finally {
        Gs?.stop()
      }
      return null !== Ys ? ((0, Es.k)(ss), as(Ys, "cold-worker")) : as(await ls(ss, ds, xs), "cold-wasm")
    }

    function as(ss, ds) {
      return {
        __proto__: null,
        module: ss,
        path: ds
      }
    }

    function ls(ss, ds, xs) {
      return void 0 === As(ss.name) ? (0, rs.J)(ss.url(), ds, xs) : (0, rs.J)(ss.url(), ds, {
        ...xs,
        hideThen: !0,
        onDownloaded: () => {
          (0, qs.l)(ss.url()), xs.onDownloaded?.()
        }
      })
    }
    async function os(ss, ds, xs, fs) {
      if (!vs || !us()) return null;
      const Bs = ss.url(),
        Gs = `${Bs.href}${ys}`;
      try {
        return await (0, rs.db)(Gs, ((ss, Bs, Ys) => Us(Gs, ds, ss, Bs, Ys, xs, fs)))
      } catch (Ys) {
        return console.warn(`${(0,Xs.f)(Ys)}: loading ${Bs.href} instead`), null
      }
    }
    let ms = null,
      Is = !1;
    const Qs = new Map,
      ks = new Map;
    let Ps = null;

    function ns(ss) {
      const ds = ds => ss.filter((ss => Qs.get(ss)?.state === ds)).length,
        xs = ds("compiled");
      return xs > 0 && xs === ss.length ? "compiled" : xs + ds("compiling") > 0 ? "compiling" : "none"
    }

    function Ms() {
      return Ps ?? ns([...Qs.keys()])
    }

    function ts(ss, ds, xs) {
      return null === ms ? ms = sj(ss, ds, xs?.memoryMaximumBytes) : ss !== ms.build ? console.warn(`Bloxd wasm: ${ss.name} was asked for after ${ms.build.name} started loading, which this thread keeps`) : ds.name !== ms.workers.name && console.warn(`Bloxd wasm: ${ds.name} was asked for workers after ${ms.workers.name}, which this thread keeps`), xs?.reloadFailedDownload && !Is && (0, fs.hb)() && (Is = !0, ms = sj(ms.build, ms.workers, ms.memoryMaximumBytes)), ms.loaded
    }

    function hs(ss) {
      return null === ms ? (0, Bs.j)((ss => {
        ss(!1)
      })) : ((0, fs.eb)() && (ms = sj(ms.build, ms.workers, ss ?? ms.memoryMaximumBytes)), ms.loaded)
    }

    function Ds(ss, ds) {
      if (null !== ms) return (0, Bs.g)([]);
      const xs = ss.filter((ss => !Qs.has(ss.name))).map((ss => {
        const xs = new AbortController,
          fs = {
            compiled: ls(ss, (0, Gs.e)(ss.name), {
              priority: ds,
              Wj: xs.signal,
              onDownloaded: () => {
                fs.downloaded = !0
              },
              retries: {
                onRetry: () => {
                  fs.downloaded = !1, null !== ms && xs.abort()
                }
              }
            }),
            cancel: xs,
            downloaded: !1,
            state: "compiling"
          };
        return Qs.set(ss.name, fs), (0, Bs.j)((ds => {
          (0, Bs.u)(fs.compiled, (() => {
            fs.downloaded = !0, fs.state = "compiled", ds()
          }), (Bs => {
            fs.state = "failed", xs.signal.aborted || console.warn(`Bloxd wasm: ${ss.name}'s compile ahead of the load failed: the load compiles it afresh`, Bs), ds()
          }))
        }))
      }));
      return (0, Bs.g)(xs)
    }

    function sj(ss, ds, xs) {
      Ps ??= ns(ds.name === ss.name ? [ss.name] : [ss.name, ds.name]);
      const Gs = (0, fs.I)((async () => {
        (0, Ys.z)(), ks.clear();
        const xs = dj(ss),
          fs = ds.name === ss.name ? xs : dj(ds);
        for (const {
            cancel: ss
          }
          of Qs.values()) ss.abort();
        Qs.clear(), await (0, Bs.g)([xs, fs]);
        const Gs = await xs,
          Xs = await fs;
        return (0, Ys.z)(), {
          module: Gs,
          workerModule: Xs
        }
      }), ss, xs);
      return {
        build: ss,
        workers: ds,
        memoryMaximumBytes: xs,
        loaded: Gs
      }
    }

    function jj(ss) {
      return ks.get(ss)
    }

    function dj(ss) {
      const ds = performance.now(),
        xs = Qs.get(ss.name);
      Qs.delete(ss.name);
      const fs = !0 === xs?.downloaded ? xs : void 0;
      return void 0 !== xs && void 0 === fs && xs.cancel.abort(), (0, Bs.j)(((xs, Gs) => {
        const Ys = (fs, Bs) => {
            ks.set(ss.name, {
              path: Bs,
              ms: performance.now() - ds
            }), xs(fs)
          },
          Xs = () => {
            (0, Bs.u)(fj(ss), (ss => {
              let {
                module: ds,
                path: xs
              } = ss;
              Ys(ds, xs)
            }), Gs)
          };
        void 0 === fs ? Xs() : (0, Bs.u)(fs.compiled, (ss => {
          Ys(ss, "ahead")
        }), Xs)
      }))
    }
    async function xj(ss, ds) {
      const {
        module: xs
      } = await fj(ss, {
        retries: ds
      });
      return xs
    }
    async function fj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return await zs(ss, (0, Gs.e)(ss.name), ds)
    }
  },
  8398: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys
    });
    var fs = xs(2827);
    const Bs = {
      bloxd_wasm: () => "ff72ae8fd1cdcbd2caa05730b198e19344a4ac5b403382854b9fcf4f68e261a5",
      bloxd_wasm_client: () => "ac52b13f2fb6055206a9d56eb54952af3041e2805329942c191a711269de27f5",
      bloxd_wasm_workers: () => "1e74df8dea6509313528a81d6a757506c70d0abd45d53797750eb559c31c2803",
      bloxd_wasm_models: () => "1cdcc314fea3b6104c4ef5264af3fc3a21a5b5c5f35cd147873ba1550ed8a3dd",
      bloxd_wasm_webgpu: () => "de9c75def627ed138988b58de7c312b638f1ea6ec4812188e0443c82281165f8",
      bloxd_wasm_webgl: () => "efce9d57f44617c128ac8becc309142e54d9cb2d460af74bc44371480634e96e",
      bloxd_wasm_webgl1: () => "ecc4a601de096b3a038a3f7359292189e4d2ee754515119c1b703456d571f8a5",
      bloxd_wasm_replay: () => "7fc32b1d4c73ae7da459e2229f1d6324be2a87787c1ee91e8c1783a65875d8d1",
      bloxd_wasm_recorder: () => "148bb19f93a5fd912406914ada6a1ef13262e112d5a8df06c9a3162cd58fb532",
      bloxd_wasm_anim: () => "a7b107aaf66717ab626eda1d76675aa23030ddaf6d0a9cde996214acb7f71dfc",
      bloxd_wasm_textures: () => "c4c22644338e6929e5a9205332c582ea6d4cdd87aa0044a1d274a403faf71155",
      bloxd_wasm_shader_pack: () => "70785df9ca362f41f9482f5074b91531bca91fb34bc7bbfed56ae27698a71e76"
    };
    var Gs = xs(6460);

    function Ys(ss) {
      const ds = Object.prototype.hasOwnProperty.call(Bs, ss) ? Bs[ss]() : void 0;
      if (void 0 !== ds) return {
        sha256: ds,
        onMismatch: Gs.w
      };
      throw new fs.h(`${ss} has no release digest, so this build refuses it`)
    }
  },
  38911: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs,
      f: () => Ns,
      i: () => Es,
      k: () => rs
    });
    var fs = xs(2833),
      Bs = xs(2827),
      Gs = xs(38918);
    const Ys = new Map;
    let Xs = null;

    function rs(ss) {
      const ds = ss.url();
      Ys.set(ds.href, {
        url: ds,
        replace: !0 === Ys.get(ds.href)?.replace
      })
    }

    function Es(ss) {
      const ds = ss.url();
      (0, Gs.h)(ds), Ys.set(ds.href, {
        url: ds,
        replace: !0
      })
    }

    function qs() {
      let ss = 0;
      for (const {
          url: ds,
          replace: xs
        }
        of Ys.values())(0, Gs.f)(ds, xs) && ss++;
      return {
        due: Ys.size - ss,
        filledBefore: ss
      }
    }

    function Ns() {
      return Xs ??= async function() {
        const ss = {
          downloaded: 0,
          failed: 0
        };
        for (const [xs, {
            url: Xs,
            replace: rs
          }] of [...Ys])
          if ((0, Gs.f)(Xs, rs)) Ys.delete(xs);
          else {
            try {
              await (0, Bs.M)(Xs, {
                priority: "low",
                cache: rs ? "reload" : "default",
                keep: !1
              })
            } catch (ds) {
              console.warn(`Bloxd wasm: ${xs} didn't download for the HTTP cache: its next load takes its copy again: ${(0,fs.f)(ds)}`), ss.failed++;
              continue
            }
            Ys.delete(xs), (0, Gs.o)(Xs, rs), ss.downloaded++
          } return ss
      }().finally((() => {
        Xs = null
      })), Xs
    }
  },
  38918: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      f: () => Vs,
      h: () => ws,
      l: () => Ks,
      o: () => Fs
    });
    const fs = "bloxd-wasmDownloaded",
      Bs = "bloxd-wasmFilled",
      Gs = 12;

    function Ys(ss) {
      return ss.pathname.slice(ss.pathname.lastIndexOf("/") + 1)
    }

    function Xs(ss) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const ds = JSON.parse(localStorage.getItem(ss) ?? "[]");
        return Array.isArray(ds) ? ds.filter((ss => "string" === typeof ss)) : []
      } catch (ds) {
        return console.warn(`Bloxd wasm: the record ${ss} could not be read: taking it as empty`, ds), null
      }
    }

    function rs(ss, ds, xs) {
      try {
        localStorage.setItem(ss, JSON.stringify(ds.slice(-Gs)))
      } catch (fs) {
        console.warn(`Bloxd wasm: ${xs}`, fs)
      }
    }

    function Es(ss, ds) {
      return ss.filter((ss => ss !== ds))
    }

    function qs(ss, ds, xs) {
      const fs = Xs(ss);
      null !== fs && rs(ss, [...Es(fs, ds), ds], xs)
    }

    function Ns(ss) {
      return function(ss, ds) {
        return Xs(ss)?.includes(Ys(ds)) ?? !1
      }(fs, ss)
    }

    function Ks(ss) {
      qs(fs, Ys(ss), `${Ys(ss)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function ws(ss) {
      const ds = Xs(fs),
        xs = Ys(ss);
      !0 === ds?.includes(xs) && rs(fs, Es(ds, xs), `${xs} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Ls(ss, ds) {
      return ds ? `${Ys(ss)}#replace` : Ys(ss)
    }

    function Vs(ss, ds) {
      return Xs(Bs)?.includes(Ls(ss, ds)) ?? !1
    }

    function Fs(ss, ds) {
      qs(Bs, Ls(ss, ds), `${Ys(ss)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Ks(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);