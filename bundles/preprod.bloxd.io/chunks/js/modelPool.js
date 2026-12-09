export const id = 56;
export const ids = [56];
export const modules = {
  58812: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => qt,
      pageModelPool: () => Qt
    });
    var Lt = ht(3050),
      Rt = ht(39718),
      At = ht(45494),
      bt = ht(5408),
      Ut = ht(2795),
      Gt = ht(6230),
      et = ht(6240),
      kt = ht(969),
      mt = ht(2784),
      Tt = ht(40156),
      Ot = ht(40161),
      rt = ht(39677),
      ft = ht(45610);
    class Kt {
      constructor(tt) {
        this.opts = tt, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let pt = 0; pt < Math.max(1, tt.count); pt++) this.slots.push({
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
      build(tt, pt) {
        return null !== this.stopped ? Promise.resolve((0, Ot.x)(tt, this.stopped)) : new Promise((ht => {
          this.queue.push({
            word: tt,
            glb: pt,
            attempts: 0,
            resolve: ht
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
        for (const pt of this.slots) {
          if (null !== this.stopped) return;
          if (pt.gaveUp || pt.starting) continue;
          if (null === pt.worker) {
            tt || this.start(pt);
            continue
          }
          if (tt) {
            null === pt.job && this.end(pt);
            continue
          }
          const ht = null === pt.job ? this.queue.shift() : void 0;
          void 0 !== ht && this.run(pt, pt.worker, ht)
        }
      }
      start(tt) {
        if (tt.losses >= 6) return tt.gaveUp = !0, void(this.slots.every((tt => tt.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        tt.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((pt => {
          let [ht, Lt] = pt;
          null === this.stopped && this.launch(tt, ht, Lt)
        }), (tt => {
          this.fail(tt)
        }))
      }
      launch(tt, pt, ht) {
        let Lt;
        try {
          Lt = pt()
        } catch (Rt) {
          return void this.lose(tt, `a model worker could not be created (${String(Rt)})`)
        }
        tt.worker = Lt, tt.timer = new ft.d(3e4, (pt => {
          tt.timer = null, this.lose(tt, `a model worker did not start: ${(0,ft.e)(pt)}`)
        }), void 0, this.opts.visibility), Lt.onmessage = pt => {
          let {
            data: ht
          } = pt;
          this.answered(tt, ht)
        }, Lt.onerror = pt => {
          this.lose(tt, tt.starting ? `a model worker failed to start: ${pt.message}` : `a model worker failed: ${pt.message}`)
        }, Lt.postMessage({
          type: "start",
          module: ht
        })
      }
      end(tt) {
        const pt = tt.worker;
        null !== pt && (pt.onmessage = null, pt.onerror = null, pt.terminate()), tt.worker = null, tt.startedAt = void 0
      }
      clearTimer(tt) {
        var pt;
        null === (pt = tt.timer) || void 0 === pt || pt.cancel(), tt.timer = null
      }
      answered(tt, pt) {
        if ("lost" === pt.type) return void this.lose(tt, pt.reason);
        if (tt.starting) return "started" !== pt.type ? void this.lose(tt, `a model worker answered ${pt.type} before it started`) : (this.clearTimer(tt), tt.starting = !1, tt.startedAt = performance.now(), void this.pump());
        const ht = tt.job;
        null !== ht && "started" !== pt.type && pt.seq === tt.seq && ("trapped" !== pt.type ? (tt.job = null, tt.losses = 0, this.jobLosses = 0, ht.resolve(new Uint8Array(pt.record)), this.pump()) : this.lose(tt, pt.trap))
      }
      run(tt, pt, ht) {
        const Lt = this.nextSeq++;
        tt.seq = Lt, tt.job = ht, ht.attempts++;
        const Rt = ht.glb.slice();
        pt.postMessage({
          type: "job",
          seq: Lt,
          word: ht.word,
          glb: Rt.buffer
        }, [Rt.buffer])
      }
      lose(tt, pt) {
        this.clearTimer(tt), void 0 !== tt.startedAt && performance.now() - tt.startedAt >= 6e4 && (tt.losses = 0), this.end(tt), tt.starting = !1;
        const ht = tt.job;
        tt.job = null, null === ht && tt.losses++, this.opts.onWorkerLost(pt), null !== ht && (ht.attempts < 2 ? this.queue.unshift(ht) : ht.resolve((0, Ot.t)(ht.word, pt)), 0 === (ht.word & Tt.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(tt) {
        if (null !== this.stopped) return;
        this.stopped = null === tt ? "the model workers stopped" : `the model workers could not start: ${(0,rt.i)(tt)}`;
        const pt = this.stopped,
          ht = tt => {
            tt.resolve((0, Ot.x)(tt.word, pt))
          };
        for (const Rt of this.slots) {
          var Lt;
          this.clearTimer(Rt), null === (Lt = Rt.worker) || void 0 === Lt || Lt.terminate(), Rt.worker = null, null !== Rt.job && ht(Rt.job), Rt.job = null
        }
        this.queue.splice(0).forEach(ht), null !== tt && this.opts.onUnavailable(tt)
      }
    }
    var it = ht(45524);
    const qt = [...Lt.t, 5e3, 15e3, 3e4];
    let ot = null;
    const It = new Set;

    function Qt(tt) {
      return It.add(tt), ot ??= function() {
        let tt = "fix" === (0, et.l)() || (0, et.f)() || (0, Gt.m)() || (0, bt.j)() || (0, Ut.e)() ? 1 : (pt = navigator.hardwareConcurrency, Tt = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, pt > 2 && !(0, mt.v)(Tt) ? 2 : 1);
        var pt, Tt;
        (0, it.e)();
        const Ot = new Kt({
          module: (0, Rt.g)(At.b, {
            delays: qt,
            onRetry: (tt, pt) => {
              ot === Ot && Yt((ht => {
                ht.onModuleRetry(tt, pt)
              }))
            }
          }),
          loadWorker: async () => {
            const [tt] = await Promise.all([ht.e(57).then((() => ht(68655))), (0, kt.j)()]);
            return tt.createModelWorker
          },
          count: tt,
          onUnavailable: tt => {
            if (ot === Ot) {
              ot = null;
              const pt = function(tt) {
                return tt instanceof Lt.d ? [At.b.url().href] : void 0
              }(tt);
              Yt((ht => {
                ht.onUnavailable(tt, pt)
              }))
            }
          },
          onWorkerLost: tt => {
            ot === Ot && Yt((pt => {
              pt.onWorkerLost(tt)
            }))
          }
        });
        return Ot
      }(), {
        pool: ot,
        unlisten: () => {
          It.delete(tt)
        }
      }
    }

    function Yt(tt) {
      for (const ht of [...It]) try {
        tt(ht)
      } catch (pt) {
        console.error("[pageModelPool] a listener threw", pt)
      }
    }
  },
  45610: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => Lt,
      d: () => Ut,
      e: () => bt
    });
    const Lt = 12e4,
      Rt = 3e4,
      At = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: tt => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        })
      };

    function bt(tt) {
      return `it sent no start within ${Math.round(tt)} ms`
    }
    class Ut {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : At;
        this.timeoutMs = tt, this.onTimeout = pt, this.now = ht, this.visibility = Lt, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Lt.listen((() => {
          this.onVisibility()
        })), Lt.hidden() || this.next()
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
        const pt = Math.min(tt, 5e3);
        this.step = {
          at: this.now(),
          ms: pt
        }, this.arm(pt, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(tt, pt) {
        this.timer = setTimeout((() => {
          this.timer = null, pt()
        }), tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);