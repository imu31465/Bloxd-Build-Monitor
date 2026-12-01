export const id = 54;
export const ids = [54];
export const modules = {
  56078: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => ZF,
      pageModelPool: () => RF
    });
    var HF = pF(2533),
      oF = pF(38291),
      vF = pF(43448),
      WF = pF(4305),
      tF = pF(5506),
      KF = pF(5517),
      zF = pF(317),
      CF = pF(4231),
      qF = pF(38637),
      gF = pF(38640),
      iF = pF(38253),
      lF = pF(43562);
    class sF {
      constructor(FF) {
        this.opts = FF, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let jF = 0; jF < Math.max(1, FF.count); jF++) this.slots.push({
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
      build(FF, jF) {
        return null !== this.stopped ? Promise.resolve((0, gF.q)(FF, this.stopped)) : new Promise((pF => {
          this.queue.push({
            word: FF,
            glb: jF,
            attempts: 0,
            resolve: pF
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
        for (const jF of this.slots) {
          if (null !== this.stopped) return;
          if (jF.gaveUp || jF.starting) continue;
          if (null === jF.worker) {
            FF || this.start(jF);
            continue
          }
          if (FF) {
            null === jF.job && this.end(jF);
            continue
          }
          const pF = null === jF.job ? this.queue.shift() : void 0;
          void 0 !== pF && this.run(jF, jF.worker, pF)
        }
      }
      start(FF) {
        if (FF.losses >= 6) return FF.gaveUp = !0, void(this.slots.every((FF => FF.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        FF.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((jF => {
          let [pF, HF] = jF;
          null === this.stopped && this.launch(FF, pF, HF)
        }), (FF => {
          this.fail(FF)
        }))
      }
      launch(FF, jF, pF) {
        let HF;
        try {
          HF = jF()
        } catch (oF) {
          return void this.lose(FF, `a model worker could not be created (${String(oF)})`)
        }
        FF.worker = HF, FF.timer = new lF.i(3e4, (jF => {
          FF.timer = null, this.lose(FF, `a model worker did not start: ${(0,lF.m)(jF)}`)
        }), void 0, this.opts.visibility), HF.onmessage = jF => {
          let {
            data: pF
          } = jF;
          this.answered(FF, pF)
        }, HF.onerror = jF => {
          this.lose(FF, FF.starting ? `a model worker failed to start: ${jF.message}` : `a model worker failed: ${jF.message}`)
        }, HF.postMessage({
          type: "start",
          module: pF
        })
      }
      end(FF) {
        const jF = FF.worker;
        null !== jF && (jF.onmessage = null, jF.onerror = null, jF.terminate()), FF.worker = null, FF.startedAt = void 0
      }
      clearTimer(FF) {
        var jF;
        null === (jF = FF.timer) || void 0 === jF || jF.cancel(), FF.timer = null
      }
      answered(FF, jF) {
        if ("lost" === jF.type) return void this.lose(FF, jF.reason);
        if (FF.starting) return "started" !== jF.type ? void this.lose(FF, `a model worker answered ${jF.type} before it started`) : (this.clearTimer(FF), FF.starting = !1, FF.startedAt = performance.now(), void this.pump());
        const pF = FF.job;
        null !== pF && "started" !== jF.type && jF.seq === FF.seq && ("trapped" !== jF.type ? (FF.job = null, FF.losses = 0, this.jobLosses = 0, pF.resolve(new Uint8Array(jF.record)), this.pump()) : this.lose(FF, jF.trap))
      }
      run(FF, jF, pF) {
        const HF = this.nextSeq++;
        FF.seq = HF, FF.job = pF, pF.attempts++;
        const oF = pF.glb.slice();
        jF.postMessage({
          type: "job",
          seq: HF,
          word: pF.word,
          glb: oF.buffer
        }, [oF.buffer])
      }
      lose(FF, jF) {
        this.clearTimer(FF), void 0 !== FF.startedAt && performance.now() - FF.startedAt >= 6e4 && (FF.losses = 0), this.end(FF), FF.starting = !1;
        const pF = FF.job;
        FF.job = null, null === pF && FF.losses++, this.opts.onWorkerLost(jF), null !== pF && (pF.attempts < 2 ? this.queue.unshift(pF) : pF.resolve((0, gF.m)(pF.word, jF)), 0 === (pF.word & qF.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(FF) {
        if (null !== this.stopped) return;
        this.stopped = null === FF ? "the model workers stopped" : `the model workers could not start: ${(0,iF.l)(FF)}`;
        const jF = this.stopped,
          pF = FF => {
            FF.resolve((0, gF.q)(FF.word, jF))
          };
        for (const oF of this.slots) {
          var HF;
          this.clearTimer(oF), null === (HF = oF.worker) || void 0 === HF || HF.terminate(), oF.worker = null, null !== oF.job && pF(oF.job), oF.job = null
        }
        this.queue.splice(0).forEach(pF), null !== FF && this.opts.onUnavailable(FF)
      }
    }
    const ZF = [...HF.r, 5e3, 15e3, 3e4];
    let yF = null;
    const JF = new Set;

    function RF(FF) {
      return JF.add(FF), yF ??= function() {
        let FF = "fix" === (0, KF.n)() || (0, KF.i)() || (0, tF.k)() || (0, WF.i)() ? 1 : (jF = navigator.hardwareConcurrency, qF = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, jF > 2 && !(0, CF.x)(qF) ? 2 : 1);
        var jF, qF;
        const gF = new sF({
          module: (0, oF.g)(vF.e, {
            delays: ZF,
            onRetry: (FF, jF) => {
              yF === gF && DF((pF => {
                pF.onModuleRetry(FF, jF)
              }))
            }
          }),
          loadWorker: async () => {
            const [FF] = await Promise.all([pF.e(55).then((() => pF(65945))), (0, zF.n)()]);
            return FF.createModelWorker
          },
          count: FF,
          onUnavailable: FF => {
            if (yF === gF) {
              yF = null;
              const jF = function(FF) {
                return FF instanceof HF.b ? [vF.e.url().href] : void 0
              }(FF);
              DF((pF => {
                pF.onUnavailable(FF, jF)
              }))
            }
          },
          onWorkerLost: FF => {
            yF === gF && DF((jF => {
              jF.onWorkerLost(FF)
            }))
          }
        });
        return gF
      }(), {
        pool: yF,
        unlisten: () => {
          JF.delete(FF)
        }
      }
    }

    function DF(FF) {
      for (const pF of [...JF]) try {
        FF(pF)
      } catch (jF) {
        console.error("[pageModelPool] a listener threw", jF)
      }
    }
  },
  43562: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      f: () => HF,
      i: () => tF,
      m: () => WF
    });
    const HF = 12e4,
      oF = 3e4,
      vF = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: FF => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        })
      };

    function WF(FF) {
      return `it sent no start within ${Math.round(FF)} ms`
    }
    class tF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vF;
        this.timeoutMs = FF, this.onTimeout = jF, this.now = pF, this.visibility = HF, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = HF.listen((() => {
          this.onVisibility()
        })), HF.hidden() || this.next()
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
        const jF = Math.min(FF, 5e3);
        this.step = {
          at: this.now(),
          ms: jF
        }, this.arm(jF, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(FF, jF) {
        this.timer = setTimeout((() => {
          this.timer = null, jF()
        }), FF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);