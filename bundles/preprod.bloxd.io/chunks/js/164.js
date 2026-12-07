export const id = 164;
export const ids = [164];
export const modules = {
  39127: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => vb,
      h: () => LL,
      k: () => Ub,
      o: () => db,
      s: () => Zb,
      v: () => nb
    });
    var Yb = Qb(2975),
      Vb = Qb(2997),
      Hb = Qb(8640),
      Sb = Qb(6655),
      rb = Qb(2988),
      fb = Qb(2979),
      mb = Qb(39132),
      Ab = Qb(39135);
    const Fb = Reflect.apply,
      wb = "undefined" === typeof Worker ? void 0 : Worker,
      Xb = wb?.prototype.postMessage,
      Gb = wb?.prototype.terminate,
      Tb = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      kb = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      ib = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ab = function() {
        try {
          return (0, Sb.l)(wb, "Worker", !0) && (0, Sb.l)(Xb, "postMessage") && (0, Sb.l)(Gb, "terminate") && (0, Sb.l)(ib, "buffer") && void 0 !== Tb && void 0 !== kb
        } catch {
          return !1
        }
      }();
    let lb = !1;

    function Nb() {
      return ab && !lb
    }
    class sb {
      worker = null;
      failed = !1;
      constructor() {
        if (Nb()) try {
          this.worker = zb(), Fb(Tb, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const bb = this.worker;
        if (this.worker = null, null !== bb && this.failed) throw Fb(Gb, bb, []), new Error("it did not run");
        return bb
      }
      stop() {
        const bb = this.worker;
        this.worker = null, null !== bb && Fb(Gb, bb, [])
      }
    }
    class xb {
      decoded;
      worker;
      reject;
      constructor(bb, Lb, Qb, Yb, Hb) {
        try {
          this.worker = Hb?.take() ?? zb()
        } catch (mb) {
          throw lb = !0, new Error(`The zstd decoder's worker did not start: ${(0,rb.d)(mb)}`)
        }
        const Sb = this.worker;
        this.decoded = (0, Vb.j)(((Lb, Vb) => {
          this.reject = Vb;
          const Hb = (bb, Lb) => {
            Fb(Tb, Sb, [bb, Lb])
          };
          Hb("message", (bb => {
            Yb();
            try {
              const Yb = Fb(kb, bb, []);
              if (!0 === Yb) Lb();
              else {
                if ("string" === typeof Yb) throw Yb.startsWith(rb.b) && (lb = !0), new Error(Yb);
                Qb(Yb, Fb(fb.x, Yb, []))
              }
            } catch (mb) {
              Vb(mb)
            }
          })), Hb("error", (() => {
            lb = !0, Vb(new Error("The zstd decoder's worker did not run"))
          })), Hb("messageerror", (() => {
            Vb(new Error(`${bb}'s decoder sent a piece that could not be read`))
          }))
        })), (0, fb.U)(this.decoded), Fb(Xb, Sb, [
          [bb, Lb]
        ])
      }
      push(bb) {
        Fb(Xb, this.worker, [bb, [Fb(ib, bb, [])]])
      }
      end() {
        Fb(Xb, this.worker, [null])
      }
      markWorkerFailed() {
        lb = !0
      }
      fail(bb) {
        this.reject(bb), this.terminate()
      }
      terminate() {
        Fb(Gb, this.worker, [])
      }
    }

    function zb() {
      if (globalThis.Worker !== wb) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(Qb.p + Qb.u(88), Qb.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Pb = Reflect.apply,
      gb = ArrayBuffer,
      Jb = "undefined" === typeof Response ? void 0 : Response,
      eb = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Kb = function() {
        let bb;
        void 0 !== eb && new eb({
          __proto__: null,
          start(Lb) {
            const {
              enqueue: Qb,
              close: Yb,
              error: Vb
            } = Object.getPrototypeOf(Lb);
            bb = {
              enqueue: Qb,
              close: Yb,
              error: Vb
            }
          }
        }, {
          __proto__: null
        });
        return bb
      }(),
      pb = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Kb && (0, Sb.l)(Jb, "Response", !0) && (0, Sb.l)(eb, "ReadableStream", !0) && (0, Sb.l)(Kb.enqueue, "enqueue") && (0, Sb.l)(Kb.close, "close") && (0, Sb.l)(Kb.error, "error") && (0, Sb.l)(fb.ab, "body") && (0, Sb.l)(fb.N, "getReader") && (0, Sb.l)(fb.Y, "read")
        } catch {
          return !1
        }
      }();
    async function Mb(bb, Lb, Qb, Yb, Hb, Sb, mb) {
      const Ab = new gb(Lb),
        {
          controller: Fb,
          compiled: wb
        } = function(bb) {
          try {
            let bb;
            const Lb = new eb({
                __proto__: null,
                start(Lb) {
                  bb = Lb
                }
              }, {
                __proto__: null
              }),
              Qb = new Jb(Lb, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: bb,
              compiled: (0, fb.U)((0, fb.B)((0, fb.hb)(Qb)))
            }
          } catch (Lb) {
            throw new Error(`${bb} could not be streamed into a compile: ${(0,rb.d)(Lb)}`)
          }
        }(bb),
        {
          enqueue: Xb,
          close: Gb,
          error: Tb
        } = Kb,
        kb = bb => {
          try {
            Pb(Tb, Fb, [bb])
          } catch {}
        };
      let ib = 0;
      const ab = (Qb, Yb) => {
        if (ib + Yb > Lb) throw new Error(`${bb} decoded past its module's ${Lb} bytes`);
        Pb(fb.db, new fb.o(Ab), [new fb.o(Qb), ib]);
        try {
          Pb(Xb, Fb, [new fb.o(Ab, ib, Yb)])
        } catch {}
        ib += Yb
      };
      let lb, Nb;
      try {
        lb = new xb(bb, Lb, ab, Yb, mb)
      } catch (Mb) {
        throw kb(Mb), Mb
      }
      const sb = bb => {
        lb.fail(bb), void 0 !== Nb && ob(Nb)
      };
      let zb = !1;
      Qb.addEventListener("abort", (() => {
        zb && lb.markWorkerFailed(), sb(new Error(`${bb} stalled`))
      }), {
        once: !0
      }), (0, Vb.u)(wb, (() => {}), sb);
      try {
        let Sb;
        try {
          Sb = await fetch(bb, {
            signal: Qb
          })
        } catch (Mb) {
          throw new Error(`Fetching ${bb} failed: ${(0,rb.d)(Mb)}`)
        }
        const {
          ok: mb,
          status: Ab,
          body: Fb
        } = function(bb, Lb) {
          try {
            const {
              ok: bb,
              status: Qb
            } = Lb;
            return {
              ok: bb,
              status: Qb,
              body: Pb(fb.ab, Lb, [])
            }
          } catch {
            throw new Error(`${bb} came in a response a page script made`)
          }
        }(bb, Sb);
        if (!mb) throw new Error(`Fetching ${bb} failed: HTTP ${Ab}`);
        Yb();
        const wb = Pb(fb.N, Fb, []);
        Nb = wb;
        const Xb = () => {
          ob(wb)
        };
        for ((0, Vb.u)(lb.decoded, Xb, Xb);;) {
          let Lb;
          try {
            Lb = await Pb(fb.Y, wb, [])
          } catch (Mb) {
            throw new Error(`Downloading ${bb} failed: ${(0,rb.d)(Mb)}`)
          }
          if (Lb.done) break;
          Yb(), lb.push(Lb.value)
        }
        if (zb = !0, lb.end(), await lb.decoded, Hb(), ib !== Lb) throw new Error(`${bb} ended before its module did`)
      } catch (Mb) {
        throw kb(Mb), sb(Mb), Mb
      }
      lb.terminate();
      try {
        Pb(Gb, Fb, [])
      } catch {}
      const pb = await wb;
      return void 0 !== Sb && await (0, fb.y)(bb, new fb.o(Ab), {
        sha256: Sb.sha256,
        onMismatch: () => {}
      }), pb
    }

    function ob(bb) {
      try {
        (0, fb.U)(bb.cancel())
      } catch {}
    }
    const jb = ".zst.bin",
      Ib = 1e3;
    let Eb = null;

    function Ob(bb) {
      return Eb ??= function() {
        const bb = new Map,
          Lb = "bloxd_wasm_webgpu:5769098,bloxd_wasm_webgl:6198671,bloxd_wasm_webgl1:5179712,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3841711";
        for (const Qb of Lb?.split(",") ?? []) {
          const [Lb = "", Yb] = Qb.split(":"), Vb = Number(Yb);
          Number.isInteger(Vb) && Vb > 0 && bb.set(Lb, Vb)
        }
        return bb
      }(), Eb.get(bb)
    }
    async function Bb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Yb = Ob(bb.name);
      if (void 0 === Yb) return hb(await tb(bb, Lb, Qb), "cold-wasm");
      const Hb = pb ? new sb : null;
      let Sb;
      try {
        if ((0, Ab.e)(bb.url()) && await async function(bb) {
            const Lb = new AbortController;
            let Qb;
            const Yb = (0, Vb.j)((bb => {
              Qb = setTimeout((() => {
                Lb.abort(), bb(null)
              }), Ib)
            }));
            try {
              const Qb = fetch(bb.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: Lb.signal
                }),
                Hb = await (0, Vb.q)([Qb, Yb]);
              return !!Hb?.ok && ((0, fb.U)(Hb.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(Qb)
            }
          }(bb.url())) return Hb?.stop(), await async function(bb, Lb, Qb, Yb) {
          let Vb = !1;
          const Hb = Qb && {
            sha256: Qb.sha256,
            onMismatch: () => {
              Vb = !0
            }
          };
          try {
            return hb(await tb(bb, Hb, {
              ...Yb,
              reloadOnMismatch: !1
            }), "warm")
          } catch (Sb) {
            const Hb = await Cb(bb, Lb, Qb, null);
            if (null === Hb) {
              if (!Vb) throw Sb;
              console.warn(`${(0,rb.d)(Sb)}: downloading it again past the HTTP cache`);
              const Lb = await tb(bb, Qb, {
                ...Yb,
                reload: !0
              });
              return Qb?.onReloaded?.(), hb(Lb, "warm-reloaded")
            }
            return console.warn(`${bb.url().href} from the HTTP cache failed: ${(0,rb.d)(Sb)}: loaded its copy instead`), (0, mb.m)(bb), hb(Hb, Vb ? "warm-refused" : "warm-broken")
          }
        }(bb, Yb, Lb, Qb);
        Sb = await Cb(bb, Yb, Lb, Hb)
      } finally {
        Hb?.stop()
      }
      return null !== Sb ? ((0, mb.p)(bb), hb(Sb, "cold-worker")) : hb(await tb(bb, Lb, Qb), "cold-wasm")
    }

    function hb(bb, Lb) {
      return {
        __proto__: null,
        module: bb,
        path: Lb
      }
    }

    function tb(bb, Lb, Qb) {
      return void 0 === Ob(bb.name) ? (0, fb.F)(bb.url(), Lb, Qb) : (0, fb.F)(bb.url(), Lb, {
        ...Qb,
        hideThen: !0,
        onDownloaded: () => {
          (0, Ab.k)(bb.url()), Qb.onDownloaded?.()
        }
      })
    }
    async function Cb(bb, Lb, Qb, Yb) {
      if (!pb || !Nb()) return null;
      const Vb = bb.url(),
        Hb = `${Vb.href}${jb}`;
      try {
        return await (0, fb.eb)(Hb, ((bb, Vb, Sb) => Mb(Hb, Lb, bb, Vb, Sb, Qb, Yb)))
      } catch (Sb) {
        return console.warn(`${(0,rb.d)(Sb)}: loading ${Vb.href} instead`), null
      }
    }
    let qb = null,
      ub = !1;
    const cb = new Map,
      yb = new Map;
    let Wb = null;

    function Db(bb) {
      const Lb = Lb => bb.filter((bb => cb.get(bb)?.state === Lb)).length,
        Qb = Lb("compiled");
      return Qb > 0 && Qb === bb.length ? "compiled" : Qb + Lb("compiling") > 0 ? "compiling" : "none"
    }

    function Ub() {
      return Wb ?? Db([...cb.keys()])
    }

    function Zb(bb, Lb, Qb) {
      return null === qb ? qb = Rb(bb, Lb, Qb?.memoryMaximumBytes) : bb !== qb.build ? console.warn(`Bloxd wasm: ${bb.name} was asked for after ${qb.build.name} started loading, which this thread keeps`) : Lb.name !== qb.workers.name && console.warn(`Bloxd wasm: ${Lb.name} was asked for workers after ${qb.workers.name}, which this thread keeps`), Qb?.reloadFailedDownload && !ub && (0, Yb.fb)() && (ub = !0, qb = Rb(qb.build, qb.workers, qb.memoryMaximumBytes)), qb.loaded
    }

    function nb(bb) {
      return null === qb ? (0, Vb.j)((bb => {
        bb(!1)
      })) : ((0, Yb.db)() && (qb = Rb(qb.build, qb.workers, bb ?? qb.memoryMaximumBytes)), qb.loaded)
    }

    function vb(bb, Lb) {
      if (null !== qb) return (0, Vb.f)([]);
      const Qb = bb.filter((bb => !cb.has(bb.name))).map((bb => {
        const Qb = new AbortController,
          Yb = () => {
            Sb.downloaded = !1, null !== qb && Qb.abort()
          },
          Sb = {
            compiled: tb(bb, (0, Hb.c)(bb.name, "ahead"), {
              priority: Lb,
              Hb: Qb.signal,
              onDownloaded: () => {
                Sb.downloaded = !0
              },
              onRefetch: Yb,
              retries: {
                onRetry: Yb
              }
            }),
            cancel: Qb,
            downloaded: !1,
            state: "compiling"
          };
        return cb.set(bb.name, Sb), (0, Vb.j)((Lb => {
          (0, Vb.u)(Sb.compiled, (() => {
            Sb.downloaded = !0, Sb.state = "compiled", Lb()
          }), (Yb => {
            Sb.state = "failed", Qb.signal.aborted || console.warn(`Bloxd wasm: ${bb.name}'s compile ahead of the load failed: the load compiles it afresh`, Yb), Lb()
          }))
        }))
      }));
      return (0, Vb.f)(Qb)
    }

    function Rb(bb, Lb, Qb) {
      Wb ??= Db(Lb.name === bb.name ? [bb.name] : [bb.name, Lb.name]);
      const Hb = (0, Yb.H)((async () => {
        (0, Sb.B)(), yb.clear();
        const Qb = bL(bb),
          Yb = Lb.name === bb.name ? Qb : bL(Lb);
        for (const {
            cancel: bb
          }
          of cb.values()) bb.abort();
        cb.clear(), await (0, Vb.f)([Qb, Yb]);
        const Hb = await Qb,
          rb = await Yb;
        return (0, Sb.B)(), {
          module: Hb,
          workerModule: rb
        }
      }), bb, Qb);
      return {
        build: bb,
        workers: Lb,
        memoryMaximumBytes: Qb,
        loaded: Hb
      }
    }

    function db(bb) {
      return yb.get(bb)
    }

    function bL(bb) {
      const Lb = performance.now(),
        Qb = cb.get(bb.name);
      cb.delete(bb.name);
      const Yb = !0 === Qb?.downloaded ? Qb : void 0;
      return void 0 !== Qb && void 0 === Yb && Qb.cancel.abort(), (0, Vb.j)(((Qb, Hb) => {
        const Sb = (Yb, Vb) => {
            yb.set(bb.name, {
              path: Vb,
              ms: performance.now() - Lb
            }), Qb(Yb)
          },
          rb = () => {
            (0, Vb.u)(QL(bb, "load"), (bb => {
              let {
                module: Lb,
                path: Qb
              } = bb;
              Sb(Lb, Qb)
            }), Hb)
          };
        void 0 === Yb ? rb() : (0, Vb.u)(Yb.compiled, (bb => {
          Sb(bb, "ahead")
        }), rb)
      }))
    }
    async function LL(bb, Lb) {
      const {
        module: Qb
      } = await QL(bb, "optional", {
        retries: Lb
      });
      return Qb
    }
    async function QL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return await Bb(bb, (0, Hb.c)(bb.name, Lb), Qb)
    }
  },
  8640: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(2979),
      Vb = Qb(6668),
      Hb = Qb(6655);

    function Sb(bb, Lb) {
      const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
      if (void 0 !== Qb) return {
        sha256: Qb,
        onMismatch: () => {
          (0, Hb.z)(bb, Lb)
        },
        onReloaded: () => {
          (0, Hb.z)(bb, "reload")
        }
      };
      throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
    }
  },
  39132: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      i: () => Fb,
      m: () => mb,
      p: () => fb
    });
    var Yb = Qb(2988),
      Vb = Qb(2979),
      Hb = Qb(39135);
    const Sb = new Map;
    let rb = null;

    function fb(bb) {
      const Lb = bb.url();
      Sb.set(Lb.href, {
        url: Lb,
        replace: !0 === Sb.get(Lb.href)?.replace
      })
    }

    function mb(bb) {
      const Lb = bb.url();
      (0, Hb.j)(Lb), Sb.set(Lb.href, {
        url: Lb,
        replace: !0
      })
    }

    function Ab() {
      let bb = 0;
      for (const {
          url: Lb,
          replace: Qb
        }
        of Sb.values())(0, Hb.i)(Lb, Qb) && bb++;
      return {
        due: Sb.size - bb,
        filledBefore: bb
      }
    }

    function Fb() {
      return rb ??= async function() {
        const bb = {
          downloaded: 0,
          failed: 0
        };
        for (const [Qb, {
            url: rb,
            replace: fb
          }] of [...Sb])
          if ((0, Hb.i)(rb, fb)) Sb.delete(Qb);
          else {
            try {
              await (0, Vb.G)(rb, {
                priority: "low",
                cache: fb ? "reload" : "default",
                keep: !1
              })
            } catch (Lb) {
              console.warn(`Bloxd wasm: ${Qb} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Yb.d)(Lb)}`), bb.failed++;
              continue
            }
            Sb.delete(Qb), (0, Hb.m)(rb, fb), bb.downloaded++
          } return bb
      }().finally((() => {
        rb = null
      })), rb
    }
  },
  39135: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      i: () => Tb,
      j: () => Xb,
      k: () => wb,
      m: () => kb
    });
    const Yb = "bloxd-wasmDownloaded",
      Vb = "bloxd-wasmFilled",
      Hb = 12;

    function Sb(bb) {
      return bb.pathname.slice(bb.pathname.lastIndexOf("/") + 1)
    }

    function rb(bb) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const Lb = JSON.parse(localStorage.getItem(bb) ?? "[]");
        return Array.isArray(Lb) ? Lb.filter((bb => "string" === typeof bb)) : []
      } catch (Lb) {
        return console.warn(`Bloxd wasm: the record ${bb} could not be read: taking it as empty`, Lb), null
      }
    }

    function fb(bb, Lb, Qb) {
      try {
        localStorage.setItem(bb, JSON.stringify(Lb.slice(-Hb)))
      } catch (Yb) {
        console.warn(`Bloxd wasm: ${Qb}`, Yb)
      }
    }

    function mb(bb, Lb) {
      return bb.filter((bb => bb !== Lb))
    }

    function Ab(bb, Lb, Qb) {
      const Yb = rb(bb);
      null !== Yb && fb(bb, [...mb(Yb, Lb), Lb], Qb)
    }

    function Fb(bb) {
      return function(bb, Lb) {
        return rb(bb)?.includes(Sb(Lb)) ?? !1
      }(Yb, bb)
    }

    function wb(bb) {
      Ab(Yb, Sb(bb), `${Sb(bb)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Xb(bb) {
      const Lb = rb(Yb),
        Qb = Sb(bb);
      !0 === Lb?.includes(Qb) && fb(Yb, mb(Lb, Qb), `${Qb} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function Gb(bb, Lb) {
      return Lb ? `${Sb(bb)}#replace` : Sb(bb)
    }

    function Tb(bb, Lb) {
      return rb(Vb)?.includes(Gb(bb, Lb)) ?? !1
    }

    function kb(bb, Lb) {
      Ab(Vb, Gb(bb, Lb), `${Sb(bb)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), wb(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);