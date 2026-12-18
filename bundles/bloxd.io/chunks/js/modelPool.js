export const id = 62;
export const ids = [62];
export const modules = {
  56078: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Ke,
      MODELS_MODULE_RETRY_DELAYS_MS: () => je,
      pageModelPool: () => ke
    });
    var Me = Ne(3402),
      qe = Ne(43820),
      ye = Ne(3393),
      Ye = Ne(43766),
      te = Ne(5858),
      le = Ne(6009),
      se = Ne(6011),
      Qe = Ne(3152),
      xe = Ne(6877),
      Re = Ne(6891),
      Le = Ne(1014),
      me = Ne(3149),
      he = Ne(41553),
      ue = Ne(41555);
    const He = 16 * Ne(41098).d;
    class Xe {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(ee) {
        this.stats = null, this.wasmMemoriesBefore = ee, this.launches++
      }
      posted(ee) {
        this.stats = ee
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      Tx(ee, Pe) {
        const {
          stats: Ne,
          wasmMemoriesBefore: Me,
          launches: qe,
          builds: ye,
          buildMs: Ye
        } = this;
        return null === Ne ? null : {
          slot: ee,
          live: Pe,
          wasmMemoriesBefore: Me,
          launches: qe,
          builds: ye,
          buildMs: Ye,
          stats: Ne
        }
      }
    }
    var de = Ne(41100),
      Ve = Ne(43944);
    class Fe {
      constructor(ee) {
        var Pe;
        this.opts = ee, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (Pe = ee.idleEndMs) && void 0 !== Pe ? Pe : null;
        for (let Ne = 0; Ne < Math.max(1, ee.count); Ne++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new Xe
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((ee => null !== ee.job)).length
      }
      build(ee, Pe) {
        return null !== this.stopped ? Promise.resolve((0, ue.r)(ee, this.stopped)) : new Promise((Ne => {
          this.queue.push({
            word: ee,
            glb: Pe,
            attempts: 0,
            resolve: Ne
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
        return this.slots.flatMap(((ee, Pe) => {
          var Ne;
          return null !== (Ne = ee.memory.Tx(Pe, null !== ee.worker)) && void 0 !== Ne ? Ne : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const ee = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const Pe of this.slots) {
          if (null !== this.stopped) return;
          if (Pe.gaveUp || Pe.starting) continue;
          if (null === Pe.worker) {
            ee || null !== Pe.retry || this.start(Pe);
            continue
          }
          if (ee) {
            null === Pe.job && this.end(Pe);
            continue
          }
          const Ne = null === Pe.job ? this.queue.shift() : void 0;
          void 0 !== Ne && this.run(Pe, Pe.worker, Ne)
        }
      }
      followIdle() {
        const {
          idleEndMs: ee
        } = this;
        null !== ee && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), ee)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(ee) {
        if (ee.losses >= 6) return ee.gaveUp = !0, void(this.slots.every((ee => ee.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ee.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Pe => {
          let [Ne, Me] = Pe;
          null === this.stopped && this.launch(ee, Ne, Me)
        }), (ee => {
          this.fail(ee)
        }))
      }
      launch(ee, Pe, Ne) {
        var Me, qe, ye, Ye;
        let te;
        const le = null !== (Me = null === (qe = (ye = this.opts).wasmMemoriesBefore) || void 0 === qe ? void 0 : qe.call(ye)) && void 0 !== Me ? Me : -1;
        try {
          te = Pe()
        } catch (se) {
          return void this.lose(ee, `a model worker could not be created (${String(se)})`)
        }
        ee.worker = te, ee.memory.launched(le), ee.timer = new Ve.j(3e4, (Pe => {
          ee.timer = null, this.lose(ee, `a model worker did not start: ${(0,Ve.n)(Pe)}`)
        }), void 0, this.opts.visibility), te.onmessage = Pe => {
          let {
            data: Ne
          } = Pe;
          this.answered(ee, Ne)
        }, te.onerror = Pe => {
          this.lose(ee, ee.starting ? `a model worker failed to start: ${Pe.message}` : `a model worker failed: ${Pe.message}`)
        }, te.postMessage({
          type: "start",
          module: Ne,
          reserveBytes: null !== (Ye = this.opts.reserveBytes) && void 0 !== Ye ? Ye : 0
        })
      }
      end(ee) {
        const Pe = ee.worker;
        null !== Pe && (Pe.onmessage = null, Pe.onerror = null, Pe.terminate()), ee.worker = null, ee.startedAt = void 0
      }
      clearTimer(ee) {
        var Pe;
        null === (Pe = ee.timer) || void 0 === Pe || Pe.cancel(), ee.timer = null, null !== ee.retry && (clearTimeout(ee.retry), ee.retry = null)
      }
      answered(ee, Pe) {
        if ("lost" === Pe.type) return void this.lose(ee, Pe.reason);
        if ("memory" === Pe.type) return void ee.memory.posted(Pe.stats);
        if (ee.starting) return "started" !== Pe.type ? void this.lose(ee, `a model worker answered ${Pe.type} before it started`) : (this.clearTimer(ee), ee.starting = !1, ee.startedAt = performance.now(), void this.pump());
        const Ne = ee.job;
        null !== Ne && "started" !== Pe.type && Pe.seq === ee.seq && ("trapped" !== Pe.type ? (ee.job = null, ee.memory.jobBuilt(), ee.losses = 0, this.jobLosses = 0, Ne.resolve(new Uint8Array(Pe.record)), this.pump()) : this.lose(ee, Pe.trap))
      }
      run(ee, Pe, Ne) {
        const Me = this.nextSeq++;
        ee.seq = Me, ee.job = Ne, Ne.attempts++;
        const qe = Ne.glb.slice();
        ee.memory.jobSent(), Pe.postMessage({
          type: "job",
          seq: Me,
          word: Ne.word,
          glb: qe.buffer
        }, [qe.buffer])
      }
      lose(ee, Pe) {
        this.clearTimer(ee), void 0 !== ee.startedAt && performance.now() - ee.startedAt >= 6e4 && (ee.losses = 0), this.end(ee), ee.starting = !1;
        const Ne = ee.job;
        ee.job = null, null === Ne && (ee.losses++, this.backOff(ee)), this.opts.onWorkerLost(Pe), null !== Ne && (Ne.attempts < 2 ? this.queue.unshift(Ne) : Ne.resolve((0, ue.o)(Ne.word, Pe)), 0 === (Ne.word & he.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(ee) {
        if (null === this.idleEndMs || ee.losses >= 6) return;
        const Pe = Math.min(1e3 * 2 ** (ee.losses - 1), 8e3);
        ee.retry = setTimeout((() => {
          ee.retry = null, this.pump()
        }), Pe)
      }
      fail(ee) {
        if (null !== this.stopped) return;
        this.stopped = null === ee ? "the model workers stopped" : `the model workers could not start: ${(0,de.l)(ee)}`;
        const Pe = this.stopped;
        this.clearIdleTimer();
        const Ne = ee => {
          ee.resolve((0, ue.r)(ee.word, Pe))
        };
        for (const qe of this.slots) {
          var Me;
          this.clearTimer(qe), null === (Me = qe.worker) || void 0 === Me || Me.terminate(), qe.worker = null, null !== qe.job && Ne(qe.job), qe.job = null
        }
        this.queue.splice(0).forEach(Ne), null !== ee && this.opts.onUnavailable(ee)
      }
    }
    var Se = Ne(43788),
      Ze = Ne(56072);
    const je = [...Me.i, 5e3, 15e3, 3e4],
      Ke = 15e3;
    let ze = null;
    const We = new Set;

    function ke(ee) {
      return We.add(ee), ze ??= function() {
        let ee = "fix" === (0, Re.j)() || (0, Re.d)() || (0, xe.g)() || (0, se.j)() || (0, Qe.i)() ? 1 : (Pe = navigator.hardwareConcurrency, he = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Pe > 2 && !(0, me.w)(he) ? 2 : 1);
        var Pe, he;
        (0, Se.c)(), (0, Se.f)();
        const ue = new Fe({
          module: (0, qe.j)(Ye.e, {
            delays: je,
            onRetry: (ee, Pe) => {
              ze === ue && De((Ne => {
                Ne.onModuleRetry(ee, Pe)
              }))
            }
          }),
          loadWorker: async () => {
            const [ee] = await Promise.all([Ne.e(63).then((() => Ne(66746))), (0, Le.n)()]);
            return ee.createModelWorker
          },
          count: ee,
          idleEndMs: (0, te.i)() ? Ke : null,
          reserveBytes: (0, le.h)() ? He : 0,
          wasmMemoriesBefore: () => ((0, ye.N)() ? 1 : 0) + (0, Ze.e)(),
          onUnavailable: ee => {
            if (ze === ue) {
              ze = null;
              const Pe = function(ee) {
                return ee instanceof Me.b ? [Ye.e.url().href] : void 0
              }(ee);
              De((Ne => {
                Ne.onUnavailable(ee, Pe)
              }))
            }
          },
          onWorkerLost: ee => {
            ze === ue && De((Pe => {
              Pe.onWorkerLost(ee)
            }))
          }
        });
        return ue
      }(), {
        pool: ze,
        unlisten: () => {
          We.delete(ee)
        }
      }
    }

    function De(ee) {
      for (const Ne of [...We]) try {
        ee(Ne)
      } catch (Pe) {
        console.error("[pageModelPool] a listener threw", Pe)
      }
    }
  },
  56072: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      e: () => qe
    });
    let Me = 0;

    function qe() {
      return Me
    }

    function ye(ee) {
      Me++;
      let Pe = !1;
      const Ne = ee.terminate.bind(ee);
      return ee.terminate = () => {
        Pe || (Pe = !0, Me--), Ne()
      }, ee
    }
  },
  43944: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me,
      j: () => te,
      n: () => Ye
    });
    const Me = 12e4,
      qe = 3e4,
      ye = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ee => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        })
      };

    function Ye(ee) {
      return `it sent no start within ${Math.round(ee)} ms`
    }
    class te {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ye;
        this.timeoutMs = ee, this.onTimeout = Pe, this.now = Ne, this.visibility = Me, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Me.listen((() => {
          this.onVisibility()
        })), Me.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ee = this.step;
        return null === ee ? 0 : Math.min(this.now() - ee.at, ee.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ee = this.timeoutMs - this.counted;
        if (ee <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Pe = Math.min(ee, 5e3);
        this.step = {
          at: this.now(),
          ms: Pe
        }, this.arm(Pe, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ee, Pe) {
        this.timer = setTimeout((() => {
          this.timer = null, Pe()
        }), ee)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);