export const id = 56;
export const ids = [56];
export const modules = {
  57551: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Fs,
      pageModelPool: () => ps
    });
    var fs = xs(2827),
      Bs = xs(38903),
      Gs = xs(44437),
      Ys = xs(4697),
      Xs = xs(5747),
      rs = xs(5758),
      Es = xs(970),
      qs = xs(4343),
      Ns = xs(39277),
      Ks = xs(39280),
      ws = xs(38875),
      Ls = xs(44547);
    class Vs {
      constructor(ss) {
        this.opts = ss, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let ds = 0; ds < Math.max(1, ss.count); ds++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1
        });
        this.pump()
      }
      get pending() {
        return this.queue.length + this.slots.filter((ss => null !== ss.job)).length
      }
      build(ss, ds) {
        return null !== this.stopped ? Promise.resolve((0, Ks.o)(ss, this.stopped)) : new Promise((xs => {
          this.queue.push({
            word: ss,
            glb: ds,
            attempts: 0,
            resolve: xs
          }), this.pump()
        }))
      }
      stopWorkers() {
        this.resting = !0, this.pump()
      }
      startWorkers() {
        this.resting = !1, this.pump()
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        const ss = this.resting && 0 === this.queue.length;
        for (const ds of this.slots) {
          if (null !== this.stopped) return;
          if (ds.gaveUp || ds.starting) continue;
          if (null === ds.worker) {
            ss || this.start(ds);
            continue
          }
          if (ss) {
            null === ds.job && this.end(ds);
            continue
          }
          const xs = null === ds.job ? this.queue.shift() : void 0;
          void 0 !== xs && this.run(ds, ds.worker, xs)
        }
      }
      start(ss) {
        if (ss.losses >= 6) return ss.gaveUp = !0, void(this.slots.every((ss => ss.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ss.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((ds => {
          let [xs, fs] = ds;
          null === this.stopped && this.launch(ss, xs, fs)
        }), (ss => {
          this.fail(ss)
        }))
      }
      launch(ss, ds, xs) {
        let fs;
        try {
          fs = ds()
        } catch (Bs) {
          return void this.lose(ss, `a model worker could not be created (${String(Bs)})`)
        }
        ss.worker = fs, ss.timer = new Ls.f(3e4, (ds => {
          ss.timer = null, this.lose(ss, `a model worker did not start: ${(0,Ls.h)(ds)}`)
        }), void 0, this.opts.visibility), fs.onmessage = ds => {
          let {
            data: xs
          } = ds;
          this.answered(ss, xs)
        }, fs.onerror = ds => {
          this.lose(ss, ss.starting ? `a model worker failed to start: ${ds.message}` : `a model worker failed: ${ds.message}`)
        }, fs.postMessage({
          type: "start",
          module: xs
        })
      }
      end(ss) {
        const ds = ss.worker;
        null !== ds && (ds.onmessage = null, ds.onerror = null, ds.terminate()), ss.worker = null, ss.startedAt = void 0
      }
      clearTimer(ss) {
        var ds;
        null === (ds = ss.timer) || void 0 === ds || ds.cancel(), ss.timer = null
      }
      answered(ss, ds) {
        if ("lost" === ds.type) return void this.lose(ss, ds.reason);
        if (ss.starting) return "started" !== ds.type ? void this.lose(ss, `a model worker answered ${ds.type} before it started`) : (this.clearTimer(ss), ss.starting = !1, ss.startedAt = performance.now(), void this.pump());
        const xs = ss.job;
        null !== xs && "started" !== ds.type && ds.seq === ss.seq && ("trapped" !== ds.type ? (ss.job = null, ss.losses = 0, this.jobLosses = 0, xs.resolve(new Uint8Array(ds.record)), this.pump()) : this.lose(ss, ds.trap))
      }
      run(ss, ds, xs) {
        const fs = this.nextSeq++;
        ss.seq = fs, ss.job = xs, xs.attempts++;
        const Bs = xs.glb.slice();
        ds.postMessage({
          type: "job",
          seq: fs,
          word: xs.word,
          glb: Bs.buffer
        }, [Bs.buffer])
      }
      lose(ss, ds) {
        this.clearTimer(ss), void 0 !== ss.startedAt && performance.now() - ss.startedAt >= 6e4 && (ss.losses = 0), this.end(ss), ss.starting = !1;
        const xs = ss.job;
        ss.job = null, null === xs && ss.losses++, this.opts.onWorkerLost(ds), null !== xs && (xs.attempts < 2 ? this.queue.unshift(xs) : xs.resolve((0, Ks.m)(xs.word, ds)), 0 === (xs.word & Ns.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ss) {
        if (null !== this.stopped) return;
        this.stopped = null === ss ? "the model workers stopped" : `the model workers could not start: ${(0,ws.k)(ss)}`;
        const ds = this.stopped,
          xs = ss => {
            ss.resolve((0, Ks.o)(ss.word, ds))
          };
        for (const Bs of this.slots) {
          var fs;
          this.clearTimer(Bs), null === (fs = Bs.worker) || void 0 === fs || fs.terminate(), Bs.worker = null, null !== Bs.job && xs(Bs.job), Bs.job = null
        }
        this.queue.splice(0).forEach(xs), null !== ss && this.opts.onUnavailable(ss)
      }
    }
    const Fs = [...fs.r, 5e3, 15e3, 3e4];
    let is = null;
    const Os = new Set;

    function ps(ss) {
      return Os.add(ss), is ??= function() {
        let ss = "fix" === (0, rs.o)() || (0, rs.h)() || (0, Xs.j)() || (0, Ys.i)() ? 1 : (ds = navigator.hardwareConcurrency, Ns = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, ds > 2 && !(0, qs.w)(Ns) ? 2 : 1);
        var ds, Ns;
        const Ks = new Vs({
          module: (0, Bs.i)(Gs.b, {
            delays: Fs,
            onRetry: (ss, ds) => {
              is === Ks && us((xs => {
                xs.onModuleRetry(ss, ds)
              }))
            }
          }),
          loadWorker: async () => {
            const [ss] = await Promise.all([xs.e(57).then((() => xs(67383))), (0, Es.i)()]);
            return ss.createModelWorker
          },
          count: ss,
          onUnavailable: ss => {
            if (is === Ks) {
              is = null;
              const ds = function(ss) {
                return ss instanceof fs.e ? [Gs.b.url().href] : void 0
              }(ss);
              us((xs => {
                xs.onUnavailable(ss, ds)
              }))
            }
          },
          onWorkerLost: ss => {
            is === Ks && us((ds => {
              ds.onWorkerLost(ss)
            }))
          }
        });
        return Ks
      }(), {
        pool: is,
        unlisten: () => {
          Os.delete(ss)
        }
      }
    }

    function us(ss) {
      for (const xs of [...Os]) try {
        ss(xs)
      } catch (ds) {
        console.error("[pageModelPool] a listener threw", ds)
      }
    }
  },
  44547: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => fs,
      f: () => Xs,
      h: () => Ys
    });
    const fs = 12e4,
      Bs = 3e4,
      Gs = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Ys(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class Xs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gs;
        this.timeoutMs = ss, this.onTimeout = ds, this.now = xs, this.visibility = fs, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = fs.listen((() => {
          this.onVisibility()
        })), fs.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ss = this.step;
        return null === ss ? 0 : Math.min(this.now() - ss.at, ss.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ss = this.timeoutMs - this.counted;
        if (ss <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ds = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: ds
        }, this.arm(ds, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, ds) {
        this.timer = setTimeout((() => {
          this.timer = null, ds()
        }), ss)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);