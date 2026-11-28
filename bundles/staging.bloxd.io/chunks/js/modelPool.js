export const id = 51;
export const ids = [51];
export const modules = {
  55081: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => ot,
      pageModelPool: () => Rt
    });
    var dt = bt(2404),
      qt = bt(37577),
      Kt = bt(42531),
      Wt = bt(4063),
      Dt = bt(5114),
      Qt = bt(5130),
      Ct = bt(307),
      Jt = bt(4022),
      Vt = bt(42666),
      pt = bt(42671),
      It = bt(37546),
      Tt = bt(42779);
    class nt {
      constructor(tt) {
        this.opts = tt, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let jt = 0; jt < Math.max(1, tt.count); jt++) this.slots.push({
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
        return this.queue.length + this.slots.filter((tt => null !== tt.job)).length
      }
      build(tt, jt) {
        return null !== this.stopped ? Promise.resolve((0, pt.q)(tt, this.stopped)) : new Promise((bt => {
          this.queue.push({
            word: tt,
            glb: jt,
            attempts: 0,
            resolve: bt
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
        const tt = this.resting && 0 === this.queue.length;
        for (const jt of this.slots) {
          if (null !== this.stopped) return;
          if (jt.gaveUp || jt.starting) continue;
          if (null === jt.worker) {
            tt || this.start(jt);
            continue
          }
          if (tt) {
            null === jt.job && this.end(jt);
            continue
          }
          const bt = null === jt.job ? this.queue.shift() : void 0;
          void 0 !== bt && this.run(jt, jt.worker, bt)
        }
      }
      start(tt) {
        if (tt.losses >= 6) return tt.gaveUp = !0, void(this.slots.every((tt => tt.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        tt.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((jt => {
          let [bt, dt] = jt;
          null === this.stopped && this.launch(tt, bt, dt)
        }), (tt => {
          this.fail(tt)
        }))
      }
      launch(tt, jt, bt) {
        let dt;
        try {
          dt = jt()
        } catch (qt) {
          return void this.lose(tt, `a model worker could not be created (${String(qt)})`)
        }
        tt.worker = dt, tt.timer = new Tt.l(3e4, (jt => {
          tt.timer = null, this.lose(tt, `a model worker did not start: ${(0,Tt.o)(jt)}`)
        }), void 0, this.opts.visibility), dt.onmessage = jt => {
          let {
            data: bt
          } = jt;
          this.answered(tt, bt)
        }, dt.onerror = jt => {
          this.lose(tt, tt.starting ? `a model worker failed to start: ${jt.message}` : `a model worker failed: ${jt.message}`)
        }, dt.postMessage({
          type: "start",
          module: bt
        })
      }
      end(tt) {
        const jt = tt.worker;
        null !== jt && (jt.onmessage = null, jt.onerror = null, jt.terminate()), tt.worker = null, tt.startedAt = void 0
      }
      clearTimer(tt) {
        var jt;
        null === (jt = tt.timer) || void 0 === jt || jt.cancel(), tt.timer = null
      }
      answered(tt, jt) {
        if ("lost" === jt.type) return void this.lose(tt, jt.reason);
        if (tt.starting) return "started" !== jt.type ? void this.lose(tt, `a model worker answered ${jt.type} before it started`) : (this.clearTimer(tt), tt.starting = !1, tt.startedAt = performance.now(), void this.pump());
        const bt = tt.job;
        null !== bt && "started" !== jt.type && jt.seq === tt.seq && ("trapped" !== jt.type ? (tt.job = null, tt.losses = 0, this.jobLosses = 0, bt.resolve(new Uint8Array(jt.record)), this.pump()) : this.lose(tt, jt.trap))
      }
      run(tt, jt, bt) {
        const dt = this.nextSeq++;
        tt.seq = dt, tt.job = bt, bt.attempts++;
        const qt = bt.glb.slice();
        jt.postMessage({
          type: "job",
          seq: dt,
          word: bt.word,
          glb: qt.buffer
        }, [qt.buffer])
      }
      lose(tt, jt) {
        this.clearTimer(tt), void 0 !== tt.startedAt && performance.now() - tt.startedAt >= 6e4 && (tt.losses = 0), this.end(tt), tt.starting = !1;
        const bt = tt.job;
        tt.job = null, null === bt && tt.losses++, this.opts.onWorkerLost(jt), null !== bt && (bt.attempts < 2 ? this.queue.unshift(bt) : bt.resolve((0, pt.p)(bt.word, jt)), 0 === (bt.word & Vt.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(tt) {
        if (null !== this.stopped) return;
        this.stopped = null === tt ? "the model workers stopped" : `the model workers could not start: ${(0,It.j)(tt)}`;
        const jt = this.stopped,
          bt = tt => {
            tt.resolve((0, pt.q)(tt.word, jt))
          };
        for (const qt of this.slots) {
          var dt;
          this.clearTimer(qt), null === (dt = qt.worker) || void 0 === dt || dt.terminate(), qt.worker = null, null !== qt.job && bt(qt.job), qt.job = null
        }
        this.queue.splice(0).forEach(bt), null !== tt && this.opts.onUnavailable(tt)
      }
    }
    const ot = [...dt.r, 5e3, 15e3, 3e4];
    let rt = null;
    const it = new Set;

    function Rt(tt) {
      return it.add(tt), rt ??= function() {
        let tt = "fix" === (0, Qt.o)() || (0, Qt.h)() || (0, Dt.o)() || (0, Wt.k)() ? 1 : (jt = navigator.hardwareConcurrency, Vt = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, jt > 2 && !(0, Jt.n)(Vt) ? 2 : 1);
        var jt, Vt;
        const pt = new nt({
          module: (0, qt.f)(Kt.e, {
            delays: ot,
            onRetry: (tt, jt) => {
              rt === pt && zt((bt => {
                bt.onModuleRetry(tt, jt)
              }))
            }
          }),
          loadWorker: async () => {
            const [tt] = await Promise.all([bt.e(52).then((() => bt(64889))), (0, Ct.n)()]);
            return tt.createModelWorker
          },
          count: tt,
          onUnavailable: tt => {
            if (rt === pt) {
              rt = null;
              const jt = function(tt) {
                return tt instanceof dt.b ? [Kt.e.url().href] : void 0
              }(tt);
              zt((bt => {
                bt.onUnavailable(tt, jt)
              }))
            }
          },
          onWorkerLost: tt => {
            rt === pt && zt((jt => {
              jt.onWorkerLost(tt)
            }))
          }
        });
        return pt
      }(), {
        pool: rt,
        unlisten: () => {
          it.delete(tt)
        }
      }
    }

    function zt(tt) {
      for (const bt of [...it]) try {
        tt(bt)
      } catch (jt) {
        console.error("[pageModelPool] a listener threw", jt)
      }
    }
  },
  42779: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      i: () => dt,
      l: () => Dt,
      o: () => Wt
    });
    const dt = 12e4,
      qt = 3e4,
      Kt = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: tt => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        })
      };

    function Wt(tt) {
      return `it sent no start within ${Math.round(tt)} ms`
    }
    class Dt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kt;
        this.timeoutMs = tt, this.onTimeout = jt, this.now = bt, this.visibility = dt, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = dt.listen((() => {
          this.onVisibility()
        })), dt.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const tt = this.step;
        return null === tt ? 0 : Math.min(this.now() - tt.at, tt.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const tt = this.timeoutMs - this.counted;
        if (tt <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const jt = Math.min(tt, 5e3);
        this.step = {
          at: this.now(),
          ms: jt
        }, this.arm(jt, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(tt, jt) {
        this.timer = setTimeout((() => {
          this.timer = null, jt()
        }), tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);