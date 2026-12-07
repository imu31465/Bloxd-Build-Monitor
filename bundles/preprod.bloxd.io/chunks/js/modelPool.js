export const id = 56;
export const ids = [56];
export const modules = {
  58258: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => kb,
      pageModelPool: () => lb
    });
    var Yb = Qb(2979),
      Vb = Qb(39127),
      Hb = Qb(44851),
      Sb = Qb(5073),
      rb = Qb(5923),
      fb = Qb(5934),
      mb = Qb(1005),
      Ab = Qb(4413),
      Fb = Qb(39543),
      wb = Qb(39551),
      Xb = Qb(39109),
      Gb = Qb(44927);
    class Tb {
      constructor(bb) {
        this.opts = bb, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Lb = 0; Lb < Math.max(1, bb.count); Lb++) this.slots.push({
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
        return this.queue.length + this.slots.filter((bb => null !== bb.job)).length
      }
      build(bb, Lb) {
        return null !== this.stopped ? Promise.resolve((0, wb.r)(bb, this.stopped)) : new Promise((Qb => {
          this.queue.push({
            word: bb,
            glb: Lb,
            attempts: 0,
            resolve: Qb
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
        const bb = this.resting && 0 === this.queue.length;
        for (const Lb of this.slots) {
          if (null !== this.stopped) return;
          if (Lb.gaveUp || Lb.starting) continue;
          if (null === Lb.worker) {
            bb || this.start(Lb);
            continue
          }
          if (bb) {
            null === Lb.job && this.end(Lb);
            continue
          }
          const Qb = null === Lb.job ? this.queue.shift() : void 0;
          void 0 !== Qb && this.run(Lb, Lb.worker, Qb)
        }
      }
      start(bb) {
        if (bb.losses >= 6) return bb.gaveUp = !0, void(this.slots.every((bb => bb.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        bb.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Lb => {
          let [Qb, Yb] = Lb;
          null === this.stopped && this.launch(bb, Qb, Yb)
        }), (bb => {
          this.fail(bb)
        }))
      }
      launch(bb, Lb, Qb) {
        let Yb;
        try {
          Yb = Lb()
        } catch (Vb) {
          return void this.lose(bb, `a model worker could not be created (${String(Vb)})`)
        }
        bb.worker = Yb, bb.timer = new Gb.k(3e4, (Lb => {
          bb.timer = null, this.lose(bb, `a model worker did not start: ${(0,Gb.o)(Lb)}`)
        }), void 0, this.opts.visibility), Yb.onmessage = Lb => {
          let {
            data: Qb
          } = Lb;
          this.answered(bb, Qb)
        }, Yb.onerror = Lb => {
          this.lose(bb, bb.starting ? `a model worker failed to start: ${Lb.message}` : `a model worker failed: ${Lb.message}`)
        }, Yb.postMessage({
          type: "start",
          module: Qb
        })
      }
      end(bb) {
        const Lb = bb.worker;
        null !== Lb && (Lb.onmessage = null, Lb.onerror = null, Lb.terminate()), bb.worker = null, bb.startedAt = void 0
      }
      clearTimer(bb) {
        var Lb;
        null === (Lb = bb.timer) || void 0 === Lb || Lb.cancel(), bb.timer = null
      }
      answered(bb, Lb) {
        if ("lost" === Lb.type) return void this.lose(bb, Lb.reason);
        if (bb.starting) return "started" !== Lb.type ? void this.lose(bb, `a model worker answered ${Lb.type} before it started`) : (this.clearTimer(bb), bb.starting = !1, bb.startedAt = performance.now(), void this.pump());
        const Qb = bb.job;
        null !== Qb && "started" !== Lb.type && Lb.seq === bb.seq && ("trapped" !== Lb.type ? (bb.job = null, bb.losses = 0, this.jobLosses = 0, Qb.resolve(new Uint8Array(Lb.record)), this.pump()) : this.lose(bb, Lb.trap))
      }
      run(bb, Lb, Qb) {
        const Yb = this.nextSeq++;
        bb.seq = Yb, bb.job = Qb, Qb.attempts++;
        const Vb = Qb.glb.slice();
        Lb.postMessage({
          type: "job",
          seq: Yb,
          word: Qb.word,
          glb: Vb.buffer
        }, [Vb.buffer])
      }
      lose(bb, Lb) {
        this.clearTimer(bb), void 0 !== bb.startedAt && performance.now() - bb.startedAt >= 6e4 && (bb.losses = 0), this.end(bb), bb.starting = !1;
        const Qb = bb.job;
        bb.job = null, null === Qb && bb.losses++, this.opts.onWorkerLost(Lb), null !== Qb && (Qb.attempts < 2 ? this.queue.unshift(Qb) : Qb.resolve((0, wb.p)(Qb.word, Lb)), 0 === (Qb.word & Fb.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(bb) {
        if (null !== this.stopped) return;
        this.stopped = null === bb ? "the model workers stopped" : `the model workers could not start: ${(0,Xb.i)(bb)}`;
        const Lb = this.stopped,
          Qb = bb => {
            bb.resolve((0, wb.r)(bb.word, Lb))
          };
        for (const Vb of this.slots) {
          var Yb;
          this.clearTimer(Vb), null === (Yb = Vb.worker) || void 0 === Yb || Yb.terminate(), Vb.worker = null, null !== Vb.job && Qb(Vb.job), Vb.job = null
        }
        this.queue.splice(0).forEach(Qb), null !== bb && this.opts.onUnavailable(bb)
      }
    }
    const kb = [...Yb.s, 5e3, 15e3, 3e4];
    let ib = null;
    const ab = new Set;

    function lb(bb) {
      return ab.add(bb), ib ??= function() {
        let bb = "fix" === (0, fb.k)() || (0, fb.e)() || (0, rb.i)() || (0, Sb.l)() ? 1 : (Lb = navigator.hardwareConcurrency, Fb = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Lb > 2 && !(0, Ab.D)(Fb) ? 2 : 1);
        var Lb, Fb;
        const wb = new Tb({
          module: (0, Vb.h)(Hb.c, {
            delays: kb,
            onRetry: (bb, Lb) => {
              ib === wb && Nb((Qb => {
                Qb.onModuleRetry(bb, Lb)
              }))
            }
          }),
          loadWorker: async () => {
            const [bb] = await Promise.all([Qb.e(57).then((() => Qb(68264))), (0, mb.l)()]);
            return bb.createModelWorker
          },
          count: bb,
          onUnavailable: bb => {
            if (ib === wb) {
              ib = null;
              const Lb = function(bb) {
                return bb instanceof Yb.e ? [Hb.c.url().href] : void 0
              }(bb);
              Nb((Qb => {
                Qb.onUnavailable(bb, Lb)
              }))
            }
          },
          onWorkerLost: bb => {
            ib === wb && Nb((Lb => {
              Lb.onWorkerLost(bb)
            }))
          }
        });
        return wb
      }(), {
        pool: ib,
        unlisten: () => {
          ab.delete(bb)
        }
      }
    }

    function Nb(bb) {
      for (const Qb of [...ab]) try {
        bb(Qb)
      } catch (Lb) {
        console.error("[pageModelPool] a listener threw", Lb)
      }
    }
  },
  44927: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      g: () => Yb,
      k: () => rb,
      o: () => Sb
    });
    const Yb = 12e4,
      Vb = 3e4,
      Hb = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: bb => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", bb), () => {
          document.removeEventListener("visibilitychange", bb)
        })
      };

    function Sb(bb) {
      return `it sent no start within ${Math.round(bb)} ms`
    }
    class rb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hb;
        this.timeoutMs = bb, this.onTimeout = Lb, this.now = Qb, this.visibility = Yb, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Yb.listen((() => {
          this.onVisibility()
        })), Yb.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const bb = this.step;
        return null === bb ? 0 : Math.min(this.now() - bb.at, bb.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const bb = this.timeoutMs - this.counted;
        if (bb <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Lb = Math.min(bb, 5e3);
        this.step = {
          at: this.now(),
          ms: Lb
        }, this.arm(Lb, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(bb, Lb) {
        this.timer = setTimeout((() => {
          this.timer = null, Lb()
        }), bb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);