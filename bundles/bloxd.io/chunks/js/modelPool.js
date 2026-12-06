export const id = 56;
export const ids = [56];
export const modules = {
  57513: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Ts,
      pageModelPool: () => Xs
    });
    var ks = ts(2829),
      os = ts(38844),
      Es = ts(44235),
      Ps = ts(4750),
      Os = ts(5793),
      zs = ts(5801),
      hs = ts(943),
      ps = ts(4388),
      xs = ts(39203),
      Ds = ts(39206),
      qs = ts(38812),
      fs = ts(44328);
    class Hs {
      constructor(ss) {
        this.opts = ss, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Cs = 0; Cs < Math.max(1, ss.count); Cs++) this.slots.push({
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
      build(ss, Cs) {
        return null !== this.stopped ? Promise.resolve((0, Ds.n)(ss, this.stopped)) : new Promise((ts => {
          this.queue.push({
            word: ss,
            glb: Cs,
            attempts: 0,
            resolve: ts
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
        for (const Cs of this.slots) {
          if (null !== this.stopped) return;
          if (Cs.gaveUp || Cs.starting) continue;
          if (null === Cs.worker) {
            ss || this.start(Cs);
            continue
          }
          if (ss) {
            null === Cs.job && this.end(Cs);
            continue
          }
          const ts = null === Cs.job ? this.queue.shift() : void 0;
          void 0 !== ts && this.run(Cs, Cs.worker, ts)
        }
      }
      start(ss) {
        if (ss.losses >= 6) return ss.gaveUp = !0, void(this.slots.every((ss => ss.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ss.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Cs => {
          let [ts, ks] = Cs;
          null === this.stopped && this.launch(ss, ts, ks)
        }), (ss => {
          this.fail(ss)
        }))
      }
      launch(ss, Cs, ts) {
        let ks;
        try {
          ks = Cs()
        } catch (os) {
          return void this.lose(ss, `a model worker could not be created (${String(os)})`)
        }
        ss.worker = ks, ss.timer = new fs.h(3e4, (Cs => {
          ss.timer = null, this.lose(ss, `a model worker did not start: ${(0,fs.j)(Cs)}`)
        }), void 0, this.opts.visibility), ks.onmessage = Cs => {
          let {
            data: ts
          } = Cs;
          this.answered(ss, ts)
        }, ks.onerror = Cs => {
          this.lose(ss, ss.starting ? `a model worker failed to start: ${Cs.message}` : `a model worker failed: ${Cs.message}`)
        }, ks.postMessage({
          type: "start",
          module: ts
        })
      }
      end(ss) {
        const Cs = ss.worker;
        null !== Cs && (Cs.onmessage = null, Cs.onerror = null, Cs.terminate()), ss.worker = null, ss.startedAt = void 0
      }
      clearTimer(ss) {
        var Cs;
        null === (Cs = ss.timer) || void 0 === Cs || Cs.cancel(), ss.timer = null
      }
      answered(ss, Cs) {
        if ("lost" === Cs.type) return void this.lose(ss, Cs.reason);
        if (ss.starting) return "started" !== Cs.type ? void this.lose(ss, `a model worker answered ${Cs.type} before it started`) : (this.clearTimer(ss), ss.starting = !1, ss.startedAt = performance.now(), void this.pump());
        const ts = ss.job;
        null !== ts && "started" !== Cs.type && Cs.seq === ss.seq && ("trapped" !== Cs.type ? (ss.job = null, ss.losses = 0, this.jobLosses = 0, ts.resolve(new Uint8Array(Cs.record)), this.pump()) : this.lose(ss, Cs.trap))
      }
      run(ss, Cs, ts) {
        const ks = this.nextSeq++;
        ss.seq = ks, ss.job = ts, ts.attempts++;
        const os = ts.glb.slice();
        Cs.postMessage({
          type: "job",
          seq: ks,
          word: ts.word,
          glb: os.buffer
        }, [os.buffer])
      }
      lose(ss, Cs) {
        this.clearTimer(ss), void 0 !== ss.startedAt && performance.now() - ss.startedAt >= 6e4 && (ss.losses = 0), this.end(ss), ss.starting = !1;
        const ts = ss.job;
        ss.job = null, null === ts && ss.losses++, this.opts.onWorkerLost(Cs), null !== ts && (ts.attempts < 2 ? this.queue.unshift(ts) : ts.resolve((0, Ds.m)(ts.word, Cs)), 0 === (ts.word & xs.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ss) {
        if (null !== this.stopped) return;
        this.stopped = null === ss ? "the model workers stopped" : `the model workers could not start: ${(0,qs.l)(ss)}`;
        const Cs = this.stopped,
          ts = ss => {
            ss.resolve((0, Ds.n)(ss.word, Cs))
          };
        for (const os of this.slots) {
          var ks;
          this.clearTimer(os), null === (ks = os.worker) || void 0 === ks || ks.terminate(), os.worker = null, null !== os.job && ts(os.job), os.job = null
        }
        this.queue.splice(0).forEach(ts), null !== ss && this.opts.onUnavailable(ss)
      }
    }
    const Ts = [...ks.p, 5e3, 15e3, 3e4];
    let Ms = null;
    const ws = new Set;

    function Xs(ss) {
      return ws.add(ss), Ms ??= function() {
        let ss = "fix" === (0, zs.t)() || (0, zs.i)() || (0, Os.o)() || (0, Ps.j)() ? 1 : (Cs = navigator.hardwareConcurrency, xs = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Cs > 2 && !(0, ps.r)(xs) ? 2 : 1);
        var Cs, xs;
        const Ds = new Hs({
          module: (0, os.e)(Es.d, {
            delays: Ts,
            onRetry: (ss, Cs) => {
              Ms === Ds && As((ts => {
                ts.onModuleRetry(ss, Cs)
              }))
            }
          }),
          loadWorker: async () => {
            const [ss] = await Promise.all([ts.e(57).then((() => ts(67381))), (0, hs.l)()]);
            return ss.createModelWorker
          },
          count: ss,
          onUnavailable: ss => {
            if (Ms === Ds) {
              Ms = null;
              const Cs = function(ss) {
                return ss instanceof ks.e ? [Es.d.url().href] : void 0
              }(ss);
              As((ts => {
                ts.onUnavailable(ss, Cs)
              }))
            }
          },
          onWorkerLost: ss => {
            Ms === Ds && As((Cs => {
              Cs.onWorkerLost(ss)
            }))
          }
        });
        return Ds
      }(), {
        pool: Ms,
        unlisten: () => {
          ws.delete(ss)
        }
      }
    }

    function As(ss) {
      for (const ts of [...ws]) try {
        ss(ts)
      } catch (Cs) {
        console.error("[pageModelPool] a listener threw", Cs)
      }
    }
  },
  44328: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      d: () => ks,
      h: () => Os,
      j: () => Ps
    });
    const ks = 12e4,
      os = 3e4,
      Es = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Ps(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class Os {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Es;
        this.timeoutMs = ss, this.onTimeout = Cs, this.now = ts, this.visibility = ks, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = ks.listen((() => {
          this.onVisibility()
        })), ks.hidden() || this.next()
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
        const Cs = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: Cs
        }, this.arm(Cs, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, Cs) {
        this.timer = setTimeout((() => {
          this.timer = null, Cs()
        }), ss)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);