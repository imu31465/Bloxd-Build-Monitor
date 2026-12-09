export const id = 56;
export const ids = [56];
export const modules = {
  58414: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => me,
      pageModelPool: () => ve
    });
    var le = je(3003),
      Me = je(39373),
      ae = je(45124),
      Re = je(5174),
      ne = je(4469),
      Ye = je(5953),
      re = je(5958),
      oe = je(976),
      Ke = je(4458),
      ie = je(39786),
      Ae = je(39791),
      we = je(39333),
      fe = je(45222);
    class Ne {
      constructor(ee) {
        this.opts = ee, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Qe = 0; Qe < Math.max(1, ee.count); Qe++) this.slots.push({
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
      build(ee, Qe) {
        return null !== this.stopped ? Promise.resolve((0, Ae.k)(ee, this.stopped)) : new Promise((je => {
          this.queue.push({
            word: ee,
            glb: Qe,
            attempts: 0,
            resolve: je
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
        for (const Qe of this.slots) {
          if (null !== this.stopped) return;
          if (Qe.gaveUp || Qe.starting) continue;
          if (null === Qe.worker) {
            ee || this.start(Qe);
            continue
          }
          if (ee) {
            null === Qe.job && this.end(Qe);
            continue
          }
          const je = null === Qe.job ? this.queue.shift() : void 0;
          void 0 !== je && this.run(Qe, Qe.worker, je)
        }
      }
      start(ee) {
        if (ee.losses >= 6) return ee.gaveUp = !0, void(this.slots.every((ee => ee.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ee.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Qe => {
          let [je, le] = Qe;
          null === this.stopped && this.launch(ee, je, le)
        }), (ee => {
          this.fail(ee)
        }))
      }
      launch(ee, Qe, je) {
        let le;
        try {
          le = Qe()
        } catch (Me) {
          return void this.lose(ee, `a model worker could not be created (${String(Me)})`)
        }
        ee.worker = le, ee.timer = new fe.h(3e4, (Qe => {
          ee.timer = null, this.lose(ee, `a model worker did not start: ${(0,fe.k)(Qe)}`)
        }), void 0, this.opts.visibility), le.onmessage = Qe => {
          let {
            data: je
          } = Qe;
          this.answered(ee, je)
        }, le.onerror = Qe => {
          this.lose(ee, ee.starting ? `a model worker failed to start: ${Qe.message}` : `a model worker failed: ${Qe.message}`)
        }, le.postMessage({
          type: "start",
          module: je
        })
      }
      end(ee) {
        const Qe = ee.worker;
        null !== Qe && (Qe.onmessage = null, Qe.onerror = null, Qe.terminate()), ee.worker = null, ee.startedAt = void 0
      }
      clearTimer(ee) {
        var Qe;
        null === (Qe = ee.timer) || void 0 === Qe || Qe.cancel(), ee.timer = null
      }
      answered(ee, Qe) {
        if ("lost" === Qe.type) return void this.lose(ee, Qe.reason);
        if (ee.starting) return "started" !== Qe.type ? void this.lose(ee, `a model worker answered ${Qe.type} before it started`) : (this.clearTimer(ee), ee.starting = !1, ee.startedAt = performance.now(), void this.pump());
        const je = ee.job;
        null !== je && "started" !== Qe.type && Qe.seq === ee.seq && ("trapped" !== Qe.type ? (ee.job = null, ee.losses = 0, this.jobLosses = 0, je.resolve(new Uint8Array(Qe.record)), this.pump()) : this.lose(ee, Qe.trap))
      }
      run(ee, Qe, je) {
        const le = this.nextSeq++;
        ee.seq = le, ee.job = je, je.attempts++;
        const Me = je.glb.slice();
        Qe.postMessage({
          type: "job",
          seq: le,
          word: je.word,
          glb: Me.buffer
        }, [Me.buffer])
      }
      lose(ee, Qe) {
        this.clearTimer(ee), void 0 !== ee.startedAt && performance.now() - ee.startedAt >= 6e4 && (ee.losses = 0), this.end(ee), ee.starting = !1;
        const je = ee.job;
        ee.job = null, null === je && ee.losses++, this.opts.onWorkerLost(Qe), null !== je && (je.attempts < 2 ? this.queue.unshift(je) : je.resolve((0, Ae.j)(je.word, Qe)), 0 === (je.word & ie.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ee) {
        if (null !== this.stopped) return;
        this.stopped = null === ee ? "the model workers stopped" : `the model workers could not start: ${(0,we.h)(ee)}`;
        const Qe = this.stopped,
          je = ee => {
            ee.resolve((0, Ae.k)(ee.word, Qe))
          };
        for (const Me of this.slots) {
          var le;
          this.clearTimer(Me), null === (le = Me.worker) || void 0 === le || le.terminate(), Me.worker = null, null !== Me.job && je(Me.job), Me.job = null
        }
        this.queue.splice(0).forEach(je), null !== ee && this.opts.onUnavailable(ee)
      }
    }
    var Pe = je(45147);
    const me = [...le.s, 5e3, 15e3, 3e4];
    let pe = null;
    const ce = new Set;

    function ve(ee) {
      return ce.add(ee), pe ??= function() {
        let ee = "fix" === (0, re.o)() || (0, re.e)() || (0, Ye.m)() || (0, Re.e)() || (0, ne.e)() ? 1 : (Qe = navigator.hardwareConcurrency, ie = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Qe > 2 && !(0, Ke.t)(ie) ? 2 : 1);
        var Qe, ie;
        (0, Pe.c)();
        const Ae = new Ne({
          module: (0, Me.c)(ae.d, {
            delays: me,
            onRetry: (ee, Qe) => {
              pe === Ae && Se((je => {
                je.onModuleRetry(ee, Qe)
              }))
            }
          }),
          loadWorker: async () => {
            const [ee] = await Promise.all([je.e(57).then((() => je(68395))), (0, oe.o)()]);
            return ee.createModelWorker
          },
          count: ee,
          onUnavailable: ee => {
            if (pe === Ae) {
              pe = null;
              const Qe = function(ee) {
                return ee instanceof le.d ? [ae.d.url().href] : void 0
              }(ee);
              Se((je => {
                je.onUnavailable(ee, Qe)
              }))
            }
          },
          onWorkerLost: ee => {
            pe === Ae && Se((Qe => {
              Qe.onWorkerLost(ee)
            }))
          }
        });
        return Ae
      }(), {
        pool: pe,
        unlisten: () => {
          ce.delete(ee)
        }
      }
    }

    function Se(ee) {
      for (const je of [...ce]) try {
        ee(je)
      } catch (Qe) {
        console.error("[pageModelPool] a listener threw", Qe)
      }
    }
  },
  45222: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      d: () => le,
      h: () => ne,
      k: () => Re
    });
    const le = 12e4,
      Me = 3e4,
      ae = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ee => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        })
      };

    function Re(ee) {
      return `it sent no start within ${Math.round(ee)} ms`
    }
    class ne {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ae;
        this.timeoutMs = ee, this.onTimeout = Qe, this.now = je, this.visibility = le, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = le.listen((() => {
          this.onVisibility()
        })), le.hidden() || this.next()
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
        const Qe = Math.min(ee, 5e3);
        this.step = {
          at: this.now(),
          ms: Qe
        }, this.arm(Qe, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ee, Qe) {
        this.timer = setTimeout((() => {
          this.timer = null, Qe()
        }), ee)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);