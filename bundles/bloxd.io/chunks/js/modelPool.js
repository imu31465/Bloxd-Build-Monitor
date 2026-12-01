export const id = 54;
export const ids = [54];
export const modules = {
  55891: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => er,
      pageModelPool: () => wr
    });
    var pr = tr(2627),
      sr = tr(38103),
      Kr = tr(43447),
      Cr = tr(4383),
      br = tr(5473),
      kr = tr(5491),
      Sr = tr(346),
      Rr = tr(4306),
      Nr = tr(38463),
      yr = tr(38470),
      qr = tr(38070),
      Br = tr(43542);
    class ar {
      constructor(rr) {
        this.opts = rr, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let Lr = 0; Lr < Math.max(1, rr.count); Lr++) this.slots.push({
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
        return this.queue.length + this.slots.filter((rr => null !== rr.job)).length
      }
      build(rr, Lr) {
        return null !== this.stopped ? Promise.resolve((0, yr.n)(rr, this.stopped)) : new Promise((tr => {
          this.queue.push({
            word: rr,
            glb: Lr,
            attempts: 0,
            resolve: tr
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
        const rr = this.resting && 0 === this.queue.length;
        for (const Lr of this.slots) {
          if (null !== this.stopped) return;
          if (Lr.gaveUp || Lr.starting) continue;
          if (null === Lr.worker) {
            rr || this.start(Lr);
            continue
          }
          if (rr) {
            null === Lr.job && this.end(Lr);
            continue
          }
          const tr = null === Lr.job ? this.queue.shift() : void 0;
          void 0 !== tr && this.run(Lr, Lr.worker, tr)
        }
      }
      start(rr) {
        if (rr.losses >= 6) return rr.gaveUp = !0, void(this.slots.every((rr => rr.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        rr.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Lr => {
          let [tr, pr] = Lr;
          null === this.stopped && this.launch(rr, tr, pr)
        }), (rr => {
          this.fail(rr)
        }))
      }
      launch(rr, Lr, tr) {
        let pr;
        try {
          pr = Lr()
        } catch (sr) {
          return void this.lose(rr, `a model worker could not be created (${String(sr)})`)
        }
        rr.worker = pr, rr.timer = new Br.h(3e4, (Lr => {
          rr.timer = null, this.lose(rr, `a model worker did not start: ${(0,Br.l)(Lr)}`)
        }), void 0, this.opts.visibility), pr.onmessage = Lr => {
          let {
            data: tr
          } = Lr;
          this.answered(rr, tr)
        }, pr.onerror = Lr => {
          this.lose(rr, rr.starting ? `a model worker failed to start: ${Lr.message}` : `a model worker failed: ${Lr.message}`)
        }, pr.postMessage({
          type: "start",
          module: tr
        })
      }
      end(rr) {
        const Lr = rr.worker;
        null !== Lr && (Lr.onmessage = null, Lr.onerror = null, Lr.terminate()), rr.worker = null, rr.startedAt = void 0
      }
      clearTimer(rr) {
        var Lr;
        null === (Lr = rr.timer) || void 0 === Lr || Lr.cancel(), rr.timer = null
      }
      answered(rr, Lr) {
        if ("lost" === Lr.type) return void this.lose(rr, Lr.reason);
        if (rr.starting) return "started" !== Lr.type ? void this.lose(rr, `a model worker answered ${Lr.type} before it started`) : (this.clearTimer(rr), rr.starting = !1, rr.startedAt = performance.now(), void this.pump());
        const tr = rr.job;
        null !== tr && "started" !== Lr.type && Lr.seq === rr.seq && ("trapped" !== Lr.type ? (rr.job = null, rr.losses = 0, this.jobLosses = 0, tr.resolve(new Uint8Array(Lr.record)), this.pump()) : this.lose(rr, Lr.trap))
      }
      run(rr, Lr, tr) {
        const pr = this.nextSeq++;
        rr.seq = pr, rr.job = tr, tr.attempts++;
        const sr = tr.glb.slice();
        Lr.postMessage({
          type: "job",
          seq: pr,
          word: tr.word,
          glb: sr.buffer
        }, [sr.buffer])
      }
      lose(rr, Lr) {
        this.clearTimer(rr), void 0 !== rr.startedAt && performance.now() - rr.startedAt >= 6e4 && (rr.losses = 0), this.end(rr), rr.starting = !1;
        const tr = rr.job;
        rr.job = null, null === tr && rr.losses++, this.opts.onWorkerLost(Lr), null !== tr && (tr.attempts < 2 ? this.queue.unshift(tr) : tr.resolve((0, yr.k)(tr.word, Lr)), 0 === (tr.word & Nr.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(rr) {
        if (null !== this.stopped) return;
        this.stopped = null === rr ? "the model workers stopped" : `the model workers could not start: ${(0,qr.n)(rr)}`;
        const Lr = this.stopped,
          tr = rr => {
            rr.resolve((0, yr.n)(rr.word, Lr))
          };
        for (const sr of this.slots) {
          var pr;
          this.clearTimer(sr), null === (pr = sr.worker) || void 0 === pr || pr.terminate(), sr.worker = null, null !== sr.job && tr(sr.job), sr.job = null
        }
        this.queue.splice(0).forEach(tr), null !== rr && this.opts.onUnavailable(rr)
      }
    }
    const er = [...pr.n, 5e3, 15e3, 3e4];
    let Zr = null;
    const vr = new Set;

    function wr(rr) {
      return vr.add(rr), Zr ??= function() {
        let rr = "fix" === (0, kr.m)() || (0, kr.g)() || (0, br.h)() || (0, Cr.g)() ? 1 : (Lr = navigator.hardwareConcurrency, Nr = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Lr > 2 && !(0, Rr.t)(Nr) ? 2 : 1);
        var Lr, Nr;
        const yr = new ar({
          module: (0, sr.e)(Kr.b, {
            delays: er,
            onRetry: (rr, Lr) => {
              Zr === yr && xr((tr => {
                tr.onModuleRetry(rr, Lr)
              }))
            }
          }),
          loadWorker: async () => {
            const [rr] = await Promise.all([tr.e(55).then((() => tr(65707))), (0, Sr.l)()]);
            return rr.createModelWorker
          },
          count: rr,
          onUnavailable: rr => {
            if (Zr === yr) {
              Zr = null;
              const Lr = function(rr) {
                return rr instanceof pr.c ? [Kr.b.url().href] : void 0
              }(rr);
              xr((tr => {
                tr.onUnavailable(rr, Lr)
              }))
            }
          },
          onWorkerLost: rr => {
            Zr === yr && xr((Lr => {
              Lr.onWorkerLost(rr)
            }))
          }
        });
        return yr
      }(), {
        pool: Zr,
        unlisten: () => {
          vr.delete(rr)
        }
      }
    }

    function xr(rr) {
      for (const tr of [...vr]) try {
        rr(tr)
      } catch (Lr) {
        console.error("[pageModelPool] a listener threw", Lr)
      }
    }
  },
  43542: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      g: () => pr,
      h: () => br,
      l: () => Cr
    });
    const pr = 12e4,
      sr = 3e4,
      Kr = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: rr => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", rr), () => {
          document.removeEventListener("visibilitychange", rr)
        })
      };

    function Cr(rr) {
      return `it sent no start within ${Math.round(rr)} ms`
    }
    class br {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kr;
        this.timeoutMs = rr, this.onTimeout = Lr, this.now = tr, this.visibility = pr, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = pr.listen((() => {
          this.onVisibility()
        })), pr.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const rr = this.step;
        return null === rr ? 0 : Math.min(this.now() - rr.at, rr.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const rr = this.timeoutMs - this.counted;
        if (rr <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Lr = Math.min(rr, 5e3);
        this.step = {
          at: this.now(),
          ms: Lr
        }, this.arm(Lr, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(rr, Lr) {
        this.timer = setTimeout((() => {
          this.timer = null, Lr()
        }), rr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);