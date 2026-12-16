export const id = 62;
export const ids = [62];
export const modules = {
  57232: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => nI,
      MODELS_MODULE_RETRY_DELAYS_MS: () => cI,
      pageModelPool: () => NI
    });
    var pI = iI(3461),
      rI = iI(44328),
      mI = iI(3453),
      EI = iI(44274),
      gI = iI(5879),
      wI = iI(6040),
      MI = iI(6045),
      uI = iI(3182),
      xI = iI(6903),
      kI = iI(6911),
      eI = iI(1029),
      PI = iI(3174),
      DI = iI(41994),
      LI = iI(42e3);
    const XI = 16 * iI(41565).f;
    class HI {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(II) {
        this.stats = null, this.wasmMemoriesBefore = II, this.launches++
      }
      posted(II) {
        this.stats = II
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      qx(II, JI) {
        const {
          stats: iI,
          wasmMemoriesBefore: pI,
          launches: rI,
          builds: mI,
          buildMs: EI
        } = this;
        return null === iI ? null : {
          slot: II,
          live: JI,
          wasmMemoriesBefore: pI,
          launches: rI,
          builds: mI,
          buildMs: EI,
          stats: iI
        }
      }
    }
    var qI = iI(41570),
      hI = iI(44422);
    class ZI {
      constructor(II) {
        var JI;
        this.opts = II, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (JI = II.idleEndMs) && void 0 !== JI ? JI : null;
        for (let iI = 0; iI < Math.max(1, II.count); iI++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new HI
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((II => null !== II.job)).length
      }
      build(II, JI) {
        return null !== this.stopped ? Promise.resolve((0, LI.r)(II, this.stopped)) : new Promise((iI => {
          this.queue.push({
            word: II,
            glb: JI,
            attempts: 0,
            resolve: iI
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
        return this.slots.flatMap(((II, JI) => {
          var iI;
          return null !== (iI = II.memory.qx(JI, null !== II.worker)) && void 0 !== iI ? iI : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const II = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const JI of this.slots) {
          if (null !== this.stopped) return;
          if (JI.gaveUp || JI.starting) continue;
          if (null === JI.worker) {
            II || null !== JI.retry || this.start(JI);
            continue
          }
          if (II) {
            null === JI.job && this.end(JI);
            continue
          }
          const iI = null === JI.job ? this.queue.shift() : void 0;
          void 0 !== iI && this.run(JI, JI.worker, iI)
        }
      }
      followIdle() {
        const {
          idleEndMs: II
        } = this;
        null !== II && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), II)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(II) {
        if (II.losses >= 6) return II.gaveUp = !0, void(this.slots.every((II => II.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        II.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((JI => {
          let [iI, pI] = JI;
          null === this.stopped && this.launch(II, iI, pI)
        }), (II => {
          this.fail(II)
        }))
      }
      launch(II, JI, iI) {
        var pI, rI, mI, EI;
        let gI;
        const wI = null !== (pI = null === (rI = (mI = this.opts).wasmMemoriesBefore) || void 0 === rI ? void 0 : rI.call(mI)) && void 0 !== pI ? pI : -1;
        try {
          gI = JI()
        } catch (MI) {
          return void this.lose(II, `a model worker could not be created (${String(MI)})`)
        }
        II.worker = gI, II.memory.launched(wI), II.timer = new hI.k(3e4, (JI => {
          II.timer = null, this.lose(II, `a model worker did not start: ${(0,hI.o)(JI)}`)
        }), void 0, this.opts.visibility), gI.onmessage = JI => {
          let {
            data: iI
          } = JI;
          this.answered(II, iI)
        }, gI.onerror = JI => {
          this.lose(II, II.starting ? `a model worker failed to start: ${JI.message}` : `a model worker failed: ${JI.message}`)
        }, gI.postMessage({
          type: "start",
          module: iI,
          reserveBytes: null !== (EI = this.opts.reserveBytes) && void 0 !== EI ? EI : 0
        })
      }
      end(II) {
        const JI = II.worker;
        null !== JI && (JI.onmessage = null, JI.onerror = null, JI.terminate()), II.worker = null, II.startedAt = void 0
      }
      clearTimer(II) {
        var JI;
        null === (JI = II.timer) || void 0 === JI || JI.cancel(), II.timer = null, null !== II.retry && (clearTimeout(II.retry), II.retry = null)
      }
      answered(II, JI) {
        if ("lost" === JI.type) return void this.lose(II, JI.reason);
        if ("memory" === JI.type) return void II.memory.posted(JI.stats);
        if (II.starting) return "started" !== JI.type ? void this.lose(II, `a model worker answered ${JI.type} before it started`) : (this.clearTimer(II), II.starting = !1, II.startedAt = performance.now(), void this.pump());
        const iI = II.job;
        null !== iI && "started" !== JI.type && JI.seq === II.seq && ("trapped" !== JI.type ? (II.job = null, II.memory.jobBuilt(), II.losses = 0, this.jobLosses = 0, iI.resolve(new Uint8Array(JI.record)), this.pump()) : this.lose(II, JI.trap))
      }
      run(II, JI, iI) {
        const pI = this.nextSeq++;
        II.seq = pI, II.job = iI, iI.attempts++;
        const rI = iI.glb.slice();
        II.memory.jobSent(), JI.postMessage({
          type: "job",
          seq: pI,
          word: iI.word,
          glb: rI.buffer
        }, [rI.buffer])
      }
      lose(II, JI) {
        this.clearTimer(II), void 0 !== II.startedAt && performance.now() - II.startedAt >= 6e4 && (II.losses = 0), this.end(II), II.starting = !1;
        const iI = II.job;
        II.job = null, null === iI && (II.losses++, this.backOff(II)), this.opts.onWorkerLost(JI), null !== iI && (iI.attempts < 2 ? this.queue.unshift(iI) : iI.resolve((0, LI.p)(iI.word, JI)), 0 === (iI.word & DI.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(II) {
        if (null === this.idleEndMs || II.losses >= 6) return;
        const JI = Math.min(1e3 * 2 ** (II.losses - 1), 8e3);
        II.retry = setTimeout((() => {
          II.retry = null, this.pump()
        }), JI)
      }
      fail(II) {
        if (null !== this.stopped) return;
        this.stopped = null === II ? "the model workers stopped" : `the model workers could not start: ${(0,qI.j)(II)}`;
        const JI = this.stopped;
        this.clearIdleTimer();
        const iI = II => {
          II.resolve((0, LI.r)(II.word, JI))
        };
        for (const rI of this.slots) {
          var pI;
          this.clearTimer(rI), null === (pI = rI.worker) || void 0 === pI || pI.terminate(), rI.worker = null, null !== rI.job && iI(rI.job), rI.job = null
        }
        this.queue.splice(0).forEach(iI), null !== II && this.opts.onUnavailable(II)
      }
    }
    var KI = iI(44291),
      yI = iI(57218);
    const cI = [...pI.l, 5e3, 15e3, 3e4],
      nI = 15e3;
    let CI = null;
    const FI = new Set;

    function NI(II) {
      return FI.add(II), CI ??= function() {
        let II = "fix" === (0, kI.m)() || (0, kI.e)() || (0, xI.m)() || (0, MI.f)() || (0, uI.f)() ? 1 : (JI = navigator.hardwareConcurrency, DI = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, JI > 2 && !(0, PI.x)(DI) ? 2 : 1);
        var JI, DI;
        (0, KI.b)(), (0, KI.c)();
        const LI = new ZI({
          module: (0, rI.j)(EI.e, {
            delays: cI,
            onRetry: (II, JI) => {
              CI === LI && AI((iI => {
                iI.onModuleRetry(II, JI)
              }))
            }
          }),
          loadWorker: async () => {
            const [II] = await Promise.all([iI.e(63).then((() => iI(67630))), (0, eI.i)()]);
            return II.createModelWorker
          },
          count: II,
          idleEndMs: (0, gI.l)() ? nI : null,
          reserveBytes: (0, wI.j)() ? XI : 0,
          wasmMemoriesBefore: () => ((0, mI.R)() ? 1 : 0) + (0, yI.f)(),
          onUnavailable: II => {
            if (CI === LI) {
              CI = null;
              const JI = function(II) {
                return II instanceof pI.e ? [EI.e.url().href] : void 0
              }(II);
              AI((iI => {
                iI.onUnavailable(II, JI)
              }))
            }
          },
          onWorkerLost: II => {
            CI === LI && AI((JI => {
              JI.onWorkerLost(II)
            }))
          }
        });
        return LI
      }(), {
        pool: CI,
        unlisten: () => {
          FI.delete(II)
        }
      }
    }

    function AI(II) {
      for (const iI of [...FI]) try {
        II(iI)
      } catch (JI) {
        console.error("[pageModelPool] a listener threw", JI)
      }
    }
  },
  57218: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => rI
    });
    let pI = 0;

    function rI() {
      return pI
    }

    function mI(II) {
      pI++;
      let JI = !1;
      const iI = II.terminate.bind(II);
      return II.terminate = () => {
        JI || (JI = !0, pI--), iI()
      }, II
    }
  },
  44422: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      g: () => pI,
      k: () => gI,
      o: () => EI
    });
    const pI = 12e4,
      rI = 3e4,
      mI = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: II => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        })
      };

    function EI(II) {
      return `it sent no start within ${Math.round(II)} ms`
    }
    class gI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mI;
        this.timeoutMs = II, this.onTimeout = JI, this.now = iI, this.visibility = pI, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = pI.listen((() => {
          this.onVisibility()
        })), pI.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const II = this.step;
        return null === II ? 0 : Math.min(this.now() - II.at, II.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const II = this.timeoutMs - this.counted;
        if (II <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const JI = Math.min(II, 5e3);
        this.step = {
          at: this.now(),
          ms: JI
        }, this.arm(JI, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(II, JI) {
        this.timer = setTimeout((() => {
          this.timer = null, JI()
        }), II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);