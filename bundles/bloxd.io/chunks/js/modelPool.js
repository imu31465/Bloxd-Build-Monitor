export const id = 56;
export const ids = [56];
export const modules = {
  57712: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => eU,
      pageModelPool: () => CU
    });
    var tU = FU(2869),
      aU = FU(39061),
      gU = FU(44484),
      pU = FU(4813),
      nU = FU(5882),
      NU = FU(5891),
      dU = FU(349),
      AU = FU(4435),
      oU = FU(39425),
      WU = FU(39433),
      KU = FU(39028),
      xU = FU(44593);
    class LU {
      constructor(UU) {
        this.opts = UU, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let uU = 0; uU < Math.max(1, UU.count); uU++) this.slots.push({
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
        return this.queue.length + this.slots.filter((UU => null !== UU.job)).length
      }
      build(UU, uU) {
        return null !== this.stopped ? Promise.resolve((0, WU.s)(UU, this.stopped)) : new Promise((FU => {
          this.queue.push({
            word: UU,
            glb: uU,
            attempts: 0,
            resolve: FU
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
        const UU = this.resting && 0 === this.queue.length;
        for (const uU of this.slots) {
          if (null !== this.stopped) return;
          if (uU.gaveUp || uU.starting) continue;
          if (null === uU.worker) {
            UU || this.start(uU);
            continue
          }
          if (UU) {
            null === uU.job && this.end(uU);
            continue
          }
          const FU = null === uU.job ? this.queue.shift() : void 0;
          void 0 !== FU && this.run(uU, uU.worker, FU)
        }
      }
      start(UU) {
        if (UU.losses >= 6) return UU.gaveUp = !0, void(this.slots.every((UU => UU.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        UU.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((uU => {
          let [FU, tU] = uU;
          null === this.stopped && this.launch(UU, FU, tU)
        }), (UU => {
          this.fail(UU)
        }))
      }
      launch(UU, uU, FU) {
        let tU;
        try {
          tU = uU()
        } catch (aU) {
          return void this.lose(UU, `a model worker could not be created (${String(aU)})`)
        }
        UU.worker = tU, UU.timer = new xU.e(3e4, (uU => {
          UU.timer = null, this.lose(UU, `a model worker did not start: ${(0,xU.h)(uU)}`)
        }), void 0, this.opts.visibility), tU.onmessage = uU => {
          let {
            data: FU
          } = uU;
          this.answered(UU, FU)
        }, tU.onerror = uU => {
          this.lose(UU, UU.starting ? `a model worker failed to start: ${uU.message}` : `a model worker failed: ${uU.message}`)
        }, tU.postMessage({
          type: "start",
          module: FU
        })
      }
      end(UU) {
        const uU = UU.worker;
        null !== uU && (uU.onmessage = null, uU.onerror = null, uU.terminate()), UU.worker = null, UU.startedAt = void 0
      }
      clearTimer(UU) {
        var uU;
        null === (uU = UU.timer) || void 0 === uU || uU.cancel(), UU.timer = null
      }
      answered(UU, uU) {
        if ("lost" === uU.type) return void this.lose(UU, uU.reason);
        if (UU.starting) return "started" !== uU.type ? void this.lose(UU, `a model worker answered ${uU.type} before it started`) : (this.clearTimer(UU), UU.starting = !1, UU.startedAt = performance.now(), void this.pump());
        const FU = UU.job;
        null !== FU && "started" !== uU.type && uU.seq === UU.seq && ("trapped" !== uU.type ? (UU.job = null, UU.losses = 0, this.jobLosses = 0, FU.resolve(new Uint8Array(uU.record)), this.pump()) : this.lose(UU, uU.trap))
      }
      run(UU, uU, FU) {
        const tU = this.nextSeq++;
        UU.seq = tU, UU.job = FU, FU.attempts++;
        const aU = FU.glb.slice();
        uU.postMessage({
          type: "job",
          seq: tU,
          word: FU.word,
          glb: aU.buffer
        }, [aU.buffer])
      }
      lose(UU, uU) {
        this.clearTimer(UU), void 0 !== UU.startedAt && performance.now() - UU.startedAt >= 6e4 && (UU.losses = 0), this.end(UU), UU.starting = !1;
        const FU = UU.job;
        UU.job = null, null === FU && UU.losses++, this.opts.onWorkerLost(uU), null !== FU && (FU.attempts < 2 ? this.queue.unshift(FU) : FU.resolve((0, WU.q)(FU.word, uU)), 0 === (FU.word & oU.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(UU) {
        if (null !== this.stopped) return;
        this.stopped = null === UU ? "the model workers stopped" : `the model workers could not start: ${(0,KU.m)(UU)}`;
        const uU = this.stopped,
          FU = UU => {
            UU.resolve((0, WU.s)(UU.word, uU))
          };
        for (const aU of this.slots) {
          var tU;
          this.clearTimer(aU), null === (tU = aU.worker) || void 0 === tU || tU.terminate(), aU.worker = null, null !== aU.job && FU(aU.job), aU.job = null
        }
        this.queue.splice(0).forEach(FU), null !== UU && this.opts.onUnavailable(UU)
      }
    }
    const eU = [...tU.s, 5e3, 15e3, 3e4];
    let bU = null;
    const qU = new Set;

    function CU(UU) {
      return qU.add(UU), bU ??= function() {
        let UU = "fix" === (0, NU.k)() || (0, NU.e)() || (0, nU.i)() || (0, pU.h)() ? 1 : (uU = navigator.hardwareConcurrency, oU = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, uU > 2 && !(0, AU.t)(oU) ? 2 : 1);
        var uU, oU;
        const WU = new LU({
          module: (0, aU.g)(gU.e, {
            delays: eU,
            onRetry: (UU, uU) => {
              bU === WU && vU((FU => {
                FU.onModuleRetry(UU, uU)
              }))
            }
          }),
          loadWorker: async () => {
            const [UU] = await Promise.all([FU.e(57).then((() => FU(67544))), (0, dU.n)()]);
            return UU.createModelWorker
          },
          count: UU,
          onUnavailable: UU => {
            if (bU === WU) {
              bU = null;
              const uU = function(UU) {
                return UU instanceof tU.c ? [gU.e.url().href] : void 0
              }(UU);
              vU((FU => {
                FU.onUnavailable(UU, uU)
              }))
            }
          },
          onWorkerLost: UU => {
            bU === WU && vU((uU => {
              uU.onWorkerLost(UU)
            }))
          }
        });
        return WU
      }(), {
        pool: bU,
        unlisten: () => {
          qU.delete(UU)
        }
      }
    }

    function vU(UU) {
      for (const FU of [...qU]) try {
        UU(FU)
      } catch (uU) {
        console.error("[pageModelPool] a listener threw", uU)
      }
    }
  },
  44593: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      d: () => tU,
      e: () => nU,
      h: () => pU
    });
    const tU = 12e4,
      aU = 3e4,
      gU = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: UU => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        })
      };

    function pU(UU) {
      return `it sent no start within ${Math.round(UU)} ms`
    }
    class nU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gU;
        this.timeoutMs = UU, this.onTimeout = uU, this.now = FU, this.visibility = tU, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = tU.listen((() => {
          this.onVisibility()
        })), tU.hidden() || this.next()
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
        const uU = Math.min(UU, 5e3);
        this.step = {
          at: this.now(),
          ms: uU
        }, this.arm(uU, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(UU, uU) {
        this.timer = setTimeout((() => {
          this.timer = null, uU()
        }), UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);