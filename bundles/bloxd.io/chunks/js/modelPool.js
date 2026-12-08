export const id = 56;
export const ids = [56];
export const modules = {
  58670: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => LP,
      pageModelPool: () => nP
    });
    var AP = RP(3042),
      fP = RP(39445),
      sP = RP(45207),
      SP = RP(5188),
      GP = RP(4495),
      lP = RP(5986),
      wP = RP(5993),
      IP = RP(1020),
      gP = RP(4490),
      jP = RP(39822),
      vP = RP(39826),
      yP = RP(39415),
      zP = RP(45303);
    class pP {
      constructor(PP) {
        this.opts = PP, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let JP = 0; JP < Math.max(1, PP.count); JP++) this.slots.push({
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
        return this.queue.length + this.slots.filter((PP => null !== PP.job)).length
      }
      build(PP, JP) {
        return null !== this.stopped ? Promise.resolve((0, vP.v)(PP, this.stopped)) : new Promise((RP => {
          this.queue.push({
            word: PP,
            glb: JP,
            attempts: 0,
            resolve: RP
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
        const PP = this.resting && 0 === this.queue.length;
        for (const JP of this.slots) {
          if (null !== this.stopped) return;
          if (JP.gaveUp || JP.starting) continue;
          if (null === JP.worker) {
            PP || this.start(JP);
            continue
          }
          if (PP) {
            null === JP.job && this.end(JP);
            continue
          }
          const RP = null === JP.job ? this.queue.shift() : void 0;
          void 0 !== RP && this.run(JP, JP.worker, RP)
        }
      }
      start(PP) {
        if (PP.losses >= 6) return PP.gaveUp = !0, void(this.slots.every((PP => PP.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        PP.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((JP => {
          let [RP, AP] = JP;
          null === this.stopped && this.launch(PP, RP, AP)
        }), (PP => {
          this.fail(PP)
        }))
      }
      launch(PP, JP, RP) {
        let AP;
        try {
          AP = JP()
        } catch (fP) {
          return void this.lose(PP, `a model worker could not be created (${String(fP)})`)
        }
        PP.worker = AP, PP.timer = new zP.h(3e4, (JP => {
          PP.timer = null, this.lose(PP, `a model worker did not start: ${(0,zP.j)(JP)}`)
        }), void 0, this.opts.visibility), AP.onmessage = JP => {
          let {
            data: RP
          } = JP;
          this.answered(PP, RP)
        }, AP.onerror = JP => {
          this.lose(PP, PP.starting ? `a model worker failed to start: ${JP.message}` : `a model worker failed: ${JP.message}`)
        }, AP.postMessage({
          type: "start",
          module: RP
        })
      }
      end(PP) {
        const JP = PP.worker;
        null !== JP && (JP.onmessage = null, JP.onerror = null, JP.terminate()), PP.worker = null, PP.startedAt = void 0
      }
      clearTimer(PP) {
        var JP;
        null === (JP = PP.timer) || void 0 === JP || JP.cancel(), PP.timer = null
      }
      answered(PP, JP) {
        if ("lost" === JP.type) return void this.lose(PP, JP.reason);
        if (PP.starting) return "started" !== JP.type ? void this.lose(PP, `a model worker answered ${JP.type} before it started`) : (this.clearTimer(PP), PP.starting = !1, PP.startedAt = performance.now(), void this.pump());
        const RP = PP.job;
        null !== RP && "started" !== JP.type && JP.seq === PP.seq && ("trapped" !== JP.type ? (PP.job = null, PP.losses = 0, this.jobLosses = 0, RP.resolve(new Uint8Array(JP.record)), this.pump()) : this.lose(PP, JP.trap))
      }
      run(PP, JP, RP) {
        const AP = this.nextSeq++;
        PP.seq = AP, PP.job = RP, RP.attempts++;
        const fP = RP.glb.slice();
        JP.postMessage({
          type: "job",
          seq: AP,
          word: RP.word,
          glb: fP.buffer
        }, [fP.buffer])
      }
      lose(PP, JP) {
        this.clearTimer(PP), void 0 !== PP.startedAt && performance.now() - PP.startedAt >= 6e4 && (PP.losses = 0), this.end(PP), PP.starting = !1;
        const RP = PP.job;
        PP.job = null, null === RP && PP.losses++, this.opts.onWorkerLost(JP), null !== RP && (RP.attempts < 2 ? this.queue.unshift(RP) : RP.resolve((0, vP.r)(RP.word, JP)), 0 === (RP.word & jP.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(PP) {
        if (null !== this.stopped) return;
        this.stopped = null === PP ? "the model workers stopped" : `the model workers could not start: ${(0,yP.j)(PP)}`;
        const JP = this.stopped,
          RP = PP => {
            PP.resolve((0, vP.v)(PP.word, JP))
          };
        for (const fP of this.slots) {
          var AP;
          this.clearTimer(fP), null === (AP = fP.worker) || void 0 === AP || AP.terminate(), fP.worker = null, null !== fP.job && RP(fP.job), fP.job = null
        }
        this.queue.splice(0).forEach(RP), null !== PP && this.opts.onUnavailable(PP)
      }
    }
    var xP = RP(45226);
    const LP = [...AP.p, 5e3, 15e3, 3e4];
    let HP = null;
    const ZP = new Set;

    function nP(PP) {
      return ZP.add(PP), HP ??= function() {
        let PP = "fix" === (0, wP.p)() || (0, wP.f)() || (0, lP.h)() || (0, SP.e)() || (0, GP.d)() ? 1 : (JP = navigator.hardwareConcurrency, jP = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, JP > 2 && !(0, gP.x)(jP) ? 2 : 1);
        var JP, jP;
        (0, xP.e)();
        const vP = new pP({
          module: (0, fP.d)(sP.c, {
            delays: LP,
            onRetry: (PP, JP) => {
              HP === vP && DP((RP => {
                RP.onModuleRetry(PP, JP)
              }))
            }
          }),
          loadWorker: async () => {
            const [PP] = await Promise.all([RP.e(57).then((() => RP(68472))), (0, IP.m)()]);
            return PP.createModelWorker
          },
          count: PP,
          onUnavailable: PP => {
            if (HP === vP) {
              HP = null;
              const JP = function(PP) {
                return PP instanceof AP.d ? [sP.c.url().href] : void 0
              }(PP);
              DP((RP => {
                RP.onUnavailable(PP, JP)
              }))
            }
          },
          onWorkerLost: PP => {
            HP === vP && DP((JP => {
              JP.onWorkerLost(PP)
            }))
          }
        });
        return vP
      }(), {
        pool: HP,
        unlisten: () => {
          ZP.delete(PP)
        }
      }
    }

    function DP(PP) {
      for (const RP of [...ZP]) try {
        PP(RP)
      } catch (JP) {
        console.error("[pageModelPool] a listener threw", JP)
      }
    }
  },
  45303: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      f: () => AP,
      h: () => GP,
      j: () => SP
    });
    const AP = 12e4,
      fP = 3e4,
      sP = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: PP => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", PP), () => {
          document.removeEventListener("visibilitychange", PP)
        })
      };

    function SP(PP) {
      return `it sent no start within ${Math.round(PP)} ms`
    }
    class GP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sP;
        this.timeoutMs = PP, this.onTimeout = JP, this.now = RP, this.visibility = AP, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = AP.listen((() => {
          this.onVisibility()
        })), AP.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const PP = this.step;
        return null === PP ? 0 : Math.min(this.now() - PP.at, PP.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const PP = this.timeoutMs - this.counted;
        if (PP <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const JP = Math.min(PP, 5e3);
        this.step = {
          at: this.now(),
          ms: JP
        }, this.arm(JP, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(PP, JP) {
        this.timer = setTimeout((() => {
          this.timer = null, JP()
        }), PP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);