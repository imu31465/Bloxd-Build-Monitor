export const id = 62;
export const ids = [62];
export const modules = {
  56361: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Kk,
      MODELS_MODULE_RETRY_DELAYS_MS: () => nk,
      pageModelPool: () => zk
    });
    var rk = jk(3373),
      Yk = jk(44005),
      Qk = jk(3369),
      wk = jk(43951),
      Tk = jk(5832),
      ck = jk(5987),
      yk = jk(5989),
      Uk = jk(3134),
      Ak = jk(6871),
      Ck = jk(6883),
      Ek = jk(1026),
      Gk = jk(3125),
      Lk = jk(41772),
      Dk = jk(41781);
    const bk = 16 * jk(41349).d;
    class Bk {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(kk) {
        this.stats = null, this.wasmMemoriesBefore = kk, this.launches++
      }
      posted(kk) {
        this.stats = kk
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      lA(kk, Rk) {
        const {
          stats: jk,
          wasmMemoriesBefore: rk,
          launches: Yk,
          builds: Qk,
          buildMs: wk
        } = this;
        return null === jk ? null : {
          slot: kk,
          live: Rk,
          wasmMemoriesBefore: rk,
          launches: Yk,
          builds: Qk,
          buildMs: wk,
          stats: jk
        }
      }
    }
    var Ik = jk(41354),
      dk = jk(44111);
    class lk {
      constructor(kk) {
        var Rk;
        this.opts = kk, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (Rk = kk.idleEndMs) && void 0 !== Rk ? Rk : null;
        for (let jk = 0; jk < Math.max(1, kk.count); jk++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new Bk
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((kk => null !== kk.job)).length
      }
      build(kk, Rk) {
        return null !== this.stopped ? Promise.resolve((0, Dk.r)(kk, this.stopped)) : new Promise((jk => {
          this.queue.push({
            word: kk,
            glb: Rk,
            attempts: 0,
            resolve: jk
          }), this.pump()
        }))
      }
      stopWorkers() {
        this.resting = !0, this.pump()
      }
      startWorkers() {
        this.resting = !1, this.pump()
      }
      memoryReport() {
        return this.slots.flatMap(((kk, Rk) => {
          var jk;
          return null !== (jk = kk.memory.lA(Rk, null !== kk.worker)) && void 0 !== jk ? jk : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const kk = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const Rk of this.slots) {
          if (null !== this.stopped) return;
          if (Rk.gaveUp || Rk.starting) continue;
          if (null === Rk.worker) {
            kk || null !== Rk.retry || this.start(Rk);
            continue
          }
          if (kk) {
            null === Rk.job && this.end(Rk);
            continue
          }
          const jk = null === Rk.job ? this.queue.shift() : void 0;
          void 0 !== jk && this.run(Rk, Rk.worker, jk)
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
        kk.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Rk => {
          let [jk, rk] = Rk;
          null === this.stopped && this.launch(kk, jk, rk)
        }), (kk => {
          this.fail(kk)
        }))
      }
      launch(kk, Rk, jk) {
        var rk, Yk, Qk, wk;
        let Tk;
        const ck = null !== (rk = null === (Yk = (Qk = this.opts).wasmMemoriesBefore) || void 0 === Yk ? void 0 : Yk.call(Qk)) && void 0 !== rk ? rk : -1;
        try {
          Tk = Rk()
        } catch (yk) {
          return void this.lose(kk, `a model worker could not be created (${String(yk)})`)
        }
        kk.worker = Tk, kk.memory.launched(ck), kk.timer = new dk.h(3e4, (Rk => {
          kk.timer = null, this.lose(kk, `a model worker did not start: ${(0,dk.k)(Rk)}`)
        }), void 0, this.opts.visibility), Tk.onmessage = Rk => {
          let {
            data: jk
          } = Rk;
          this.answered(kk, jk)
        }, Tk.onerror = Rk => {
          this.lose(kk, kk.starting ? `a model worker failed to start: ${Rk.message}` : `a model worker failed: ${Rk.message}`)
        }, Tk.postMessage({
          type: "start",
          module: jk,
          reserveBytes: null !== (wk = this.opts.reserveBytes) && void 0 !== wk ? wk : 0
        })
      }
      end(kk) {
        const Rk = kk.worker;
        null !== Rk && (Rk.onmessage = null, Rk.onerror = null, Rk.terminate()), kk.worker = null, kk.startedAt = void 0
      }
      clearTimer(kk) {
        var Rk;
        null === (Rk = kk.timer) || void 0 === Rk || Rk.cancel(), kk.timer = null, null !== kk.retry && (clearTimeout(kk.retry), kk.retry = null)
      }
      answered(kk, Rk) {
        if ("lost" === Rk.type) return void this.lose(kk, Rk.reason);
        if ("memory" === Rk.type) return void kk.memory.posted(Rk.stats);
        if (kk.starting) return "started" !== Rk.type ? void this.lose(kk, `a model worker answered ${Rk.type} before it started`) : (this.clearTimer(kk), kk.starting = !1, kk.startedAt = performance.now(), void this.pump());
        const jk = kk.job;
        null !== jk && "started" !== Rk.type && Rk.seq === kk.seq && ("trapped" !== Rk.type ? (kk.job = null, kk.memory.jobBuilt(), kk.losses = 0, this.jobLosses = 0, jk.resolve(new Uint8Array(Rk.record)), this.pump()) : this.lose(kk, Rk.trap))
      }
      run(kk, Rk, jk) {
        const rk = this.nextSeq++;
        kk.seq = rk, kk.job = jk, jk.attempts++;
        const Yk = jk.glb.slice();
        kk.memory.jobSent(), Rk.postMessage({
          type: "job",
          seq: rk,
          word: jk.word,
          glb: Yk.buffer
        }, [Yk.buffer])
      }
      lose(kk, Rk) {
        this.clearTimer(kk), void 0 !== kk.startedAt && performance.now() - kk.startedAt >= 6e4 && (kk.losses = 0), this.end(kk), kk.starting = !1;
        const jk = kk.job;
        kk.job = null, null === jk && (kk.losses++, this.backOff(kk)), this.opts.onWorkerLost(Rk), null !== jk && (jk.attempts < 2 ? this.queue.unshift(jk) : jk.resolve((0, Dk.p)(jk.word, Rk)), 0 === (jk.word & Lk.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(kk) {
        if (null === this.idleEndMs || kk.losses >= 6) return;
        const Rk = Math.min(1e3 * 2 ** (kk.losses - 1), 8e3);
        kk.retry = setTimeout((() => {
          kk.retry = null, this.pump()
        }), Rk)
      }
      fail(kk) {
        if (null !== this.stopped) return;
        this.stopped = null === kk ? "the model workers stopped" : `the model workers could not start: ${(0,Ik.k)(kk)}`;
        const Rk = this.stopped;
        this.clearIdleTimer();
        const jk = kk => {
          kk.resolve((0, Dk.r)(kk.word, Rk))
        };
        for (const Yk of this.slots) {
          var rk;
          this.clearTimer(Yk), null === (rk = Yk.worker) || void 0 === rk || rk.terminate(), Yk.worker = null, null !== Yk.job && jk(Yk.job), Yk.job = null
        }
        this.queue.splice(0).forEach(jk), null !== kk && this.opts.onUnavailable(kk)
      }
    }
    var Sk = jk(43970),
      qk = jk(56353);
    const nk = [...rk.q, 5e3, 15e3, 3e4],
      Kk = 15e3;
    let ak = null;
    const pk = new Set;

    function zk(kk) {
      return pk.add(kk), ak ??= function() {
        let kk = "fix" === (0, Ck.m)() || (0, Ck.g)() || (0, Ak.n)() || (0, yk.k)() || (0, Uk.h)() ? 1 : (Rk = navigator.hardwareConcurrency, Lk = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Rk > 2 && !(0, Gk.s)(Lk) ? 2 : 1);
        var Rk, Lk;
        (0, Sk.d)(), (0, Sk.h)();
        const Dk = new lk({
          module: (0, Yk.j)(wk.d, {
            delays: nk,
            onRetry: (kk, Rk) => {
              ak === Dk && Fk((jk => {
                jk.onModuleRetry(kk, Rk)
              }))
            }
          }),
          loadWorker: async () => {
            const [kk] = await Promise.all([jk.e(63).then((() => jk(67022))), (0, Ek.k)()]);
            return kk.createModelWorker
          },
          count: kk,
          idleEndMs: (0, Tk.m)() ? Kk : null,
          reserveBytes: (0, ck.g)() ? bk : 0,
          wasmMemoriesBefore: () => ((0, Qk.G)() ? 1 : 0) + (0, qk.f)(),
          onUnavailable: kk => {
            if (ak === Dk) {
              ak = null;
              const Rk = function(kk) {
                return kk instanceof rk.b ? [wk.d.url().href] : void 0
              }(kk);
              Fk((jk => {
                jk.onUnavailable(kk, Rk)
              }))
            }
          },
          onWorkerLost: kk => {
            ak === Dk && Fk((Rk => {
              Rk.onWorkerLost(kk)
            }))
          }
        });
        return Dk
      }(), {
        pool: ak,
        unlisten: () => {
          pk.delete(kk)
        }
      }
    }

    function Fk(kk) {
      for (const jk of [...pk]) try {
        kk(jk)
      } catch (Rk) {
        console.error("[pageModelPool] a listener threw", Rk)
      }
    }
  },
  56353: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => Yk
    });
    let rk = 0;

    function Yk() {
      return rk
    }

    function Qk(kk) {
      rk++;
      let Rk = !1;
      const jk = kk.terminate.bind(kk);
      return kk.terminate = () => {
        Rk || (Rk = !0, rk--), jk()
      }, kk
    }
  },
  44111: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      e: () => rk,
      h: () => Tk,
      k: () => wk
    });
    const rk = 12e4,
      Yk = 3e4,
      Qk = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: kk => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        })
      };

    function wk(kk) {
      return `it sent no start within ${Math.round(kk)} ms`
    }
    class Tk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk;
        this.timeoutMs = kk, this.onTimeout = Rk, this.now = jk, this.visibility = rk, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = rk.listen((() => {
          this.onVisibility()
        })), rk.hidden() || this.next()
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
        const Rk = Math.min(kk, 5e3);
        this.step = {
          at: this.now(),
          ms: Rk
        }, this.arm(Rk, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(kk, Rk) {
        this.timer = setTimeout((() => {
          this.timer = null, Rk()
        }), kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);