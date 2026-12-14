export const id = 57;
export const ids = [57];
export const modules = {
  55620: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Vp,
      MODELS_MODULE_RETRY_DELAYS_MS: () => dp,
      pageModelPool: () => Rp
    });
    var Zp = gp(3341),
      Tp = gp(43031),
      zp = gp(42983),
      Op = gp(5657),
      Dp = gp(5797),
      ap = gp(3084),
      Bp = gp(6546),
      Ip = gp(6558),
      lp = gp(1050),
      bp = gp(3075),
      jp = gp(40980),
      qp = gp(40988),
      Cp = gp(40569),
      ip = gp(43113);
    class Up {
      constructor(pp) {
        var op;
        this.opts = pp, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (op = pp.idleEndMs) && void 0 !== op ? op : null;
        for (let gp = 0; gp < Math.max(1, pp.count); gp++) this.slots.push({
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
        return this.queue.length + this.slots.filter((pp => null !== pp.job)).length
      }
      build(pp, op) {
        return null !== this.stopped ? Promise.resolve((0, qp.k)(pp, this.stopped)) : new Promise((gp => {
          this.queue.push({
            word: pp,
            glb: op,
            attempts: 0,
            resolve: gp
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
        const pp = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const op of this.slots) {
          if (null !== this.stopped) return;
          if (op.gaveUp || op.starting) continue;
          if (null === op.worker) {
            pp || null !== op.retry || this.start(op);
            continue
          }
          if (pp) {
            null === op.job && this.end(op);
            continue
          }
          const gp = null === op.job ? this.queue.shift() : void 0;
          void 0 !== gp && this.run(op, op.worker, gp)
        }
      }
      followIdle() {
        const {
          idleEndMs: pp
        } = this;
        null !== pp && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), pp)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(pp) {
        if (pp.losses >= 6) return pp.gaveUp = !0, void(this.slots.every((pp => pp.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        pp.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((op => {
          let [gp, Zp] = op;
          null === this.stopped && this.launch(pp, gp, Zp)
        }), (pp => {
          this.fail(pp)
        }))
      }
      launch(pp, op, gp) {
        let Zp;
        try {
          Zp = op()
        } catch (Tp) {
          return void this.lose(pp, `a model worker could not be created (${String(Tp)})`)
        }
        pp.worker = Zp, pp.timer = new ip.j(3e4, (op => {
          pp.timer = null, this.lose(pp, `a model worker did not start: ${(0,ip.m)(op)}`)
        }), void 0, this.opts.visibility), Zp.onmessage = op => {
          let {
            data: gp
          } = op;
          this.answered(pp, gp)
        }, Zp.onerror = op => {
          this.lose(pp, pp.starting ? `a model worker failed to start: ${op.message}` : `a model worker failed: ${op.message}`)
        }, Zp.postMessage({
          type: "start",
          module: gp
        })
      }
      end(pp) {
        const op = pp.worker;
        null !== op && (op.onmessage = null, op.onerror = null, op.terminate()), pp.worker = null, pp.startedAt = void 0
      }
      clearTimer(pp) {
        var op;
        null === (op = pp.timer) || void 0 === op || op.cancel(), pp.timer = null, null !== pp.retry && (clearTimeout(pp.retry), pp.retry = null)
      }
      answered(pp, op) {
        if ("lost" === op.type) return void this.lose(pp, op.reason);
        if (pp.starting) return "started" !== op.type ? void this.lose(pp, `a model worker answered ${op.type} before it started`) : (this.clearTimer(pp), pp.starting = !1, pp.startedAt = performance.now(), void this.pump());
        const gp = pp.job;
        null !== gp && "started" !== op.type && op.seq === pp.seq && ("trapped" !== op.type ? (pp.job = null, pp.losses = 0, this.jobLosses = 0, gp.resolve(new Uint8Array(op.record)), this.pump()) : this.lose(pp, op.trap))
      }
      run(pp, op, gp) {
        const Zp = this.nextSeq++;
        pp.seq = Zp, pp.job = gp, gp.attempts++;
        const Tp = gp.glb.slice();
        op.postMessage({
          type: "job",
          seq: Zp,
          word: gp.word,
          glb: Tp.buffer
        }, [Tp.buffer])
      }
      lose(pp, op) {
        this.clearTimer(pp), void 0 !== pp.startedAt && performance.now() - pp.startedAt >= 6e4 && (pp.losses = 0), this.end(pp), pp.starting = !1;
        const gp = pp.job;
        pp.job = null, null === gp && (pp.losses++, this.backOff(pp)), this.opts.onWorkerLost(op), null !== gp && (gp.attempts < 2 ? this.queue.unshift(gp) : gp.resolve((0, qp.j)(gp.word, op)), 0 === (gp.word & jp.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(pp) {
        if (null === this.idleEndMs || pp.losses >= 6) return;
        const op = Math.min(1e3 * 2 ** (pp.losses - 1), 8e3);
        pp.retry = setTimeout((() => {
          pp.retry = null, this.pump()
        }), op)
      }
      fail(pp) {
        if (null !== this.stopped) return;
        this.stopped = null === pp ? "the model workers stopped" : `the model workers could not start: ${(0,Cp.j)(pp)}`;
        const op = this.stopped;
        this.clearIdleTimer();
        const gp = pp => {
          pp.resolve((0, qp.k)(pp.word, op))
        };
        for (const Tp of this.slots) {
          var Zp;
          this.clearTimer(Tp), null === (Zp = Tp.worker) || void 0 === Zp || Zp.terminate(), Tp.worker = null, null !== Tp.job && gp(Tp.job), Tp.job = null
        }
        this.queue.splice(0).forEach(gp), null !== pp && this.opts.onUnavailable(pp)
      }
    }
    var rp = gp(43e3);
    const dp = [...Zp.o, 5e3, 15e3, 3e4],
      Vp = 15e3;
    let vp = null;
    const Sp = new Set;

    function Rp(pp) {
      return Sp.add(pp), vp ??= function() {
        let pp = "fix" === (0, Ip.m)() || (0, Ip.e)() || (0, Bp.p)() || (0, Dp.l)() || (0, ap.i)() ? 1 : (op = navigator.hardwareConcurrency, jp = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, op > 2 && !(0, bp.t)(jp) ? 2 : 1);
        var op, jp;
        (0, rp.c)(), (0, rp.e)();
        const qp = new Up({
          module: (0, Tp.j)(zp.c, {
            delays: dp,
            onRetry: (pp, op) => {
              vp === qp && Fp((gp => {
                gp.onModuleRetry(pp, op)
              }))
            }
          }),
          loadWorker: async () => {
            const [pp] = await Promise.all([gp.e(58).then((() => gp(66148))), (0, lp.o)()]);
            return pp.createModelWorker
          },
          count: pp,
          idleEndMs: (0, Op.k)() ? Vp : null,
          onUnavailable: pp => {
            if (vp === qp) {
              vp = null;
              const op = function(pp) {
                return pp instanceof Zp.c ? [zp.c.url().href] : void 0
              }(pp);
              Fp((gp => {
                gp.onUnavailable(pp, op)
              }))
            }
          },
          onWorkerLost: pp => {
            vp === qp && Fp((op => {
              op.onWorkerLost(pp)
            }))
          }
        });
        return qp
      }(), {
        pool: vp,
        unlisten: () => {
          Sp.delete(pp)
        }
      }
    }

    function Fp(pp) {
      for (const gp of [...Sp]) try {
        pp(gp)
      } catch (op) {
        console.error("[pageModelPool] a listener threw", op)
      }
    }
  },
  43113: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => Zp,
      j: () => Dp,
      m: () => Op
    });
    const Zp = 12e4,
      Tp = 3e4,
      zp = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: pp => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", pp), () => {
          document.removeEventListener("visibilitychange", pp)
        })
      };

    function Op(pp) {
      return `it sent no start within ${Math.round(pp)} ms`
    }
    class Dp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zp;
        this.timeoutMs = pp, this.onTimeout = op, this.now = gp, this.visibility = Zp, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Zp.listen((() => {
          this.onVisibility()
        })), Zp.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const pp = this.step;
        return null === pp ? 0 : Math.min(this.now() - pp.at, pp.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const pp = this.timeoutMs - this.counted;
        if (pp <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const op = Math.min(pp, 5e3);
        this.step = {
          at: this.now(),
          ms: op
        }, this.arm(op, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(pp, op) {
        this.timer = setTimeout((() => {
          this.timer = null, op()
        }), pp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);