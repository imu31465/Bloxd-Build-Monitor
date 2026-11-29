export const id = 51;
export const ids = [51];
export const modules = {
  55092: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => eX,
      pageModelPool: () => TX
    });
    var fX = CX(2480),
      aX = CX(37600),
      nX = CX(42666),
      AX = CX(4073),
      oX = CX(5052),
      iX = CX(5063),
      LX = CX(355),
      cX = CX(4030),
      dX = CX(42829),
      hX = CX(42836),
      PX = CX(37566),
      GX = CX(42955);
    class NX {
      constructor(XX) {
        this.opts = XX, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let RX = 0; RX < Math.max(1, XX.count); RX++) this.slots.push({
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
        return this.queue.length + this.slots.filter((XX => null !== XX.job)).length
      }
      build(XX, RX) {
        return null !== this.stopped ? Promise.resolve((0, hX.p)(XX, this.stopped)) : new Promise((CX => {
          this.queue.push({
            word: XX,
            glb: RX,
            attempts: 0,
            resolve: CX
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
        const XX = this.resting && 0 === this.queue.length;
        for (const RX of this.slots) {
          if (null !== this.stopped) return;
          if (RX.gaveUp || RX.starting) continue;
          if (null === RX.worker) {
            XX || this.start(RX);
            continue
          }
          if (XX) {
            null === RX.job && this.end(RX);
            continue
          }
          const CX = null === RX.job ? this.queue.shift() : void 0;
          void 0 !== CX && this.run(RX, RX.worker, CX)
        }
      }
      start(XX) {
        if (XX.losses >= 6) return XX.gaveUp = !0, void(this.slots.every((XX => XX.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        XX.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((RX => {
          let [CX, fX] = RX;
          null === this.stopped && this.launch(XX, CX, fX)
        }), (XX => {
          this.fail(XX)
        }))
      }
      launch(XX, RX, CX) {
        let fX;
        try {
          fX = RX()
        } catch (aX) {
          return void this.lose(XX, `a model worker could not be created (${String(aX)})`)
        }
        XX.worker = fX, XX.timer = new GX.i(3e4, (RX => {
          XX.timer = null, this.lose(XX, `a model worker did not start: ${(0,GX.m)(RX)}`)
        }), void 0, this.opts.visibility), fX.onmessage = RX => {
          let {
            data: CX
          } = RX;
          this.answered(XX, CX)
        }, fX.onerror = RX => {
          this.lose(XX, XX.starting ? `a model worker failed to start: ${RX.message}` : `a model worker failed: ${RX.message}`)
        }, fX.postMessage({
          type: "start",
          module: CX
        })
      }
      end(XX) {
        const RX = XX.worker;
        null !== RX && (RX.onmessage = null, RX.onerror = null, RX.terminate()), XX.worker = null, XX.startedAt = void 0
      }
      clearTimer(XX) {
        var RX;
        null === (RX = XX.timer) || void 0 === RX || RX.cancel(), XX.timer = null
      }
      answered(XX, RX) {
        if ("lost" === RX.type) return void this.lose(XX, RX.reason);
        if (XX.starting) return "started" !== RX.type ? void this.lose(XX, `a model worker answered ${RX.type} before it started`) : (this.clearTimer(XX), XX.starting = !1, XX.startedAt = performance.now(), void this.pump());
        const CX = XX.job;
        null !== CX && "started" !== RX.type && RX.seq === XX.seq && ("trapped" !== RX.type ? (XX.job = null, XX.losses = 0, this.jobLosses = 0, CX.resolve(new Uint8Array(RX.record)), this.pump()) : this.lose(XX, RX.trap))
      }
      run(XX, RX, CX) {
        const fX = this.nextSeq++;
        XX.seq = fX, XX.job = CX, CX.attempts++;
        const aX = CX.glb.slice();
        RX.postMessage({
          type: "job",
          seq: fX,
          word: CX.word,
          glb: aX.buffer
        }, [aX.buffer])
      }
      lose(XX, RX) {
        this.clearTimer(XX), void 0 !== XX.startedAt && performance.now() - XX.startedAt >= 6e4 && (XX.losses = 0), this.end(XX), XX.starting = !1;
        const CX = XX.job;
        XX.job = null, null === CX && XX.losses++, this.opts.onWorkerLost(RX), null !== CX && (CX.attempts < 2 ? this.queue.unshift(CX) : CX.resolve((0, hX.n)(CX.word, RX)), 0 === (CX.word & dX.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(XX) {
        if (null !== this.stopped) return;
        this.stopped = null === XX ? "the model workers stopped" : `the model workers could not start: ${(0,PX.m)(XX)}`;
        const RX = this.stopped,
          CX = XX => {
            XX.resolve((0, hX.p)(XX.word, RX))
          };
        for (const aX of this.slots) {
          var fX;
          this.clearTimer(aX), null === (fX = aX.worker) || void 0 === fX || fX.terminate(), aX.worker = null, null !== aX.job && CX(aX.job), aX.job = null
        }
        this.queue.splice(0).forEach(CX), null !== XX && this.opts.onUnavailable(XX)
      }
    }
    const eX = [...fX.s, 5e3, 15e3, 3e4];
    let bX = null;
    const QX = new Set;

    function TX(XX) {
      return QX.add(XX), bX ??= function() {
        let XX = "fix" === (0, iX.o)() || (0, iX.g)() || (0, oX.m)() || (0, AX.e)() ? 1 : (RX = navigator.hardwareConcurrency, dX = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, RX > 2 && !(0, cX.o)(dX) ? 2 : 1);
        var RX, dX;
        const hX = new NX({
          module: (0, aX.e)(nX.b, {
            delays: eX,
            onRetry: (XX, RX) => {
              bX === hX && uX((CX => {
                CX.onModuleRetry(XX, RX)
              }))
            }
          }),
          loadWorker: async () => {
            const [XX] = await Promise.all([CX.e(52).then((() => CX(65020))), (0, LX.j)()]);
            return XX.createModelWorker
          },
          count: XX,
          onUnavailable: XX => {
            if (bX === hX) {
              bX = null;
              const RX = function(XX) {
                return XX instanceof fX.d ? [nX.b.url().href] : void 0
              }(XX);
              uX((CX => {
                CX.onUnavailable(XX, RX)
              }))
            }
          },
          onWorkerLost: XX => {
            bX === hX && uX((RX => {
              RX.onWorkerLost(XX)
            }))
          }
        });
        return hX
      }(), {
        pool: bX,
        unlisten: () => {
          QX.delete(XX)
        }
      }
    }

    function uX(XX) {
      for (const CX of [...QX]) try {
        XX(CX)
      } catch (RX) {
        console.error("[pageModelPool] a listener threw", RX)
      }
    }
  },
  42955: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      f: () => fX,
      i: () => oX,
      m: () => AX
    });
    const fX = 12e4,
      aX = 3e4,
      nX = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: XX => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", XX), () => {
          document.removeEventListener("visibilitychange", XX)
        })
      };

    function AX(XX) {
      return `it sent no start within ${Math.round(XX)} ms`
    }
    class oX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nX;
        this.timeoutMs = XX, this.onTimeout = RX, this.now = CX, this.visibility = fX, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = fX.listen((() => {
          this.onVisibility()
        })), fX.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const XX = this.step;
        return null === XX ? 0 : Math.min(this.now() - XX.at, XX.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const XX = this.timeoutMs - this.counted;
        if (XX <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const RX = Math.min(XX, 5e3);
        this.step = {
          at: this.now(),
          ms: RX
        }, this.arm(RX, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(XX, RX) {
        this.timer = setTimeout((() => {
          this.timer = null, RX()
        }), XX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);