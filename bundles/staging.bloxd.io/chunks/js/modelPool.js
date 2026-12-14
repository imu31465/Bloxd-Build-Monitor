export const id = 57;
export const ids = [57];
export const modules = {
  55820: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => GY,
      MODELS_MODULE_RETRY_DELAYS_MS: () => DY,
      pageModelPool: () => mY
    });
    var lY = bY(3230),
      HY = bY(43262),
      vY = bY(43219),
      qY = bY(5570),
      BY = bY(5694),
      VY = bY(2993),
      yY = bY(6534),
      pY = bY(6546),
      ZY = bY(1021),
      fY = bY(2989),
      CY = bY(41190),
      oY = bY(41197),
      FY = bY(40810),
      xY = bY(43368);
    class KY {
      constructor(YY) {
        var QY;
        this.opts = YY, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (QY = YY.idleEndMs) && void 0 !== QY ? QY : null;
        for (let bY = 0; bY < Math.max(1, YY.count); bY++) this.slots.push({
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
        return this.queue.length + this.slots.filter((YY => null !== YY.job)).length
      }
      build(YY, QY) {
        return null !== this.stopped ? Promise.resolve((0, oY.o)(YY, this.stopped)) : new Promise((bY => {
          this.queue.push({
            word: YY,
            glb: QY,
            attempts: 0,
            resolve: bY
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
        const YY = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const QY of this.slots) {
          if (null !== this.stopped) return;
          if (QY.gaveUp || QY.starting) continue;
          if (null === QY.worker) {
            YY || null !== QY.retry || this.start(QY);
            continue
          }
          if (YY) {
            null === QY.job && this.end(QY);
            continue
          }
          const bY = null === QY.job ? this.queue.shift() : void 0;
          void 0 !== bY && this.run(QY, QY.worker, bY)
        }
      }
      followIdle() {
        const {
          idleEndMs: YY
        } = this;
        null !== YY && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), YY)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(YY) {
        if (YY.losses >= 6) return YY.gaveUp = !0, void(this.slots.every((YY => YY.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        YY.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((QY => {
          let [bY, lY] = QY;
          null === this.stopped && this.launch(YY, bY, lY)
        }), (YY => {
          this.fail(YY)
        }))
      }
      launch(YY, QY, bY) {
        let lY;
        try {
          lY = QY()
        } catch (HY) {
          return void this.lose(YY, `a model worker could not be created (${String(HY)})`)
        }
        YY.worker = lY, YY.timer = new xY.j(3e4, (QY => {
          YY.timer = null, this.lose(YY, `a model worker did not start: ${(0,xY.k)(QY)}`)
        }), void 0, this.opts.visibility), lY.onmessage = QY => {
          let {
            data: bY
          } = QY;
          this.answered(YY, bY)
        }, lY.onerror = QY => {
          this.lose(YY, YY.starting ? `a model worker failed to start: ${QY.message}` : `a model worker failed: ${QY.message}`)
        }, lY.postMessage({
          type: "start",
          module: bY
        })
      }
      end(YY) {
        const QY = YY.worker;
        null !== QY && (QY.onmessage = null, QY.onerror = null, QY.terminate()), YY.worker = null, YY.startedAt = void 0
      }
      clearTimer(YY) {
        var QY;
        null === (QY = YY.timer) || void 0 === QY || QY.cancel(), YY.timer = null, null !== YY.retry && (clearTimeout(YY.retry), YY.retry = null)
      }
      answered(YY, QY) {
        if ("lost" === QY.type) return void this.lose(YY, QY.reason);
        if (YY.starting) return "started" !== QY.type ? void this.lose(YY, `a model worker answered ${QY.type} before it started`) : (this.clearTimer(YY), YY.starting = !1, YY.startedAt = performance.now(), void this.pump());
        const bY = YY.job;
        null !== bY && "started" !== QY.type && QY.seq === YY.seq && ("trapped" !== QY.type ? (YY.job = null, YY.losses = 0, this.jobLosses = 0, bY.resolve(new Uint8Array(QY.record)), this.pump()) : this.lose(YY, QY.trap))
      }
      run(YY, QY, bY) {
        const lY = this.nextSeq++;
        YY.seq = lY, YY.job = bY, bY.attempts++;
        const HY = bY.glb.slice();
        QY.postMessage({
          type: "job",
          seq: lY,
          word: bY.word,
          glb: HY.buffer
        }, [HY.buffer])
      }
      lose(YY, QY) {
        this.clearTimer(YY), void 0 !== YY.startedAt && performance.now() - YY.startedAt >= 6e4 && (YY.losses = 0), this.end(YY), YY.starting = !1;
        const bY = YY.job;
        YY.job = null, null === bY && (YY.losses++, this.backOff(YY)), this.opts.onWorkerLost(QY), null !== bY && (bY.attempts < 2 ? this.queue.unshift(bY) : bY.resolve((0, oY.k)(bY.word, QY)), 0 === (bY.word & CY.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(YY) {
        if (null === this.idleEndMs || YY.losses >= 6) return;
        const QY = Math.min(1e3 * 2 ** (YY.losses - 1), 8e3);
        YY.retry = setTimeout((() => {
          YY.retry = null, this.pump()
        }), QY)
      }
      fail(YY) {
        if (null !== this.stopped) return;
        this.stopped = null === YY ? "the model workers stopped" : `the model workers could not start: ${(0,FY.j)(YY)}`;
        const QY = this.stopped;
        this.clearIdleTimer();
        const bY = YY => {
          YY.resolve((0, oY.o)(YY.word, QY))
        };
        for (const HY of this.slots) {
          var lY;
          this.clearTimer(HY), null === (lY = HY.worker) || void 0 === lY || lY.terminate(), HY.worker = null, null !== HY.job && bY(HY.job), HY.job = null
        }
        this.queue.splice(0).forEach(bY), null !== YY && this.opts.onUnavailable(YY)
      }
    }
    var eY = bY(43234);
    const DY = [...lY.o, 5e3, 15e3, 3e4],
      GY = 15e3;
    let AY = null;
    const LY = new Set;

    function mY(YY) {
      return LY.add(YY), AY ??= function() {
        let YY = "fix" === (0, pY.n)() || (0, pY.g)() || (0, yY.i)() || (0, BY.e)() || (0, VY.h)() ? 1 : (QY = navigator.hardwareConcurrency, CY = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, QY > 2 && !(0, fY.t)(CY) ? 2 : 1);
        var QY, CY;
        (0, eY.d)(), (0, eY.f)();
        const oY = new KY({
          module: (0, HY.i)(vY.d, {
            delays: DY,
            onRetry: (YY, QY) => {
              AY === oY && PY((bY => {
                bY.onModuleRetry(YY, QY)
              }))
            }
          }),
          loadWorker: async () => {
            const [YY] = await Promise.all([bY.e(58).then((() => bY(66462))), (0, ZY.k)()]);
            return YY.createModelWorker
          },
          count: YY,
          idleEndMs: (0, qY.g)() ? GY : null,
          onUnavailable: YY => {
            if (AY === oY) {
              AY = null;
              const QY = function(YY) {
                return YY instanceof lY.e ? [vY.d.url().href] : void 0
              }(YY);
              PY((bY => {
                bY.onUnavailable(YY, QY)
              }))
            }
          },
          onWorkerLost: YY => {
            AY === oY && PY((QY => {
              QY.onWorkerLost(YY)
            }))
          }
        });
        return oY
      }(), {
        pool: AY,
        unlisten: () => {
          LY.delete(YY)
        }
      }
    }

    function PY(YY) {
      for (const bY of [...LY]) try {
        YY(bY)
      } catch (QY) {
        console.error("[pageModelPool] a listener threw", QY)
      }
    }
  },
  43368: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      i: () => lY,
      j: () => BY,
      k: () => qY
    });
    const lY = 12e4,
      HY = 3e4,
      vY = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: YY => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", YY), () => {
          document.removeEventListener("visibilitychange", YY)
        })
      };

    function qY(YY) {
      return `it sent no start within ${Math.round(YY)} ms`
    }
    class BY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vY;
        this.timeoutMs = YY, this.onTimeout = QY, this.now = bY, this.visibility = lY, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = lY.listen((() => {
          this.onVisibility()
        })), lY.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const YY = this.step;
        return null === YY ? 0 : Math.min(this.now() - YY.at, YY.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const YY = this.timeoutMs - this.counted;
        if (YY <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const QY = Math.min(YY, 5e3);
        this.step = {
          at: this.now(),
          ms: QY
        }, this.arm(QY, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(YY, QY) {
        this.timer = setTimeout((() => {
          this.timer = null, QY()
        }), YY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);