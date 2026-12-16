export const id = 62;
export const ids = [62];
export const modules = {
  56485: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Hw,
      MODELS_MODULE_RETRY_DELAYS_MS: () => dw,
      pageModelPool: () => mw
    });
    var Fw = Uw(3395),
      Dw = Uw(43794),
      uw = Uw(3392),
      jw = Uw(43745),
      pw = Uw(5790),
      ow = Uw(5937),
      Lw = Uw(5943),
      Kw = Uw(3142),
      tw = Uw(6829),
      ew = Uw(6842),
      Qw = Uw(1037),
      hw = Uw(3135),
      Ew = Uw(41530),
      Zw = Uw(41536);
    const gw = 16 * Uw(41112).f;
    class Ww {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(ww) {
        this.stats = null, this.wasmMemoriesBefore = ww, this.launches++
      }
      posted(ww) {
        this.stats = ww
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      Wt(ww, Pw) {
        const {
          stats: Uw,
          wasmMemoriesBefore: Fw,
          launches: Dw,
          builds: uw,
          buildMs: jw
        } = this;
        return null === Uw ? null : {
          slot: ww,
          live: Pw,
          wasmMemoriesBefore: Fw,
          launches: Dw,
          builds: uw,
          buildMs: jw,
          stats: Uw
        }
      }
    }
    var nw = Uw(41119),
      sw = Uw(43910);
    class aw {
      constructor(ww) {
        var Pw;
        this.opts = ww, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (Pw = ww.idleEndMs) && void 0 !== Pw ? Pw : null;
        for (let Uw = 0; Uw < Math.max(1, ww.count); Uw++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new Ww
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((ww => null !== ww.job)).length
      }
      build(ww, Pw) {
        return null !== this.stopped ? Promise.resolve((0, Zw.t)(ww, this.stopped)) : new Promise((Uw => {
          this.queue.push({
            word: ww,
            glb: Pw,
            attempts: 0,
            resolve: Uw
          }), this.pump()
        }))
      }
      stopWorkers() {
        this.resting = !0, this.pump()
      }
      startWorkers() {
        this.resting = !1, this.pump()
      }
      memoryReport() {
        return this.slots.flatMap(((ww, Pw) => {
          var Uw;
          return null !== (Uw = ww.memory.Wt(Pw, null !== ww.worker)) && void 0 !== Uw ? Uw : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const ww = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const Pw of this.slots) {
          if (null !== this.stopped) return;
          if (Pw.gaveUp || Pw.starting) continue;
          if (null === Pw.worker) {
            ww || null !== Pw.retry || this.start(Pw);
            continue
          }
          if (ww) {
            null === Pw.job && this.end(Pw);
            continue
          }
          const Uw = null === Pw.job ? this.queue.shift() : void 0;
          void 0 !== Uw && this.run(Pw, Pw.worker, Uw)
        }
      }
      followIdle() {
        const {
          idleEndMs: ww
        } = this;
        null !== ww && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), ww)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(ww) {
        if (ww.losses >= 6) return ww.gaveUp = !0, void(this.slots.every((ww => ww.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ww.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Pw => {
          let [Uw, Fw] = Pw;
          null === this.stopped && this.launch(ww, Uw, Fw)
        }), (ww => {
          this.fail(ww)
        }))
      }
      launch(ww, Pw, Uw) {
        var Fw, Dw, uw, jw;
        let pw;
        const ow = null !== (Fw = null === (Dw = (uw = this.opts).wasmMemoriesBefore) || void 0 === Dw ? void 0 : Dw.call(uw)) && void 0 !== Fw ? Fw : -1;
        try {
          pw = Pw()
        } catch (Lw) {
          return void this.lose(ww, `a model worker could not be created (${String(Lw)})`)
        }
        ww.worker = pw, ww.memory.launched(ow), ww.timer = new sw.h(3e4, (Pw => {
          ww.timer = null, this.lose(ww, `a model worker did not start: ${(0,sw.i)(Pw)}`)
        }), void 0, this.opts.visibility), pw.onmessage = Pw => {
          let {
            data: Uw
          } = Pw;
          this.answered(ww, Uw)
        }, pw.onerror = Pw => {
          this.lose(ww, ww.starting ? `a model worker failed to start: ${Pw.message}` : `a model worker failed: ${Pw.message}`)
        }, pw.postMessage({
          type: "start",
          module: Uw,
          reserveBytes: null !== (jw = this.opts.reserveBytes) && void 0 !== jw ? jw : 0
        })
      }
      end(ww) {
        const Pw = ww.worker;
        null !== Pw && (Pw.onmessage = null, Pw.onerror = null, Pw.terminate()), ww.worker = null, ww.startedAt = void 0
      }
      clearTimer(ww) {
        var Pw;
        null === (Pw = ww.timer) || void 0 === Pw || Pw.cancel(), ww.timer = null, null !== ww.retry && (clearTimeout(ww.retry), ww.retry = null)
      }
      answered(ww, Pw) {
        if ("lost" === Pw.type) return void this.lose(ww, Pw.reason);
        if ("memory" === Pw.type) return void ww.memory.posted(Pw.stats);
        if (ww.starting) return "started" !== Pw.type ? void this.lose(ww, `a model worker answered ${Pw.type} before it started`) : (this.clearTimer(ww), ww.starting = !1, ww.startedAt = performance.now(), void this.pump());
        const Uw = ww.job;
        null !== Uw && "started" !== Pw.type && Pw.seq === ww.seq && ("trapped" !== Pw.type ? (ww.job = null, ww.memory.jobBuilt(), ww.losses = 0, this.jobLosses = 0, Uw.resolve(new Uint8Array(Pw.record)), this.pump()) : this.lose(ww, Pw.trap))
      }
      run(ww, Pw, Uw) {
        const Fw = this.nextSeq++;
        ww.seq = Fw, ww.job = Uw, Uw.attempts++;
        const Dw = Uw.glb.slice();
        ww.memory.jobSent(), Pw.postMessage({
          type: "job",
          seq: Fw,
          word: Uw.word,
          glb: Dw.buffer
        }, [Dw.buffer])
      }
      lose(ww, Pw) {
        this.clearTimer(ww), void 0 !== ww.startedAt && performance.now() - ww.startedAt >= 6e4 && (ww.losses = 0), this.end(ww), ww.starting = !1;
        const Uw = ww.job;
        ww.job = null, null === Uw && (ww.losses++, this.backOff(ww)), this.opts.onWorkerLost(Pw), null !== Uw && (Uw.attempts < 2 ? this.queue.unshift(Uw) : Uw.resolve((0, Zw.q)(Uw.word, Pw)), 0 === (Uw.word & Ew.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(ww) {
        if (null === this.idleEndMs || ww.losses >= 6) return;
        const Pw = Math.min(1e3 * 2 ** (ww.losses - 1), 8e3);
        ww.retry = setTimeout((() => {
          ww.retry = null, this.pump()
        }), Pw)
      }
      fail(ww) {
        if (null !== this.stopped) return;
        this.stopped = null === ww ? "the model workers stopped" : `the model workers could not start: ${(0,nw.j)(ww)}`;
        const Pw = this.stopped;
        this.clearIdleTimer();
        const Uw = ww => {
          ww.resolve((0, Zw.t)(ww.word, Pw))
        };
        for (const Dw of this.slots) {
          var Fw;
          this.clearTimer(Dw), null === (Fw = Dw.worker) || void 0 === Fw || Fw.terminate(), Dw.worker = null, null !== Dw.job && Uw(Dw.job), Dw.job = null
        }
        this.queue.splice(0).forEach(Uw), null !== ww && this.opts.onUnavailable(ww)
      }
    }
    var Aw = Uw(43762),
      lw = Uw(56470);
    const dw = [...Fw.l, 5e3, 15e3, 3e4],
      Hw = 15e3;
    let qw = null;
    const Mw = new Set;

    function mw(ww) {
      return Mw.add(ww), qw ??= function() {
        let ww = "fix" === (0, ew.n)() || (0, ew.h)() || (0, tw.j)() || (0, Lw.i)() || (0, Kw.m)() ? 1 : (Pw = navigator.hardwareConcurrency, Ew = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Pw > 2 && !(0, hw.q)(Ew) ? 2 : 1);
        var Pw, Ew;
        (0, Aw.b)(), (0, Aw.f)();
        const Zw = new aw({
          module: (0, Dw.j)(jw.d, {
            delays: dw,
            onRetry: (ww, Pw) => {
              qw === Zw && fw((Uw => {
                Uw.onModuleRetry(ww, Pw)
              }))
            }
          }),
          loadWorker: async () => {
            const [ww] = await Promise.all([Uw.e(63).then((() => Uw(67108))), (0, Qw.i)()]);
            return ww.createModelWorker
          },
          count: ww,
          idleEndMs: (0, pw.g)() ? Hw : null,
          reserveBytes: (0, ow.j)() ? gw : 0,
          wasmMemoriesBefore: () => ((0, uw.N)() ? 1 : 0) + (0, lw.e)(),
          onUnavailable: ww => {
            if (qw === Zw) {
              qw = null;
              const Pw = function(ww) {
                return ww instanceof Fw.e ? [jw.d.url().href] : void 0
              }(ww);
              fw((Uw => {
                Uw.onUnavailable(ww, Pw)
              }))
            }
          },
          onWorkerLost: ww => {
            qw === Zw && fw((Pw => {
              Pw.onWorkerLost(ww)
            }))
          }
        });
        return Zw
      }(), {
        pool: qw,
        unlisten: () => {
          Mw.delete(ww)
        }
      }
    }

    function fw(ww) {
      for (const Uw of [...Mw]) try {
        ww(Uw)
      } catch (Pw) {
        console.error("[pageModelPool] a listener threw", Pw)
      }
    }
  },
  56470: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      e: () => Dw
    });
    let Fw = 0;

    function Dw() {
      return Fw
    }

    function uw(ww) {
      Fw++;
      let Pw = !1;
      const Uw = ww.terminate.bind(ww);
      return ww.terminate = () => {
        Pw || (Pw = !0, Fw--), Uw()
      }, ww
    }
  },
  43910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      f: () => Fw,
      h: () => pw,
      i: () => jw
    });
    const Fw = 12e4,
      Dw = 3e4,
      uw = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ww => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ww), () => {
          document.removeEventListener("visibilitychange", ww)
        })
      };

    function jw(ww) {
      return `it sent no start within ${Math.round(ww)} ms`
    }
    class pw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uw;
        this.timeoutMs = ww, this.onTimeout = Pw, this.now = Uw, this.visibility = Fw, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Fw.listen((() => {
          this.onVisibility()
        })), Fw.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ww = this.step;
        return null === ww ? 0 : Math.min(this.now() - ww.at, ww.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ww = this.timeoutMs - this.counted;
        if (ww <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Pw = Math.min(ww, 5e3);
        this.step = {
          at: this.now(),
          ms: Pw
        }, this.arm(Pw, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ww, Pw) {
        this.timer = setTimeout((() => {
          this.timer = null, Pw()
        }), ww)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);