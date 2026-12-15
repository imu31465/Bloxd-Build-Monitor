export const id = 57;
export const ids = [57];
export const modules = {
  55503: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => KO,
      MODELS_MODULE_RETRY_DELAYS_MS: () => RO,
      pageModelPool: () => fO
    });
    var kO = EO(3174),
      LO = EO(42943),
      zO = EO(42899),
      nO = EO(5445),
      dO = EO(5580),
      BO = EO(2908),
      HO = EO(6359),
      QO = EO(6368),
      hO = EO(910),
      VO = EO(2900),
      tO = EO(40858),
      gO = EO(40867),
      wO = EO(40445),
      bO = EO(43058);
    class DO {
      constructor(OO) {
        var yO;
        this.opts = OO, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (yO = OO.idleEndMs) && void 0 !== yO ? yO : null;
        for (let EO = 0; EO < Math.max(1, OO.count); EO++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null
        });
        this.pump()
      }
      get pending() {
        return this.queue.length + this.slots.filter((OO => null !== OO.job)).length
      }
      build(OO, yO) {
        return null !== this.stopped ? Promise.resolve((0, gO.p)(OO, this.stopped)) : new Promise((EO => {
          this.queue.push({
            word: OO,
            glb: yO,
            attempts: 0,
            resolve: EO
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
        this.followIdle();
        const OO = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const yO of this.slots) {
          if (null !== this.stopped) return;
          if (yO.gaveUp || yO.starting) continue;
          if (null === yO.worker) {
            OO || null !== yO.retry || this.start(yO);
            continue
          }
          if (OO) {
            null === yO.job && this.end(yO);
            continue
          }
          const EO = null === yO.job ? this.queue.shift() : void 0;
          void 0 !== EO && this.run(yO, yO.worker, EO)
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
        OO.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((yO => {
          let [EO, kO] = yO;
          null === this.stopped && this.launch(OO, EO, kO)
        }), (OO => {
          this.fail(OO)
        }))
      }
      launch(OO, yO, EO) {
        let kO;
        try {
          kO = yO()
        } catch (LO) {
          return void this.lose(OO, `a model worker could not be created (${String(LO)})`)
        }
        OO.worker = kO, OO.timer = new bO.j(3e4, (yO => {
          OO.timer = null, this.lose(OO, `a model worker did not start: ${(0,bO.k)(yO)}`)
        }), void 0, this.opts.visibility), kO.onmessage = yO => {
          let {
            data: EO
          } = yO;
          this.answered(OO, EO)
        }, kO.onerror = yO => {
          this.lose(OO, OO.starting ? `a model worker failed to start: ${yO.message}` : `a model worker failed: ${yO.message}`)
        }, kO.postMessage({
          type: "start",
          module: EO
        })
      }
      end(OO) {
        const yO = OO.worker;
        null !== yO && (yO.onmessage = null, yO.onerror = null, yO.terminate()), OO.worker = null, OO.startedAt = void 0
      }
      clearTimer(OO) {
        var yO;
        null === (yO = OO.timer) || void 0 === yO || yO.cancel(), OO.timer = null, null !== OO.retry && (clearTimeout(OO.retry), OO.retry = null)
      }
      answered(OO, yO) {
        if ("lost" === yO.type) return void this.lose(OO, yO.reason);
        if (OO.starting) return "started" !== yO.type ? void this.lose(OO, `a model worker answered ${yO.type} before it started`) : (this.clearTimer(OO), OO.starting = !1, OO.startedAt = performance.now(), void this.pump());
        const EO = OO.job;
        null !== EO && "started" !== yO.type && yO.seq === OO.seq && ("trapped" !== yO.type ? (OO.job = null, OO.losses = 0, this.jobLosses = 0, EO.resolve(new Uint8Array(yO.record)), this.pump()) : this.lose(OO, yO.trap))
      }
      run(OO, yO, EO) {
        const kO = this.nextSeq++;
        OO.seq = kO, OO.job = EO, EO.attempts++;
        const LO = EO.glb.slice();
        yO.postMessage({
          type: "job",
          seq: kO,
          word: EO.word,
          glb: LO.buffer
        }, [LO.buffer])
      }
      lose(OO, yO) {
        this.clearTimer(OO), void 0 !== OO.startedAt && performance.now() - OO.startedAt >= 6e4 && (OO.losses = 0), this.end(OO), OO.starting = !1;
        const EO = OO.job;
        OO.job = null, null === EO && (OO.losses++, this.backOff(OO)), this.opts.onWorkerLost(yO), null !== EO && (EO.attempts < 2 ? this.queue.unshift(EO) : EO.resolve((0, gO.m)(EO.word, yO)), 0 === (EO.word & tO.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(OO) {
        if (null === this.idleEndMs || OO.losses >= 6) return;
        const yO = Math.min(1e3 * 2 ** (OO.losses - 1), 8e3);
        OO.retry = setTimeout((() => {
          OO.retry = null, this.pump()
        }), yO)
      }
      fail(OO) {
        if (null !== this.stopped) return;
        this.stopped = null === OO ? "the model workers stopped" : `the model workers could not start: ${(0,wO.f)(OO)}`;
        const yO = this.stopped;
        this.clearIdleTimer();
        const EO = OO => {
          OO.resolve((0, gO.p)(OO.word, yO))
        };
        for (const LO of this.slots) {
          var kO;
          this.clearTimer(LO), null === (kO = LO.worker) || void 0 === kO || kO.terminate(), LO.worker = null, null !== LO.job && EO(LO.job), LO.job = null
        }
        this.queue.splice(0).forEach(EO), null !== OO && this.opts.onUnavailable(OO)
      }
    }
    var UO = EO(42917);
    const RO = [...kO.p, 5e3, 15e3, 3e4],
      KO = 15e3;
    let cO = null;
    const FO = new Set;

    function fO(OO) {
      return FO.add(OO), cO ??= function() {
        let OO = "fix" === (0, QO.o)() || (0, QO.f)() || (0, HO.n)() || (0, dO.f)() || (0, BO.h)() ? 1 : (yO = navigator.hardwareConcurrency, tO = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, yO > 2 && !(0, VO.t)(tO) ? 2 : 1);
        var yO, tO;
        (0, UO.c)(), (0, UO.d)();
        const gO = new DO({
          module: (0, LO.f)(zO.c, {
            delays: RO,
            onRetry: (OO, yO) => {
              cO === gO && GO((EO => {
                EO.onModuleRetry(OO, yO)
              }))
            }
          }),
          loadWorker: async () => {
            const [OO] = await Promise.all([EO.e(58).then((() => EO(65996))), (0, hO.l)()]);
            return OO.createModelWorker
          },
          count: OO,
          idleEndMs: (0, nO.h)() ? KO : null,
          onUnavailable: OO => {
            if (cO === gO) {
              cO = null;
              const yO = function(OO) {
                return OO instanceof kO.d ? [zO.c.url().href] : void 0
              }(OO);
              GO((EO => {
                EO.onUnavailable(OO, yO)
              }))
            }
          },
          onWorkerLost: OO => {
            cO === gO && GO((yO => {
              yO.onWorkerLost(OO)
            }))
          }
        });
        return gO
      }(), {
        pool: cO,
        unlisten: () => {
          FO.delete(OO)
        }
      }
    }

    function GO(OO) {
      for (const EO of [...FO]) try {
        OO(EO)
      } catch (yO) {
        console.error("[pageModelPool] a listener threw", yO)
      }
    }
  },
  43058: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      i: () => kO,
      j: () => dO,
      k: () => nO
    });
    const kO = 12e4,
      LO = 3e4,
      zO = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: OO => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", OO), () => {
          document.removeEventListener("visibilitychange", OO)
        })
      };

    function nO(OO) {
      return `it sent no start within ${Math.round(OO)} ms`
    }
    class dO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO;
        this.timeoutMs = OO, this.onTimeout = yO, this.now = EO, this.visibility = kO, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kO.listen((() => {
          this.onVisibility()
        })), kO.hidden() || this.next()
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
        const yO = Math.min(OO, 5e3);
        this.step = {
          at: this.now(),
          ms: yO
        }, this.arm(yO, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(OO, yO) {
        this.timer = setTimeout((() => {
          this.timer = null, yO()
        }), OO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);