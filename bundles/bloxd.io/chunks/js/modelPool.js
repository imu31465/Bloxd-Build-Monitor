export const id = 56;
export const ids = [56];
export const modules = {
  58866: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => RN,
      pageModelPool: () => gN
    });
    var tN = eN(3145),
      ON = eN(39685),
      VN = eN(45415),
      uN = eN(5488),
      KN = eN(2895),
      HN = eN(6321),
      FN = eN(6327),
      fN = eN(997),
      rN = eN(2883),
      dN = eN(40143),
      LN = eN(40150),
      BN = eN(39653),
      jN = eN(45513);
    class TN {
      constructor(NN) {
        this.opts = NN, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let nN = 0; nN < Math.max(1, NN.count); nN++) this.slots.push({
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
        return this.queue.length + this.slots.filter((NN => null !== NN.job)).length
      }
      build(NN, nN) {
        return null !== this.stopped ? Promise.resolve((0, LN.m)(NN, this.stopped)) : new Promise((eN => {
          this.queue.push({
            word: NN,
            glb: nN,
            attempts: 0,
            resolve: eN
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
        const NN = this.resting && 0 === this.queue.length;
        for (const nN of this.slots) {
          if (null !== this.stopped) return;
          if (nN.gaveUp || nN.starting) continue;
          if (null === nN.worker) {
            NN || this.start(nN);
            continue
          }
          if (NN) {
            null === nN.job && this.end(nN);
            continue
          }
          const eN = null === nN.job ? this.queue.shift() : void 0;
          void 0 !== eN && this.run(nN, nN.worker, eN)
        }
      }
      start(NN) {
        if (NN.losses >= 6) return NN.gaveUp = !0, void(this.slots.every((NN => NN.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        NN.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((nN => {
          let [eN, tN] = nN;
          null === this.stopped && this.launch(NN, eN, tN)
        }), (NN => {
          this.fail(NN)
        }))
      }
      launch(NN, nN, eN) {
        let tN;
        try {
          tN = nN()
        } catch (ON) {
          return void this.lose(NN, `a model worker could not be created (${String(ON)})`)
        }
        NN.worker = tN, NN.timer = new jN.f(3e4, (nN => {
          NN.timer = null, this.lose(NN, `a model worker did not start: ${(0,jN.g)(nN)}`)
        }), void 0, this.opts.visibility), tN.onmessage = nN => {
          let {
            data: eN
          } = nN;
          this.answered(NN, eN)
        }, tN.onerror = nN => {
          this.lose(NN, NN.starting ? `a model worker failed to start: ${nN.message}` : `a model worker failed: ${nN.message}`)
        }, tN.postMessage({
          type: "start",
          module: eN
        })
      }
      end(NN) {
        const nN = NN.worker;
        null !== nN && (nN.onmessage = null, nN.onerror = null, nN.terminate()), NN.worker = null, NN.startedAt = void 0
      }
      clearTimer(NN) {
        var nN;
        null === (nN = NN.timer) || void 0 === nN || nN.cancel(), NN.timer = null
      }
      answered(NN, nN) {
        if ("lost" === nN.type) return void this.lose(NN, nN.reason);
        if (NN.starting) return "started" !== nN.type ? void this.lose(NN, `a model worker answered ${nN.type} before it started`) : (this.clearTimer(NN), NN.starting = !1, NN.startedAt = performance.now(), void this.pump());
        const eN = NN.job;
        null !== eN && "started" !== nN.type && nN.seq === NN.seq && ("trapped" !== nN.type ? (NN.job = null, NN.losses = 0, this.jobLosses = 0, eN.resolve(new Uint8Array(nN.record)), this.pump()) : this.lose(NN, nN.trap))
      }
      run(NN, nN, eN) {
        const tN = this.nextSeq++;
        NN.seq = tN, NN.job = eN, eN.attempts++;
        const ON = eN.glb.slice();
        nN.postMessage({
          type: "job",
          seq: tN,
          word: eN.word,
          glb: ON.buffer
        }, [ON.buffer])
      }
      lose(NN, nN) {
        this.clearTimer(NN), void 0 !== NN.startedAt && performance.now() - NN.startedAt >= 6e4 && (NN.losses = 0), this.end(NN), NN.starting = !1;
        const eN = NN.job;
        NN.job = null, null === eN && NN.losses++, this.opts.onWorkerLost(nN), null !== eN && (eN.attempts < 2 ? this.queue.unshift(eN) : eN.resolve((0, LN.l)(eN.word, nN)), 0 === (eN.word & dN.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(NN) {
        if (null !== this.stopped) return;
        this.stopped = null === NN ? "the model workers stopped" : `the model workers could not start: ${(0,BN.o)(NN)}`;
        const nN = this.stopped,
          eN = NN => {
            NN.resolve((0, LN.m)(NN.word, nN))
          };
        for (const ON of this.slots) {
          var tN;
          this.clearTimer(ON), null === (tN = ON.worker) || void 0 === tN || tN.terminate(), ON.worker = null, null !== ON.job && eN(ON.job), ON.job = null
        }
        this.queue.splice(0).forEach(eN), null !== NN && this.opts.onUnavailable(NN)
      }
    }
    var hN = eN(45433);
    const RN = [...tN.t, 5e3, 15e3, 3e4];
    let XN = null;
    const YN = new Set;

    function gN(NN) {
      return YN.add(NN), XN ??= function() {
        let NN = "fix" === (0, FN.k)() || (0, FN.f)() || (0, HN.l)() || (0, uN.i)() || (0, KN.d)() ? 1 : (nN = navigator.hardwareConcurrency, dN = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, nN > 2 && !(0, rN.x)(dN) ? 2 : 1);
        var nN, dN;
        (0, hN.b)();
        const LN = new TN({
          module: (0, ON.e)(VN.d, {
            delays: RN,
            onRetry: (NN, nN) => {
              XN === LN && JN((eN => {
                eN.onModuleRetry(NN, nN)
              }))
            }
          }),
          loadWorker: async () => {
            const [NN] = await Promise.all([eN.e(57).then((() => eN(68755))), (0, fN.o)()]);
            return NN.createModelWorker
          },
          count: NN,
          onUnavailable: NN => {
            if (XN === LN) {
              XN = null;
              const nN = function(NN) {
                return NN instanceof tN.c ? [VN.d.url().href] : void 0
              }(NN);
              JN((eN => {
                eN.onUnavailable(NN, nN)
              }))
            }
          },
          onWorkerLost: NN => {
            XN === LN && JN((nN => {
              nN.onWorkerLost(NN)
            }))
          }
        });
        return LN
      }(), {
        pool: XN,
        unlisten: () => {
          YN.delete(NN)
        }
      }
    }

    function JN(NN) {
      for (const eN of [...YN]) try {
        NN(eN)
      } catch (nN) {
        console.error("[pageModelPool] a listener threw", nN)
      }
    }
  },
  45513: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => tN,
      f: () => KN,
      g: () => uN
    });
    const tN = 12e4,
      ON = 3e4,
      VN = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: NN => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", NN), () => {
          document.removeEventListener("visibilitychange", NN)
        })
      };

    function uN(NN) {
      return `it sent no start within ${Math.round(NN)} ms`
    }
    class KN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VN;
        this.timeoutMs = NN, this.onTimeout = nN, this.now = eN, this.visibility = tN, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = tN.listen((() => {
          this.onVisibility()
        })), tN.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const NN = this.step;
        return null === NN ? 0 : Math.min(this.now() - NN.at, NN.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const NN = this.timeoutMs - this.counted;
        if (NN <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const nN = Math.min(NN, 5e3);
        this.step = {
          at: this.now(),
          ms: nN
        }, this.arm(nN, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(NN, nN) {
        this.timer = setTimeout((() => {
          this.timer = null, nN()
        }), NN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);