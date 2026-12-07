export const id = 56;
export const ids = [56];
export const modules = {
  58074: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Ix,
      pageModelPool: () => dx
    });
    var Zx = gx(3032),
      Px = gx(39226),
      Ux = gx(44749),
      bx = gx(5070),
      Fx = gx(5926),
      fx = gx(5940),
      zx = gx(1012),
      kx = gx(4465),
      sx = gx(39609),
      ax = gx(39614),
      wx = gx(39188),
      Nx = gx(44870);
    class lx {
      constructor(xx) {
        this.opts = xx, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let px = 0; px < Math.max(1, xx.count); px++) this.slots.push({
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
      build(xx, px) {
        return null !== this.stopped ? Promise.resolve((0, ax.p)(xx, this.stopped)) : new Promise((gx => {
          this.queue.push({
            word: xx,
            glb: px,
            attempts: 0,
            resolve: gx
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
        for (const px of this.slots) {
          if (null !== this.stopped) return;
          if (px.gaveUp || px.starting) continue;
          if (null === px.worker) {
            xx || this.start(px);
            continue
          }
          if (xx) {
            null === px.job && this.end(px);
            continue
          }
          const gx = null === px.job ? this.queue.shift() : void 0;
          void 0 !== gx && this.run(px, px.worker, gx)
        }
      }
      start(xx) {
        if (xx.losses >= 6) return xx.gaveUp = !0, void(this.slots.every((xx => xx.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        xx.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((px => {
          let [gx, Zx] = px;
          null === this.stopped && this.launch(xx, gx, Zx)
        }), (xx => {
          this.fail(xx)
        }))
      }
      launch(xx, px, gx) {
        let Zx;
        try {
          Zx = px()
        } catch (Px) {
          return void this.lose(xx, `a model worker could not be created (${String(Px)})`)
        }
        xx.worker = Zx, xx.timer = new Nx.j(3e4, (px => {
          xx.timer = null, this.lose(xx, `a model worker did not start: ${(0,Nx.l)(px)}`)
        }), void 0, this.opts.visibility), Zx.onmessage = px => {
          let {
            data: gx
          } = px;
          this.answered(xx, gx)
        }, Zx.onerror = px => {
          this.lose(xx, xx.starting ? `a model worker failed to start: ${px.message}` : `a model worker failed: ${px.message}`)
        }, Zx.postMessage({
          type: "start",
          module: gx
        })
      }
      end(xx) {
        const px = xx.worker;
        null !== px && (px.onmessage = null, px.onerror = null, px.terminate()), xx.worker = null, xx.startedAt = void 0
      }
      clearTimer(xx) {
        var px;
        null === (px = xx.timer) || void 0 === px || px.cancel(), xx.timer = null
      }
      answered(xx, px) {
        if ("lost" === px.type) return void this.lose(xx, px.reason);
        if (xx.starting) return "started" !== px.type ? void this.lose(xx, `a model worker answered ${px.type} before it started`) : (this.clearTimer(xx), xx.starting = !1, xx.startedAt = performance.now(), void this.pump());
        const gx = xx.job;
        null !== gx && "started" !== px.type && px.seq === xx.seq && ("trapped" !== px.type ? (xx.job = null, xx.losses = 0, this.jobLosses = 0, gx.resolve(new Uint8Array(px.record)), this.pump()) : this.lose(xx, px.trap))
      }
      run(xx, px, gx) {
        const Zx = this.nextSeq++;
        xx.seq = Zx, xx.job = gx, gx.attempts++;
        const Px = gx.glb.slice();
        px.postMessage({
          type: "job",
          seq: Zx,
          word: gx.word,
          glb: Px.buffer
        }, [Px.buffer])
      }
      lose(xx, px) {
        this.clearTimer(xx), void 0 !== xx.startedAt && performance.now() - xx.startedAt >= 6e4 && (xx.losses = 0), this.end(xx), xx.starting = !1;
        const gx = xx.job;
        xx.job = null, null === gx && xx.losses++, this.opts.onWorkerLost(px), null !== gx && (gx.attempts < 2 ? this.queue.unshift(gx) : gx.resolve((0, ax.n)(gx.word, px)), 0 === (gx.word & sx.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(xx) {
        if (null !== this.stopped) return;
        this.stopped = null === xx ? "the model workers stopped" : `the model workers could not start: ${(0,wx.m)(xx)}`;
        const px = this.stopped,
          gx = xx => {
            xx.resolve((0, ax.p)(xx.word, px))
          };
        for (const Px of this.slots) {
          var Zx;
          this.clearTimer(Px), null === (Zx = Px.worker) || void 0 === Zx || Zx.terminate(), Px.worker = null, null !== Px.job && gx(Px.job), Px.job = null
        }
        this.queue.splice(0).forEach(gx), null !== xx && this.opts.onUnavailable(xx)
      }
    }
    const Ix = [...Zx.w, 5e3, 15e3, 3e4];
    let cx = null;
    const vx = new Set;

    function dx(xx) {
      return vx.add(xx), cx ??= function() {
        let xx = "fix" === (0, fx.i)() || (0, fx.d)() || (0, Fx.h)() || (0, bx.l)() ? 1 : (px = navigator.hardwareConcurrency, sx = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, px > 2 && !(0, kx.u)(sx) ? 2 : 1);
        var px, sx;
        const ax = new lx({
          module: (0, Px.i)(Ux.e, {
            delays: Ix,
            onRetry: (xx, px) => {
              cx === ax && Yx((gx => {
                gx.onModuleRetry(xx, px)
              }))
            }
          }),
          loadWorker: async () => {
            const [xx] = await Promise.all([gx.e(57).then((() => gx(67841))), (0, zx.q)()]);
            return xx.createModelWorker
          },
          count: xx,
          onUnavailable: xx => {
            if (cx === ax) {
              cx = null;
              const px = function(xx) {
                return xx instanceof Zx.d ? [Ux.e.url().href] : void 0
              }(xx);
              Yx((gx => {
                gx.onUnavailable(xx, px)
              }))
            }
          },
          onWorkerLost: xx => {
            cx === ax && Yx((px => {
              px.onWorkerLost(xx)
            }))
          }
        });
        return ax
      }(), {
        pool: cx,
        unlisten: () => {
          vx.delete(xx)
        }
      }
    }

    function Yx(xx) {
      for (const gx of [...vx]) try {
        xx(gx)
      } catch (px) {
        console.error("[pageModelPool] a listener threw", px)
      }
    }
  },
  44870: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Zx,
      j: () => Fx,
      l: () => bx
    });
    const Zx = 12e4,
      Px = 3e4,
      Ux = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: xx => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        })
      };

    function bx(xx) {
      return `it sent no start within ${Math.round(xx)} ms`
    }
    class Fx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ux;
        this.timeoutMs = xx, this.onTimeout = px, this.now = gx, this.visibility = Zx, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Zx.listen((() => {
          this.onVisibility()
        })), Zx.hidden() || this.next()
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
        const px = Math.min(xx, 5e3);
        this.step = {
          at: this.now(),
          ms: px
        }, this.arm(px, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(xx, px) {
        this.timer = setTimeout((() => {
          this.timer = null, px()
        }), xx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);