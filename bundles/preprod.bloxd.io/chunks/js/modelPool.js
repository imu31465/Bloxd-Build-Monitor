export const id = 54;
export const ids = [54];
export const modules = {
  56406: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => wV,
      pageModelPool: () => sV
    });
    var tV = PV(2741),
      pV = PV(38746),
      fV = PV(43974),
      IV = PV(4622),
      SV = PV(5650),
      gV = PV(5661),
      jV = PV(371),
      ZV = PV(4261),
      cV = PV(39094),
      bV = PV(39099),
      kV = PV(38715),
      LV = PV(44059);
    class TV {
      constructor(VV) {
        this.opts = VV, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let XV = 0; XV < Math.max(1, VV.count); XV++) this.slots.push({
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
        return this.queue.length + this.slots.filter((VV => null !== VV.job)).length
      }
      build(VV, XV) {
        return null !== this.stopped ? Promise.resolve((0, bV.o)(VV, this.stopped)) : new Promise((PV => {
          this.queue.push({
            word: VV,
            glb: XV,
            attempts: 0,
            resolve: PV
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
        const VV = this.resting && 0 === this.queue.length;
        for (const XV of this.slots) {
          if (null !== this.stopped) return;
          if (XV.gaveUp || XV.starting) continue;
          if (null === XV.worker) {
            VV || this.start(XV);
            continue
          }
          if (VV) {
            null === XV.job && this.end(XV);
            continue
          }
          const PV = null === XV.job ? this.queue.shift() : void 0;
          void 0 !== PV && this.run(XV, XV.worker, PV)
        }
      }
      start(VV) {
        if (VV.losses >= 6) return VV.gaveUp = !0, void(this.slots.every((VV => VV.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        VV.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((XV => {
          let [PV, tV] = XV;
          null === this.stopped && this.launch(VV, PV, tV)
        }), (VV => {
          this.fail(VV)
        }))
      }
      launch(VV, XV, PV) {
        let tV;
        try {
          tV = XV()
        } catch (pV) {
          return void this.lose(VV, `a model worker could not be created (${String(pV)})`)
        }
        VV.worker = tV, VV.timer = new LV.i(3e4, (XV => {
          VV.timer = null, this.lose(VV, `a model worker did not start: ${(0,LV.j)(XV)}`)
        }), void 0, this.opts.visibility), tV.onmessage = XV => {
          let {
            data: PV
          } = XV;
          this.answered(VV, PV)
        }, tV.onerror = XV => {
          this.lose(VV, VV.starting ? `a model worker failed to start: ${XV.message}` : `a model worker failed: ${XV.message}`)
        }, tV.postMessage({
          type: "start",
          module: PV
        })
      }
      end(VV) {
        const XV = VV.worker;
        null !== XV && (XV.onmessage = null, XV.onerror = null, XV.terminate()), VV.worker = null, VV.startedAt = void 0
      }
      clearTimer(VV) {
        var XV;
        null === (XV = VV.timer) || void 0 === XV || XV.cancel(), VV.timer = null
      }
      answered(VV, XV) {
        if ("lost" === XV.type) return void this.lose(VV, XV.reason);
        if (VV.starting) return "started" !== XV.type ? void this.lose(VV, `a model worker answered ${XV.type} before it started`) : (this.clearTimer(VV), VV.starting = !1, VV.startedAt = performance.now(), void this.pump());
        const PV = VV.job;
        null !== PV && "started" !== XV.type && XV.seq === VV.seq && ("trapped" !== XV.type ? (VV.job = null, VV.losses = 0, this.jobLosses = 0, PV.resolve(new Uint8Array(XV.record)), this.pump()) : this.lose(VV, XV.trap))
      }
      run(VV, XV, PV) {
        const tV = this.nextSeq++;
        VV.seq = tV, VV.job = PV, PV.attempts++;
        const pV = PV.glb.slice();
        XV.postMessage({
          type: "job",
          seq: tV,
          word: PV.word,
          glb: pV.buffer
        }, [pV.buffer])
      }
      lose(VV, XV) {
        this.clearTimer(VV), void 0 !== VV.startedAt && performance.now() - VV.startedAt >= 6e4 && (VV.losses = 0), this.end(VV), VV.starting = !1;
        const PV = VV.job;
        VV.job = null, null === PV && VV.losses++, this.opts.onWorkerLost(XV), null !== PV && (PV.attempts < 2 ? this.queue.unshift(PV) : PV.resolve((0, bV.k)(PV.word, XV)), 0 === (PV.word & cV.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(VV) {
        if (null !== this.stopped) return;
        this.stopped = null === VV ? "the model workers stopped" : `the model workers could not start: ${(0,kV.k)(VV)}`;
        const XV = this.stopped,
          PV = VV => {
            VV.resolve((0, bV.o)(VV.word, XV))
          };
        for (const pV of this.slots) {
          var tV;
          this.clearTimer(pV), null === (tV = pV.worker) || void 0 === tV || tV.terminate(), pV.worker = null, null !== pV.job && PV(pV.job), pV.job = null
        }
        this.queue.splice(0).forEach(PV), null !== VV && this.opts.onUnavailable(VV)
      }
    }
    const wV = [...tV.k, 5e3, 15e3, 3e4];
    let nV = null;
    const eV = new Set;

    function sV(VV) {
      return eV.add(VV), nV ??= function() {
        let VV = "fix" === (0, gV.s)() || (0, gV.g)() || (0, SV.o)() || (0, IV.g)() ? 1 : (XV = navigator.hardwareConcurrency, cV = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, XV > 2 && !(0, ZV.v)(cV) ? 2 : 1);
        var XV, cV;
        const bV = new TV({
          module: (0, pV.f)(fV.e, {
            delays: wV,
            onRetry: (VV, XV) => {
              nV === bV && YV((PV => {
                PV.onModuleRetry(VV, XV)
              }))
            }
          }),
          loadWorker: async () => {
            const [VV] = await Promise.all([PV.e(55).then((() => PV(66075))), (0, jV.q)()]);
            return VV.createModelWorker
          },
          count: VV,
          onUnavailable: VV => {
            if (nV === bV) {
              nV = null;
              const XV = function(VV) {
                return VV instanceof tV.b ? [fV.e.url().href] : void 0
              }(VV);
              YV((PV => {
                PV.onUnavailable(VV, XV)
              }))
            }
          },
          onWorkerLost: VV => {
            nV === bV && YV((XV => {
              XV.onWorkerLost(VV)
            }))
          }
        });
        return bV
      }(), {
        pool: nV,
        unlisten: () => {
          eV.delete(VV)
        }
      }
    }

    function YV(VV) {
      for (const PV of [...eV]) try {
        VV(PV)
      } catch (XV) {
        console.error("[pageModelPool] a listener threw", XV)
      }
    }
  },
  44059: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => tV,
      i: () => SV,
      j: () => IV
    });
    const tV = 12e4,
      pV = 3e4,
      fV = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: VV => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", VV), () => {
          document.removeEventListener("visibilitychange", VV)
        })
      };

    function IV(VV) {
      return `it sent no start within ${Math.round(VV)} ms`
    }
    class SV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fV;
        this.timeoutMs = VV, this.onTimeout = XV, this.now = PV, this.visibility = tV, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = tV.listen((() => {
          this.onVisibility()
        })), tV.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const VV = this.step;
        return null === VV ? 0 : Math.min(this.now() - VV.at, VV.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const VV = this.timeoutMs - this.counted;
        if (VV <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const XV = Math.min(VV, 5e3);
        this.step = {
          at: this.now(),
          ms: XV
        }, this.arm(XV, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(VV, XV) {
        this.timer = setTimeout((() => {
          this.timer = null, XV()
        }), VV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);