export const id = 52;
export const ids = [52];
export const modules = {
  55472: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Ms,
      pageModelPool: () => ns
    });
    var Ts = fs(2457),
      ws = fs(37948),
      Ds = fs(43078),
      Ks = fs(4241),
      ls = fs(5409),
      Fs = fs(5419),
      vs = fs(322),
      Us = fs(4180),
      Hs = fs(38307),
      as = fs(38312),
      Bs = fs(37912),
      Os = fs(43177);
    class As {
      constructor(ss) {
        this.opts = ss, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Qs = 0; Qs < Math.max(1, ss.count); Qs++) this.slots.push({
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
      build(ss, Qs) {
        return null !== this.stopped ? Promise.resolve((0, as.l)(ss, this.stopped)) : new Promise((fs => {
          this.queue.push({
            word: ss,
            glb: Qs,
            attempts: 0,
            resolve: fs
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
        for (const Qs of this.slots) {
          if (null !== this.stopped) return;
          if (Qs.gaveUp || Qs.starting) continue;
          if (null === Qs.worker) {
            ss || this.start(Qs);
            continue
          }
          if (ss) {
            null === Qs.job && this.end(Qs);
            continue
          }
          const fs = null === Qs.job ? this.queue.shift() : void 0;
          void 0 !== fs && this.run(Qs, Qs.worker, fs)
        }
      }
      start(ss) {
        if (ss.losses >= 6) return ss.gaveUp = !0, void(this.slots.every((ss => ss.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ss.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Qs => {
          let [fs, Ts] = Qs;
          null === this.stopped && this.launch(ss, fs, Ts)
        }), (ss => {
          this.fail(ss)
        }))
      }
      launch(ss, Qs, fs) {
        let Ts;
        try {
          Ts = Qs()
        } catch (ws) {
          return void this.lose(ss, `a model worker could not be created (${String(ws)})`)
        }
        ss.worker = Ts, ss.timer = new Os.i(3e4, (Qs => {
          ss.timer = null, this.lose(ss, `a model worker did not start: ${(0,Os.l)(Qs)}`)
        }), void 0, this.opts.visibility), Ts.onmessage = Qs => {
          let {
            data: fs
          } = Qs;
          this.answered(ss, fs)
        }, Ts.onerror = Qs => {
          this.lose(ss, ss.starting ? `a model worker failed to start: ${Qs.message}` : `a model worker failed: ${Qs.message}`)
        }, Ts.postMessage({
          type: "start",
          module: fs
        })
      }
      end(ss) {
        const Qs = ss.worker;
        null !== Qs && (Qs.onmessage = null, Qs.onerror = null, Qs.terminate()), ss.worker = null, ss.startedAt = void 0
      }
      clearTimer(ss) {
        var Qs;
        null === (Qs = ss.timer) || void 0 === Qs || Qs.cancel(), ss.timer = null
      }
      answered(ss, Qs) {
        if ("lost" === Qs.type) return void this.lose(ss, Qs.reason);
        if (ss.starting) return "started" !== Qs.type ? void this.lose(ss, `a model worker answered ${Qs.type} before it started`) : (this.clearTimer(ss), ss.starting = !1, ss.startedAt = performance.now(), void this.pump());
        const fs = ss.job;
        null !== fs && "started" !== Qs.type && Qs.seq === ss.seq && ("trapped" !== Qs.type ? (ss.job = null, ss.losses = 0, this.jobLosses = 0, fs.resolve(new Uint8Array(Qs.record)), this.pump()) : this.lose(ss, Qs.trap))
      }
      run(ss, Qs, fs) {
        const Ts = this.nextSeq++;
        ss.seq = Ts, ss.job = fs, fs.attempts++;
        const ws = fs.glb.slice();
        Qs.postMessage({
          type: "job",
          seq: Ts,
          word: fs.word,
          glb: ws.buffer
        }, [ws.buffer])
      }
      lose(ss, Qs) {
        this.clearTimer(ss), void 0 !== ss.startedAt && performance.now() - ss.startedAt >= 6e4 && (ss.losses = 0), this.end(ss), ss.starting = !1;
        const fs = ss.job;
        ss.job = null, null === fs && ss.losses++, this.opts.onWorkerLost(Qs), null !== fs && (fs.attempts < 2 ? this.queue.unshift(fs) : fs.resolve((0, as.i)(fs.word, Qs)), 0 === (fs.word & Hs.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ss) {
        if (null !== this.stopped) return;
        this.stopped = null === ss ? "the model workers stopped" : `the model workers could not start: ${(0,Bs.j)(ss)}`;
        const Qs = this.stopped,
          fs = ss => {
            ss.resolve((0, as.l)(ss.word, Qs))
          };
        for (const ws of this.slots) {
          var Ts;
          this.clearTimer(ws), null === (Ts = ws.worker) || void 0 === Ts || Ts.terminate(), ws.worker = null, null !== ws.job && fs(ws.job), ws.job = null
        }
        this.queue.splice(0).forEach(fs), null !== ss && this.opts.onUnavailable(ss)
      }
    }
    const Ms = [...Ts.t, 5e3, 15e3, 3e4];
    let ys = null;
    const es = new Set;

    function ns(ss) {
      return es.add(ss), ys ??= function() {
        let ss = "fix" === (0, Fs.m)() || (0, Fs.e)() || (0, ls.k)() || (0, Ks.i)() ? 1 : (Qs = navigator.hardwareConcurrency, Hs = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Qs > 2 && !(0, Us.n)(Hs) ? 2 : 1);
        var Qs, Hs;
        const as = new As({
          module: (0, ws.f)(Ds.e, {
            delays: Ms,
            onRetry: (ss, Qs) => {
              ys === as && Ns((fs => {
                fs.onModuleRetry(ss, Qs)
              }))
            }
          }),
          loadWorker: async () => {
            const [ss] = await Promise.all([fs.e(53).then((() => fs(65369))), (0, vs.o)()]);
            return ss.createModelWorker
          },
          count: ss,
          onUnavailable: ss => {
            if (ys === as) {
              ys = null;
              const Qs = function(ss) {
                return ss instanceof Ts.b ? [Ds.e.url().href] : void 0
              }(ss);
              Ns((fs => {
                fs.onUnavailable(ss, Qs)
              }))
            }
          },
          onWorkerLost: ss => {
            ys === as && Ns((Qs => {
              Qs.onWorkerLost(ss)
            }))
          }
        });
        return as
      }(), {
        pool: ys,
        unlisten: () => {
          es.delete(ss)
        }
      }
    }

    function Ns(ss) {
      for (const fs of [...es]) try {
        ss(fs)
      } catch (Qs) {
        console.error("[pageModelPool] a listener threw", Qs)
      }
    }
  },
  43177: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      g: () => Ts,
      i: () => ls,
      l: () => Ks
    });
    const Ts = 12e4,
      ws = 3e4,
      Ds = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Ks(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class ls {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ds;
        this.timeoutMs = ss, this.onTimeout = Qs, this.now = fs, this.visibility = Ts, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Ts.listen((() => {
          this.onVisibility()
        })), Ts.hidden() || this.next()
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
        const Qs = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: Qs
        }, this.arm(Qs, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, Qs) {
        this.timer = setTimeout((() => {
          this.timer = null, Qs()
        }), ss)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);