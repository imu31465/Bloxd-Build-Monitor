export const id = 56;
export const ids = [56];
export const modules = {
  57544: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => is,
      pageModelPool: () => Gs
    });
    var Ps = qs(2797),
      as = qs(38691),
      Ys = qs(44197),
      bs = qs(4660),
      gs = qs(5712),
      vs = qs(5729),
      Fs = qs(1003),
      zs = qs(4312),
      Xs = qs(39046),
      ds = qs(39049),
      os = qs(38662),
      Bs = qs(44289);
    class Os {
      constructor(ss) {
        this.opts = ss, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Ms = 0; Ms < Math.max(1, ss.count); Ms++) this.slots.push({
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
      build(ss, Ms) {
        return null !== this.stopped ? Promise.resolve((0, ds.o)(ss, this.stopped)) : new Promise((qs => {
          this.queue.push({
            word: ss,
            glb: Ms,
            attempts: 0,
            resolve: qs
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
        for (const Ms of this.slots) {
          if (null !== this.stopped) return;
          if (Ms.gaveUp || Ms.starting) continue;
          if (null === Ms.worker) {
            ss || this.start(Ms);
            continue
          }
          if (ss) {
            null === Ms.job && this.end(Ms);
            continue
          }
          const qs = null === Ms.job ? this.queue.shift() : void 0;
          void 0 !== qs && this.run(Ms, Ms.worker, qs)
        }
      }
      start(ss) {
        if (ss.losses >= 6) return ss.gaveUp = !0, void(this.slots.every((ss => ss.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ss.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Ms => {
          let [qs, Ps] = Ms;
          null === this.stopped && this.launch(ss, qs, Ps)
        }), (ss => {
          this.fail(ss)
        }))
      }
      launch(ss, Ms, qs) {
        let Ps;
        try {
          Ps = Ms()
        } catch (as) {
          return void this.lose(ss, `a model worker could not be created (${String(as)})`)
        }
        ss.worker = Ps, ss.timer = new Bs.i(3e4, (Ms => {
          ss.timer = null, this.lose(ss, `a model worker did not start: ${(0,Bs.j)(Ms)}`)
        }), void 0, this.opts.visibility), Ps.onmessage = Ms => {
          let {
            data: qs
          } = Ms;
          this.answered(ss, qs)
        }, Ps.onerror = Ms => {
          this.lose(ss, ss.starting ? `a model worker failed to start: ${Ms.message}` : `a model worker failed: ${Ms.message}`)
        }, Ps.postMessage({
          type: "start",
          module: qs
        })
      }
      end(ss) {
        const Ms = ss.worker;
        null !== Ms && (Ms.onmessage = null, Ms.onerror = null, Ms.terminate()), ss.worker = null, ss.startedAt = void 0
      }
      clearTimer(ss) {
        var Ms;
        null === (Ms = ss.timer) || void 0 === Ms || Ms.cancel(), ss.timer = null
      }
      answered(ss, Ms) {
        if ("lost" === Ms.type) return void this.lose(ss, Ms.reason);
        if (ss.starting) return "started" !== Ms.type ? void this.lose(ss, `a model worker answered ${Ms.type} before it started`) : (this.clearTimer(ss), ss.starting = !1, ss.startedAt = performance.now(), void this.pump());
        const qs = ss.job;
        null !== qs && "started" !== Ms.type && Ms.seq === ss.seq && ("trapped" !== Ms.type ? (ss.job = null, ss.losses = 0, this.jobLosses = 0, qs.resolve(new Uint8Array(Ms.record)), this.pump()) : this.lose(ss, Ms.trap))
      }
      run(ss, Ms, qs) {
        const Ps = this.nextSeq++;
        ss.seq = Ps, ss.job = qs, qs.attempts++;
        const as = qs.glb.slice();
        Ms.postMessage({
          type: "job",
          seq: Ps,
          word: qs.word,
          glb: as.buffer
        }, [as.buffer])
      }
      lose(ss, Ms) {
        this.clearTimer(ss), void 0 !== ss.startedAt && performance.now() - ss.startedAt >= 6e4 && (ss.losses = 0), this.end(ss), ss.starting = !1;
        const qs = ss.job;
        ss.job = null, null === qs && ss.losses++, this.opts.onWorkerLost(Ms), null !== qs && (qs.attempts < 2 ? this.queue.unshift(qs) : qs.resolve((0, ds.m)(qs.word, Ms)), 0 === (qs.word & Xs.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ss) {
        if (null !== this.stopped) return;
        this.stopped = null === ss ? "the model workers stopped" : `the model workers could not start: ${(0,os.l)(ss)}`;
        const Ms = this.stopped,
          qs = ss => {
            ss.resolve((0, ds.o)(ss.word, Ms))
          };
        for (const as of this.slots) {
          var Ps;
          this.clearTimer(as), null === (Ps = as.worker) || void 0 === Ps || Ps.terminate(), as.worker = null, null !== as.job && qs(as.job), as.job = null
        }
        this.queue.splice(0).forEach(qs), null !== ss && this.opts.onUnavailable(ss)
      }
    }
    const is = [...Ps.p, 5e3, 15e3, 3e4];
    let Ds = null;
    const ts = new Set;

    function Gs(ss) {
      return ts.add(ss), Ds ??= function() {
        let ss = "fix" === (0, vs.m)() || (0, vs.g)() || (0, gs.i)() || (0, bs.h)() ? 1 : (Ms = navigator.hardwareConcurrency, Xs = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Ms > 2 && !(0, zs.m)(Xs) ? 2 : 1);
        var Ms, Xs;
        const ds = new Os({
          module: (0, as.e)(Ys.e, {
            delays: is,
            onRetry: (ss, Ms) => {
              Ds === ds && Zs((qs => {
                qs.onModuleRetry(ss, Ms)
              }))
            }
          }),
          loadWorker: async () => {
            const [ss] = await Promise.all([qs.e(57).then((() => qs(67504))), (0, Fs.r)()]);
            return ss.createModelWorker
          },
          count: ss,
          onUnavailable: ss => {
            if (Ds === ds) {
              Ds = null;
              const Ms = function(ss) {
                return ss instanceof Ps.b ? [Ys.e.url().href] : void 0
              }(ss);
              Zs((qs => {
                qs.onUnavailable(ss, Ms)
              }))
            }
          },
          onWorkerLost: ss => {
            Ds === ds && Zs((Ms => {
              Ms.onWorkerLost(ss)
            }))
          }
        });
        return ds
      }(), {
        pool: Ds,
        unlisten: () => {
          ts.delete(ss)
        }
      }
    }

    function Zs(ss) {
      for (const qs of [...ts]) try {
        ss(qs)
      } catch (Ms) {
        console.error("[pageModelPool] a listener threw", Ms)
      }
    }
  },
  44289: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => Ps,
      i: () => gs,
      j: () => bs
    });
    const Ps = 12e4,
      as = 3e4,
      Ys = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function bs(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class gs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ys;
        this.timeoutMs = ss, this.onTimeout = Ms, this.now = qs, this.visibility = Ps, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Ps.listen((() => {
          this.onVisibility()
        })), Ps.hidden() || this.next()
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
        const Ms = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: Ms
        }, this.arm(Ms, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, Ms) {
        this.timer = setTimeout((() => {
          this.timer = null, Ms()
        }), ss)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);