export const id = 57;
export const ids = [57];
export const modules = {
  54286: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => Uf,
      pageModelPool: () => Tf
    });
    var bf = If(3091),
      ef = If(42022),
      Lf = If(41984),
      nf = If(5326),
      Ef = If(2850),
      af = If(6154),
      df = If(6172),
      sf = If(987),
      Df = If(2838),
      zf = If(39934),
      uf = If(39941),
      Xf = If(39544),
      of = If(42110);
    class Cf {
      constructor(ff) {
        this.opts = ff, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let tf = 0; tf < Math.max(1, ff.count); tf++) this.slots.push({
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
        return this.queue.length + this.slots.filter((ff => null !== ff.job)).length
      }
      build(ff, tf) {
        return null !== this.stopped ? Promise.resolve((0, uf.n)(ff, this.stopped)) : new Promise((If => {
          this.queue.push({
            word: ff,
            glb: tf,
            attempts: 0,
            resolve: If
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
        const ff = this.resting && 0 === this.queue.length;
        for (const tf of this.slots) {
          if (null !== this.stopped) return;
          if (tf.gaveUp || tf.starting) continue;
          if (null === tf.worker) {
            ff || this.start(tf);
            continue
          }
          if (ff) {
            null === tf.job && this.end(tf);
            continue
          }
          const If = null === tf.job ? this.queue.shift() : void 0;
          void 0 !== If && this.run(tf, tf.worker, If)
        }
      }
      start(ff) {
        if (ff.losses >= 6) return ff.gaveUp = !0, void(this.slots.every((ff => ff.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ff.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((tf => {
          let [If, bf] = tf;
          null === this.stopped && this.launch(ff, If, bf)
        }), (ff => {
          this.fail(ff)
        }))
      }
      launch(ff, tf, If) {
        let bf;
        try {
          bf = tf()
        } catch (ef) {
          return void this.lose(ff, `a model worker could not be created (${String(ef)})`)
        }
        ff.worker = bf, ff.timer = new of.k(3e4, (tf => {
          ff.timer = null, this.lose(ff, `a model worker did not start: ${(0,of.o)(tf)}`)
        }), void 0, this.opts.visibility), bf.onmessage = tf => {
          let {
            data: If
          } = tf;
          this.answered(ff, If)
        }, bf.onerror = tf => {
          this.lose(ff, ff.starting ? `a model worker failed to start: ${tf.message}` : `a model worker failed: ${tf.message}`)
        }, bf.postMessage({
          type: "start",
          module: If
        })
      }
      end(ff) {
        const tf = ff.worker;
        null !== tf && (tf.onmessage = null, tf.onerror = null, tf.terminate()), ff.worker = null, ff.startedAt = void 0
      }
      clearTimer(ff) {
        var tf;
        null === (tf = ff.timer) || void 0 === tf || tf.cancel(), ff.timer = null
      }
      answered(ff, tf) {
        if ("lost" === tf.type) return void this.lose(ff, tf.reason);
        if (ff.starting) return "started" !== tf.type ? void this.lose(ff, `a model worker answered ${tf.type} before it started`) : (this.clearTimer(ff), ff.starting = !1, ff.startedAt = performance.now(), void this.pump());
        const If = ff.job;
        null !== If && "started" !== tf.type && tf.seq === ff.seq && ("trapped" !== tf.type ? (ff.job = null, ff.losses = 0, this.jobLosses = 0, If.resolve(new Uint8Array(tf.record)), this.pump()) : this.lose(ff, tf.trap))
      }
      run(ff, tf, If) {
        const bf = this.nextSeq++;
        ff.seq = bf, ff.job = If, If.attempts++;
        const ef = If.glb.slice();
        tf.postMessage({
          type: "job",
          seq: bf,
          word: If.word,
          glb: ef.buffer
        }, [ef.buffer])
      }
      lose(ff, tf) {
        this.clearTimer(ff), void 0 !== ff.startedAt && performance.now() - ff.startedAt >= 6e4 && (ff.losses = 0), this.end(ff), ff.starting = !1;
        const If = ff.job;
        ff.job = null, null === If && ff.losses++, this.opts.onWorkerLost(tf), null !== If && (If.attempts < 2 ? this.queue.unshift(If) : If.resolve((0, uf.j)(If.word, tf)), 0 === (If.word & zf.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ff) {
        if (null !== this.stopped) return;
        this.stopped = null === ff ? "the model workers stopped" : `the model workers could not start: ${(0,Xf.f)(ff)}`;
        const tf = this.stopped,
          If = ff => {
            ff.resolve((0, uf.n)(ff.word, tf))
          };
        for (const ef of this.slots) {
          var bf;
          this.clearTimer(ef), null === (bf = ef.worker) || void 0 === bf || bf.terminate(), ef.worker = null, null !== ef.job && If(ef.job), ef.job = null
        }
        this.queue.splice(0).forEach(If), null !== ff && this.opts.onUnavailable(ff)
      }
    }
    var wf = If(41998);
    const Uf = [...bf.p, 5e3, 15e3, 3e4];
    let Jf = null;
    const rf = new Set;

    function Tf(ff) {
      return rf.add(ff), Jf ??= function() {
        let ff = "fix" === (0, df.m)() || (0, df.d)() || (0, af.n)() || (0, nf.h)() || (0, Ef.h)() ? 1 : (tf = navigator.hardwareConcurrency, zf = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, tf > 2 && !(0, Df.q)(zf) ? 2 : 1);
        var tf, zf;
        (0, wf.c)(), (0, wf.e)();
        const uf = new Cf({
          module: (0, ef.j)(Lf.d, {
            delays: Uf,
            onRetry: (ff, tf) => {
              Jf === uf && Of((If => {
                If.onModuleRetry(ff, tf)
              }))
            }
          }),
          loadWorker: async () => {
            const [ff] = await Promise.all([If.e(58).then((() => If(64966))), (0, sf.l)()]);
            return ff.createModelWorker
          },
          count: ff,
          onUnavailable: ff => {
            if (Jf === uf) {
              Jf = null;
              const tf = function(ff) {
                return ff instanceof bf.e ? [Lf.d.url().href] : void 0
              }(ff);
              Of((If => {
                If.onUnavailable(ff, tf)
              }))
            }
          },
          onWorkerLost: ff => {
            Jf === uf && Of((tf => {
              tf.onWorkerLost(ff)
            }))
          }
        });
        return uf
      }(), {
        pool: Jf,
        unlisten: () => {
          rf.delete(ff)
        }
      }
    }

    function Of(ff) {
      for (const If of [...rf]) try {
        ff(If)
      } catch (tf) {
        console.error("[pageModelPool] a listener threw", tf)
      }
    }
  },
  42110: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      h: () => bf,
      k: () => Ef,
      o: () => nf
    });
    const bf = 12e4,
      ef = 3e4,
      Lf = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ff => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ff), () => {
          document.removeEventListener("visibilitychange", ff)
        })
      };

    function nf(ff) {
      return `it sent no start within ${Math.round(ff)} ms`
    }
    class Ef {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lf;
        this.timeoutMs = ff, this.onTimeout = tf, this.now = If, this.visibility = bf, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = bf.listen((() => {
          this.onVisibility()
        })), bf.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ff = this.step;
        return null === ff ? 0 : Math.min(this.now() - ff.at, ff.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ff = this.timeoutMs - this.counted;
        if (ff <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const tf = Math.min(ff, 5e3);
        this.step = {
          at: this.now(),
          ms: tf
        }, this.arm(tf, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ff, tf) {
        this.timer = setTimeout((() => {
          this.timer = null, tf()
        }), ff)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);