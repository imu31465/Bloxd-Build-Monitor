export const id = 57;
export const ids = [57];
export const modules = {
  54464: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => ux,
      MODELS_MODULE_RETRY_DELAYS_MS: () => Gx,
      pageModelPool: () => tx
    });
    var Kx = Hx(3148),
      rx = Hx(42206),
      vx = Hx(42154),
      Bx = Hx(5356),
      ox = Hx(5474),
      fx = Hx(2891),
      cx = Hx(6310),
      Tx = Hx(6315),
      px = Hx(971),
      hx = Hx(2879),
      Px = Hx(40137),
      Zx = Hx(40142),
      jx = Hx(39744),
      Yx = Hx(42303);
    class Sx {
      constructor(xx) {
        var Ex;
        this.opts = xx, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (Ex = xx.idleEndMs) && void 0 !== Ex ? Ex : null;
        for (let Hx = 0; Hx < Math.max(1, xx.count); Hx++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null
        });
        this.pump()
      }
      get pending() {
        return this.queue.length + this.slots.filter((xx => null !== xx.job)).length
      }
      build(xx, Ex) {
        return null !== this.stopped ? Promise.resolve((0, Zx.t)(xx, this.stopped)) : new Promise((Hx => {
          this.queue.push({
            word: xx,
            glb: Ex,
            attempts: 0,
            resolve: Hx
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
        this.followIdle();
        const xx = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const Ex of this.slots) {
          if (null !== this.stopped) return;
          if (Ex.gaveUp || Ex.starting) continue;
          if (null === Ex.worker) {
            xx || null !== Ex.retry || this.start(Ex);
            continue
          }
          if (xx) {
            null === Ex.job && this.end(Ex);
            continue
          }
          const Hx = null === Ex.job ? this.queue.shift() : void 0;
          void 0 !== Hx && this.run(Ex, Ex.worker, Hx)
        }
      }
      followIdle() {
        const {
          idleEndMs: xx
        } = this;
        null !== xx && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), xx)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(xx) {
        if (xx.losses >= 6) return xx.gaveUp = !0, void(this.slots.every((xx => xx.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        xx.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Ex => {
          let [Hx, Kx] = Ex;
          null === this.stopped && this.launch(xx, Hx, Kx)
        }), (xx => {
          this.fail(xx)
        }))
      }
      launch(xx, Ex, Hx) {
        let Kx;
        try {
          Kx = Ex()
        } catch (rx) {
          return void this.lose(xx, `a model worker could not be created (${String(rx)})`)
        }
        xx.worker = Kx, xx.timer = new Yx.k(3e4, (Ex => {
          xx.timer = null, this.lose(xx, `a model worker did not start: ${(0,Yx.m)(Ex)}`)
        }), void 0, this.opts.visibility), Kx.onmessage = Ex => {
          let {
            data: Hx
          } = Ex;
          this.answered(xx, Hx)
        }, Kx.onerror = Ex => {
          this.lose(xx, xx.starting ? `a model worker failed to start: ${Ex.message}` : `a model worker failed: ${Ex.message}`)
        }, Kx.postMessage({
          type: "start",
          module: Hx
        })
      }
      end(xx) {
        const Ex = xx.worker;
        null !== Ex && (Ex.onmessage = null, Ex.onerror = null, Ex.terminate()), xx.worker = null, xx.startedAt = void 0
      }
      clearTimer(xx) {
        var Ex;
        null === (Ex = xx.timer) || void 0 === Ex || Ex.cancel(), xx.timer = null, null !== xx.retry && (clearTimeout(xx.retry), xx.retry = null)
      }
      answered(xx, Ex) {
        if ("lost" === Ex.type) return void this.lose(xx, Ex.reason);
        if (xx.starting) return "started" !== Ex.type ? void this.lose(xx, `a model worker answered ${Ex.type} before it started`) : (this.clearTimer(xx), xx.starting = !1, xx.startedAt = performance.now(), void this.pump());
        const Hx = xx.job;
        null !== Hx && "started" !== Ex.type && Ex.seq === xx.seq && ("trapped" !== Ex.type ? (xx.job = null, xx.losses = 0, this.jobLosses = 0, Hx.resolve(new Uint8Array(Ex.record)), this.pump()) : this.lose(xx, Ex.trap))
      }
      run(xx, Ex, Hx) {
        const Kx = this.nextSeq++;
        xx.seq = Kx, xx.job = Hx, Hx.attempts++;
        const rx = Hx.glb.slice();
        Ex.postMessage({
          type: "job",
          seq: Kx,
          word: Hx.word,
          glb: rx.buffer
        }, [rx.buffer])
      }
      lose(xx, Ex) {
        this.clearTimer(xx), void 0 !== xx.startedAt && performance.now() - xx.startedAt >= 6e4 && (xx.losses = 0), this.end(xx), xx.starting = !1;
        const Hx = xx.job;
        xx.job = null, null === Hx && (xx.losses++, this.backOff(xx)), this.opts.onWorkerLost(Ex), null !== Hx && (Hx.attempts < 2 ? this.queue.unshift(Hx) : Hx.resolve((0, Zx.p)(Hx.word, Ex)), 0 === (Hx.word & Px.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(xx) {
        if (null === this.idleEndMs || xx.losses >= 6) return;
        const Ex = Math.min(1e3 * 2 ** (xx.losses - 1), 8e3);
        xx.retry = setTimeout((() => {
          xx.retry = null, this.pump()
        }), Ex)
      }
      fail(xx) {
        if (null !== this.stopped) return;
        this.stopped = null === xx ? "the model workers stopped" : `the model workers could not start: ${(0,jx.j)(xx)}`;
        const Ex = this.stopped;
        this.clearIdleTimer();
        const Hx = xx => {
          xx.resolve((0, Zx.t)(xx.word, Ex))
        };
        for (const rx of this.slots) {
          var Kx;
          this.clearTimer(rx), null === (Kx = rx.worker) || void 0 === Kx || Kx.terminate(), rx.worker = null, null !== rx.job && Hx(rx.job), rx.job = null
        }
        this.queue.splice(0).forEach(Hx), null !== xx && this.opts.onUnavailable(xx)
      }
    }
    var dx = Hx(42175);
    const Gx = [...Kx.o, 5e3, 15e3, 3e4],
      ux = 15e3;
    let ax = null;
    const Rx = new Set;

    function tx(xx) {
      return Rx.add(xx), ax ??= function() {
        let xx = "fix" === (0, Tx.n)() || (0, Tx.f)() || (0, cx.l)() || (0, ox.g)() || (0, fx.g)() ? 1 : (Ex = navigator.hardwareConcurrency, Px = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Ex > 2 && !(0, hx.r)(Px) ? 2 : 1);
        var Ex, Px;
        (0, dx.c)(), (0, dx.g)();
        const Zx = new Sx({
          module: (0, rx.g)(vx.b, {
            delays: Gx,
            onRetry: (xx, Ex) => {
              ax === Zx && Ax((Hx => {
                Hx.onModuleRetry(xx, Ex)
              }))
            }
          }),
          loadWorker: async () => {
            const [xx] = await Promise.all([Hx.e(58).then((() => Hx(64976))), (0, px.k)()]);
            return xx.createModelWorker
          },
          count: xx,
          idleEndMs: (0, Bx.g)() ? ux : null,
          onUnavailable: xx => {
            if (ax === Zx) {
              ax = null;
              const Ex = function(xx) {
                return xx instanceof Kx.e ? [vx.b.url().href] : void 0
              }(xx);
              Ax((Hx => {
                Hx.onUnavailable(xx, Ex)
              }))
            }
          },
          onWorkerLost: xx => {
            ax === Zx && Ax((Ex => {
              Ex.onWorkerLost(xx)
            }))
          }
        });
        return Zx
      }(), {
        pool: ax,
        unlisten: () => {
          Rx.delete(xx)
        }
      }
    }

    function Ax(xx) {
      for (const Hx of [...Rx]) try {
        xx(Hx)
      } catch (Ex) {
        console.error("[pageModelPool] a listener threw", Ex)
      }
    }
  },
  42303: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      g: () => Kx,
      k: () => ox,
      m: () => Bx
    });
    const Kx = 12e4,
      rx = 3e4,
      vx = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: xx => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        })
      };

    function Bx(xx) {
      return `it sent no start within ${Math.round(xx)} ms`
    }
    class ox {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vx;
        this.timeoutMs = xx, this.onTimeout = Ex, this.now = Hx, this.visibility = Kx, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Kx.listen((() => {
          this.onVisibility()
        })), Kx.hidden() || this.next()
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
        const Ex = Math.min(xx, 5e3);
        this.step = {
          at: this.now(),
          ms: Ex
        }, this.arm(Ex, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(xx, Ex) {
        this.timer = setTimeout((() => {
          this.timer = null, Ex()
        }), xx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);