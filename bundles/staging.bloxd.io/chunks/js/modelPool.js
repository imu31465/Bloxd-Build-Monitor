export const id = 54;
export const ids = [54];
export const modules = {
  56358: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Oe,
      pageModelPool: () => Ze
    });
    var Be = Pe(2614),
      fe = Pe(38390),
      Ee = Pe(43655),
      Ne = Pe(4231),
      Qe = Pe(5343),
      Fe = Pe(5351),
      ge = Pe(322),
      Ue = Pe(4171),
      Ke = Pe(38757),
      ke = Pe(38759),
      ie = Pe(38361),
      de = Pe(43762);
    class me {
      constructor(ee) {
        this.opts = ee, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Me = 0; Me < Math.max(1, ee.count); Me++) this.slots.push({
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
        return this.queue.length + this.slots.filter((ee => null !== ee.job)).length
      }
      build(ee, Me) {
        return null !== this.stopped ? Promise.resolve((0, ke.r)(ee, this.stopped)) : new Promise((Pe => {
          this.queue.push({
            word: ee,
            glb: Me,
            attempts: 0,
            resolve: Pe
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
        const ee = this.resting && 0 === this.queue.length;
        for (const Me of this.slots) {
          if (null !== this.stopped) return;
          if (Me.gaveUp || Me.starting) continue;
          if (null === Me.worker) {
            ee || this.start(Me);
            continue
          }
          if (ee) {
            null === Me.job && this.end(Me);
            continue
          }
          const Pe = null === Me.job ? this.queue.shift() : void 0;
          void 0 !== Pe && this.run(Me, Me.worker, Pe)
        }
      }
      start(ee) {
        if (ee.losses >= 6) return ee.gaveUp = !0, void(this.slots.every((ee => ee.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ee.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Me => {
          let [Pe, Be] = Me;
          null === this.stopped && this.launch(ee, Pe, Be)
        }), (ee => {
          this.fail(ee)
        }))
      }
      launch(ee, Me, Pe) {
        let Be;
        try {
          Be = Me()
        } catch (fe) {
          return void this.lose(ee, `a model worker could not be created (${String(fe)})`)
        }
        ee.worker = Be, ee.timer = new de.g(3e4, (Me => {
          ee.timer = null, this.lose(ee, `a model worker did not start: ${(0,de.j)(Me)}`)
        }), void 0, this.opts.visibility), Be.onmessage = Me => {
          let {
            data: Pe
          } = Me;
          this.answered(ee, Pe)
        }, Be.onerror = Me => {
          this.lose(ee, ee.starting ? `a model worker failed to start: ${Me.message}` : `a model worker failed: ${Me.message}`)
        }, Be.postMessage({
          type: "start",
          module: Pe
        })
      }
      end(ee) {
        const Me = ee.worker;
        null !== Me && (Me.onmessage = null, Me.onerror = null, Me.terminate()), ee.worker = null, ee.startedAt = void 0
      }
      clearTimer(ee) {
        var Me;
        null === (Me = ee.timer) || void 0 === Me || Me.cancel(), ee.timer = null
      }
      answered(ee, Me) {
        if ("lost" === Me.type) return void this.lose(ee, Me.reason);
        if (ee.starting) return "started" !== Me.type ? void this.lose(ee, `a model worker answered ${Me.type} before it started`) : (this.clearTimer(ee), ee.starting = !1, ee.startedAt = performance.now(), void this.pump());
        const Pe = ee.job;
        null !== Pe && "started" !== Me.type && Me.seq === ee.seq && ("trapped" !== Me.type ? (ee.job = null, ee.losses = 0, this.jobLosses = 0, Pe.resolve(new Uint8Array(Me.record)), this.pump()) : this.lose(ee, Me.trap))
      }
      run(ee, Me, Pe) {
        const Be = this.nextSeq++;
        ee.seq = Be, ee.job = Pe, Pe.attempts++;
        const fe = Pe.glb.slice();
        Me.postMessage({
          type: "job",
          seq: Be,
          word: Pe.word,
          glb: fe.buffer
        }, [fe.buffer])
      }
      lose(ee, Me) {
        this.clearTimer(ee), void 0 !== ee.startedAt && performance.now() - ee.startedAt >= 6e4 && (ee.losses = 0), this.end(ee), ee.starting = !1;
        const Pe = ee.job;
        ee.job = null, null === Pe && ee.losses++, this.opts.onWorkerLost(Me), null !== Pe && (Pe.attempts < 2 ? this.queue.unshift(Pe) : Pe.resolve((0, ke.n)(Pe.word, Me)), 0 === (Pe.word & Ke.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ee) {
        if (null !== this.stopped) return;
        this.stopped = null === ee ? "the model workers stopped" : `the model workers could not start: ${(0,ie.k)(ee)}`;
        const Me = this.stopped,
          Pe = ee => {
            ee.resolve((0, ke.r)(ee.word, Me))
          };
        for (const fe of this.slots) {
          var Be;
          this.clearTimer(fe), null === (Be = fe.worker) || void 0 === Be || Be.terminate(), fe.worker = null, null !== fe.job && Pe(fe.job), fe.job = null
        }
        this.queue.splice(0).forEach(Pe), null !== ee && this.opts.onUnavailable(ee)
      }
    }
    const Oe = [...Be.o, 5e3, 15e3, 3e4];
    let Re = null;
    const ue = new Set;

    function Ze(ee) {
      return ue.add(ee), Re ??= function() {
        let ee = "fix" === (0, Fe.l)() || (0, Fe.g)() || (0, Qe.i)() || (0, Ne.h)() ? 1 : (Me = navigator.hardwareConcurrency, Ke = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Me > 2 && !(0, Ue.o)(Ke) ? 2 : 1);
        var Me, Ke;
        const ke = new me({
          module: (0, fe.f)(Ee.b, {
            delays: Oe,
            onRetry: (ee, Me) => {
              Re === ke && Se((Pe => {
                Pe.onModuleRetry(ee, Me)
              }))
            }
          }),
          loadWorker: async () => {
            const [ee] = await Promise.all([Pe.e(55).then((() => Pe(66216))), (0, ge.l)()]);
            return ee.createModelWorker
          },
          count: ee,
          onUnavailable: ee => {
            if (Re === ke) {
              Re = null;
              const Me = function(ee) {
                return ee instanceof Be.d ? [Ee.b.url().href] : void 0
              }(ee);
              Se((Pe => {
                Pe.onUnavailable(ee, Me)
              }))
            }
          },
          onWorkerLost: ee => {
            Re === ke && Se((Me => {
              Me.onWorkerLost(ee)
            }))
          }
        });
        return ke
      }(), {
        pool: Re,
        unlisten: () => {
          ue.delete(ee)
        }
      }
    }

    function Se(ee) {
      for (const Pe of [...ue]) try {
        ee(Pe)
      } catch (Me) {
        console.error("[pageModelPool] a listener threw", Me)
      }
    }
  },
  43762: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Be,
      g: () => Qe,
      j: () => Ne
    });
    const Be = 12e4,
      fe = 3e4,
      Ee = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ee => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        })
      };

    function Ne(ee) {
      return `it sent no start within ${Math.round(ee)} ms`
    }
    class Qe {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ee;
        this.timeoutMs = ee, this.onTimeout = Me, this.now = Pe, this.visibility = Be, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Be.listen((() => {
          this.onVisibility()
        })), Be.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ee = this.step;
        return null === ee ? 0 : Math.min(this.now() - ee.at, ee.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ee = this.timeoutMs - this.counted;
        if (ee <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Me = Math.min(ee, 5e3);
        this.step = {
          at: this.now(),
          ms: Me
        }, this.arm(Me, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ee, Me) {
        this.timer = setTimeout((() => {
          this.timer = null, Me()
        }), ee)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);