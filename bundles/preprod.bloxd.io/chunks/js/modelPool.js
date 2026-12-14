export const id = 57;
export const ids = [57];
export const modules = {
  54438: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => MT,
      MODELS_MODULE_RETRY_DELAYS_MS: () => DT,
      pageModelPool: () => kT
    });
    var dT = NT(3213),
      yT = NT(41983),
      rT = NT(41935),
      xT = NT(5456),
      YT = NT(5577),
      GT = NT(2961),
      oT = NT(6368),
      VT = NT(6377),
      hT = NT(991),
      mT = NT(2957),
      WT = NT(39954),
      BT = NT(39962),
      FT = NT(39548),
      RT = NT(42068);
    class ST {
      constructor(TT) {
        var wT;
        this.opts = TT, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (wT = TT.idleEndMs) && void 0 !== wT ? wT : null;
        for (let NT = 0; NT < Math.max(1, TT.count); NT++) this.slots.push({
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
        return this.queue.length + this.slots.filter((TT => null !== TT.job)).length
      }
      build(TT, wT) {
        return null !== this.stopped ? Promise.resolve((0, BT.o)(TT, this.stopped)) : new Promise((NT => {
          this.queue.push({
            word: TT,
            glb: wT,
            attempts: 0,
            resolve: NT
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
        const TT = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const wT of this.slots) {
          if (null !== this.stopped) return;
          if (wT.gaveUp || wT.starting) continue;
          if (null === wT.worker) {
            TT || null !== wT.retry || this.start(wT);
            continue
          }
          if (TT) {
            null === wT.job && this.end(wT);
            continue
          }
          const NT = null === wT.job ? this.queue.shift() : void 0;
          void 0 !== NT && this.run(wT, wT.worker, NT)
        }
      }
      followIdle() {
        const {
          idleEndMs: TT
        } = this;
        null !== TT && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), TT)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(TT) {
        if (TT.losses >= 6) return TT.gaveUp = !0, void(this.slots.every((TT => TT.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        TT.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((wT => {
          let [NT, dT] = wT;
          null === this.stopped && this.launch(TT, NT, dT)
        }), (TT => {
          this.fail(TT)
        }))
      }
      launch(TT, wT, NT) {
        let dT;
        try {
          dT = wT()
        } catch (yT) {
          return void this.lose(TT, `a model worker could not be created (${String(yT)})`)
        }
        TT.worker = dT, TT.timer = new RT.f(3e4, (wT => {
          TT.timer = null, this.lose(TT, `a model worker did not start: ${(0,RT.h)(wT)}`)
        }), void 0, this.opts.visibility), dT.onmessage = wT => {
          let {
            data: NT
          } = wT;
          this.answered(TT, NT)
        }, dT.onerror = wT => {
          this.lose(TT, TT.starting ? `a model worker failed to start: ${wT.message}` : `a model worker failed: ${wT.message}`)
        }, dT.postMessage({
          type: "start",
          module: NT
        })
      }
      end(TT) {
        const wT = TT.worker;
        null !== wT && (wT.onmessage = null, wT.onerror = null, wT.terminate()), TT.worker = null, TT.startedAt = void 0
      }
      clearTimer(TT) {
        var wT;
        null === (wT = TT.timer) || void 0 === wT || wT.cancel(), TT.timer = null, null !== TT.retry && (clearTimeout(TT.retry), TT.retry = null)
      }
      answered(TT, wT) {
        if ("lost" === wT.type) return void this.lose(TT, wT.reason);
        if (TT.starting) return "started" !== wT.type ? void this.lose(TT, `a model worker answered ${wT.type} before it started`) : (this.clearTimer(TT), TT.starting = !1, TT.startedAt = performance.now(), void this.pump());
        const NT = TT.job;
        null !== NT && "started" !== wT.type && wT.seq === TT.seq && ("trapped" !== wT.type ? (TT.job = null, TT.losses = 0, this.jobLosses = 0, NT.resolve(new Uint8Array(wT.record)), this.pump()) : this.lose(TT, wT.trap))
      }
      run(TT, wT, NT) {
        const dT = this.nextSeq++;
        TT.seq = dT, TT.job = NT, NT.attempts++;
        const yT = NT.glb.slice();
        wT.postMessage({
          type: "job",
          seq: dT,
          word: NT.word,
          glb: yT.buffer
        }, [yT.buffer])
      }
      lose(TT, wT) {
        this.clearTimer(TT), void 0 !== TT.startedAt && performance.now() - TT.startedAt >= 6e4 && (TT.losses = 0), this.end(TT), TT.starting = !1;
        const NT = TT.job;
        TT.job = null, null === NT && (TT.losses++, this.backOff(TT)), this.opts.onWorkerLost(wT), null !== NT && (NT.attempts < 2 ? this.queue.unshift(NT) : NT.resolve((0, BT.k)(NT.word, wT)), 0 === (NT.word & WT.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(TT) {
        if (null === this.idleEndMs || TT.losses >= 6) return;
        const wT = Math.min(1e3 * 2 ** (TT.losses - 1), 8e3);
        TT.retry = setTimeout((() => {
          TT.retry = null, this.pump()
        }), wT)
      }
      fail(TT) {
        if (null !== this.stopped) return;
        this.stopped = null === TT ? "the model workers stopped" : `the model workers could not start: ${(0,FT.f)(TT)}`;
        const wT = this.stopped;
        this.clearIdleTimer();
        const NT = TT => {
          TT.resolve((0, BT.o)(TT.word, wT))
        };
        for (const yT of this.slots) {
          var dT;
          this.clearTimer(yT), null === (dT = yT.worker) || void 0 === dT || dT.terminate(), yT.worker = null, null !== yT.job && NT(yT.job), yT.job = null
        }
        this.queue.splice(0).forEach(NT), null !== TT && this.opts.onUnavailable(TT)
      }
    }
    var AT = NT(41956);
    const DT = [...dT.s, 5e3, 15e3, 3e4],
      MT = 15e3;
    let uT = null;
    const fT = new Set;

    function kT(TT) {
      return fT.add(TT), uT ??= function() {
        let TT = "fix" === (0, VT.k)() || (0, VT.e)() || (0, oT.l)() || (0, YT.g)() || (0, GT.i)() ? 1 : (wT = navigator.hardwareConcurrency, WT = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, wT > 2 && !(0, mT.r)(WT) ? 2 : 1);
        var wT, WT;
        (0, AT.b)(), (0, AT.f)();
        const BT = new ST({
          module: (0, yT.j)(rT.b, {
            delays: DT,
            onRetry: (TT, wT) => {
              uT === BT && XT((NT => {
                NT.onModuleRetry(TT, wT)
              }))
            }
          }),
          loadWorker: async () => {
            const [TT] = await Promise.all([NT.e(58).then((() => NT(64973))), (0, hT.f)()]);
            return TT.createModelWorker
          },
          count: TT,
          idleEndMs: (0, xT.k)() ? MT : null,
          onUnavailable: TT => {
            if (uT === BT) {
              uT = null;
              const wT = function(TT) {
                return TT instanceof dT.e ? [rT.b.url().href] : void 0
              }(TT);
              XT((NT => {
                NT.onUnavailable(TT, wT)
              }))
            }
          },
          onWorkerLost: TT => {
            uT === BT && XT((wT => {
              wT.onWorkerLost(TT)
            }))
          }
        });
        return BT
      }(), {
        pool: uT,
        unlisten: () => {
          fT.delete(TT)
        }
      }
    }

    function XT(TT) {
      for (const NT of [...fT]) try {
        TT(NT)
      } catch (wT) {
        console.error("[pageModelPool] a listener threw", wT)
      }
    }
  },
  42068: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => dT,
      f: () => YT,
      h: () => xT
    });
    const dT = 12e4,
      yT = 3e4,
      rT = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: TT => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", TT), () => {
          document.removeEventListener("visibilitychange", TT)
        })
      };

    function xT(TT) {
      return `it sent no start within ${Math.round(TT)} ms`
    }
    class YT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rT;
        this.timeoutMs = TT, this.onTimeout = wT, this.now = NT, this.visibility = dT, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = dT.listen((() => {
          this.onVisibility()
        })), dT.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const TT = this.step;
        return null === TT ? 0 : Math.min(this.now() - TT.at, TT.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const TT = this.timeoutMs - this.counted;
        if (TT <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const wT = Math.min(TT, 5e3);
        this.step = {
          at: this.now(),
          ms: wT
        }, this.arm(wT, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(TT, wT) {
        this.timer = setTimeout((() => {
          this.timer = null, wT()
        }), TT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);