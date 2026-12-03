export const id = 56;
export const ids = [56];
export const modules = {
  57525: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => XI,
      pageModelPool: () => kI
    });
    var WI = sI(2872),
      QI = sI(38924),
      TI = sI(44287),
      eI = sI(4711),
      gI = sI(5833),
      MI = sI(5847),
      OI = sI(389),
      lI = sI(4369),
      AI = sI(39277),
      cI = sI(39286),
      zI = sI(38888),
      JI = sI(44391);
    class qI {
      constructor(II) {
        this.opts = II, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let RI = 0; RI < Math.max(1, II.count); RI++) this.slots.push({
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
        return this.queue.length + this.slots.filter((II => null !== II.job)).length
      }
      build(II, RI) {
        return null !== this.stopped ? Promise.resolve((0, cI.p)(II, this.stopped)) : new Promise((sI => {
          this.queue.push({
            word: II,
            glb: RI,
            attempts: 0,
            resolve: sI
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
        const II = this.resting && 0 === this.queue.length;
        for (const RI of this.slots) {
          if (null !== this.stopped) return;
          if (RI.gaveUp || RI.starting) continue;
          if (null === RI.worker) {
            II || this.start(RI);
            continue
          }
          if (II) {
            null === RI.job && this.end(RI);
            continue
          }
          const sI = null === RI.job ? this.queue.shift() : void 0;
          void 0 !== sI && this.run(RI, RI.worker, sI)
        }
      }
      start(II) {
        if (II.losses >= 6) return II.gaveUp = !0, void(this.slots.every((II => II.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        II.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((RI => {
          let [sI, WI] = RI;
          null === this.stopped && this.launch(II, sI, WI)
        }), (II => {
          this.fail(II)
        }))
      }
      launch(II, RI, sI) {
        let WI;
        try {
          WI = RI()
        } catch (QI) {
          return void this.lose(II, `a model worker could not be created (${String(QI)})`)
        }
        II.worker = WI, II.timer = new JI.d(3e4, (RI => {
          II.timer = null, this.lose(II, `a model worker did not start: ${(0,JI.h)(RI)}`)
        }), void 0, this.opts.visibility), WI.onmessage = RI => {
          let {
            data: sI
          } = RI;
          this.answered(II, sI)
        }, WI.onerror = RI => {
          this.lose(II, II.starting ? `a model worker failed to start: ${RI.message}` : `a model worker failed: ${RI.message}`)
        }, WI.postMessage({
          type: "start",
          module: sI
        })
      }
      end(II) {
        const RI = II.worker;
        null !== RI && (RI.onmessage = null, RI.onerror = null, RI.terminate()), II.worker = null, II.startedAt = void 0
      }
      clearTimer(II) {
        var RI;
        null === (RI = II.timer) || void 0 === RI || RI.cancel(), II.timer = null
      }
      answered(II, RI) {
        if ("lost" === RI.type) return void this.lose(II, RI.reason);
        if (II.starting) return "started" !== RI.type ? void this.lose(II, `a model worker answered ${RI.type} before it started`) : (this.clearTimer(II), II.starting = !1, II.startedAt = performance.now(), void this.pump());
        const sI = II.job;
        null !== sI && "started" !== RI.type && RI.seq === II.seq && ("trapped" !== RI.type ? (II.job = null, II.losses = 0, this.jobLosses = 0, sI.resolve(new Uint8Array(RI.record)), this.pump()) : this.lose(II, RI.trap))
      }
      run(II, RI, sI) {
        const WI = this.nextSeq++;
        II.seq = WI, II.job = sI, sI.attempts++;
        const QI = sI.glb.slice();
        RI.postMessage({
          type: "job",
          seq: WI,
          word: sI.word,
          glb: QI.buffer
        }, [QI.buffer])
      }
      lose(II, RI) {
        this.clearTimer(II), void 0 !== II.startedAt && performance.now() - II.startedAt >= 6e4 && (II.losses = 0), this.end(II), II.starting = !1;
        const sI = II.job;
        II.job = null, null === sI && II.losses++, this.opts.onWorkerLost(RI), null !== sI && (sI.attempts < 2 ? this.queue.unshift(sI) : sI.resolve((0, cI.l)(sI.word, RI)), 0 === (sI.word & AI.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(II) {
        if (null !== this.stopped) return;
        this.stopped = null === II ? "the model workers stopped" : `the model workers could not start: ${(0,zI.k)(II)}`;
        const RI = this.stopped,
          sI = II => {
            II.resolve((0, cI.p)(II.word, RI))
          };
        for (const QI of this.slots) {
          var WI;
          this.clearTimer(QI), null === (WI = QI.worker) || void 0 === WI || WI.terminate(), QI.worker = null, null !== QI.job && sI(QI.job), QI.job = null
        }
        this.queue.splice(0).forEach(sI), null !== II && this.opts.onUnavailable(II)
      }
    }
    const XI = [...WI.w, 5e3, 15e3, 3e4];
    let wI = null;
    const EI = new Set;

    function kI(II) {
      return EI.add(II), wI ??= function() {
        let II = "fix" === (0, MI.m)() || (0, MI.f)() || (0, gI.i)() || (0, eI.g)() ? 1 : (RI = navigator.hardwareConcurrency, AI = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, RI > 2 && !(0, lI.r)(AI) ? 2 : 1);
        var RI, AI;
        const cI = new qI({
          module: (0, QI.f)(TI.c, {
            delays: XI,
            onRetry: (II, RI) => {
              wI === cI && bI((sI => {
                sI.onModuleRetry(II, RI)
              }))
            }
          }),
          loadWorker: async () => {
            const [II] = await Promise.all([sI.e(57).then((() => sI(67323))), (0, OI.o)()]);
            return II.createModelWorker
          },
          count: II,
          onUnavailable: II => {
            if (wI === cI) {
              wI = null;
              const RI = function(II) {
                return II instanceof WI.e ? [TI.c.url().href] : void 0
              }(II);
              bI((sI => {
                sI.onUnavailable(II, RI)
              }))
            }
          },
          onWorkerLost: II => {
            wI === cI && bI((RI => {
              RI.onWorkerLost(II)
            }))
          }
        });
        return cI
      }(), {
        pool: wI,
        unlisten: () => {
          EI.delete(II)
        }
      }
    }

    function bI(II) {
      for (const sI of [...EI]) try {
        II(sI)
      } catch (RI) {
        console.error("[pageModelPool] a listener threw", RI)
      }
    }
  },
  44391: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => WI,
      d: () => gI,
      h: () => eI
    });
    const WI = 12e4,
      QI = 3e4,
      TI = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: II => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        })
      };

    function eI(II) {
      return `it sent no start within ${Math.round(II)} ms`
    }
    class gI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TI;
        this.timeoutMs = II, this.onTimeout = RI, this.now = sI, this.visibility = WI, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = WI.listen((() => {
          this.onVisibility()
        })), WI.hidden() || this.next()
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
        const RI = Math.min(II, 5e3);
        this.step = {
          at: this.now(),
          ms: RI
        }, this.arm(RI, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(II, RI) {
        this.timer = setTimeout((() => {
          this.timer = null, RI()
        }), II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);