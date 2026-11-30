export const id = 52;
export const ids = [52];
export const modules = {
  55491: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => yC,
      pageModelPool: () => RC
    });
    var oC = lC(2571),
      aC = lC(38019),
      PC = lC(43191),
      AC = lC(4241),
      KC = lC(5414),
      LC = lC(5424),
      vC = lC(346),
      bC = lC(4172),
      cC = lC(38353),
      hC = lC(38355),
      kC = lC(37988),
      QC = lC(43291);
    class rC {
      constructor(CC) {
        this.opts = CC, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let DC = 0; DC < Math.max(1, CC.count); DC++) this.slots.push({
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
        return this.queue.length + this.slots.filter((CC => null !== CC.job)).length
      }
      build(CC, DC) {
        return null !== this.stopped ? Promise.resolve((0, hC.n)(CC, this.stopped)) : new Promise((lC => {
          this.queue.push({
            word: CC,
            glb: DC,
            attempts: 0,
            resolve: lC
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
        const CC = this.resting && 0 === this.queue.length;
        for (const DC of this.slots) {
          if (null !== this.stopped) return;
          if (DC.gaveUp || DC.starting) continue;
          if (null === DC.worker) {
            CC || this.start(DC);
            continue
          }
          if (CC) {
            null === DC.job && this.end(DC);
            continue
          }
          const lC = null === DC.job ? this.queue.shift() : void 0;
          void 0 !== lC && this.run(DC, DC.worker, lC)
        }
      }
      start(CC) {
        if (CC.losses >= 6) return CC.gaveUp = !0, void(this.slots.every((CC => CC.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        CC.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((DC => {
          let [lC, oC] = DC;
          null === this.stopped && this.launch(CC, lC, oC)
        }), (CC => {
          this.fail(CC)
        }))
      }
      launch(CC, DC, lC) {
        let oC;
        try {
          oC = DC()
        } catch (aC) {
          return void this.lose(CC, `a model worker could not be created (${String(aC)})`)
        }
        CC.worker = oC, CC.timer = new QC.g(3e4, (DC => {
          CC.timer = null, this.lose(CC, `a model worker did not start: ${(0,QC.j)(DC)}`)
        }), void 0, this.opts.visibility), oC.onmessage = DC => {
          let {
            data: lC
          } = DC;
          this.answered(CC, lC)
        }, oC.onerror = DC => {
          this.lose(CC, CC.starting ? `a model worker failed to start: ${DC.message}` : `a model worker failed: ${DC.message}`)
        }, oC.postMessage({
          type: "start",
          module: lC
        })
      }
      end(CC) {
        const DC = CC.worker;
        null !== DC && (DC.onmessage = null, DC.onerror = null, DC.terminate()), CC.worker = null, CC.startedAt = void 0
      }
      clearTimer(CC) {
        var DC;
        null === (DC = CC.timer) || void 0 === DC || DC.cancel(), CC.timer = null
      }
      answered(CC, DC) {
        if ("lost" === DC.type) return void this.lose(CC, DC.reason);
        if (CC.starting) return "started" !== DC.type ? void this.lose(CC, `a model worker answered ${DC.type} before it started`) : (this.clearTimer(CC), CC.starting = !1, CC.startedAt = performance.now(), void this.pump());
        const lC = CC.job;
        null !== lC && "started" !== DC.type && DC.seq === CC.seq && ("trapped" !== DC.type ? (CC.job = null, CC.losses = 0, this.jobLosses = 0, lC.resolve(new Uint8Array(DC.record)), this.pump()) : this.lose(CC, DC.trap))
      }
      run(CC, DC, lC) {
        const oC = this.nextSeq++;
        CC.seq = oC, CC.job = lC, lC.attempts++;
        const aC = lC.glb.slice();
        DC.postMessage({
          type: "job",
          seq: oC,
          word: lC.word,
          glb: aC.buffer
        }, [aC.buffer])
      }
      lose(CC, DC) {
        this.clearTimer(CC), void 0 !== CC.startedAt && performance.now() - CC.startedAt >= 6e4 && (CC.losses = 0), this.end(CC), CC.starting = !1;
        const lC = CC.job;
        CC.job = null, null === lC && CC.losses++, this.opts.onWorkerLost(DC), null !== lC && (lC.attempts < 2 ? this.queue.unshift(lC) : lC.resolve((0, hC.l)(lC.word, DC)), 0 === (lC.word & cC.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(CC) {
        if (null !== this.stopped) return;
        this.stopped = null === CC ? "the model workers stopped" : `the model workers could not start: ${(0,kC.l)(CC)}`;
        const DC = this.stopped,
          lC = CC => {
            CC.resolve((0, hC.n)(CC.word, DC))
          };
        for (const aC of this.slots) {
          var oC;
          this.clearTimer(aC), null === (oC = aC.worker) || void 0 === oC || oC.terminate(), aC.worker = null, null !== aC.job && lC(aC.job), aC.job = null
        }
        this.queue.splice(0).forEach(lC), null !== CC && this.opts.onUnavailable(CC)
      }
    }
    const yC = [...oC.u, 5e3, 15e3, 3e4];
    let iC = null;
    const XC = new Set;

    function RC(CC) {
      return XC.add(CC), iC ??= function() {
        let CC = "fix" === (0, LC.l)() || (0, LC.g)() || (0, KC.n)() || (0, AC.k)() ? 1 : (DC = navigator.hardwareConcurrency, cC = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, DC > 2 && !(0, bC.t)(cC) ? 2 : 1);
        var DC, cC;
        const hC = new rC({
          module: (0, aC.f)(PC.e, {
            delays: yC,
            onRetry: (CC, DC) => {
              iC === hC && EC((lC => {
                lC.onModuleRetry(CC, DC)
              }))
            }
          }),
          loadWorker: async () => {
            const [CC] = await Promise.all([lC.e(53).then((() => lC(65270))), (0, vC.o)()]);
            return CC.createModelWorker
          },
          count: CC,
          onUnavailable: CC => {
            if (iC === hC) {
              iC = null;
              const DC = function(CC) {
                return CC instanceof oC.e ? [PC.e.url().href] : void 0
              }(CC);
              EC((lC => {
                lC.onUnavailable(CC, DC)
              }))
            }
          },
          onWorkerLost: CC => {
            iC === hC && EC((DC => {
              DC.onWorkerLost(CC)
            }))
          }
        });
        return hC
      }(), {
        pool: iC,
        unlisten: () => {
          XC.delete(CC)
        }
      }
    }

    function EC(CC) {
      for (const lC of [...XC]) try {
        CC(lC)
      } catch (DC) {
        console.error("[pageModelPool] a listener threw", DC)
      }
    }
  },
  43291: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => oC,
      g: () => KC,
      j: () => AC
    });
    const oC = 12e4,
      aC = 3e4,
      PC = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: CC => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", CC), () => {
          document.removeEventListener("visibilitychange", CC)
        })
      };

    function AC(CC) {
      return `it sent no start within ${Math.round(CC)} ms`
    }
    class KC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PC;
        this.timeoutMs = CC, this.onTimeout = DC, this.now = lC, this.visibility = oC, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = oC.listen((() => {
          this.onVisibility()
        })), oC.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const CC = this.step;
        return null === CC ? 0 : Math.min(this.now() - CC.at, CC.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const CC = this.timeoutMs - this.counted;
        if (CC <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const DC = Math.min(CC, 5e3);
        this.step = {
          at: this.now(),
          ms: DC
        }, this.arm(DC, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(CC, DC) {
        this.timer = setTimeout((() => {
          this.timer = null, DC()
        }), CC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);