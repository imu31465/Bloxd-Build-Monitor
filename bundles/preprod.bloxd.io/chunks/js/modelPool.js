export const id = 56;
export const ids = [56];
export const modules = {
  57481: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => BF,
      pageModelPool: () => VF
    });
    var KF = IF(2729),
      sF = IF(38770),
      AF = IF(44120),
      uF = IF(4646),
      iF = IF(5678),
      bF = IF(5685),
      oF = IF(980),
      rF = IF(4285),
      GF = IF(39142),
      kF = IF(39149),
      QF = IF(38748),
      YF = IF(44204);
    class zF {
      constructor(FF) {
        this.opts = FF, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let cF = 0; cF < Math.max(1, FF.count); cF++) this.slots.push({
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
        return this.queue.length + this.slots.filter((FF => null !== FF.job)).length
      }
      build(FF, cF) {
        return null !== this.stopped ? Promise.resolve((0, kF.m)(FF, this.stopped)) : new Promise((IF => {
          this.queue.push({
            word: FF,
            glb: cF,
            attempts: 0,
            resolve: IF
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
        const FF = this.resting && 0 === this.queue.length;
        for (const cF of this.slots) {
          if (null !== this.stopped) return;
          if (cF.gaveUp || cF.starting) continue;
          if (null === cF.worker) {
            FF || this.start(cF);
            continue
          }
          if (FF) {
            null === cF.job && this.end(cF);
            continue
          }
          const IF = null === cF.job ? this.queue.shift() : void 0;
          void 0 !== IF && this.run(cF, cF.worker, IF)
        }
      }
      start(FF) {
        if (FF.losses >= 6) return FF.gaveUp = !0, void(this.slots.every((FF => FF.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        FF.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((cF => {
          let [IF, KF] = cF;
          null === this.stopped && this.launch(FF, IF, KF)
        }), (FF => {
          this.fail(FF)
        }))
      }
      launch(FF, cF, IF) {
        let KF;
        try {
          KF = cF()
        } catch (sF) {
          return void this.lose(FF, `a model worker could not be created (${String(sF)})`)
        }
        FF.worker = KF, FF.timer = new YF.i(3e4, (cF => {
          FF.timer = null, this.lose(FF, `a model worker did not start: ${(0,YF.l)(cF)}`)
        }), void 0, this.opts.visibility), KF.onmessage = cF => {
          let {
            data: IF
          } = cF;
          this.answered(FF, IF)
        }, KF.onerror = cF => {
          this.lose(FF, FF.starting ? `a model worker failed to start: ${cF.message}` : `a model worker failed: ${cF.message}`)
        }, KF.postMessage({
          type: "start",
          module: IF
        })
      }
      end(FF) {
        const cF = FF.worker;
        null !== cF && (cF.onmessage = null, cF.onerror = null, cF.terminate()), FF.worker = null, FF.startedAt = void 0
      }
      clearTimer(FF) {
        var cF;
        null === (cF = FF.timer) || void 0 === cF || cF.cancel(), FF.timer = null
      }
      answered(FF, cF) {
        if ("lost" === cF.type) return void this.lose(FF, cF.reason);
        if (FF.starting) return "started" !== cF.type ? void this.lose(FF, `a model worker answered ${cF.type} before it started`) : (this.clearTimer(FF), FF.starting = !1, FF.startedAt = performance.now(), void this.pump());
        const IF = FF.job;
        null !== IF && "started" !== cF.type && cF.seq === FF.seq && ("trapped" !== cF.type ? (FF.job = null, FF.losses = 0, this.jobLosses = 0, IF.resolve(new Uint8Array(cF.record)), this.pump()) : this.lose(FF, cF.trap))
      }
      run(FF, cF, IF) {
        const KF = this.nextSeq++;
        FF.seq = KF, FF.job = IF, IF.attempts++;
        const sF = IF.glb.slice();
        cF.postMessage({
          type: "job",
          seq: KF,
          word: IF.word,
          glb: sF.buffer
        }, [sF.buffer])
      }
      lose(FF, cF) {
        this.clearTimer(FF), void 0 !== FF.startedAt && performance.now() - FF.startedAt >= 6e4 && (FF.losses = 0), this.end(FF), FF.starting = !1;
        const IF = FF.job;
        FF.job = null, null === IF && FF.losses++, this.opts.onWorkerLost(cF), null !== IF && (IF.attempts < 2 ? this.queue.unshift(IF) : IF.resolve((0, kF.l)(IF.word, cF)), 0 === (IF.word & GF.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(FF) {
        if (null !== this.stopped) return;
        this.stopped = null === FF ? "the model workers stopped" : `the model workers could not start: ${(0,QF.n)(FF)}`;
        const cF = this.stopped,
          IF = FF => {
            FF.resolve((0, kF.m)(FF.word, cF))
          };
        for (const sF of this.slots) {
          var KF;
          this.clearTimer(sF), null === (KF = sF.worker) || void 0 === KF || KF.terminate(), sF.worker = null, null !== sF.job && IF(sF.job), sF.job = null
        }
        this.queue.splice(0).forEach(IF), null !== FF && this.opts.onUnavailable(FF)
      }
    }
    const BF = [...KF.p, 5e3, 15e3, 3e4];
    let JF = null;
    const SF = new Set;

    function VF(FF) {
      return SF.add(FF), JF ??= function() {
        let FF = "fix" === (0, bF.m)() || (0, bF.c)() || (0, iF.k)() || (0, uF.g)() ? 1 : (cF = navigator.hardwareConcurrency, GF = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, cF > 2 && !(0, rF.u)(GF) ? 2 : 1);
        var cF, GF;
        const kF = new zF({
          module: (0, sF.h)(AF.e, {
            delays: BF,
            onRetry: (FF, cF) => {
              JF === kF && tF((IF => {
                IF.onModuleRetry(FF, cF)
              }))
            }
          }),
          loadWorker: async () => {
            const [FF] = await Promise.all([IF.e(57).then((() => IF(67288))), (0, oF.n)()]);
            return FF.createModelWorker
          },
          count: FF,
          onUnavailable: FF => {
            if (JF === kF) {
              JF = null;
              const cF = function(FF) {
                return FF instanceof KF.e ? [AF.e.url().href] : void 0
              }(FF);
              tF((IF => {
                IF.onUnavailable(FF, cF)
              }))
            }
          },
          onWorkerLost: FF => {
            JF === kF && tF((cF => {
              cF.onWorkerLost(FF)
            }))
          }
        });
        return kF
      }(), {
        pool: JF,
        unlisten: () => {
          SF.delete(FF)
        }
      }
    }

    function tF(FF) {
      for (const IF of [...SF]) try {
        FF(IF)
      } catch (cF) {
        console.error("[pageModelPool] a listener threw", cF)
      }
    }
  },
  44204: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      g: () => KF,
      i: () => iF,
      l: () => uF
    });
    const KF = 12e4,
      sF = 3e4,
      AF = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: FF => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        })
      };

    function uF(FF) {
      return `it sent no start within ${Math.round(FF)} ms`
    }
    class iF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AF;
        this.timeoutMs = FF, this.onTimeout = cF, this.now = IF, this.visibility = KF, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = KF.listen((() => {
          this.onVisibility()
        })), KF.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const FF = this.step;
        return null === FF ? 0 : Math.min(this.now() - FF.at, FF.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const FF = this.timeoutMs - this.counted;
        if (FF <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const cF = Math.min(FF, 5e3);
        this.step = {
          at: this.now(),
          ms: cF
        }, this.arm(cF, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(FF, cF) {
        this.timer = setTimeout((() => {
          this.timer = null, cF()
        }), FF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);