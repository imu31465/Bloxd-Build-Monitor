export const id = 51;
export const ids = [51];
export const modules = {
  55316: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => gJ,
      pageModelPool: () => jJ
    });
    var eJ = cJ(2414),
      sJ = cJ(37619),
      nJ = cJ(42654),
      WJ = cJ(4145),
      PJ = cJ(5166),
      xJ = cJ(5180),
      FJ = cJ(336),
      iJ = cJ(4095),
      hJ = cJ(42801),
      SJ = cJ(42810),
      RJ = cJ(37587),
      CJ = cJ(42911);
    class tJ {
      constructor(JJ) {
        this.opts = JJ, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let ZJ = 0; ZJ < Math.max(1, JJ.count); ZJ++) this.slots.push({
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
        return this.queue.length + this.slots.filter((JJ => null !== JJ.job)).length
      }
      build(JJ, ZJ) {
        return null !== this.stopped ? Promise.resolve((0, SJ.p)(JJ, this.stopped)) : new Promise((cJ => {
          this.queue.push({
            word: JJ,
            glb: ZJ,
            attempts: 0,
            resolve: cJ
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
        const JJ = this.resting && 0 === this.queue.length;
        for (const ZJ of this.slots) {
          if (null !== this.stopped) return;
          if (ZJ.gaveUp || ZJ.starting) continue;
          if (null === ZJ.worker) {
            JJ || this.start(ZJ);
            continue
          }
          if (JJ) {
            null === ZJ.job && this.end(ZJ);
            continue
          }
          const cJ = null === ZJ.job ? this.queue.shift() : void 0;
          void 0 !== cJ && this.run(ZJ, ZJ.worker, cJ)
        }
      }
      start(JJ) {
        if (JJ.losses >= 6) return JJ.gaveUp = !0, void(this.slots.every((JJ => JJ.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        JJ.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((ZJ => {
          let [cJ, eJ] = ZJ;
          null === this.stopped && this.launch(JJ, cJ, eJ)
        }), (JJ => {
          this.fail(JJ)
        }))
      }
      launch(JJ, ZJ, cJ) {
        let eJ;
        try {
          eJ = ZJ()
        } catch (sJ) {
          return void this.lose(JJ, `a model worker could not be created (${String(sJ)})`)
        }
        JJ.worker = eJ, JJ.timer = new CJ.i(3e4, (ZJ => {
          JJ.timer = null, this.lose(JJ, `a model worker did not start: ${(0,CJ.k)(ZJ)}`)
        }), void 0, this.opts.visibility), eJ.onmessage = ZJ => {
          let {
            data: cJ
          } = ZJ;
          this.answered(JJ, cJ)
        }, eJ.onerror = ZJ => {
          this.lose(JJ, JJ.starting ? `a model worker failed to start: ${ZJ.message}` : `a model worker failed: ${ZJ.message}`)
        }, eJ.postMessage({
          type: "start",
          module: cJ
        })
      }
      end(JJ) {
        const ZJ = JJ.worker;
        null !== ZJ && (ZJ.onmessage = null, ZJ.onerror = null, ZJ.terminate()), JJ.worker = null, JJ.startedAt = void 0
      }
      clearTimer(JJ) {
        var ZJ;
        null === (ZJ = JJ.timer) || void 0 === ZJ || ZJ.cancel(), JJ.timer = null
      }
      answered(JJ, ZJ) {
        if ("lost" === ZJ.type) return void this.lose(JJ, ZJ.reason);
        if (JJ.starting) return "started" !== ZJ.type ? void this.lose(JJ, `a model worker answered ${ZJ.type} before it started`) : (this.clearTimer(JJ), JJ.starting = !1, JJ.startedAt = performance.now(), void this.pump());
        const cJ = JJ.job;
        null !== cJ && "started" !== ZJ.type && ZJ.seq === JJ.seq && ("trapped" !== ZJ.type ? (JJ.job = null, JJ.losses = 0, this.jobLosses = 0, cJ.resolve(new Uint8Array(ZJ.record)), this.pump()) : this.lose(JJ, ZJ.trap))
      }
      run(JJ, ZJ, cJ) {
        const eJ = this.nextSeq++;
        JJ.seq = eJ, JJ.job = cJ, cJ.attempts++;
        const sJ = cJ.glb.slice();
        ZJ.postMessage({
          type: "job",
          seq: eJ,
          word: cJ.word,
          glb: sJ.buffer
        }, [sJ.buffer])
      }
      lose(JJ, ZJ) {
        this.clearTimer(JJ), void 0 !== JJ.startedAt && performance.now() - JJ.startedAt >= 6e4 && (JJ.losses = 0), this.end(JJ), JJ.starting = !1;
        const cJ = JJ.job;
        JJ.job = null, null === cJ && JJ.losses++, this.opts.onWorkerLost(ZJ), null !== cJ && (cJ.attempts < 2 ? this.queue.unshift(cJ) : cJ.resolve((0, SJ.n)(cJ.word, ZJ)), 0 === (cJ.word & hJ.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(JJ) {
        if (null !== this.stopped) return;
        this.stopped = null === JJ ? "the model workers stopped" : `the model workers could not start: ${(0,RJ.k)(JJ)}`;
        const ZJ = this.stopped,
          cJ = JJ => {
            JJ.resolve((0, SJ.p)(JJ.word, ZJ))
          };
        for (const sJ of this.slots) {
          var eJ;
          this.clearTimer(sJ), null === (eJ = sJ.worker) || void 0 === eJ || eJ.terminate(), sJ.worker = null, null !== sJ.job && cJ(sJ.job), sJ.job = null
        }
        this.queue.splice(0).forEach(cJ), null !== JJ && this.opts.onUnavailable(JJ)
      }
    }
    const gJ = [...eJ.s, 5e3, 15e3, 3e4];
    let pJ = null;
    const qJ = new Set;

    function jJ(JJ) {
      return qJ.add(JJ), pJ ??= function() {
        let JJ = "fix" === (0, xJ.m)() || (0, xJ.h)() || (0, PJ.l)() || (0, WJ.j)() ? 1 : (ZJ = navigator.hardwareConcurrency, hJ = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, ZJ > 2 && !(0, iJ.s)(hJ) ? 2 : 1);
        var ZJ, hJ;
        const SJ = new tJ({
          module: (0, sJ.d)(nJ.e, {
            delays: gJ,
            onRetry: (JJ, ZJ) => {
              pJ === SJ && IJ((cJ => {
                cJ.onModuleRetry(JJ, ZJ)
              }))
            }
          }),
          loadWorker: async () => {
            const [JJ] = await Promise.all([cJ.e(52).then((() => cJ(65104))), (0, FJ.p)()]);
            return JJ.createModelWorker
          },
          count: JJ,
          onUnavailable: JJ => {
            if (pJ === SJ) {
              pJ = null;
              const ZJ = function(JJ) {
                return JJ instanceof eJ.b ? [nJ.e.url().href] : void 0
              }(JJ);
              IJ((cJ => {
                cJ.onUnavailable(JJ, ZJ)
              }))
            }
          },
          onWorkerLost: JJ => {
            pJ === SJ && IJ((ZJ => {
              ZJ.onWorkerLost(JJ)
            }))
          }
        });
        return SJ
      }(), {
        pool: pJ,
        unlisten: () => {
          qJ.delete(JJ)
        }
      }
    }

    function IJ(JJ) {
      for (const cJ of [...qJ]) try {
        JJ(cJ)
      } catch (ZJ) {
        console.error("[pageModelPool] a listener threw", ZJ)
      }
    }
  },
  42911: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      f: () => eJ,
      i: () => PJ,
      k: () => WJ
    });
    const eJ = 12e4,
      sJ = 3e4,
      nJ = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: JJ => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", JJ), () => {
          document.removeEventListener("visibilitychange", JJ)
        })
      };

    function WJ(JJ) {
      return `it sent no start within ${Math.round(JJ)} ms`
    }
    class PJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nJ;
        this.timeoutMs = JJ, this.onTimeout = ZJ, this.now = cJ, this.visibility = eJ, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = eJ.listen((() => {
          this.onVisibility()
        })), eJ.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const JJ = this.step;
        return null === JJ ? 0 : Math.min(this.now() - JJ.at, JJ.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const JJ = this.timeoutMs - this.counted;
        if (JJ <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ZJ = Math.min(JJ, 5e3);
        this.step = {
          at: this.now(),
          ms: ZJ
        }, this.arm(ZJ, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(JJ, ZJ) {
        this.timer = setTimeout((() => {
          this.timer = null, ZJ()
        }), JJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);