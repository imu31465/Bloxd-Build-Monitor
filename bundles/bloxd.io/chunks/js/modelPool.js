export const id = 62;
export const ids = [62];
export const modules = {
  56806: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => cU,
      MODELS_MODULE_RETRY_DELAYS_MS: () => SU,
      pageModelPool: () => oU
    });
    var nU = eU(3470),
      FU = eU(44256),
      OU = eU(3467),
      pU = eU(44215),
      KU = eU(5924),
      TU = eU(6090),
      wU = eU(6094),
      qU = eU(3220),
      uU = eU(7007),
      AU = eU(7017),
      lU = eU(1028),
      JU = eU(3214),
      WU = eU(41998),
      aU = eU(42001);
    const zU = 16 * eU(41587).g;
    class fU {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(UU) {
        this.stats = null, this.wasmMemoriesBefore = UU, this.launches++
      }
      posted(UU) {
        this.stats = UU
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      Hu(UU, jU) {
        const {
          stats: eU,
          wasmMemoriesBefore: nU,
          launches: FU,
          builds: OU,
          buildMs: pU
        } = this;
        return null === eU ? null : {
          slot: UU,
          live: jU,
          wasmMemoriesBefore: nU,
          launches: FU,
          builds: OU,
          buildMs: pU,
          stats: eU
        }
      }
    }
    var tU = eU(41593),
      HU = eU(44360);
    class DU {
      constructor(UU) {
        var jU;
        this.opts = UU, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (jU = UU.idleEndMs) && void 0 !== jU ? jU : null;
        for (let eU = 0; eU < Math.max(1, UU.count); eU++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new fU
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((UU => null !== UU.job)).length
      }
      build(UU, jU) {
        return null !== this.stopped ? Promise.resolve((0, aU.p)(UU, this.stopped)) : new Promise((eU => {
          this.queue.push({
            word: UU,
            glb: jU,
            attempts: 0,
            resolve: eU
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
        return this.slots.flatMap(((UU, jU) => {
          var eU;
          return null !== (eU = UU.memory.Hu(jU, null !== UU.worker)) && void 0 !== eU ? eU : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const UU = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const jU of this.slots) {
          if (null !== this.stopped) return;
          if (jU.gaveUp || jU.starting) continue;
          if (null === jU.worker) {
            UU || null !== jU.retry || this.start(jU);
            continue
          }
          if (UU) {
            null === jU.job && this.end(jU);
            continue
          }
          const eU = null === jU.job ? this.queue.shift() : void 0;
          void 0 !== eU && this.run(jU, jU.worker, eU)
        }
      }
      followIdle() {
        const {
          idleEndMs: UU
        } = this;
        null !== UU && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), UU)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(UU) {
        if (UU.losses >= 6) return UU.gaveUp = !0, void(this.slots.every((UU => UU.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        UU.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((jU => {
          let [eU, nU] = jU;
          null === this.stopped && this.launch(UU, eU, nU)
        }), (UU => {
          this.fail(UU)
        }))
      }
      launch(UU, jU, eU) {
        var nU, FU, OU, pU;
        let KU;
        const TU = null !== (nU = null === (FU = (OU = this.opts).wasmMemoriesBefore) || void 0 === FU ? void 0 : FU.call(OU)) && void 0 !== nU ? nU : -1;
        try {
          KU = jU()
        } catch (wU) {
          return void this.lose(UU, `a model worker could not be created (${String(wU)})`)
        }
        UU.worker = KU, UU.memory.launched(TU), UU.timer = new HU.h(3e4, (jU => {
          UU.timer = null, this.lose(UU, `a model worker did not start: ${(0,HU.i)(jU)}`)
        }), void 0, this.opts.visibility), KU.onmessage = jU => {
          let {
            data: eU
          } = jU;
          this.answered(UU, eU)
        }, KU.onerror = jU => {
          this.lose(UU, UU.starting ? `a model worker failed to start: ${jU.message}` : `a model worker failed: ${jU.message}`)
        }, KU.postMessage({
          type: "start",
          module: eU,
          reserveBytes: null !== (pU = this.opts.reserveBytes) && void 0 !== pU ? pU : 0
        })
      }
      end(UU) {
        const jU = UU.worker;
        null !== jU && (jU.onmessage = null, jU.onerror = null, jU.terminate()), UU.worker = null, UU.startedAt = void 0
      }
      clearTimer(UU) {
        var jU;
        null === (jU = UU.timer) || void 0 === jU || jU.cancel(), UU.timer = null, null !== UU.retry && (clearTimeout(UU.retry), UU.retry = null)
      }
      answered(UU, jU) {
        if ("lost" === jU.type) return void this.lose(UU, jU.reason);
        if ("memory" === jU.type) return void UU.memory.posted(jU.stats);
        if (UU.starting) return "started" !== jU.type ? void this.lose(UU, `a model worker answered ${jU.type} before it started`) : (this.clearTimer(UU), UU.starting = !1, UU.startedAt = performance.now(), void this.pump());
        const eU = UU.job;
        null !== eU && "started" !== jU.type && jU.seq === UU.seq && ("trapped" !== jU.type ? (UU.job = null, UU.memory.jobBuilt(), UU.losses = 0, this.jobLosses = 0, eU.resolve(new Uint8Array(jU.record)), this.pump()) : this.lose(UU, jU.trap))
      }
      run(UU, jU, eU) {
        const nU = this.nextSeq++;
        UU.seq = nU, UU.job = eU, eU.attempts++;
        const FU = eU.glb.slice();
        UU.memory.jobSent(), jU.postMessage({
          type: "job",
          seq: nU,
          word: eU.word,
          glb: FU.buffer
        }, [FU.buffer])
      }
      lose(UU, jU) {
        this.clearTimer(UU), void 0 !== UU.startedAt && performance.now() - UU.startedAt >= 6e4 && (UU.losses = 0), this.end(UU), UU.starting = !1;
        const eU = UU.job;
        UU.job = null, null === eU && (UU.losses++, this.backOff(UU)), this.opts.onWorkerLost(jU), null !== eU && (eU.attempts < 2 ? this.queue.unshift(eU) : eU.resolve((0, aU.n)(eU.word, jU)), 0 === (eU.word & WU.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(UU) {
        if (null === this.idleEndMs || UU.losses >= 6) return;
        const jU = Math.min(1e3 * 2 ** (UU.losses - 1), 8e3);
        UU.retry = setTimeout((() => {
          UU.retry = null, this.pump()
        }), jU)
      }
      fail(UU) {
        if (null !== this.stopped) return;
        this.stopped = null === UU ? "the model workers stopped" : `the model workers could not start: ${(0,tU.i)(UU)}`;
        const jU = this.stopped;
        this.clearIdleTimer();
        const eU = UU => {
          UU.resolve((0, aU.p)(UU.word, jU))
        };
        for (const FU of this.slots) {
          var nU;
          this.clearTimer(FU), null === (nU = FU.worker) || void 0 === nU || nU.terminate(), FU.worker = null, null !== FU.job && eU(FU.job), FU.job = null
        }
        this.queue.splice(0).forEach(eU), null !== UU && this.opts.onUnavailable(UU)
      }
    }
    var RU = eU(44224),
      LU = eU(56794);
    const SU = [...nU.j, 5e3, 15e3, 3e4],
      cU = 15e3;
    let NU = null;
    const XU = new Set;

    function oU(UU) {
      return XU.add(UU), NU ??= function() {
        let UU = "fix" === (0, AU.m)() || (0, AU.f)() || (0, uU.m)() || (0, wU.h)() || (0, qU.k)() ? 1 : (jU = navigator.hardwareConcurrency, WU = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, jU > 2 && !(0, JU.r)(WU) ? 2 : 1);
        var jU, WU;
        (0, RU.e)(), (0, RU.g)();
        const aU = new DU({
          module: (0, FU.j)(pU.d, {
            delays: SU,
            onRetry: (UU, jU) => {
              NU === aU && EU((eU => {
                eU.onModuleRetry(UU, jU)
              }))
            }
          }),
          loadWorker: async () => {
            const [UU] = await Promise.all([eU.e(63).then((() => eU(67321))), (0, lU.o)()]);
            return UU.createModelWorker
          },
          count: UU,
          idleEndMs: (0, KU.m)() ? cU : null,
          reserveBytes: (0, TU.i)() ? zU : 0,
          wasmMemoriesBefore: () => ((0, OU.R)() ? 1 : 0) + (0, LU.d)(),
          onUnavailable: UU => {
            if (NU === aU) {
              NU = null;
              const jU = function(UU) {
                return UU instanceof nU.d ? [pU.d.url().href] : void 0
              }(UU);
              EU((eU => {
                eU.onUnavailable(UU, jU)
              }))
            }
          },
          onWorkerLost: UU => {
            NU === aU && EU((jU => {
              jU.onWorkerLost(UU)
            }))
          }
        });
        return aU
      }(), {
        pool: NU,
        unlisten: () => {
          XU.delete(UU)
        }
      }
    }

    function EU(UU) {
      for (const eU of [...XU]) try {
        UU(eU)
      } catch (jU) {
        console.error("[pageModelPool] a listener threw", jU)
      }
    }
  },
  56794: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      d: () => FU
    });
    let nU = 0;

    function FU() {
      return nU
    }

    function OU(UU) {
      nU++;
      let jU = !1;
      const eU = UU.terminate.bind(UU);
      return UU.terminate = () => {
        jU || (jU = !0, nU--), eU()
      }, UU
    }
  },
  44360: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => nU,
      h: () => KU,
      i: () => pU
    });
    const nU = 12e4,
      FU = 3e4,
      OU = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: UU => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        })
      };

    function pU(UU) {
      return `it sent no start within ${Math.round(UU)} ms`
    }
    class KU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OU;
        this.timeoutMs = UU, this.onTimeout = jU, this.now = eU, this.visibility = nU, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = nU.listen((() => {
          this.onVisibility()
        })), nU.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const UU = this.step;
        return null === UU ? 0 : Math.min(this.now() - UU.at, UU.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const UU = this.timeoutMs - this.counted;
        if (UU <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const jU = Math.min(UU, 5e3);
        this.step = {
          at: this.now(),
          ms: jU
        }, this.arm(jU, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(UU, jU) {
        this.timer = setTimeout((() => {
          this.timer = null, jU()
        }), UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);