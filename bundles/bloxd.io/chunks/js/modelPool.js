export const id = 56;
export const ids = [56];
export const modules = {
  58509: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      MODELS_MODULE_RETRY_DELAYS_MS: () => ls,
      pageModelPool: () => gs
    });
    var us = Gs(3021),
      ns = Gs(39547),
      cs = Gs(45159),
      Es = Gs(5358),
      Ks = Gs(2750),
      bs = Gs(6150),
      os = Gs(6156),
      Zs = Gs(943),
      Us = Gs(2743),
      Ps = Gs(40019),
      xs = Gs(40022),
      qs = Gs(39503),
      ks = Gs(45239);
    class Qs {
      constructor(ss) {
        this.opts = ss, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1;
        for (let ws = 0; ws < Math.max(1, ss.count); ws++) this.slots.push({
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
        return this.queue.length + this.slots.filter((ss => null !== ss.job)).length
      }
      build(ss, ws) {
        return null !== this.stopped ? Promise.resolve((0, xs.n)(ss, this.stopped)) : new Promise((Gs => {
          this.queue.push({
            word: ss,
            glb: ws,
            attempts: 0,
            resolve: Gs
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
        const ss = this.resting && 0 === this.queue.length;
        for (const ws of this.slots) {
          if (null !== this.stopped) return;
          if (ws.gaveUp || ws.starting) continue;
          if (null === ws.worker) {
            ss || this.start(ws);
            continue
          }
          if (ss) {
            null === ws.job && this.end(ws);
            continue
          }
          const Gs = null === ws.job ? this.queue.shift() : void 0;
          void 0 !== Gs && this.run(ws, ws.worker, Gs)
        }
      }
      start(ss) {
        if (ss.losses >= 6) return ss.gaveUp = !0, void(this.slots.every((ss => ss.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ss.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((ws => {
          let [Gs, us] = ws;
          null === this.stopped && this.launch(ss, Gs, us)
        }), (ss => {
          this.fail(ss)
        }))
      }
      launch(ss, ws, Gs) {
        let us;
        try {
          us = ws()
        } catch (ns) {
          return void this.lose(ss, `a model worker could not be created (${String(ns)})`)
        }
        ss.worker = us, ss.timer = new ks.j(3e4, (ws => {
          ss.timer = null, this.lose(ss, `a model worker did not start: ${(0,ks.n)(ws)}`)
        }), void 0, this.opts.visibility), us.onmessage = ws => {
          let {
            data: Gs
          } = ws;
          this.answered(ss, Gs)
        }, us.onerror = ws => {
          this.lose(ss, ss.starting ? `a model worker failed to start: ${ws.message}` : `a model worker failed: ${ws.message}`)
        }, us.postMessage({
          type: "start",
          module: Gs
        })
      }
      end(ss) {
        const ws = ss.worker;
        null !== ws && (ws.onmessage = null, ws.onerror = null, ws.terminate()), ss.worker = null, ss.startedAt = void 0
      }
      clearTimer(ss) {
        var ws;
        null === (ws = ss.timer) || void 0 === ws || ws.cancel(), ss.timer = null
      }
      answered(ss, ws) {
        if ("lost" === ws.type) return void this.lose(ss, ws.reason);
        if (ss.starting) return "started" !== ws.type ? void this.lose(ss, `a model worker answered ${ws.type} before it started`) : (this.clearTimer(ss), ss.starting = !1, ss.startedAt = performance.now(), void this.pump());
        const Gs = ss.job;
        null !== Gs && "started" !== ws.type && ws.seq === ss.seq && ("trapped" !== ws.type ? (ss.job = null, ss.losses = 0, this.jobLosses = 0, Gs.resolve(new Uint8Array(ws.record)), this.pump()) : this.lose(ss, ws.trap))
      }
      run(ss, ws, Gs) {
        const us = this.nextSeq++;
        ss.seq = us, ss.job = Gs, Gs.attempts++;
        const ns = Gs.glb.slice();
        ws.postMessage({
          type: "job",
          seq: us,
          word: Gs.word,
          glb: ns.buffer
        }, [ns.buffer])
      }
      lose(ss, ws) {
        this.clearTimer(ss), void 0 !== ss.startedAt && performance.now() - ss.startedAt >= 6e4 && (ss.losses = 0), this.end(ss), ss.starting = !1;
        const Gs = ss.job;
        ss.job = null, null === Gs && ss.losses++, this.opts.onWorkerLost(ws), null !== Gs && (Gs.attempts < 2 ? this.queue.unshift(Gs) : Gs.resolve((0, xs.m)(Gs.word, ws)), 0 === (Gs.word & Ps.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      fail(ss) {
        if (null !== this.stopped) return;
        this.stopped = null === ss ? "the model workers stopped" : `the model workers could not start: ${(0,qs.k)(ss)}`;
        const ws = this.stopped,
          Gs = ss => {
            ss.resolve((0, xs.n)(ss.word, ws))
          };
        for (const ns of this.slots) {
          var us;
          this.clearTimer(ns), null === (us = ns.worker) || void 0 === us || us.terminate(), ns.worker = null, null !== ns.job && Gs(ns.job), ns.job = null
        }
        this.queue.splice(0).forEach(Gs), null !== ss && this.opts.onUnavailable(ss)
      }
    }
    var Ms = Gs(45175);
    const ls = [...us.n, 5e3, 15e3, 3e4];
    let Cs = null;
    const ms = new Set;

    function gs(ss) {
      return ms.add(ss), Cs ??= function() {
        let ss = "fix" === (0, os.m)() || (0, os.g)() || (0, bs.i)() || (0, Es.g)() || (0, Ks.e)() ? 1 : (ws = navigator.hardwareConcurrency, Ps = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, ws > 2 && !(0, Us.u)(Ps) ? 2 : 1);
        var ws, Ps;
        (0, Ms.e)();
        const xs = new Qs({
          module: (0, ns.g)(cs.b, {
            delays: ls,
            onRetry: (ss, ws) => {
              Cs === xs && rs((Gs => {
                Gs.onModuleRetry(ss, ws)
              }))
            }
          }),
          loadWorker: async () => {
            const [ss] = await Promise.all([Gs.e(57).then((() => Gs(68445))), (0, Zs.o)()]);
            return ss.createModelWorker
          },
          count: ss,
          onUnavailable: ss => {
            if (Cs === xs) {
              Cs = null;
              const ws = function(ss) {
                return ss instanceof us.c ? [cs.b.url().href] : void 0
              }(ss);
              rs((Gs => {
                Gs.onUnavailable(ss, ws)
              }))
            }
          },
          onWorkerLost: ss => {
            Cs === xs && rs((ws => {
              ws.onWorkerLost(ss)
            }))
          }
        });
        return xs
      }(), {
        pool: Cs,
        unlisten: () => {
          ms.delete(ss)
        }
      }
    }

    function rs(ss) {
      for (const Gs of [...ms]) try {
        ss(Gs)
      } catch (ws) {
        console.error("[pageModelPool] a listener threw", ws)
      }
    }
  },
  45239: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => us,
      j: () => Ks,
      n: () => Es
    });
    const us = 12e4,
      ns = 3e4,
      cs = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Es(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class Ks {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cs;
        this.timeoutMs = ss, this.onTimeout = ws, this.now = Gs, this.visibility = us, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = us.listen((() => {
          this.onVisibility()
        })), us.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ss = this.step;
        return null === ss ? 0 : Math.min(this.now() - ss.at, ss.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ss = this.timeoutMs - this.counted;
        if (ss <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ws = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: ws
        }, this.arm(ws, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, ws) {
        this.timer = setTimeout((() => {
          this.timer = null, ws()
        }), ss)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);