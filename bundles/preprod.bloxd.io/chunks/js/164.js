export const id = 164;
export const ids = [164];
export const modules = {
  39718: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Jt,
      g: () => Lp,
      k: () => zt,
      l: () => pp,
      n: () => Et,
      q: () => St
    });
    var Lt = ht(3042),
      Rt = ht(3063),
      At = ht(39684),
      bt = ht(8997),
      Ut = ht(6975),
      Gt = ht(3058),
      et = ht(3050),
      kt = ht(39724),
      mt = ht(39730);
    const Tt = Reflect.apply,
      Ot = "undefined" === typeof Worker ? void 0 : Worker,
      rt = Ot?.prototype.postMessage,
      ft = Ot?.prototype.terminate,
      Kt = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
      it = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
      qt = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
      ot = function() {
        try {
          return (0, Ut.j)(Ot, "Worker", !0) && (0, Ut.j)(rt, "postMessage") && (0, Ut.j)(ft, "terminate") && (0, Ut.j)(qt, "buffer") && void 0 !== Kt && void 0 !== it
        } catch {
          return !1
        }
      }();
    let It = !1;

    function Qt() {
      return ot && !It
    }
    class Yt {
      worker = null;
      failed = !1;
      constructor() {
        if (Qt()) try {
          this.worker = Dt(), Tt(Kt, this.worker, ["error", () => {
            this.failed = !0
          }])
        } catch {
          this.stop()
        }
      }
      take() {
        const tt = this.worker;
        if (this.worker = null, null !== tt && this.failed) throw Tt(ft, tt, []), new Error("it did not run");
        return tt
      }
      stop() {
        const tt = this.worker;
        this.worker = null, null !== tt && Tt(ft, tt, [])
      }
    }
    class Bt {
      decoded;
      worker;
      reject;
      constructor(tt, pt, ht, Lt, At) {
        try {
          this.worker = At?.take() ?? Dt()
        } catch (Ut) {
          throw It = !0, new Error(`The zstd decoder's worker did not start: ${(0,Gt.h)(Ut)}`)
        }
        const bt = this.worker;
        this.decoded = (0, Rt.f)(((pt, Rt) => {
          this.reject = Rt;
          const At = (tt, pt) => {
            Tt(Kt, bt, [tt, pt])
          };
          At("message", (tt => {
            Lt();
            try {
              const Lt = Tt(it, tt, []);
              if (!0 === Lt) pt();
              else {
                if ("string" === typeof Lt) throw Lt.startsWith(Gt.e) && (It = !0), new Error(Lt);
                ht(Lt, Tt(et.v, Lt, []))
              }
            } catch (Ut) {
              Rt(Ut)
            }
          })), At("error", (() => {
            It = !0, Rt(new Error("The zstd decoder's worker did not run"))
          })), At("messageerror", (() => {
            Rt(new Error(`${tt}'s decoder sent a piece that could not be read`))
          }))
        })), (0, et.X)(this.decoded), Tt(rt, bt, [
          [tt, pt]
        ])
      }
      push(tt) {
        Tt(rt, this.worker, [tt, [Tt(qt, tt, [])]])
      }
      end() {
        Tt(rt, this.worker, [null])
      }
      markWorkerFailed() {
        It = !0
      }
      fail(tt) {
        this.reject(tt), this.terminate()
      }
      terminate() {
        Tt(ft, this.worker, [])
      }
    }

    function Dt() {
      if (globalThis.Worker !== Ot) throw new Error("Worker is not the one the page loaded with");
      return new Worker(new URL(ht.p + ht.u(89), ht.b), {
        name: "wasmZstdDecoder",
        type: "module"
      })
    }
    const Mt = Reflect.apply,
      Ct = ArrayBuffer,
      jt = "undefined" === typeof Response ? void 0 : Response,
      lt = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
      Xt = function() {
        let tt;
        void 0 !== lt && new lt({
          __proto__: null,
          start(pt) {
            const {
              enqueue: ht,
              close: Lt,
              error: Rt
            } = Object.getPrototypeOf(pt);
            tt = {
              enqueue: ht,
              close: Lt,
              error: Rt
            }
          }
        }, {
          __proto__: null
        });
        return tt
      }(),
      st = function() {
        try {
          return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Xt && (0, Ut.j)(jt, "Response", !0) && (0, Ut.j)(lt, "ReadableStream", !0) && (0, Ut.j)(Xt.enqueue, "enqueue") && (0, Ut.j)(Xt.close, "close") && (0, Ut.j)(Xt.error, "error") && (0, Ut.j)(et.ab, "body") && (0, Ut.j)(et.P, "getReader") && (0, Ut.j)(et.Z, "read")
        } catch {
          return !1
        }
      }();
    async function dt(tt, pt, ht, Lt, At, bt, Ut) {
      const kt = new Ct(pt),
        {
          controller: mt,
          compiled: Tt
        } = function(tt) {
          try {
            let tt;
            const pt = new lt({
                __proto__: null,
                start(pt) {
                  tt = pt
                }
              }, {
                __proto__: null
              }),
              ht = new jt(pt, {
                __proto__: null,
                headers: {
                  __proto__: null,
                  "Content-Type": "application/wasm"
                }
              });
            return {
              controller: tt,
              compiled: (0, et.X)((0, et.B)((0, et.db)(ht)))
            }
          } catch (pt) {
            throw new Error(`${tt} could not be streamed into a compile: ${(0,Gt.h)(pt)}`)
          }
        }(tt),
        {
          enqueue: Ot,
          close: rt,
          error: ft
        } = Xt,
        Kt = tt => {
          try {
            Mt(ft, mt, [tt])
          } catch {}
        };
      let it = 0;
      const qt = (ht, Lt) => {
        if (it + Lt > pt) throw new Error(`${tt} decoded past its module's ${pt} bytes`);
        Mt(et.bb, new et.p(kt), [new et.p(ht), it]);
        try {
          Mt(Ot, mt, [new et.p(kt, it, Lt)])
        } catch {}
        it += Lt
      };
      let ot, It;
      try {
        ot = new Bt(tt, pt, qt, Lt, Ut)
      } catch (st) {
        throw Kt(st), st
      }
      const Qt = tt => {
        ot.fail(tt), void 0 !== It && Wt(It)
      };
      let Yt = !1;
      ht.addEventListener("abort", (() => {
        Yt && ot.markWorkerFailed(), Qt(new Error(`${tt} stalled`))
      }), {
        once: !0
      }), (0, Rt.q)(Tt, (() => {}), Qt);
      try {
        let bt;
        try {
          bt = await fetch(tt, {
            signal: ht
          })
        } catch (st) {
          throw new Error(`Fetching ${tt} failed: ${(0,Gt.h)(st)}`)
        }
        const {
          ok: Ut,
          status: kt,
          body: mt
        } = function(tt, pt) {
          try {
            const {
              ok: tt,
              status: ht
            } = pt;
            return {
              ok: tt,
              status: ht,
              body: Mt(et.ab, pt, [])
            }
          } catch {
            throw new Error(`${tt} came in a response a page script made`)
          }
        }(tt, bt);
        if (!Ut) throw new Error(`Fetching ${tt} failed: HTTP ${kt}`);
        Lt();
        const Tt = Mt(et.P, mt, []);
        It = Tt;
        const Ot = () => {
          Wt(Tt)
        };
        for ((0, Rt.q)(ot.decoded, Ot, Ot);;) {
          let pt;
          try {
            pt = await Mt(et.Z, Tt, [])
          } catch (st) {
            throw new Error(`Downloading ${tt} failed: ${(0,Gt.h)(st)}`)
          }
          if (pt.done) break;
          Lt(), ot.push(pt.value)
        }
        if (Yt = !0, ot.end(), await ot.decoded, At(), it !== pt) throw new Error(`${tt} ended before its module did`)
      } catch (st) {
        throw Kt(st), Qt(st), st
      }
      ot.terminate();
      try {
        Mt(rt, mt, [])
      } catch {}
      const Dt = await Tt;
      return void 0 !== bt && await (0, et.y)(tt, new et.p(kt), {
        sha256: bt.sha256,
        onMismatch: () => {}
      }), Dt
    }

    function Wt(tt) {
      try {
        (0, et.X)(tt.cancel())
      } catch {}
    }
    const ut = ".zst.bin",
      Pt = 1e3;
    let gt = null;

    function Ft(tt) {
      return gt ??= function() {
        const tt = new Map,
          pt = "bloxd_wasm_webgpu:5800113,bloxd_wasm_webgl:6362095,bloxd_wasm_webgl1:5210713,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3845584";
        for (const ht of pt?.split(",") ?? []) {
          const [pt = "", Lt] = ht.split(":"), Rt = Number(Lt);
          Number.isInteger(Rt) && Rt > 0 && tt.set(pt, Rt)
        }
        return tt
      }(), gt.get(tt)
    }
    async function nt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Lt = Ft(tt.name);
      if (void 0 === Lt) return vt(await Zt(tt, pt, ht), "cold-wasm");
      const At = st ? new Yt : null;
      let bt;
      try {
        if ((0, mt.c)(tt.url()) && await async function(tt) {
            const pt = new AbortController;
            let ht;
            const Lt = (0, Rt.f)((tt => {
              ht = setTimeout((() => {
                pt.abort(), tt(null)
              }), Pt)
            }));
            try {
              const ht = fetch(tt.href, {
                  cache: "only-if-cached",
                  mode: "same-origin",
                  signal: pt.signal
                }),
                At = await (0, Rt.o)([ht, Lt]);
              return !!At?.ok && ((0, et.X)(At.body.cancel()), !0)
            } catch {
              return !1
            } finally {
              clearTimeout(ht)
            }
          }(tt.url())) return At?.stop(), await async function(tt, pt, ht, Lt) {
          let Rt = !1;
          const At = ht && {
            sha256: ht.sha256,
            onMismatch: () => {
              Rt = !0
            }
          };
          try {
            return vt(await Zt(tt, At, {
              ...Lt,
              reloadOnMismatch: !1
            }), "warm")
          } catch (bt) {
            const At = await yt(tt, pt, ht, null);
            if (null === At) {
              if (!Rt) throw bt;
              console.warn(`${(0,Gt.h)(bt)}: downloading it again past the HTTP cache`);
              const pt = await Zt(tt, ht, {
                ...Lt,
                reload: !0
              });
              return ht?.onReloaded?.(), vt(pt, "warm-reloaded")
            }
            return console.warn(`${tt.url().href} from the HTTP cache failed: ${(0,Gt.h)(bt)}: loaded its copy instead`), (0, kt.i)(tt), vt(At, Rt ? "warm-refused" : "warm-broken")
          }
        }(tt, Lt, pt, ht);
        bt = await yt(tt, Lt, pt, At)
      } finally {
        At?.stop()
      }
      return null !== bt ? ((0, kt.j)(tt), vt(bt, "cold-worker")) : vt(await Zt(tt, pt, ht), "cold-wasm")
    }

    function vt(tt, pt) {
      return {
        __proto__: null,
        module: tt,
        path: pt
      }
    }

    function Zt(tt, pt, ht) {
      return void 0 === Ft(tt.name) ? (0, et.H)(tt.url(), pt, ht) : (0, et.H)(tt.url(), pt, {
        ...ht,
        hideThen: !0,
        onDownloaded: () => {
          (0, mt.k)(tt.url()), ht.onDownloaded?.()
        }
      })
    }
    async function yt(tt, pt, ht, Lt) {
      if (!st || !Qt()) return null;
      const Rt = tt.url(),
        At = `${Rt.href}${ut}`;
      try {
        return await (0, et.cb)(At, ((tt, Rt, bt) => dt(At, pt, tt, Rt, bt, ht, Lt)))
      } catch (bt) {
        return console.warn(`${(0,Gt.h)(bt)}: loading ${Rt.href} instead`), null
      }
    }
    let Nt = null,
      wt = !1;
    const xt = new Map,
      Ht = new Map;
    let Vt = null;

    function ct(tt) {
      const pt = pt => tt.filter((tt => xt.get(tt)?.state === pt)).length,
        ht = pt("compiled");
      return ht > 0 && ht === tt.length ? "compiled" : ht + pt("compiling") > 0 ? "compiling" : "none"
    }

    function zt() {
      return Vt ?? ct([...xt.keys()])
    }

    function Et(tt, pt, ht) {
      return null === Nt ? Nt = tp(tt, pt, ht?.memoryMaximumBytes) : tt !== Nt.build ? console.warn(`Bloxd wasm: ${tt.name} was asked for after ${Nt.build.name} started loading, which this thread keeps`) : pt.name !== Nt.workers.name && console.warn(`Bloxd wasm: ${pt.name} was asked for workers after ${Nt.workers.name}, which this thread keeps`), ht?.reloadFailedDownload && !wt && (0, Lt.Z)() && (wt = !0, Nt = tp(Nt.build, Nt.workers, Nt.memoryMaximumBytes)), Nt.loaded
    }

    function St(tt) {
      return null === Nt ? (0, Rt.f)((tt => {
        tt(!1)
      })) : ((0, Lt.Y)() && (Nt = tp(Nt.build, Nt.workers, tt ?? Nt.memoryMaximumBytes)), Nt.loaded)
    }

    function Jt(tt, pt) {
      if (null !== Nt) return (0, Rt.d)([]);
      const ht = tt.filter((tt => !xt.has(tt.name))).map((tt => {
        const ht = new AbortController,
          Lt = () => {
            Ut.downloaded = !1, null !== Nt && ht.abort()
          },
          Ut = {
            compiled: (0, At.b)((() => Zt(tt, (0, bt.c)(tt.name, "ahead"), {
              priority: pt,
              pA: ht.signal,
              onDownloaded: () => {
                Ut.downloaded = !0
              },
              onRefetch: Lt,
              retries: {
                onRetry: Lt
              }
            }))),
            cancel: ht,
            downloaded: !1,
            state: "compiling"
          };
        return xt.set(tt.name, Ut), (0, Rt.f)((pt => {
          (0, Rt.q)(Ut.compiled, (() => {
            Ut.downloaded = !0, Ut.state = "compiled", pt()
          }), (Lt => {
            Ut.state = "failed", ht.signal.aborted || console.warn(`Bloxd wasm: ${tt.name}'s compile ahead of the load failed: the load compiles it afresh`, Lt), pt()
          }))
        }))
      }));
      return (0, Rt.d)(ht)
    }

    function tp(tt, pt, ht) {
      Vt ??= ct(pt.name === tt.name ? [tt.name] : [tt.name, pt.name]);
      const At = (0, Lt.E)((async () => {
        (0, Ut.A)(), Ht.clear();
        const ht = hp(tt),
          Lt = pt.name === tt.name ? ht : hp(pt);
        for (const {
            cancel: tt
          }
          of xt.values()) tt.abort();
        xt.clear(), await (0, Rt.d)([ht, Lt]);
        const At = await ht,
          bt = await Lt;
        return (0, Ut.A)(), {
          module: At,
          workerModule: bt
        }
      }), tt, ht);
      return {
        build: tt,
        workers: pt,
        memoryMaximumBytes: ht,
        loaded: At
      }
    }

    function pp(tt) {
      return Ht.get(tt)
    }

    function hp(tt) {
      let pt = performance.now();
      const ht = xt.get(tt.name);
      xt.delete(tt.name);
      const Lt = !0 === ht?.downloaded ? ht : void 0;
      return void 0 !== ht && void 0 === Lt && ht.cancel.abort(), (0, Rt.f)(((ht, bt) => {
        const Ut = (Lt, Rt) => {
            Ht.set(tt.name, {
              path: Rt,
              ms: performance.now() - pt
            }), ht(Lt)
          },
          Gt = () => {
            (0, Rt.q)(Rp(tt, "load", {}, (() => {
              (0, At.f)() && (pt = performance.now())
            })), (tt => {
              let {
                module: pt,
                path: ht
              } = tt;
              Ut(pt, ht)
            }), bt)
          };
        void 0 === Lt ? Gt() : (0, Rt.q)(Lt.compiled, (tt => {
          Ut(tt, "ahead")
        }), Gt)
      }))
    }
    async function Lp(tt, pt) {
      const {
        module: ht
      } = await Rp(tt, "optional", {
        retries: pt
      });
      return ht
    }
    async function Rp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Lt = arguments.length > 3 ? arguments[3] : void 0;
      const Rt = () => (Lt?.(), nt(tt, (0, bt.c)(tt.name, pt), ht));
      return await ("optional" === pt ? (0, At.d)(Rt) : (0, At.b)(Rt))
    }
  },
  39684: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      d: () => et,
      f: () => kt,
      j: () => At
    });
    var Lt = ht(3063);
    let Rt = null;

    function At() {
      if (null === Rt) {
        const tt = (0, Lt.f)((tt => {
          tt()
        }));
        Rt = {
          core: tt,
          optional: tt
        }
      }
    }

    function bt(tt) {
      return (0, Lt.f)((pt => {
        const ht = () => {
          pt()
        };
        (0, Lt.q)(tt, ht, ht)
      }))
    }

    function Ut(tt, pt) {
      return (0, Lt.f)(((ht, Rt) => {
        const At = () => {
          let tt;
          try {
            tt = pt()
          } catch (At) {
            return void Rt(At)
          }(0, Lt.q)(tt, ht, Rt)
        };
        (0, Lt.q)(tt, At, At)
      }))
    }

    function Gt(tt) {
      if (null === Rt) return tt();
      const pt = Ut(Rt.core, tt);
      return Rt.core = bt(pt), pt
    }

    function et(tt) {
      if (null === Rt) return tt();
      const pt = Rt.optional,
        ht = Ut((0, Lt.f)((tt => {
          const ht = () => {
              tt()
            },
            At = () => {
              (0, Lt.q)((0, Lt.f)((tt => {
                const pt = () => {
                  const ht = Rt?.core;
                  if (void 0 === ht) return void tt();
                  const At = () => {
                    Rt?.core === ht ? tt() : pt()
                  };
                  (0, Lt.q)(ht, At, At)
                };
                pt()
              })), ht, ht)
            };
          (0, Lt.q)(pt, At, At)
        })), tt);
      return Rt.optional = bt(ht), ht
    }

    function kt() {
      return null !== Rt
    }
  },
  8997: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(3050),
      Rt = ht(6987),
      At = ht(6975);

    function bt(tt, pt) {
      const ht = Object.prototype.hasOwnProperty.call(Rt.d, tt) ? Rt.d[tt]() : void 0;
      if (void 0 !== ht) return {
        sha256: ht,
        onMismatch: () => {
          (0, At.y)(tt, pt)
        },
        onReloaded: () => {
          (0, At.y)(tt, "reload")
        }
      };
      throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
    }
  },
  39724: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      f: () => mt,
      i: () => et,
      j: () => Gt
    });
    var Lt = ht(3058),
      Rt = ht(3050),
      At = ht(39730);
    const bt = new Map;
    let Ut = null;

    function Gt(tt) {
      const pt = tt.url();
      bt.set(pt.href, {
        url: pt,
        replace: !0 === bt.get(pt.href)?.replace
      })
    }

    function et(tt) {
      const pt = tt.url();
      (0, At.h)(pt), bt.set(pt.href, {
        url: pt,
        replace: !0
      })
    }

    function kt() {
      let tt = 0;
      for (const {
          url: pt,
          replace: ht
        }
        of bt.values())(0, At.d)(pt, ht) && tt++;
      return {
        due: bt.size - tt,
        filledBefore: tt
      }
    }

    function mt() {
      return Ut ??= async function() {
        const tt = {
          downloaded: 0,
          failed: 0
        };
        for (const [ht, {
            url: Ut,
            replace: Gt
          }] of [...bt])
          if ((0, At.d)(Ut, Gt)) bt.delete(ht);
          else {
            try {
              await (0, Rt.J)(Ut, {
                priority: "low",
                cache: Gt ? "reload" : "default",
                keep: !1
              })
            } catch (pt) {
              console.warn(`Bloxd wasm: ${ht} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Lt.h)(pt)}`), tt.failed++;
              continue
            }
            bt.delete(ht), (0, At.l)(Ut, Gt), tt.downloaded++
          } return tt
      }().finally((() => {
        Ut = null
      })), Ut
    }
  },
  39730: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      d: () => ft,
      h: () => Ot,
      k: () => Tt,
      l: () => Kt
    });
    const Lt = "bloxd-wasmDownloaded",
      Rt = "bloxd-wasmFilled",
      At = 12;

    function bt(tt) {
      return tt.pathname.slice(tt.pathname.lastIndexOf("/") + 1)
    }

    function Ut(tt) {
      try {
        if ("undefined" === typeof localStorage) return null;
        const pt = JSON.parse(localStorage.getItem(tt) ?? "[]");
        return Array.isArray(pt) ? pt.filter((tt => "string" === typeof tt)) : []
      } catch (pt) {
        return console.warn(`Bloxd wasm: the record ${tt} could not be read: taking it as empty`, pt), null
      }
    }

    function Gt(tt, pt, ht) {
      try {
        localStorage.setItem(tt, JSON.stringify(pt.slice(-At)))
      } catch (Lt) {
        console.warn(`Bloxd wasm: ${ht}`, Lt)
      }
    }

    function et(tt, pt) {
      return tt.filter((tt => tt !== pt))
    }

    function kt(tt, pt, ht) {
      const Lt = Ut(tt);
      null !== Lt && Gt(tt, [...et(Lt, pt), pt], ht)
    }

    function mt(tt) {
      return function(tt, pt) {
        return Ut(tt)?.includes(bt(pt)) ?? !1
      }(Lt, tt)
    }

    function Tt(tt) {
      kt(Lt, bt(tt), `${bt(tt)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
    }

    function Ot(tt) {
      const pt = Ut(Lt),
        ht = bt(tt);
      !0 === pt?.includes(ht) && Gt(Lt, et(pt, ht), `${ht} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
    }

    function rt(tt, pt) {
      return pt ? `${bt(tt)}#replace` : bt(tt)
    }

    function ft(tt, pt) {
      return Ut(Rt)?.includes(rt(tt, pt)) ?? !1
    }

    function Kt(tt, pt) {
      kt(Rt, rt(tt, pt), `${bt(tt)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Tt(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);