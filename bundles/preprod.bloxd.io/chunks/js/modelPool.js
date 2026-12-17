export const id = 62;
export const ids = [62];
export const modules = {
  56587: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => AO,
      MODELS_MODULE_RETRY_DELAYS_MS: () => sO,
      pageModelPool: () => eO
    });
    var TO = MO(3338),
      SO = MO(43905),
      HO = MO(3330),
      IO = MO(43866),
      uO = MO(5733),
      kO = MO(5887),
      aO = MO(5891),
      QO = MO(3099),
      LO = MO(6846),
      gO = MO(6857),
      zO = MO(957),
      EO = MO(3096),
      PO = MO(41589),
      xO = MO(41598);
    const XO = 16 * MO(41160).d;
    class pO {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(OO) {
        this.stats = null, this.wasmMemoriesBefore = OO, this.launches++
      }
      posted(OO) {
        this.stats = OO
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      xL(OO, DO) {
        const {
          stats: MO,
          wasmMemoriesBefore: TO,
          launches: SO,
          builds: HO,
          buildMs: IO
        } = this;
        return null === MO ? null : {
          slot: OO,
          live: DO,
          wasmMemoriesBefore: TO,
          launches: SO,
          builds: HO,
          buildMs: IO,
          stats: MO
        }
      }
    }
    var wO = MO(41164),
      CO = MO(44023);
    class ZO {
      constructor(OO) {
        var DO;
        this.opts = OO, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (DO = OO.idleEndMs) && void 0 !== DO ? DO : null;
        for (let MO = 0; MO < Math.max(1, OO.count); MO++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new pO
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((OO => null !== OO.job)).length
      }
      build(OO, DO) {
        return null !== this.stopped ? Promise.resolve((0, xO.u)(OO, this.stopped)) : new Promise((MO => {
          this.queue.push({
            word: OO,
            glb: DO,
            attempts: 0,
            resolve: MO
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
        return this.slots.flatMap(((OO, DO) => {
          var MO;
          return null !== (MO = OO.memory.xL(DO, null !== OO.worker)) && void 0 !== MO ? MO : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const OO = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const DO of this.slots) {
          if (null !== this.stopped) return;
          if (DO.gaveUp || DO.starting) continue;
          if (null === DO.worker) {
            OO || null !== DO.retry || this.start(DO);
            continue
          }
          if (OO) {
            null === DO.job && this.end(DO);
            continue
          }
          const MO = null === DO.job ? this.queue.shift() : void 0;
          void 0 !== MO && this.run(DO, DO.worker, MO)
        }
      }
      followIdle() {
        const {
          idleEndMs: OO
        } = this;
        null !== OO && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), OO)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(OO) {
        if (OO.losses >= 6) return OO.gaveUp = !0, void(this.slots.every((OO => OO.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        OO.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((DO => {
          let [MO, TO] = DO;
          null === this.stopped && this.launch(OO, MO, TO)
        }), (OO => {
          this.fail(OO)
        }))
      }
      launch(OO, DO, MO) {
        var TO, SO, HO, IO;
        let uO;
        const kO = null !== (TO = null === (SO = (HO = this.opts).wasmMemoriesBefore) || void 0 === SO ? void 0 : SO.call(HO)) && void 0 !== TO ? TO : -1;
        try {
          uO = DO()
        } catch (aO) {
          return void this.lose(OO, `a model worker could not be created (${String(aO)})`)
        }
        OO.worker = uO, OO.memory.launched(kO), OO.timer = new CO.l(3e4, (DO => {
          OO.timer = null, this.lose(OO, `a model worker did not start: ${(0,CO.m)(DO)}`)
        }), void 0, this.opts.visibility), uO.onmessage = DO => {
          let {
            data: MO
          } = DO;
          this.answered(OO, MO)
        }, uO.onerror = DO => {
          this.lose(OO, OO.starting ? `a model worker failed to start: ${DO.message}` : `a model worker failed: ${DO.message}`)
        }, uO.postMessage({
          type: "start",
          module: MO,
          reserveBytes: null !== (IO = this.opts.reserveBytes) && void 0 !== IO ? IO : 0
        })
      }
      end(OO) {
        const DO = OO.worker;
        null !== DO && (DO.onmessage = null, DO.onerror = null, DO.terminate()), OO.worker = null, OO.startedAt = void 0
      }
      clearTimer(OO) {
        var DO;
        null === (DO = OO.timer) || void 0 === DO || DO.cancel(), OO.timer = null, null !== OO.retry && (clearTimeout(OO.retry), OO.retry = null)
      }
      answered(OO, DO) {
        if ("lost" === DO.type) return void this.lose(OO, DO.reason);
        if ("memory" === DO.type) return void OO.memory.posted(DO.stats);
        if (OO.starting) return "started" !== DO.type ? void this.lose(OO, `a model worker answered ${DO.type} before it started`) : (this.clearTimer(OO), OO.starting = !1, OO.startedAt = performance.now(), void this.pump());
        const MO = OO.job;
        null !== MO && "started" !== DO.type && DO.seq === OO.seq && ("trapped" !== DO.type ? (OO.job = null, OO.memory.jobBuilt(), OO.losses = 0, this.jobLosses = 0, MO.resolve(new Uint8Array(DO.record)), this.pump()) : this.lose(OO, DO.trap))
      }
      run(OO, DO, MO) {
        const TO = this.nextSeq++;
        OO.seq = TO, OO.job = MO, MO.attempts++;
        const SO = MO.glb.slice();
        OO.memory.jobSent(), DO.postMessage({
          type: "job",
          seq: TO,
          word: MO.word,
          glb: SO.buffer
        }, [SO.buffer])
      }
      lose(OO, DO) {
        this.clearTimer(OO), void 0 !== OO.startedAt && performance.now() - OO.startedAt >= 6e4 && (OO.losses = 0), this.end(OO), OO.starting = !1;
        const MO = OO.job;
        OO.job = null, null === MO && (OO.losses++, this.backOff(OO)), this.opts.onWorkerLost(DO), null !== MO && (MO.attempts < 2 ? this.queue.unshift(MO) : MO.resolve((0, xO.s)(MO.word, DO)), 0 === (MO.word & PO.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(OO) {
        if (null === this.idleEndMs || OO.losses >= 6) return;
        const DO = Math.min(1e3 * 2 ** (OO.losses - 1), 8e3);
        OO.retry = setTimeout((() => {
          OO.retry = null, this.pump()
        }), DO)
      }
      fail(OO) {
        if (null !== this.stopped) return;
        this.stopped = null === OO ? "the model workers stopped" : `the model workers could not start: ${(0,wO.l)(OO)}`;
        const DO = this.stopped;
        this.clearIdleTimer();
        const MO = OO => {
          OO.resolve((0, xO.u)(OO.word, DO))
        };
        for (const SO of this.slots) {
          var TO;
          this.clearTimer(SO), null === (TO = SO.worker) || void 0 === TO || TO.terminate(), SO.worker = null, null !== SO.job && MO(SO.job), SO.job = null
        }
        this.queue.splice(0).forEach(MO), null !== OO && this.opts.onUnavailable(OO)
      }
    }
    var KO = MO(43880),
      UO = MO(56572);
    const sO = [...TO.o, 5e3, 15e3, 3e4],
      AO = 15e3;
    let RO = null;
    const jO = new Set;

    function eO(OO) {
      return jO.add(OO), RO ??= function() {
        let OO = "fix" === (0, gO.q)() || (0, gO.g)() || (0, LO.l)() || (0, aO.h)() || (0, QO.k)() ? 1 : (DO = navigator.hardwareConcurrency, PO = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, DO > 2 && !(0, EO.w)(PO) ? 2 : 1);
        var DO, PO;
        (0, KO.d)(), (0, KO.e)();
        const xO = new ZO({
          module: (0, SO.k)(IO.c, {
            delays: sO,
            onRetry: (OO, DO) => {
              RO === xO && yO((MO => {
                MO.onModuleRetry(OO, DO)
              }))
            }
          }),
          loadWorker: async () => {
            const [OO] = await Promise.all([MO.e(63).then((() => MO(67285))), (0, zO.j)()]);
            return OO.createModelWorker
          },
          count: OO,
          idleEndMs: (0, uO.k)() ? AO : null,
          reserveBytes: (0, kO.g)() ? XO : 0,
          wasmMemoriesBefore: () => ((0, HO.L)() ? 1 : 0) + (0, UO.g)(),
          onUnavailable: OO => {
            if (RO === xO) {
              RO = null;
              const DO = function(OO) {
                return OO instanceof TO.e ? [IO.c.url().href] : void 0
              }(OO);
              yO((MO => {
                MO.onUnavailable(OO, DO)
              }))
            }
          },
          onWorkerLost: OO => {
            RO === xO && yO((DO => {
              DO.onWorkerLost(OO)
            }))
          }
        });
        return xO
      }(), {
        pool: RO,
        unlisten: () => {
          jO.delete(OO)
        }
      }
    }

    function yO(OO) {
      for (const MO of [...jO]) try {
        OO(MO)
      } catch (DO) {
        console.error("[pageModelPool] a listener threw", DO)
      }
    }
  },
  56572: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => SO
    });
    let TO = 0;

    function SO() {
      return TO
    }

    function HO(OO) {
      TO++;
      let DO = !1;
      const MO = OO.terminate.bind(OO);
      return OO.terminate = () => {
        DO || (DO = !0, TO--), MO()
      }, OO
    }
  },
  44023: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => TO,
      l: () => uO,
      m: () => IO
    });
    const TO = 12e4,
      SO = 3e4,
      HO = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: OO => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", OO), () => {
          document.removeEventListener("visibilitychange", OO)
        })
      };

    function IO(OO) {
      return `it sent no start within ${Math.round(OO)} ms`
    }
    class uO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HO;
        this.timeoutMs = OO, this.onTimeout = DO, this.now = MO, this.visibility = TO, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = TO.listen((() => {
          this.onVisibility()
        })), TO.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const OO = this.step;
        return null === OO ? 0 : Math.min(this.now() - OO.at, OO.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const OO = this.timeoutMs - this.counted;
        if (OO <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const DO = Math.min(OO, 5e3);
        this.step = {
          at: this.now(),
          ms: DO
        }, this.arm(DO, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(OO, DO) {
        this.timer = setTimeout((() => {
          this.timer = null, DO()
        }), OO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);