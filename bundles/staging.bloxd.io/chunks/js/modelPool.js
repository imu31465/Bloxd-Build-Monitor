export const id = 52;
export const ids = [52];
export const modules = {
  56046: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Nx,
      pageModelPool: () => Tx
    });
    var rx = Ox(2677),
      Kx = Ox(38270),
      hx = Ox(43416),
      cx = Ox(4322),
      Jx = Ox(5458),
      tx = Ox(5471),
      Sx = Ox(369),
      Dx = Ox(4255),
      ox = Ox(38642),
      ix = Ox(38648),
      Xx = Ox(38236),
      Ix = Ox(43533);
    class jx {
      constructor(xx) {
        this.opts = xx, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Hx = 0; Hx < Math.max(1, xx.count); Hx++) this.slots.push({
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
        return this.queue.length + this.slots.filter((xx => null !== xx.job)).length
      }
      build(xx, Hx) {
        return null !== this.stopped ? Promise.resolve((0, ix.p)(xx, this.stopped)) : new Promise((Ox => {
          this.queue.push({
            word: xx,
            glb: Hx,
            attempts: 0,
            resolve: Ox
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
        const xx = this.resting && 0 === this.queue.length;
        for (const Hx of this.slots) {
          if (null !== this.stopped) return;
          if (Hx.gaveUp || Hx.starting) continue;
          if (null === Hx.worker) {
            xx || this.start(Hx);
            continue
          }
          if (xx) {
            null === Hx.job && this.end(Hx);
            continue
          }
          const Ox = null === Hx.job ? this.queue.shift() : void 0;
          void 0 !== Ox && this.run(Hx, Hx.worker, Ox)
        }
      }
      start(xx) {
        if (xx.losses >= 6) return xx.gaveUp = !0, void(this.slots.every((xx => xx.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        xx.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Hx => {
          let [Ox, rx] = Hx;
          null === this.stopped && this.launch(xx, Ox, rx)
        }), (xx => {
          this.fail(xx)
        }))
      }
      launch(xx, Hx, Ox) {
        let rx;
        try {
          rx = Hx()
        } catch (Kx) {
          return void this.lose(xx, `a model worker could not be created (${String(Kx)})`)
        }
        xx.worker = rx, xx.timer = new Ix.e(3e4, (Hx => {
          xx.timer = null, this.lose(xx, `a model worker did not start: ${(0,Ix.h)(Hx)}`)
        }), void 0, this.opts.visibility), rx.onmessage = Hx => {
          let {
            data: Ox
          } = Hx;
          this.answered(xx, Ox)
        }, rx.onerror = Hx => {
          this.lose(xx, xx.starting ? `a model worker failed to start: ${Hx.message}` : `a model worker failed: ${Hx.message}`)
        }, rx.postMessage({
          type: "start",
          module: Ox
        })
      }
      end(xx) {
        const Hx = xx.worker;
        null !== Hx && (Hx.onmessage = null, Hx.onerror = null, Hx.terminate()), xx.worker = null, xx.startedAt = void 0
      }
      clearTimer(xx) {
        var Hx;
        null === (Hx = xx.timer) || void 0 === Hx || Hx.cancel(), xx.timer = null
      }
      answered(xx, Hx) {
        if ("lost" === Hx.type) return void this.lose(xx, Hx.reason);
        if (xx.starting) return "started" !== Hx.type ? void this.lose(xx, `a model worker answered ${Hx.type} before it started`) : (this.clearTimer(xx), xx.starting = !1, xx.startedAt = performance.now(), void this.pump());
        const Ox = xx.job;
        null !== Ox && "started" !== Hx.type && Hx.seq === xx.seq && ("trapped" !== Hx.type ? (xx.job = null, xx.losses = 0, this.jobLosses = 0, Ox.resolve(new Uint8Array(Hx.record)), this.pump()) : this.lose(xx, Hx.trap))
      }
      run(xx, Hx, Ox) {
        const rx = this.nextSeq++;
        xx.seq = rx, xx.job = Ox, Ox.attempts++;
        const Kx = Ox.glb.slice();
        Hx.postMessage({
          type: "job",
          seq: rx,
          word: Ox.word,
          glb: Kx.buffer
        }, [Kx.buffer])
      }
      lose(xx, Hx) {
        this.clearTimer(xx), void 0 !== xx.startedAt && performance.now() - xx.startedAt >= 6e4 && (xx.losses = 0), this.end(xx), xx.starting = !1;
        const Ox = xx.job;
        xx.job = null, null === Ox && xx.losses++, this.opts.onWorkerLost(Hx), null !== Ox && (Ox.attempts < 2 ? this.queue.unshift(Ox) : Ox.resolve((0, ix.o)(Ox.word, Hx)), 0 === (Ox.word & ox.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(xx) {
        if (null !== this.stopped) return;
        this.stopped = null === xx ? "the model workers stopped" : `the model workers could not start: ${(0,Xx.h)(xx)}`;
        const Hx = this.stopped,
          Ox = xx => {
            xx.resolve((0, ix.p)(xx.word, Hx))
          };
        for (const Kx of this.slots) {
          var rx;
          this.clearTimer(Kx), null === (rx = Kx.worker) || void 0 === rx || rx.terminate(), Kx.worker = null, null !== Kx.job && Ox(Kx.job), Kx.job = null
        }
        this.queue.splice(0).forEach(Ox), null !== xx && this.opts.onUnavailable(xx)
      }
    }
    const Nx = [...rx.p, 5e3, 15e3, 3e4];
    let Ax = null;
    const fx = new Set;

    function Tx(xx) {
      return fx.add(xx), Ax ??= function() {
        let xx = "fix" === (0, tx.s)() || (0, tx.i)() || (0, Jx.h)() || (0, cx.l)() ? 1 : (Hx = navigator.hardwareConcurrency, ox = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Hx > 2 && !(0, Dx.t)(ox) ? 2 : 1);
        var Hx, ox;
        const ix = new jx({
          module: (0, Kx.d)(hx.d, {
            delays: Nx,
            onRetry: (xx, Hx) => {
              Ax === ix && ax((Ox => {
                Ox.onModuleRetry(xx, Hx)
              }))
            }
          }),
          loadWorker: async () => {
            const [xx] = await Promise.all([Ox.e(53).then((() => Ox(65698))), (0, Sx.o)()]);
            return xx.createModelWorker
          },
          count: xx,
          onUnavailable: xx => {
            if (Ax === ix) {
              Ax = null;
              const Hx = function(xx) {
                return xx instanceof rx.c ? [hx.d.url().href] : void 0
              }(xx);
              ax((Ox => {
                Ox.onUnavailable(xx, Hx)
              }))
            }
          },
          onWorkerLost: xx => {
            Ax === ix && ax((Hx => {
              Hx.onWorkerLost(xx)
            }))
          }
        });
        return ix
      }(), {
        pool: Ax,
        unlisten: () => {
          fx.delete(xx)
        }
      }
    }

    function ax(xx) {
      for (const Ox of [...fx]) try {
        xx(Ox)
      } catch (Hx) {
        console.error("[pageModelPool] a listener threw", Hx)
      }
    }
  },
  43533: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      d: () => rx,
      e: () => Jx,
      h: () => cx
    });
    const rx = 12e4,
      Kx = 3e4,
      hx = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: xx => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        })
      };

    function cx(xx) {
      return `it sent no start within ${Math.round(xx)} ms`
    }
    class Jx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hx;
        this.timeoutMs = xx, this.onTimeout = Hx, this.now = Ox, this.visibility = rx, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = rx.listen((() => {
          this.onVisibility()
        })), rx.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const xx = this.step;
        return null === xx ? 0 : Math.min(this.now() - xx.at, xx.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const xx = this.timeoutMs - this.counted;
        if (xx <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Hx = Math.min(xx, 5e3);
        this.step = {
          at: this.now(),
          ms: Hx
        }, this.arm(Hx, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(xx, Hx) {
        this.timer = setTimeout((() => {
          this.timer = null, Hx()
        }), xx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);