export const id = 57;
export const ids = [57];
export const modules = {
  54290: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Dr,
      pageModelPool: () => Lr
    });
    var mr = or(3050),
      xr = or(42044),
      Vr = or(42011),
      Zr = or(5362),
      dr = or(2770),
      Rr = or(6176),
      gr = or(6185),
      Xr = or(949),
      nr = or(2755),
      Sr = or(39934),
      Er = or(39937),
      Br = or(39539),
      Nr = or(42142);
    class Ur {
      constructor(rr) {
        this.opts = rr, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Wr = 0; Wr < Math.max(1, rr.count); Wr++) this.slots.push({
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
        return this.queue.length + this.slots.filter((rr => null !== rr.job)).length
      }
      build(rr, Wr) {
        return null !== this.stopped ? Promise.resolve((0, Er.q)(rr, this.stopped)) : new Promise((or => {
          this.queue.push({
            word: rr,
            glb: Wr,
            attempts: 0,
            resolve: or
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
        const rr = this.resting && 0 === this.queue.length;
        for (const Wr of this.slots) {
          if (null !== this.stopped) return;
          if (Wr.gaveUp || Wr.starting) continue;
          if (null === Wr.worker) {
            rr || this.start(Wr);
            continue
          }
          if (rr) {
            null === Wr.job && this.end(Wr);
            continue
          }
          const or = null === Wr.job ? this.queue.shift() : void 0;
          void 0 !== or && this.run(Wr, Wr.worker, or)
        }
      }
      start(rr) {
        if (rr.losses >= 6) return rr.gaveUp = !0, void(this.slots.every((rr => rr.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        rr.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Wr => {
          let [or, mr] = Wr;
          null === this.stopped && this.launch(rr, or, mr)
        }), (rr => {
          this.fail(rr)
        }))
      }
      launch(rr, Wr, or) {
        let mr;
        try {
          mr = Wr()
        } catch (xr) {
          return void this.lose(rr, `a model worker could not be created (${String(xr)})`)
        }
        rr.worker = mr, rr.timer = new Nr.j(3e4, (Wr => {
          rr.timer = null, this.lose(rr, `a model worker did not start: ${(0,Nr.k)(Wr)}`)
        }), void 0, this.opts.visibility), mr.onmessage = Wr => {
          let {
            data: or
          } = Wr;
          this.answered(rr, or)
        }, mr.onerror = Wr => {
          this.lose(rr, rr.starting ? `a model worker failed to start: ${Wr.message}` : `a model worker failed: ${Wr.message}`)
        }, mr.postMessage({
          type: "start",
          module: or
        })
      }
      end(rr) {
        const Wr = rr.worker;
        null !== Wr && (Wr.onmessage = null, Wr.onerror = null, Wr.terminate()), rr.worker = null, rr.startedAt = void 0
      }
      clearTimer(rr) {
        var Wr;
        null === (Wr = rr.timer) || void 0 === Wr || Wr.cancel(), rr.timer = null
      }
      answered(rr, Wr) {
        if ("lost" === Wr.type) return void this.lose(rr, Wr.reason);
        if (rr.starting) return "started" !== Wr.type ? void this.lose(rr, `a model worker answered ${Wr.type} before it started`) : (this.clearTimer(rr), rr.starting = !1, rr.startedAt = performance.now(), void this.pump());
        const or = rr.job;
        null !== or && "started" !== Wr.type && Wr.seq === rr.seq && ("trapped" !== Wr.type ? (rr.job = null, rr.losses = 0, this.jobLosses = 0, or.resolve(new Uint8Array(Wr.record)), this.pump()) : this.lose(rr, Wr.trap))
      }
      run(rr, Wr, or) {
        const mr = this.nextSeq++;
        rr.seq = mr, rr.job = or, or.attempts++;
        const xr = or.glb.slice();
        Wr.postMessage({
          type: "job",
          seq: mr,
          word: or.word,
          glb: xr.buffer
        }, [xr.buffer])
      }
      lose(rr, Wr) {
        this.clearTimer(rr), void 0 !== rr.startedAt && performance.now() - rr.startedAt >= 6e4 && (rr.losses = 0), this.end(rr), rr.starting = !1;
        const or = rr.job;
        rr.job = null, null === or && rr.losses++, this.opts.onWorkerLost(Wr), null !== or && (or.attempts < 2 ? this.queue.unshift(or) : or.resolve((0, Er.n)(or.word, Wr)), 0 === (or.word & Sr.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(rr) {
        if (null !== this.stopped) return;
        this.stopped = null === rr ? "the model workers stopped" : `the model workers could not start: ${(0,Br.j)(rr)}`;
        const Wr = this.stopped,
          or = rr => {
            rr.resolve((0, Er.q)(rr.word, Wr))
          };
        for (const xr of this.slots) {
          var mr;
          this.clearTimer(xr), null === (mr = xr.worker) || void 0 === mr || mr.terminate(), xr.worker = null, null !== xr.job && or(xr.job), xr.job = null
        }
        this.queue.splice(0).forEach(or), null !== rr && this.opts.onUnavailable(rr)
      }
    }
    var zr = or(42026);
    const Dr = [...mr.n, 5e3, 15e3, 3e4];
    let pr = null;
    const Kr = new Set;

    function Lr(rr) {
      return Kr.add(rr), pr ??= function() {
        let rr = "fix" === (0, gr.n)() || (0, gr.g)() || (0, Rr.j)() || (0, Zr.j)() || (0, dr.k)() ? 1 : (Wr = navigator.hardwareConcurrency, Sr = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Wr > 2 && !(0, nr.r)(Sr) ? 2 : 1);
        var Wr, Sr;
        (0, zr.e)(), (0, zr.h)();
        const Er = new Ur({
          module: (0, xr.k)(Vr.b, {
            delays: Dr,
            onRetry: (rr, Wr) => {
              pr === Er && lr((or => {
                or.onModuleRetry(rr, Wr)
              }))
            }
          }),
          loadWorker: async () => {
            const [rr] = await Promise.all([or.e(58).then((() => or(64778))), (0, Xr.l)()]);
            return rr.createModelWorker
          },
          count: rr,
          onUnavailable: rr => {
            if (pr === Er) {
              pr = null;
              const Wr = function(rr) {
                return rr instanceof mr.d ? [Vr.b.url().href] : void 0
              }(rr);
              lr((or => {
                or.onUnavailable(rr, Wr)
              }))
            }
          },
          onWorkerLost: rr => {
            pr === Er && lr((Wr => {
              Wr.onWorkerLost(rr)
            }))
          }
        });
        return Er
      }(), {
        pool: pr,
        unlisten: () => {
          Kr.delete(rr)
        }
      }
    }

    function lr(rr) {
      for (const or of [...Kr]) try {
        rr(or)
      } catch (Wr) {
        console.error("[pageModelPool] a listener threw", Wr)
      }
    }
  },
  42142: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      g: () => mr,
      j: () => dr,
      k: () => Zr
    });
    const mr = 12e4,
      xr = 3e4,
      Vr = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: rr => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", rr), () => {
          document.removeEventListener("visibilitychange", rr)
        })
      };

    function Zr(rr) {
      return `it sent no start within ${Math.round(rr)} ms`
    }
    class dr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vr;
        this.timeoutMs = rr, this.onTimeout = Wr, this.now = or, this.visibility = mr, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = mr.listen((() => {
          this.onVisibility()
        })), mr.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const rr = this.step;
        return null === rr ? 0 : Math.min(this.now() - rr.at, rr.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const rr = this.timeoutMs - this.counted;
        if (rr <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Wr = Math.min(rr, 5e3);
        this.step = {
          at: this.now(),
          ms: Wr
        }, this.arm(Wr, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(rr, Wr) {
        this.timer = setTimeout((() => {
          this.timer = null, Wr()
        }), rr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);