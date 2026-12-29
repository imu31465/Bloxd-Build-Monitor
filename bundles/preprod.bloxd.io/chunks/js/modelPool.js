export const id = 61;
export const ids = [61];
export const modules = {
  56235: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => yk,
      MODELS_MODULE_RETRY_DELAYS_MS: () => Ak,
      pageModelPool: () => lk
    });
    var Xk = Ck(3577),
      Sk = Ck(44785),
      Tk = Ck(44739),
      wk = Ck(6506),
      ik = Ck(6578),
      Gk = Ck(3296),
      Vk = Ck(7556),
      Yk = Ck(7563),
      dk = Ck(990),
      uk = Ck(3288),
      Kk = Ck(42663),
      Qk = Ck(42671),
      Jk = Ck(42258),
      Pk = Ck(44929);
    class xk {
      constructor(kk) {
        var ek;
        this.opts = kk, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (ek = kk.idleEndMs) && void 0 !== ek ? ek : null;
        for (let Ck = 0; Ck < Math.max(1, kk.count); Ck++) this.slots.push({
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
        return this.queue.length + this.slots.filter((kk => null !== kk.job)).length
      }
      build(kk, ek) {
        return null !== this.stopped ? Promise.resolve((0, Qk.v)(kk, this.stopped)) : new Promise((Ck => {
          this.queue.push({
            word: kk,
            glb: ek,
            attempts: 0,
            resolve: Ck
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
        const kk = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const ek of this.slots) {
          if (null !== this.stopped) return;
          if (ek.gaveUp || ek.starting) continue;
          if (null === ek.worker) {
            kk || null !== ek.retry || this.start(ek);
            continue
          }
          if (kk) {
            null === ek.job && this.end(ek);
            continue
          }
          const Ck = null === ek.job ? this.queue.shift() : void 0;
          void 0 !== Ck && this.run(ek, ek.worker, Ck)
        }
      }
      followIdle() {
        const {
          idleEndMs: kk
        } = this;
        null !== kk && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), kk)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(kk) {
        if (kk.losses >= 6) return kk.gaveUp = !0, void(this.slots.every((kk => kk.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        kk.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((ek => {
          let [Ck, Xk] = ek;
          null === this.stopped && this.launch(kk, Ck, Xk)
        }), (kk => {
          this.fail(kk)
        }))
      }
      launch(kk, ek, Ck) {
        let Xk;
        try {
          Xk = ek()
        } catch (Sk) {
          return void this.lose(kk, `a model worker could not be created (${String(Sk)})`)
        }
        kk.worker = Xk, kk.timer = new Pk.g(3e4, (ek => {
          kk.timer = null, this.lose(kk, `a model worker did not start: ${(0,Pk.i)(ek)}`)
        }), void 0, this.opts.visibility), Xk.onmessage = ek => {
          let {
            data: Ck
          } = ek;
          this.answered(kk, Ck)
        }, Xk.onerror = ek => {
          this.lose(kk, kk.starting ? `a model worker failed to start: ${ek.message}` : `a model worker failed: ${ek.message}`)
        }, Xk.postMessage({
          type: "start",
          module: Ck
        })
      }
      end(kk) {
        const ek = kk.worker;
        null !== ek && (ek.onmessage = null, ek.onerror = null, ek.terminate()), kk.worker = null, kk.startedAt = void 0
      }
      clearTimer(kk) {
        var ek;
        null === (ek = kk.timer) || void 0 === ek || ek.cancel(), kk.timer = null, null !== kk.retry && (clearTimeout(kk.retry), kk.retry = null)
      }
      answered(kk, ek) {
        if ("lost" === ek.type) return void this.lose(kk, ek.reason);
        if (kk.starting) return "started" !== ek.type ? void this.lose(kk, `a model worker answered ${ek.type} before it started`) : (this.clearTimer(kk), kk.starting = !1, kk.startedAt = performance.now(), void this.pump());
        const Ck = kk.job;
        null !== Ck && "started" !== ek.type && ek.seq === kk.seq && ("trapped" !== ek.type ? (kk.job = null, kk.losses = 0, this.jobLosses = 0, Ck.resolve(new Uint8Array(ek.record)), this.pump()) : this.lose(kk, ek.trap))
      }
      run(kk, ek, Ck) {
        const Xk = this.nextSeq++;
        kk.seq = Xk, kk.job = Ck, Ck.attempts++;
        const Sk = Ck.glb.slice();
        ek.postMessage({
          type: "job",
          seq: Xk,
          word: Ck.word,
          glb: Sk.buffer
        }, [Sk.buffer])
      }
      lose(kk, ek) {
        this.clearTimer(kk), void 0 !== kk.startedAt && performance.now() - kk.startedAt >= 6e4 && (kk.losses = 0), this.end(kk), kk.starting = !1;
        const Ck = kk.job;
        kk.job = null, null === Ck && (kk.losses++, this.backOff(kk)), this.opts.onWorkerLost(ek), null !== Ck && (Ck.attempts < 2 ? this.queue.unshift(Ck) : Ck.resolve((0, Qk.r)(Ck.word, ek)), 0 === (Ck.word & Kk.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(kk) {
        if (null === this.idleEndMs || kk.losses >= 6) return;
        const ek = Math.min(1e3 * 2 ** (kk.losses - 1), 8e3);
        kk.retry = setTimeout((() => {
          kk.retry = null, this.pump()
        }), ek)
      }
      fail(kk) {
        if (null !== this.stopped) return;
        this.stopped = null === kk ? "the model workers stopped" : `the model workers could not start: ${(0,Jk.h)(kk)}`;
        const ek = this.stopped;
        this.clearIdleTimer();
        const Ck = kk => {
          kk.resolve((0, Qk.v)(kk.word, ek))
        };
        for (const Sk of this.slots) {
          var Xk;
          this.clearTimer(Sk), null === (Xk = Sk.worker) || void 0 === Xk || Xk.terminate(), Sk.worker = null, null !== Sk.job && Ck(Sk.job), Sk.job = null
        }
        this.queue.splice(0).forEach(Ck), null !== kk && this.opts.onUnavailable(kk)
      }
    }
    var ck = Ck(44754);
    const Ak = [...Xk.p, 5e3, 15e3, 3e4],
      yk = 15e3;
    let Uk = null;
    const Rk = new Set;

    function lk(kk) {
      return Rk.add(kk), Uk ??= function() {
        let kk = "fix" === (0, Yk.j)() || (0, Yk.e)() || (0, Vk.l)() || (0, ik.e)() || (0, Gk.f)() ? 1 : (ek = navigator.hardwareConcurrency, Kk = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, ek > 2 && !(0, uk.w)(Kk) ? 2 : 1);
        var ek, Kk;
        (0, ck.d)(), (0, ck.f)();
        const Qk = new xk({
          module: (0, Sk.g)(Tk.d, {
            delays: Ak,
            onRetry: (kk, ek) => {
              Uk === Qk && pk((Ck => {
                Ck.onModuleRetry(kk, ek)
              }))
            }
          }),
          loadWorker: async () => {
            const [kk] = await Promise.all([Ck.e(62).then((() => Ck(67252))), (0, dk.k)()]);
            return kk.createModelWorker
          },
          count: kk,
          idleEndMs: (0, wk.e)() ? yk : null,
          onUnavailable: kk => {
            if (Uk === Qk) {
              Uk = null;
              const ek = function(kk) {
                return kk instanceof Xk.d ? [Tk.d.url().href] : void 0
              }(kk);
              pk((Ck => {
                Ck.onUnavailable(kk, ek)
              }))
            }
          },
          onWorkerLost: kk => {
            Uk === Qk && pk((ek => {
              ek.onWorkerLost(kk)
            }))
          }
        });
        return Qk
      }(), {
        pool: Uk,
        unlisten: () => {
          Rk.delete(kk)
        }
      }
    }

    function pk(kk) {
      for (const Ck of [...Rk]) try {
        kk(Ck)
      } catch (ek) {
        console.error("[pageModelPool] a listener threw", ek)
      }
    }
  },
  44929: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      f: () => Xk,
      g: () => ik,
      i: () => wk
    });
    const Xk = 12e4,
      Sk = 3e4,
      Tk = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: kk => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        })
      };

    function wk(kk) {
      return `it sent no start within ${Math.round(kk)} ms`
    }
    class ik {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Tk;
        this.timeoutMs = kk, this.onTimeout = ek, this.now = Ck, this.visibility = Xk, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Xk.listen((() => {
          this.onVisibility()
        })), Xk.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const kk = this.step;
        return null === kk ? 0 : Math.min(this.now() - kk.at, kk.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const kk = this.timeoutMs - this.counted;
        if (kk <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ek = Math.min(kk, 5e3);
        this.step = {
          at: this.now(),
          ms: ek
        }, this.arm(ek, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(kk, ek) {
        this.timer = setTimeout((() => {
          this.timer = null, ek()
        }), kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);