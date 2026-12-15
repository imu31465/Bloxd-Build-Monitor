export const id = 60;
export const ids = [60];
export const modules = {
  56544: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => cD,
      MODELS_MODULE_RETRY_DELAYS_MS: () => ID,
      pageModelPool: () => VD
    });
    var kD = FD(3297),
      sD = FD(43951),
      UD = FD(3289),
      xD = FD(43912),
      dD = FD(5625),
      uD = FD(5781),
      pD = FD(5783),
      zD = FD(3138),
      jD = FD(6615),
      tD = FD(6623),
      eD = FD(977),
      yD = FD(3132),
      hD = FD(41592),
      rD = FD(41599);
    const GD = 16 * FD(41153).f;
    class BD {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(DD) {
        this.stats = null, this.wasmMemoriesBefore = DD, this.launches++
      }
      posted(DD) {
        this.stats = DD
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      Bj(DD, JD) {
        const {
          stats: FD,
          wasmMemoriesBefore: kD,
          launches: sD,
          builds: UD,
          buildMs: xD
        } = this;
        return null === FD ? null : {
          slot: DD,
          live: JD,
          wasmMemoriesBefore: kD,
          launches: sD,
          builds: UD,
          buildMs: xD,
          stats: FD
        }
      }
    }
    var LD = FD(41158),
      SD = FD(44050);
    class fD {
      constructor(DD) {
        var JD;
        this.opts = DD, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (JD = DD.idleEndMs) && void 0 !== JD ? JD : null;
        for (let FD = 0; FD < Math.max(1, DD.count); FD++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new BD
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((DD => null !== DD.job)).length
      }
      build(DD, JD) {
        return null !== this.stopped ? Promise.resolve((0, rD.w)(DD, this.stopped)) : new Promise((FD => {
          this.queue.push({
            word: DD,
            glb: JD,
            attempts: 0,
            resolve: FD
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
        return this.slots.flatMap(((DD, JD) => {
          var FD;
          return null !== (FD = DD.memory.Bj(JD, null !== DD.worker)) && void 0 !== FD ? FD : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const DD = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const JD of this.slots) {
          if (null !== this.stopped) return;
          if (JD.gaveUp || JD.starting) continue;
          if (null === JD.worker) {
            DD || null !== JD.retry || this.start(JD);
            continue
          }
          if (DD) {
            null === JD.job && this.end(JD);
            continue
          }
          const FD = null === JD.job ? this.queue.shift() : void 0;
          void 0 !== FD && this.run(JD, JD.worker, FD)
        }
      }
      followIdle() {
        const {
          idleEndMs: DD
        } = this;
        null !== DD && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), DD)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(DD) {
        if (DD.losses >= 6) return DD.gaveUp = !0, void(this.slots.every((DD => DD.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        DD.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((JD => {
          let [FD, kD] = JD;
          null === this.stopped && this.launch(DD, FD, kD)
        }), (DD => {
          this.fail(DD)
        }))
      }
      launch(DD, JD, FD) {
        var kD, sD, UD, xD;
        let dD;
        const uD = null !== (kD = null === (sD = (UD = this.opts).wasmMemoriesBefore) || void 0 === sD ? void 0 : sD.call(UD)) && void 0 !== kD ? kD : -1;
        try {
          dD = JD()
        } catch (pD) {
          return void this.lose(DD, `a model worker could not be created (${String(pD)})`)
        }
        DD.worker = dD, DD.memory.launched(uD), DD.timer = new SD.h(3e4, (JD => {
          DD.timer = null, this.lose(DD, `a model worker did not start: ${(0,SD.i)(JD)}`)
        }), void 0, this.opts.visibility), dD.onmessage = JD => {
          let {
            data: FD
          } = JD;
          this.answered(DD, FD)
        }, dD.onerror = JD => {
          this.lose(DD, DD.starting ? `a model worker failed to start: ${JD.message}` : `a model worker failed: ${JD.message}`)
        }, dD.postMessage({
          type: "start",
          module: FD,
          reserveBytes: null !== (xD = this.opts.reserveBytes) && void 0 !== xD ? xD : 0
        })
      }
      end(DD) {
        const JD = DD.worker;
        null !== JD && (JD.onmessage = null, JD.onerror = null, JD.terminate()), DD.worker = null, DD.startedAt = void 0
      }
      clearTimer(DD) {
        var JD;
        null === (JD = DD.timer) || void 0 === JD || JD.cancel(), DD.timer = null, null !== DD.retry && (clearTimeout(DD.retry), DD.retry = null)
      }
      answered(DD, JD) {
        if ("lost" === JD.type) return void this.lose(DD, JD.reason);
        if ("memory" === JD.type) return void DD.memory.posted(JD.stats);
        if (DD.starting) return "started" !== JD.type ? void this.lose(DD, `a model worker answered ${JD.type} before it started`) : (this.clearTimer(DD), DD.starting = !1, DD.startedAt = performance.now(), void this.pump());
        const FD = DD.job;
        null !== FD && "started" !== JD.type && JD.seq === DD.seq && ("trapped" !== JD.type ? (DD.job = null, DD.memory.jobBuilt(), DD.losses = 0, this.jobLosses = 0, FD.resolve(new Uint8Array(JD.record)), this.pump()) : this.lose(DD, JD.trap))
      }
      run(DD, JD, FD) {
        const kD = this.nextSeq++;
        DD.seq = kD, DD.job = FD, FD.attempts++;
        const sD = FD.glb.slice();
        DD.memory.jobSent(), JD.postMessage({
          type: "job",
          seq: kD,
          word: FD.word,
          glb: sD.buffer
        }, [sD.buffer])
      }
      lose(DD, JD) {
        this.clearTimer(DD), void 0 !== DD.startedAt && performance.now() - DD.startedAt >= 6e4 && (DD.losses = 0), this.end(DD), DD.starting = !1;
        const FD = DD.job;
        DD.job = null, null === FD && (DD.losses++, this.backOff(DD)), this.opts.onWorkerLost(JD), null !== FD && (FD.attempts < 2 ? this.queue.unshift(FD) : FD.resolve((0, rD.s)(FD.word, JD)), 0 === (FD.word & hD.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(DD) {
        if (null === this.idleEndMs || DD.losses >= 6) return;
        const JD = Math.min(1e3 * 2 ** (DD.losses - 1), 8e3);
        DD.retry = setTimeout((() => {
          DD.retry = null, this.pump()
        }), JD)
      }
      fail(DD) {
        if (null !== this.stopped) return;
        this.stopped = null === DD ? "the model workers stopped" : `the model workers could not start: ${(0,LD.i)(DD)}`;
        const JD = this.stopped;
        this.clearIdleTimer();
        const FD = DD => {
          DD.resolve((0, rD.w)(DD.word, JD))
        };
        for (const sD of this.slots) {
          var kD;
          this.clearTimer(sD), null === (kD = sD.worker) || void 0 === kD || kD.terminate(), sD.worker = null, null !== sD.job && FD(sD.job), sD.job = null
        }
        this.queue.splice(0).forEach(FD), null !== DD && this.opts.onUnavailable(DD)
      }
    }
    var nD = FD(43926),
      qD = FD(56528);
    const ID = [...kD.k, 5e3, 15e3, 3e4],
      cD = 15e3;
    let CD = null;
    const ZD = new Set;

    function VD(DD) {
      return ZD.add(DD), CD ??= function() {
        let DD = "fix" === (0, tD.k)() || (0, tD.g)() || (0, jD.h)() || (0, pD.h)() || (0, zD.k)() ? 1 : (JD = navigator.hardwareConcurrency, hD = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, JD > 2 && !(0, yD.z)(hD) ? 2 : 1);
        var JD, hD;
        (0, nD.d)(), (0, nD.g)();
        const rD = new fD({
          module: (0, sD.g)(xD.d, {
            delays: ID,
            onRetry: (DD, JD) => {
              CD === rD && bD((FD => {
                FD.onModuleRetry(DD, JD)
              }))
            }
          }),
          loadWorker: async () => {
            const [DD] = await Promise.all([FD.e(61).then((() => FD(67152))), (0, eD.l)()]);
            return DD.createModelWorker
          },
          count: DD,
          idleEndMs: (0, dD.m)() ? cD : null,
          reserveBytes: (0, uD.h)() ? GD : 0,
          wasmMemoriesBefore: () => ((0, UD.L)() ? 1 : 0) + (0, qD.f)(),
          onUnavailable: DD => {
            if (CD === rD) {
              CD = null;
              const JD = function(DD) {
                return DD instanceof kD.b ? [xD.d.url().href] : void 0
              }(DD);
              bD((FD => {
                FD.onUnavailable(DD, JD)
              }))
            }
          },
          onWorkerLost: DD => {
            CD === rD && bD((JD => {
              JD.onWorkerLost(DD)
            }))
          }
        });
        return rD
      }(), {
        pool: CD,
        unlisten: () => {
          ZD.delete(DD)
        }
      }
    }

    function bD(DD) {
      for (const FD of [...ZD]) try {
        DD(FD)
      } catch (JD) {
        console.error("[pageModelPool] a listener threw", JD)
      }
    }
  },
  56528: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      f: () => sD
    });
    let kD = 0;

    function sD() {
      return kD
    }

    function UD(DD) {
      kD++;
      let JD = !1;
      const FD = DD.terminate.bind(DD);
      return DD.terminate = () => {
        JD || (JD = !0, kD--), FD()
      }, DD
    }
  },
  44050: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      f: () => kD,
      h: () => dD,
      i: () => xD
    });
    const kD = 12e4,
      sD = 3e4,
      UD = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: DD => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", DD), () => {
          document.removeEventListener("visibilitychange", DD)
        })
      };

    function xD(DD) {
      return `it sent no start within ${Math.round(DD)} ms`
    }
    class dD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UD;
        this.timeoutMs = DD, this.onTimeout = JD, this.now = FD, this.visibility = kD, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kD.listen((() => {
          this.onVisibility()
        })), kD.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const DD = this.step;
        return null === DD ? 0 : Math.min(this.now() - DD.at, DD.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const DD = this.timeoutMs - this.counted;
        if (DD <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const JD = Math.min(DD, 5e3);
        this.step = {
          at: this.now(),
          ms: JD
        }, this.arm(JD, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(DD, JD) {
        this.timer = setTimeout((() => {
          this.timer = null, JD()
        }), DD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);